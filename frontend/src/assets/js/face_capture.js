(function() {
    function setStatus(statusEl, type, text) {
        if (!statusEl) return;
        statusEl.classList.remove('hidden');
        const base = 'p-2.5 mb-2 text-xs font-semibold rounded-xl flex items-center justify-center gap-2 border';
        if (type === 'success') {
            statusEl.className = base + ' bg-emerald-600 text-white border-emerald-500 shadow-sm';
            statusEl.innerHTML = '<i class="fas fa-circle-check"></i><span></span>';
        } else if (type === 'error') {
            statusEl.className = base + ' bg-rose-500/15 text-rose-500 border-rose-500/30';
            statusEl.innerHTML = '<i class="fas fa-circle-exclamation"></i><span></span>';
        } else {
            statusEl.className = base + ' bg-amber-500/10 text-amber-500 border-amber-500/20 font-mono';
            statusEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span></span>';
        }
        const span = statusEl.querySelector('span');
        if (span) span.textContent = text;
    }

    function initFaceCapture(options) {
        const opts = options || {};
        const checkFaceUrl = opts.checkFaceUrl || '/auth/check-face';
        const readyMessage = opts.readyMessage || 'Face detected and ready!';

        const video = document.getElementById('video');
        const canvas = document.getElementById('canvas');
        const startButton = document.getElementById('startCamera');
        const captureButton = document.getElementById('capturePhoto');
        const retakeButton = document.getElementById('retakePhoto');
        const uploadButton = document.getElementById('uploadFaceBtn');
        const fileInput = document.getElementById('faceFileInput');
        const capturedImage = document.getElementById('capturedImage');
        const faceDataInput = document.getElementById('face_data');
        const faceDetectionStatus = document.getElementById('faceDetectionStatus');
        const faceOverlay = document.getElementById('faceOverlay');

        if (!video || !canvas || !startButton || !captureButton || !retakeButton || !faceDataInput) {
            return;
        }

        let stream = null;
        let model = null;
        let detectionInterval = null;

        async function loadOptionalModel() {
            if (typeof blazeface === 'undefined') return;
            try {
                model = await blazeface.load();
            } catch (err) {
                model = null;
            }
        }
        loadOptionalModel();

        function stopStream() {
            if (detectionInterval) {
                clearInterval(detectionInterval);
                detectionInterval = null;
            }
            if (stream) {
                stream.getTracks().forEach(function(track) { track.stop(); });
                stream = null;
            }
        }

        async function detectFacesLoop() {
            if (!model || !video.videoWidth || video.classList.contains('hidden')) return;
            try {
                const predictions = await model.estimateFaces(video, false);
                if (predictions.length > 0) {
                    const face = predictions[0];
                    setStatus(faceDetectionStatus, 'success', 'Face aligned! Click Capture Photo.');
                    if (faceOverlay) {
                        const scaleX = video.clientWidth / (video.videoWidth || 1);
                        const scaleY = video.clientHeight / (video.videoHeight || 1);
                        const topLeft = face.topLeft;
                        const bottomRight = face.bottomRight;
                        faceOverlay.classList.remove('hidden');
                        faceOverlay.style.width = ((bottomRight[0] - topLeft[0]) * scaleX) + 'px';
                        faceOverlay.style.height = ((bottomRight[1] - topLeft[1]) * scaleY) + 'px';
                        faceOverlay.style.top = (topLeft[1] * scaleY) + 'px';
                        faceOverlay.style.left = (topLeft[0] * scaleX) + 'px';
                    }
                } else {
                    setStatus(faceDetectionStatus, 'info', 'Position your face clearly in the camera...');
                    if (faceOverlay) faceOverlay.classList.add('hidden');
                }
            } catch (err) {
                // Keep camera capture usable even if client detector errors
            }
        }

        async function validateSnapshotWithServer(imageData) {
            setStatus(faceDetectionStatus, 'info', 'Verifying face image...');
            try {
                const resp = await fetch(checkFaceUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ face_data: imageData })
                });
                const result = await resp.json();
                if (resp.ok && result.ok) {
                    faceDataInput.value = imageData;
                    setStatus(faceDetectionStatus, 'success', readyMessage);
                } else {
                    faceDataInput.value = '';
                    setStatus(faceDetectionStatus, 'error', result.message || 'No clear face detected. Please retake.');
                }
            } catch (err) {
                faceDataInput.value = imageData;
                setStatus(faceDetectionStatus, 'info', 'Photo captured. Server will verify on submit.');
            }
        }

        function showCapturedPreview(imageData) {
            stopStream();
            video.classList.add('hidden');
            captureButton.classList.add('hidden');
            if (faceOverlay) faceOverlay.classList.add('hidden');
            startButton.classList.add('hidden');
            if (capturedImage) {
                capturedImage.src = imageData;
                capturedImage.classList.remove('hidden');
            }
            retakeButton.classList.remove('hidden');
        }

        startButton.addEventListener('click', async function() {
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                setStatus(faceDetectionStatus, 'error', 'Camera API unavailable in this browser. Use Upload Photo instead.');
                return;
            }
            try {
                stopStream();
                stream = await navigator.mediaDevices.getUserMedia({
                    video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' }
                });
                video.srcObject = stream;
                await video.play();

                video.classList.remove('hidden');
                captureButton.classList.remove('hidden');
                captureButton.disabled = false;
                startButton.classList.add('hidden');
                if (capturedImage) capturedImage.classList.add('hidden');
                retakeButton.classList.add('hidden');
                setStatus(faceDetectionStatus, 'info', 'Camera active. Look at the camera and click Capture Photo.');

                if (model) {
                    detectionInterval = setInterval(detectFacesLoop, 180);
                }
            } catch (err) {
                setStatus(faceDetectionStatus, 'error', 'Camera permission denied or unavailable. You can upload a photo instead.');
            }
        });

        captureButton.addEventListener('click', async function() {
            canvas.width = video.videoWidth || 640;
            canvas.height = video.videoHeight || 480;
            canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
            const imageData = canvas.toDataURL('image/jpeg', 0.92);
            showCapturedPreview(imageData);
            await validateSnapshotWithServer(imageData);
        });

        if (uploadButton && fileInput) {
            uploadButton.addEventListener('click', function() {
                fileInput.click();
            });
            fileInput.addEventListener('change', function() {
                const file = fileInput.files && fileInput.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    const img = new Image();
                    img.onload = async function() {
                        const maxWidth = 640;
                        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
                        canvas.width = Math.round(img.width * scale);
                        canvas.height = Math.round(img.height * scale);
                        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
                        const imageData = canvas.toDataURL('image/jpeg', 0.92);
                        showCapturedPreview(imageData);
                        await validateSnapshotWithServer(imageData);
                    };
                    img.src = ev.target.result;
                };
                reader.readAsDataURL(file);
            });
        }

        retakeButton.addEventListener('click', function() {
            stopStream();
            faceDataInput.value = '';
            if (fileInput) fileInput.value = '';
            if (capturedImage) {
                capturedImage.src = '';
                capturedImage.classList.add('hidden');
            }
            retakeButton.classList.add('hidden');
            startButton.classList.remove('hidden');
            if (faceOverlay) faceOverlay.classList.add('hidden');
            if (faceDetectionStatus) faceDetectionStatus.classList.add('hidden');
        });
    }

    window.initFaceCapture = initFaceCapture;
})();
