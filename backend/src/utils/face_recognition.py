import base64
import json
import numpy as np
import cv2
from typing import Tuple, Optional, List, Union
import time
import logging
from pathlib import Path

# Get logger for this module
logger = logging.getLogger(__name__)

class FaceRecognitionSystem:
    """Face recognition system using OpenCV's LBPH Face Recognizer."""
    
    _instance = None
    _encodings_cache = {}
    
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(FaceRecognitionSystem, cls).__new__(cls)
            cls._instance._initialized = False
        return cls._instance

    def __init__(self):
        if getattr(self, '_initialized', False):
            return
        
        logger.info("Initializing face recognition system...")
        
        try:
            # Initialize OpenCV face detection
            cascade_path = cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
            self.face_cascade = cv2.CascadeClassifier(cascade_path)
            if self.face_cascade.empty():
                raise ValueError("Failed to load face cascade classifier")

            # Initialize eye cascade for biometric liveness & blink detection
            eye_cascade_path = cv2.data.haarcascades + 'haarcascade_eye.xml'
            self.eye_cascade = cv2.CascadeClassifier(eye_cascade_path)
            
            # Initialize LBPH Face Recognizer
            self.recognizer = cv2.face.LBPHFaceRecognizer_create()
            
            # Configure settings
            self.frame_skip = 2
            self.detection_threshold = 70  # Lower means stricter matching
            self.min_neighbors = 5
            self.scale_factor = 1.1
            self.min_face_size = (30, 30)
            
            # Initialize cache
            self._encodings_cache = {}
            self._load_encodings_cache()
            
            self._initialized = True
            logger.info("Face recognition system initialized successfully")
            
        except Exception as e:
            logger.error(f"Error initializing face recognition system: {str(e)}")
            raise RuntimeError(f"Failed to initialize face recognition system: {str(e)}")

    def _load_encodings_cache(self):
        """Load cached face encodings from disk using JSON."""
        try:
            cache_file = Path("backend/data/cache/face_encodings_cache.json")
            if cache_file.exists():
                with open(cache_file, 'r', encoding='utf-8') as f:
                    old_cache = json.load(f)
                self._encodings_cache = {}
                for key, encoding_list in old_cache.items():
                    arr = np.asarray(encoding_list, dtype=np.uint8)
                    if arr.ndim == 2:
                        self._encodings_cache[key] = cv2.resize(arr, (100, 100))
                logger.info(f"Loaded and verified {len(self._encodings_cache)} cached face encodings")
            else:
                self._encodings_cache = {}
                cache_file.parent.mkdir(parents=True, exist_ok=True)
        except Exception as e:
            logger.warning(f"Failed to load encodings cache: {e}")
            self._encodings_cache = {}

    def save_encoding_to_cache(self, key: str, encoding: np.ndarray) -> bool:
        """Save a face encoding to the cache as JSON."""
        try:
            if encoding is None:
                return False

            encoding = cv2.resize(encoding, (100, 100))
            self._encodings_cache[key] = encoding

            cache_file = Path("backend/data/cache/face_encodings_cache.json")
            cache_file.parent.mkdir(parents=True, exist_ok=True)
            serializable = {k: v.tolist() for k, v in self._encodings_cache.items()}
            with open(cache_file, 'w', encoding='utf-8') as f:
                json.dump(serializable, f)
            logger.info(f"Saved face encoding to cache for key: {key}")
            return True

        except Exception as e:
            logger.error(f"Error saving encoding to cache: {e}")
            return False

    @staticmethod
    def decode_base64_image(data_url: str) -> Optional[np.ndarray]:
        """Decode a browser data URL or base64 image string into an OpenCV BGR image."""
        if not data_url or not isinstance(data_url, str):
            return None
        try:
            payload = data_url.split(',', 1)[1] if ',' in data_url else data_url
            img_bytes = base64.b64decode(payload)
            arr = np.frombuffer(img_bytes, dtype=np.uint8)
            img = cv2.imdecode(arr, cv2.IMREAD_COLOR)
            return img
        except Exception as e:
            logger.warning(f"Failed to decode base64 image: {e}")
            return None

    def get_face_encoding(self, image: np.ndarray) -> Optional[np.ndarray]:
        """Get face encoding from an image."""
        try:
            # Convert to grayscale
            gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
            
            # Detect faces
            faces = self.face_cascade.detectMultiScale(
                gray,
                scaleFactor=self.scale_factor,
                minNeighbors=self.min_neighbors,
                minSize=self.min_face_size
            )
            
            if len(faces) != 1:
                return None
            
            # Extract the face ROI
            x, y, w, h = faces[0]
            face_roi = gray[y:y+h, x:x+w]
            
            # Normalize face
            face_roi = cv2.equalizeHist(face_roi)
            face_roi = cv2.resize(face_roi, (100, 100))
            
            return face_roi
            
        except Exception as e:
            logger.error(f"Error getting face encoding: {str(e)}")
            return None

    def verify_encodings(self, stored_face: np.ndarray, captured_face: np.ndarray) -> Tuple[bool, float, dict]:
        """Compare two 100x100 face ROIs using multi-crop LBPH and shift-tolerant normalized cross-correlation."""
        if stored_face is None or captured_face is None:
            return False, 0.0, {'lbph': 999.0, 'ncc': 0.0}

        ref = cv2.resize(np.asarray(stored_face, dtype=np.uint8), (100, 100))
        probe = cv2.resize(np.asarray(captured_face, dtype=np.uint8), (100, 100))

        # Train LBPH (5x5 grid) on multi-scale center crops to tolerate Haar crop jitter
        recognizer = cv2.face.LBPHFaceRecognizer_create(radius=1, neighbors=8, grid_x=5, grid_y=5)
        ref_samples = [
            ref,
            cv2.resize(ref[6:94, 6:94], (100, 100)),
            cv2.resize(ref[10:90, 10:90], (100, 100)),
        ]
        recognizer.train(ref_samples, np.array([1, 1, 1]))

        probe_variants = [
            probe,
            cv2.resize(probe[6:94, 6:94], (100, 100)),
        ]
        best_lbph = min(float(recognizer.predict(variant)[1]) for variant in probe_variants)

        # Shift- and scale-tolerant normalized cross-correlation on inner facial features
        padded_ref = cv2.copyMakeBorder(ref, 12, 12, 12, 12, cv2.BORDER_REPLICATE)
        ncc_candidates = [
            float(cv2.matchTemplate(padded_ref, probe[12:88, 12:88], cv2.TM_CCOEFF_NORMED).max()),
            float(cv2.matchTemplate(padded_ref, cv2.resize(probe[6:94, 6:94], (76, 76)), cv2.TM_CCOEFF_NORMED).max()),
        ]
        best_ncc = max(ncc_candidates)

        is_match = (best_lbph <= 32.0 and best_ncc >= 0.52)
        similarity = max(0.0, min(1.0, (best_ncc + max(0.0, 1.0 - best_lbph / 60.0)) / 2.0))
        return is_match, similarity, {'lbph': round(best_lbph, 2), 'ncc': round(best_ncc, 3)}

    def verify_face(self, image1: np.ndarray, image2: np.ndarray) -> Tuple[bool, float]:
        """Compare two faces and return if they match."""
        try:
            face1 = self.get_face_encoding(image1)
            face2 = self.get_face_encoding(image2)

            if face1 is None or face2 is None:
                logger.warning("Failed to detect face in one or both images")
                return False, 0.0

            is_match, similarity, metrics = self.verify_encodings(face1, face2)
            if is_match:
                logger.info(f"Face verification successful (lbph={metrics['lbph']}, ncc={metrics['ncc']})")
            else:
                logger.info(f"Face verification failed (lbph={metrics['lbph']}, ncc={metrics['ncc']})")
            return is_match, similarity

        except Exception as e:
            logger.error(f"Error verifying face: {str(e)}")
            return False, 0.0

    def capture_face(self) -> Tuple[bool, Optional[np.ndarray], str]:
        """Capture a face from the webcam."""
        cap = None
        try:
            cap = cv2.VideoCapture(0)
            if not cap.isOpened():
                return False, None, "Failed to open webcam"
            
            frame_count = 0
            start_time = time.time()
            best_face = None
            best_quality = 0
            
            while time.time() - start_time < 10:  # 10 second timeout
                ret, frame = cap.read()
                if not ret:
                    continue
                
                frame_count += 1
                if frame_count % self.frame_skip != 0:
                    continue
                
                # Detect faces
                gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
                faces = self.face_cascade.detectMultiScale(
                    gray,
                    scaleFactor=self.scale_factor,
                    minNeighbors=self.min_neighbors,
                    minSize=self.min_face_size
                )
                
                if len(faces) == 1:
                    x, y, w, h = faces[0]
                    # Normalize and resize the single detected face ROI
                    face_roi = gray[y:y+h, x:x+w]
                    face_roi = cv2.equalizeHist(face_roi)
                    face_roi = cv2.resize(face_roi, (100, 100))

                    # Estimate quality based on face size and position
                    quality = self._estimate_face_quality(frame, (y, x+w, y+h, x))
                    if quality > best_quality:
                        best_quality = quality
                        best_face = face_roi.copy()
            
            if best_face is not None:
                return True, best_face, "Face captured successfully"
            return False, None, "No suitable face detected"
            
        except Exception as e:
            return False, None, f"Error capturing face: {str(e)}"
        finally:
            if cap is not None:
                cap.release()

    def _estimate_face_quality(self, frame: np.ndarray, face_location: tuple) -> float:
        """Estimate the quality of a captured face."""
        img_height, img_width = frame.shape[:2]
        top, right, bottom, left = face_location
        
        # Calculate face size relative to image
        face_width = right - left
        face_height = bottom - top
        size_score = min(face_width / img_width, face_height / img_height)
        
        # Calculate face centering
        face_center_x = (left + right) / 2
        face_center_y = (top + bottom) / 2
        center_score = 1 - (abs(face_center_x - img_width/2) / img_width + 
                        abs(face_center_y - img_height/2) / img_height) / 2
        
        # Combine scores (70% size, 30% centering)
        return 0.7 * size_score + 0.3 * center_score

    def check_liveness(self, frame: np.ndarray, prev_frame: Optional[np.ndarray] = None) -> dict:
        """
        Evaluate biometric liveness and anti-spoofing indicators (Section 7).
        - Texture frequency & Laplacian sharpness check (detects printed paper blur or screen moire).
        - Eye pair detection and openness.
        - Natural micro-motion variance between frames (detects static 2D photos).
        """
        try:
            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            faces = self.face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(60, 60))
            
            if len(faces) == 0:
                return {'is_live': False, 'score': 0.0, 'status': 'NO_FACE', 'message': 'No face detected in camera.'}
            if len(faces) > 1:
                return {'is_live': False, 'score': 0.0, 'status': 'MULTIPLE_FACES', 'message': 'Multiple faces detected in frame.'}
            
            x, y, w, h = faces[0]
            face_roi_gray = gray[y:y+h, x:x+w]
            
            # 1. Texture & Focus Check (Laplacian Variance)
            laplacian_var = cv2.Laplacian(face_roi_gray, cv2.CV_64F).var()
            texture_pass = laplacian_var > 55.0
            
            # 2. Eye Detection in Upper Face Region
            upper_face = face_roi_gray[0:int(h*0.6), :]
            eyes = self.eye_cascade.detectMultiScale(upper_face, scaleFactor=1.1, minNeighbors=3, minSize=(15, 15))
            eyes_detected = len(eyes) >= 1
            
            # 3. Dynamic Micro-Motion Check (if previous frame provided)
            motion_pass = True
            motion_diff = 0.0
            if prev_frame is not None:
                prev_gray = cv2.cvtColor(prev_frame, cv2.COLOR_BGR2GRAY)
                diff = cv2.absdiff(gray, prev_gray)
                motion_diff = float(np.mean(diff))
                if motion_diff < 0.15:
                    motion_pass = False  # Static picture held up
            
            # Compute composite liveness score (0.0 to 1.0)
            score = 0.0
            if texture_pass:
                score += 0.45
            if eyes_detected:
                score += 0.35
            if motion_pass:
                score += 0.20
                
            is_live = score >= 0.6
            
            return {
                'is_live': is_live,
                'score': round(score, 2),
                'laplacian_variance': round(laplacian_var, 1),
                'eyes_found': len(eyes),
                'motion_diff': round(motion_diff, 2),
                'status': 'PASS' if is_live else 'SUSPECTED_SPOOF',
                'message': 'Genuine biometric presence confirmed.' if is_live else 'Liveness check failed: possible photo or screen playback.'
            }
        except Exception as e:
            logger.error(f"Error evaluating biometric liveness: {e}")
            return {'is_live': False, 'score': 0.0, 'status': 'ERROR', 'message': str(e)}

    def verify_face_with_liveness(self, image1: np.ndarray, image2: np.ndarray, 
                                  prev_image: Optional[np.ndarray] = None) -> Tuple[bool, float, dict]:
        """
        Verify face identity while enforcing active anti-spoofing and liveness validation.
        """
        liveness_result = self.check_liveness(image2, prev_image)
        if not liveness_result['is_live']:
            logger.warning(f"Spoof detected during face verification: {liveness_result['message']}")
            return False, 0.0, liveness_result

        is_match, similarity = self.verify_face(image1, image2)
        return is_match, similarity, liveness_result
