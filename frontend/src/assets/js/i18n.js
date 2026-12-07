(function() {
    const I18N_DICTIONARY = {
        en: {
            filter_menu: 'Filter menu...',
            quick_search: 'Search or jump to...  ⌘K',
            title_select_lang: 'Select Language',
            title_toggle_theme: 'Toggle Light / Dark Theme',
            title_notifications: 'Notifications',
            title_profile: 'Profile & Account',
            no_menu_matches: 'No matching menu items',
            search_jump_header: 'Quick Jump',
            search_no_results: 'No matching pages found',
            nav_main: 'Main',
            nav_command_center: 'Command Center',
            nav_ai_copilot: 'AI Election Copilot',
            nav_elections: 'Elections',
            nav_voter_review: 'Voter Review',
            nav_audit_ledger: 'Audit Ledger',
            nav_helpdesk: 'Helpdesk Queries',
            nav_voter_dashboard: 'Voter Dashboard',
            nav_active_ballots: 'Active Ballots',
            nav_results: 'Results',
            nav_face_profile: 'Face ID Profile',
            nav_voter_guide: 'Voter Guide',
            nav_login: 'Login',
            nav_register: 'Register',
            nav_logout: 'Logout',
            quick_new_election: 'New Election',
            quick_ai_copilot: 'AI Copilot',
            badge_admin: 'Admin',
            badge_voter: 'Voter',
            badge_verified: 'Verified',
            badge_pending_review: 'Pending Review',
            profile_national_id: 'National ID',
            profile_biometric_face: 'Biometric Face ID',
            not_registered: 'Not Registered',
            status_enrolled: 'Enrolled',
            status_incomplete: 'Incomplete',
            footer_copyright: '© 2026 Smart-Elect • Vireo Design Architecture',
            footer_compliance: 'NIST-Compliant Biometric & Agentic Core',
            notif_title: 'Notifications',
            notif_mark_all: 'Mark all read',
            notif_loading: 'Loading...',
            notif_empty: 'No notifications yet.',
            admin_breadcrumb: 'Election Administration',
            admin_subtitle: 'Election integrity, voter management, biometric authentication, and multi-agent monitoring.',
            cycle_all: 'All Cycles',
            cycle_active: 'Active Cycle',
            cycle_upcoming: 'Upcoming',
            cycle_ended: 'Concluded',
            cycle_inactive: 'Inactive',
            btn_refresh: 'Refresh',
            admin_create_election: 'Create Election',
            admin_hub: 'Administration Hub',
            admin_quick_actions: 'Quick actions',
            admin_verify_users: 'Verify Users',
            admin_anomaly_gate: 'Anomaly Gate',
            admin_reports: 'Reports',
            admin_surveillance_online: 'Multi-Agent Autonomous Surveillance Online',
            admin_sha_chained: 'SHA-256 Chained',
            admin_election_cycle: 'ELECTION CYCLE',
            mode_live: 'Live',
            mode_total: 'Total',
            admin_turnout_target: 'Voter Turnout Target',
            admin_turnout_rate: 'turnout rate',
            turnout_summary_live: '{votes} ballots recorded out of {voters} eligible voters.',
            turnout_summary_total: '{votes} ballots recorded out of {voters} registered users.',
            admin_ballots_cast: 'Ballots Cast',
            mode_eligible: 'Eligible',
            mode_registered: 'Registered',
            admin_ledger_audits: 'Ledger Audits',
            status_100_ok: '100% OK',
            kpi_total_voters: 'Total Voters',
            kpi_live_polls: 'Live Polls',
            status_active: 'Active',
            kpi_secured_ballots: 'Secured Ballots',
            status_pending: 'Pending',
            status_clear: 'Clear',
            admin_recent_elections: 'Recent Elections',
            admin_recent_subtitle: 'Real-time status, schedules, and participating candidates',
            admin_view_all_elections: 'View All Elections',
            col_election_name: 'Election Name',
            col_schedule: 'Schedule',
            col_status: 'Status',
            col_actions: 'Actions',
            btn_results: 'Results',
            admin_no_elections: 'No elections found. Create your first election above.',
            voter_portal: 'Voter Portal',
            voter_welcome: 'Welcome back, {name}!',
            voter_national_id_prefix: 'National ID:',
            voter_subtitle_desc: 'Cast encrypted ballots with biometric face liveness authentication.',
            voter_biometric_settings: 'Biometric Settings',
            voter_vote_btn: 'Vote in Elections',
            voter_auth_status: 'AUTHENTICATION STATUS',
            voter_eligible_badge: 'ELIGIBLE TO VOTE',
            voter_pending_badge: 'PENDING VERIFICATION',
            voter_credentials_title: 'Voter Credentials & Biometrics',
            voter_credentials_desc: 'Multi-factor security active with Haar cascade eye detection and micro-motion liveness verification.',
            badge_verified_upper: 'VERIFIED',
            badge_pending_upper: 'PENDING',
            badge_missing_upper: 'MISSING',
            voter_national_identity: 'National Identity',
            voter_complete_profile: 'Complete profile',
            badge_active_upper: 'ACTIVE',
            voter_facial_biometric: 'Facial Biometric',
            voter_vector_enrolled: '128-d Vector Enrolled',
            voter_enrollment_pending: 'Enrollment Pending',
            voter_confidentiality: 'Confidentiality',
            voter_zk_cast: 'Zero-Knowledge Cast',
            voter_ledger_protection: 'SHA-256 Tamper-Evident Ledger Protection',
            voter_summary: 'SUMMARY',
            voter_at_a_glance: 'At a glance',
            voter_active_elections: 'Active Elections',
            voter_live_now: 'Live Now',
            voter_ballots_cast_by_you: 'Ballots Cast by You',
            voter_recorded: 'Recorded',
            voter_scheduled_polls: 'Scheduled Polls',
            voter_view_all_ballots: 'View all active election ballots',
            voter_select_election_desc: 'Select an election to cast your verified ballot',
            voter_explore_dir: 'Explore Full Directory',
            badge_active_now: 'ACTIVE NOW',
            voter_candidates_count: '{count} Candidates',
            voter_closes_date: 'Closes {date}',
            voter_vote_now: 'Vote Now',
            voter_no_active: 'No active elections currently running',
            voter_no_active_desc: 'Check back soon or review upcoming scheduled elections.'
        },
        hi: {
            filter_menu: 'मेनू खोजें...',
            quick_search: 'खोजें या जाएं...  ⌘K',
            title_select_lang: 'भाषा चुनें',
            title_toggle_theme: 'लाइट / डार्क थीम बदलें',
            title_notifications: 'सूचनाएं',
            title_profile: 'प्रोफ़ाइल और खाता',
            no_menu_matches: 'कोई मेल खाने वाला मेनू नहीं',
            search_jump_header: 'त्वरित नेविगेशन',
            search_no_results: 'कोई मेल खाने वाला पृष्ठ नहीं मिला',
            nav_main: 'मुख्य',
            nav_command_center: 'कमांड सेंटर',
            nav_ai_copilot: 'AI चुनाव कोपायलट',
            nav_elections: 'चुनाव',
            nav_voter_review: 'मतदाता समीक्षा',
            nav_audit_ledger: 'ऑडिट लेजर',
            nav_helpdesk: 'हेल्पडेस्क प्रश्न',
            nav_voter_dashboard: 'मतदाता डैशबोर्ड',
            nav_active_ballots: 'सक्रिय मतपत्र',
            nav_results: 'परिणाम',
            nav_face_profile: 'फेस आईडी प्रोफ़ाइल',
            nav_voter_guide: 'मतदाता मार्गदर्शिका',
            nav_login: 'लॉगिन',
            nav_register: 'पंजीकरण',
            nav_logout: 'लॉगआउट',
            quick_new_election: 'नया चुनाव',
            quick_ai_copilot: 'AI कोपायलट',
            badge_admin: 'एडमिन',
            badge_voter: 'मतदाता',
            badge_verified: 'सत्यापित',
            badge_pending_review: 'समीक्षा लंबित',
            profile_national_id: 'राष्ट्रीय आईडी',
            profile_biometric_face: 'बायोमेट्रिक फेस आईडी',
            not_registered: 'पंजीकृत नहीं',
            status_enrolled: 'नामांकित',
            status_incomplete: 'अपूर्ण',
            footer_copyright: '© 2026 Smart-Elect • विरियो डिज़ाइन आर्किटेक्चर',
            footer_compliance: 'NIST-अनुरूप बायोमेट्रिक और एजेंटिक कोर',
            notif_title: 'सूचनाएं',
            notif_mark_all: 'सभी पढ़ा हुआ मानें',
            notif_loading: 'लोड हो रहा है...',
            notif_empty: 'अभी कोई सूचना नहीं है।',
            admin_breadcrumb: 'चुनाव प्रशासन',
            admin_subtitle: 'चुनाव अखंडता, मतदाता प्रबंधन, बायोमेट्रिक प्रमाणीकरण और मल्टी-एजेंट निगरानी।',
            cycle_all: 'सभी चक्र',
            cycle_active: 'सक्रिय चक्र',
            cycle_upcoming: 'आगामी',
            cycle_ended: 'समाप्त',
            cycle_inactive: 'निष्क्रिय',
            btn_refresh: 'रिफ्रेश करें',
            admin_create_election: 'चुनाव बनाएं',
            admin_hub: 'प्रशासन केंद्र',
            admin_quick_actions: 'त्वरित कार्य',
            admin_verify_users: 'मतदाता सत्यापन',
            admin_anomaly_gate: 'विसंगति गेट',
            admin_reports: 'रिपोर्ट्स',
            admin_surveillance_online: 'मल्टी-एजेंट स्वायत्त निगरानी ऑनलाइन',
            admin_sha_chained: 'SHA-256 श्रृंखलाबद्ध',
            admin_election_cycle: 'चुनाव चक्र',
            mode_live: 'लाइव',
            mode_total: 'कुल',
            admin_turnout_target: 'मतदान लक्ष्य',
            admin_turnout_rate: 'मतदान दर',
            turnout_summary_live: '{voters} पात्र मतदाताओं में से {votes} मतपत्र दर्ज हुए।',
            turnout_summary_total: '{voters} पंजीकृत उपयोगकर्ताओं में से {votes} मतपत्र दर्ज हुए।',
            admin_ballots_cast: 'डाले गए मत',
            mode_eligible: 'पात्र',
            mode_registered: 'पंजीकृत',
            admin_ledger_audits: 'लेजर ऑडिट',
            status_100_ok: '100% सही',
            kpi_total_voters: 'कुल मतदाता',
            kpi_live_polls: 'लाइव मतदान',
            status_active: 'सक्रिय',
            kpi_secured_ballots: 'सुरक्षित मतपत्र',
            status_pending: 'लंबित',
            status_clear: 'सुरक्षित',
            admin_recent_elections: 'हाल के चुनाव',
            admin_recent_subtitle: 'रीयल-टाइम स्थिति, समय-सारणी और भाग लेने वाले उम्मीदवार',
            admin_view_all_elections: 'सभी चुनाव देखें',
            col_election_name: 'चुनाव का नाम',
            col_schedule: 'समय-सारणी',
            col_status: 'स्थिति',
            col_actions: 'कार्रवाई',
            btn_results: 'परिणाम',
            admin_no_elections: 'कोई चुनाव नहीं मिला। ऊपर अपना पहला चुनाव बनाएं।',
            voter_portal: 'मतदाता पोर्टल',
            voter_welcome: 'वापसी पर स्वागत है, {name}!',
            voter_national_id_prefix: 'राष्ट्रीय आईडी:',
            voter_subtitle_desc: 'बायोमेट्रिक फेस लाइवनेस प्रमाणीकरण के साथ एन्क्रिप्टेड मत डालें।',
            voter_biometric_settings: 'बायोमेट्रिक सेटिंग्स',
            voter_vote_btn: 'चुनाव में मतदान करें',
            voter_auth_status: 'प्रमाणीकरण स्थिति',
            voter_eligible_badge: 'मतदान के लिए पात्र',
            voter_pending_badge: 'सत्यापन लंबित',
            voter_credentials_title: 'मतदाता प्रमाण और बायोमेट्रिक्स',
            voter_credentials_desc: 'हार कैस्केड आई डिटेक्शन और माइक्रो-मोशन लाइवनेस सत्यापन के साथ मल्टी-फैक्टर सुरक्षा सक्रिय।',
            badge_verified_upper: 'सत्यापित',
            badge_pending_upper: 'लंबित',
            badge_missing_upper: 'अनुपलब्ध',
            voter_national_identity: 'राष्ट्रीय पहचान',
            voter_complete_profile: 'प्रोफ़ाइल पूरा करें',
            badge_active_upper: 'सक्रिय',
            voter_facial_biometric: 'चेहरे का बायोमेट्रिक',
            voter_vector_enrolled: '128-d वेक्टर नामांकित',
            voter_enrollment_pending: 'नामांकन लंबित',
            voter_confidentiality: 'गोपनीयता',
            voter_zk_cast: 'ज़ीरो-नॉलेज मतदान',
            voter_ledger_protection: 'SHA-256 छेड़छाड़-रोधी लेजर सुरक्षा',
            voter_summary: 'सारांश',
            voter_at_a_glance: 'एक नज़र में',
            voter_active_elections: 'सक्रिय चुनाव',
            voter_live_now: 'अभी लाइव',
            voter_ballots_cast_by_you: 'आपके द्वारा डाले गए मत',
            voter_recorded: 'दर्ज',
            voter_scheduled_polls: 'निर्धारित चुनाव',
            voter_view_all_ballots: 'सभी सक्रिय चुनाव मतपत्र देखें',
            voter_select_election_desc: 'अपना सत्यापित मत डालने के लिए एक चुनाव चुनें',
            voter_explore_dir: 'पूरी निर्देशिका देखें',
            badge_active_now: 'अभी सक्रिय',
            voter_candidates_count: '{count} उम्मीदवार',
            voter_closes_date: 'समापन {date}',
            voter_vote_now: 'अभी मतदान करें',
            voter_no_active: 'वर्तमान में कोई सक्रिय चुनाव नहीं चल रहा है',
            voter_no_active_desc: 'बाद में पुनः जांचें या आगामी निर्धारित चुनाव देखें।'
        },
        kn: {
            filter_menu: 'ಮೆನು ಹುಡುಕಿ...',
            quick_search: 'ಹುಡುಕಿ ಅಥವಾ ತೆರೆಯಿರಿ...  ⌘K',
            title_select_lang: 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
            title_toggle_theme: 'ಲೈಟ್ / ಡಾರ್ಕ್ ಥೀಮ್ ಬದಲಾಯಿಸಿ',
            title_notifications: 'ಸೂಚನೆಗಳು',
            title_profile: 'ಪ್ರೊಫೈಲ್ ಮತ್ತು ಖಾತೆ',
            no_menu_matches: 'ಹೊಂದಾಣಿಕೆಯ ಮೆನು ಐಟಂಗಳಿಲ್ಲ',
            search_jump_header: 'ತ್ವರಿತ ನ್ಯಾವಿಗೇಷನ್',
            search_no_results: 'ಹೊಂದಾಣಿಕೆಯ ಪುಟಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
            nav_main: 'ಮುಖ್ಯ',
            nav_command_center: 'ಕಮಾಂಡ್ ಸೆಂಟರ್',
            nav_ai_copilot: 'AI ಚುನಾವಣಾ ಕೋಪೈಲಟ್',
            nav_elections: 'ಚುನಾವಣೆಗಳು',
            nav_voter_review: 'ಮತದಾರರ ಪರಿಶೀಲನೆ',
            nav_audit_ledger: 'ಆಡಿಟ್ ಲೆಡ್ಜರ್',
            nav_helpdesk: 'ಸಹಾಯ ಕೇಂದ್ರದ ಪ್ರಶ್ನೆಗಳು',
            nav_voter_dashboard: 'ಮತದಾರರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
            nav_active_ballots: 'ಸಕ್ರಿಯ ಮತಪತ್ರಗಳು',
            nav_results: 'ಫಲಿತಾಂಶಗಳು',
            nav_face_profile: 'ಫೇಸ್ ಐಡಿ ಪ್ರೊಫೈಲ್',
            nav_voter_guide: 'ಮತದಾರರ ಮಾರ್ಗದರ್ಶಿ',
            nav_login: 'ಲಾಗಿನ್',
            nav_register: 'ನೋಂದಣಿ',
            nav_logout: 'ಲಾಗ್‌ಔಟ್',
            quick_new_election: 'ಹೊಸ ಚುನಾವಣೆ',
            quick_ai_copilot: 'AI ಕೋಪೈಲಟ್',
            badge_admin: 'ನಿರ್ವಾಹಕ',
            badge_voter: 'ಮತದಾರ',
            badge_verified: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
            badge_pending_review: 'ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ',
            profile_national_id: 'ರಾಷ್ಟ್ರೀಯ ಗುರುತಿನ ಚೀಟಿ',
            profile_biometric_face: 'ಬಯೋಮೆಟ್ರಿಕ್ ಫೇಸ್ ಐಡಿ',
            not_registered: 'ನೋಂದಾಯಿಸಲಾಗಿಲ್ಲ',
            status_enrolled: 'ನೋಂದಾಯಿತ',
            status_incomplete: 'ಅಪೂರ್ಣ',
            footer_copyright: '© 2026 Smart-Elect • ವಿರಿಯೋ ವಿನ್ಯಾಸ ವಾಸ್ತುಶಿಲ್ಪ',
            footer_compliance: 'NIST-ಅನುಗುಣ ಬಯೋಮೆಟ್ರಿಕ್ ಮತ್ತು ಏಜೆಂಟಿಕ್ ಕೋರ್',
            notif_title: 'ಸೂಚನೆಗಳು',
            notif_mark_all: 'ಎಲ್ಲವನ್ನೂ ಓದಿದಂತೆ ಗುರುತಿಸಿ',
            notif_loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
            notif_empty: 'ಇನ್ನೂ ಯಾವುದೇ ಸೂಚನೆಗಳಿಲ್ಲ.',
            admin_breadcrumb: 'ಚುನಾವಣಾ ಆಡಳಿತ',
            admin_subtitle: 'ಚುನಾವಣಾ ಸಮಗ್ರತೆ, ಮತದಾರರ ನಿರ್ವಹಣೆ, ಬಯೋಮೆಟ್ರಿಕ್ ದೃಢೀಕರಣ ಮತ್ತು ಬಹು-ಏಜೆಂಟ್ ಮೇಲ್ವಿಚಾರಣೆ.',
            cycle_all: 'ಎಲ್ಲಾ ಆವರ್ತಗಳು',
            cycle_active: 'ಸಕ್ರಿಯ ಆವರ್ತ',
            cycle_upcoming: 'ಮುಂಬರುವ',
            cycle_ended: 'ಮುಕ್ತಾಯಗೊಂಡಿದೆ',
            cycle_inactive: 'ನಿಷ್ಕ್ರಿಯ',
            btn_refresh: 'ರಿಫ್ರೆಶ್ ಮಾಡಿ',
            admin_create_election: 'ಚುನಾವಣೆ ರಚಿಸಿ',
            admin_hub: 'ಆಡಳಿತ ಕೇಂದ್ರ',
            admin_quick_actions: 'ತ್ವರಿತ ಕ್ರಿಯೆಗಳು',
            admin_verify_users: 'ಮತದಾರರ ದೃಢೀಕರಣ',
            admin_anomaly_gate: 'ಅಸಂಗತತೆ ಗೇಟ್',
            admin_reports: 'ವರದಿಗಳು',
            admin_surveillance_online: 'ಬಹು-ಏಜೆಂಟ್ ಸ್ವಯಂಚಾಲಿತ ಮೇಲ್ವಿಚಾರಣೆ ಆನ್‌ಲೈನ್',
            admin_sha_chained: 'SHA-256 ಸರಪಳಿಬದ್ಧ',
            admin_election_cycle: 'ಚುನಾವಣಾ ಆವರ್ತ',
            mode_live: 'ಲೈವ್',
            mode_total: 'ಒಟ್ಟು',
            admin_turnout_target: 'ಮತದಾನ ಗುರಿ',
            admin_turnout_rate: 'ಮತದಾನ ಪ್ರಮಾಣ',
            turnout_summary_live: '{voters} ಅರ್ಹ ಮತದಾರರಲ್ಲಿ {votes} ಮತಗಳು ದಾಖಲಾಗಿವೆ.',
            turnout_summary_total: '{voters} ನೋಂದಾಯಿತ ಬಳಕೆದಾರರಲ್ಲಿ {votes} ಮತಗಳು ದಾಖಲಾಗಿವೆ.',
            admin_ballots_cast: 'ಚಲಾಯಿಸಿದ ಮತಗಳು',
            mode_eligible: 'ಅರ್ಹ',
            mode_registered: 'ನೋಂದಾಯಿತ',
            admin_ledger_audits: 'ಲೆಡ್ಜರ್ ಆಡಿಟ್‌ಗಳು',
            status_100_ok: '100% ಸರಿ',
            kpi_total_voters: 'ಒಟ್ಟು ಮತದಾರರು',
            kpi_live_polls: 'ನೇರ ಮತದಾನ',
            status_active: 'ಸಕ್ರಿಯ',
            kpi_secured_ballots: 'ಸುರಕ್ಷಿತ ಮತಪತ್ರಗಳು',
            status_pending: 'ಬಾಕಿ ಇದೆ',
            status_clear: 'ಸುರಕ್ಷಿತ',
            admin_recent_elections: 'ಇತ್ತೀಚಿನ ಚುನಾವಣೆಗಳು',
            admin_recent_subtitle: 'ನೈಜ-ಸಮಯದ ಸ್ಥಿತಿ, ವೇಳಾಪಟ್ಟಿ ಮತ್ತು ಭಾಗವಹಿಸುವ ಅಭ್ಯರ್ಥಿಗಳು',
            admin_view_all_elections: 'ಎಲ್ಲಾ ಚುನಾವಣೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
            col_election_name: 'ಚುನಾವಣೆಯ ಹೆಸರು',
            col_schedule: 'ವೇಳಾಪಟ್ಟಿ',
            col_status: 'ಸ್ಥಿತಿ',
            col_actions: 'ಕ್ರಿಯೆಗಳು',
            btn_results: 'ಫಲಿತಾಂಶಗಳು',
            admin_no_elections: 'ಯಾವುದೇ ಚುನಾವಣೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಮೇಲಿನಿಂದ ನಿಮ್ಮ ಮೊದಲ ಚುನಾವಣೆಯನ್ನು ರಚಿಸಿ.',
            voter_portal: 'ಮತದಾರರ ಪೋರ್ಟಲ್',
            voter_welcome: 'ಮರಳಿ ಸ್ವಾಗತ, {name}!',
            voter_national_id_prefix: 'ರಾಷ್ಟ್ರೀಯ ಐಡಿ:',
            voter_subtitle_desc: 'ಬಯೋಮೆಟ್ರಿಕ್ ಮುಖ ಲೈವ್‌ನೆಸ್ ದೃಢೀಕರಣದೊಂದಿಗೆ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿದ ಮತ ಚಲಾಯಿಸಿ.',
            voter_biometric_settings: 'ಬಯೋಮೆಟ್ರಿಕ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
            voter_vote_btn: 'ಚುನಾವಣೆಯಲ್ಲಿ ಮತ ಚಲಾಯಿಸಿ',
            voter_auth_status: 'ದೃಢೀಕರಣ ಸ್ಥಿತಿ',
            voter_eligible_badge: 'ಮತದಾನಕ್ಕೆ ಅರ್ಹ',
            voter_pending_badge: 'ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ',
            voter_credentials_title: 'ಮತದಾರರ ವಿವರಗಳು ಮತ್ತು ಬಯೋಮೆಟ್ರಿಕ್ಸ್',
            voter_credentials_desc: 'ಹಾರ್ ಕ್ಯಾಸ್ಕೇಡ್ ಕಣ್ಣಿನ ಪತ್ತೆ ಮತ್ತು ಮೈಕ್ರೋ-ಮೋಷನ್ ಲೈವ್‌ನೆಸ್ ಪರಿಶೀಲನೆಯೊಂದಿಗೆ ಬಹು-ಹಂತದ ಭದ್ರತೆ ಸಕ್ರಿಯವಾಗಿದೆ.',
            badge_verified_upper: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
            badge_pending_upper: 'ಬಾಕಿ ಇದೆ',
            badge_missing_upper: 'ಲಭ್ಯವಿಲ್ಲ',
            voter_national_identity: 'ರಾಷ್ಟ್ರೀಯ ಗುರುತು',
            voter_complete_profile: 'ಪ್ರೊಫೈಲ್ ಪೂರ್ಣಗೊಳಿಸಿ',
            badge_active_upper: 'ಸಕ್ರಿಯ',
            voter_facial_biometric: 'ಮುಖದ ಬಯೋಮೆಟ್ರಿಕ್',
            voter_vector_enrolled: '128-d ವೆಕ್ಟರ್ ನೋಂದಾಯಿತ',
            voter_enrollment_pending: 'ನೋಂದಣಿ ಬಾಕಿ ಇದೆ',
            voter_confidentiality: 'ಗೌಪ್ಯತೆ',
            voter_zk_cast: 'ಶೂನ್ಯ-ಜ್ಞಾನ ಮತದಾನ',
            voter_ledger_protection: 'SHA-256 ತಿದ್ದುಪಡಿ-ನಿರೋಧಕ ಲೆಡ್ಜರ್ ರಕ್ಷಣೆ',
            voter_summary: 'ಸಾರಾಂಶ',
            voter_at_a_glance: 'ಒಂದು ನೋಟದಲ್ಲಿ',
            voter_active_elections: 'ಸಕ್ರಿಯ ಚುನಾವಣೆಗಳು',
            voter_live_now: 'ಈಗ ನೇರ',
            voter_ballots_cast_by_you: 'ನೀವು ಚಲಾಯಿಸಿದ ಮತಗಳು',
            voter_recorded: 'ದಾಖಲಾಗಿದೆ',
            voter_scheduled_polls: 'ನಿಗದಿತ ಮತದಾನಗಳು',
            voter_view_all_ballots: 'ಎಲ್ಲಾ ಸಕ್ರಿಯ ಚುನಾವಣಾ ಮತಪತ್ರಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
            voter_select_election_desc: 'ನಿಮ್ಮ ಪರಿಶೀಲಿಸಿದ ಮತವನ್ನು ಚಲಾಯಿಸಲು ಚುನಾವಣೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
            voter_explore_dir: 'ಸಂಪೂರ್ಣ ಪಟ್ಟಿ ವೀಕ್ಷಿಸಿ',
            badge_active_now: 'ಈಗ ಸಕ್ರಿಯ',
            voter_candidates_count: '{count} ಅಭ್ಯರ್ಥಿಗಳು',
            voter_closes_date: 'ಮುಕ್ತಾಯ {date}',
            voter_vote_now: 'ಈಗ ಮತ ಚಲಾಯಿಸಿ',
            voter_no_active: 'ಪ್ರಸ್ತುತ ಯಾವುದೇ ಸಕ್ರಿಯ ಚುನಾವಣೆಗಳು ನಡೆಯುತ್ತಿಲ್ಲ',
            voter_no_active_desc: 'ನಂತರ ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಮುಂಬರುವ ನಿಗದಿತ ಚುನಾವಣೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ.'
        }
    };

    // Universal page-wide UI phrase translations (Admin subpages, Voter subpages, Auth, Errors, JS strings)
    const PHRASE_MAP = {
        // Common Navigation & Breadcrumbs
        'Command Center': { hi: 'कमांड सेंटर', kn: 'ಕಮಾಂಡ್ ಸೆಂಟರ್' },
        'Admin Dashboard': { hi: 'एडमिन डैशबोर्ड', kn: 'ನಿರ್ವಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್' },
        'Voter Dashboard': { hi: 'मतदाता डैशबोर्ड', kn: 'ಮತದಾರರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್' },
        'Back to Dashboard': { hi: 'डैशबोर्ड पर वापस जाएं', kn: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ' },
        'Back to Elections': { hi: 'चुनावों पर वापस जाएं', kn: 'ಚುನಾವಣೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ' },
        'Back to Candidates': { hi: 'उम्मीदवारों पर वापस जाएं', kn: 'ಅಭ್ಯರ್ಥಿಗಳಿಗೆ ಹಿಂತಿರುಗಿ' },
        'Back to Sign In': { hi: 'साइन इन पर वापस जाएं', kn: 'ಸೈನ್ ಇನ್‌ಗೆ ಹಿಂತಿರುಗಿ' },
        'Return to Home': { hi: 'होम पर वापस जाएं', kn: 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ' },
        'Enter Dashboard': { hi: 'डैशबोर्ड में प्रवेश करें', kn: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಿರಿ' },
        'Election Management': { hi: 'चुनाव प्रबंधन', kn: 'ಚುನಾವಣೆ ನಿರ್ವಹಣೆ' },
        'User Management': { hi: 'उपयोगकर्ता प्रबंधन', kn: 'ಬಳಕೆದಾರರ ನಿರ್ವಹಣೆ' },
        'Support Queries': { hi: 'सहायता प्रश्न', kn: 'ಸಹಾಯ ಪ್ರಶ್ನೆಗಳು' },
        'Election Administration': { hi: 'चुनाव प्रशासन', kn: 'ಚುನಾವಣಾ ಆಡಳಿತ' },
        'Voter Portal': { hi: 'मतदाता पोर्टल', kn: 'ಮತದಾರರ ಪೋರ್ಟಲ್' },
        'Account Recovery': { hi: 'खाता पुनर्प्राप्ति', kn: 'ಖಾತೆ ಮರುಪಡೆಯುವಿಕೆ' },
        'Account Security': { hi: 'खाता सुरक्षा', kn: 'ಖಾತೆ ಭದ್ರತೆ' },
        'Agentic AI Pipeline': { hi: 'एजेंटिक AI पाइपलाइन', kn: 'ಏಜೆಂಟಿಕ್ AI ಪೈಪ್‌ಲೈನ್' },
        'Autonomous AI Pipeline': { hi: 'स्वायत्त AI पाइपलाइन', kn: 'ಸ್ವಯಂಚಾಲಿತ AI ಪೈಪ್‌ಲೈನ್' },
        'Cryptographic Audit Ledger': { hi: 'क्रिप्टोग्राफ़िक ऑडिट लेजर', kn: 'ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಆಡಿಟ್ ಲೆಡ್ಜರ್' },

        // Manage Elections / New Election / Edit Election
        'Manage Elections': { hi: 'चुनाव प्रबंधित करें', kn: 'ಚುನಾವಣೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ' },
        'Configure schedules, candidate associations, and monitor voting participation.': { hi: 'समय-सारणी, उम्मीदवार और मतदान भागीदारी प्रबंधित करें।', kn: 'ವೇಳಾಪಟ್ಟಿ, ಅಭ್ಯರ್ಥಿಗಳು ಮತ್ತು ಮತದಾನ ಭಾಗವಹಿಸುವಿಕೆಯನ್ನು ನಿರ್ವಹಿಸಿ.' },
        'Create Election': { hi: 'चुनाव बनाएं', kn: 'ಚುನಾವಣೆ ರಚಿಸಿ' },
        'Create New Election': { hi: 'नया चुनाव बनाएं', kn: 'ಹೊಸ ಚುನಾವಣೆ ರಚಿಸಿ' },
        'Configure parameters and schedule for a new democratic election cycle.': { hi: 'नए लोकतांत्रिक चुनाव चक्र के लिए विवरण और समय-सारणी तय करें।', kn: 'ಹೊಸ ಪ್ರಜಾಸತ್ತಾತ್ಮಕ ಚುನಾವಣಾ ಆವರ್ತಕ್ಕೆ ವಿವರಗಳು ಮತ್ತು ವೇಳಾಪಟ್ಟಿಯನ್ನು ಹೊಂದಿಸಿ.' },
        'Configured Elections': { hi: 'नियोजित चुनाव', kn: 'ನಿಗದಿತ ಚುನಾವಣೆಗಳು' },
        'All Elections': { hi: 'सभी चुनाव', kn: 'ಎಲ್ಲಾ ಚುನಾವಣೆಗಳು' },
        'Election Title': { hi: 'चुनाव शीर्षक', kn: 'ಚುನಾವಣೆಯ ಶೀರ್ಷಿಕೆ' },
        'Description': { hi: 'विवरण', kn: 'ವಿವರಣೆ' },
        'Description & Guidelines': { hi: 'विवरण और दिशानिर्देश', kn: 'ವಿವರಣೆ ಮತ್ತು ಮಾರ್ಗಸೂಚಿಗಳು' },
        'Start Date & Time': { hi: 'प्रारंभ दिनांक और समय', kn: 'ಪ್ರಾರಂಭದ ದಿನಾಂಕ ಮತ್ತು ಸಮಯ' },
        'End Date & Time': { hi: 'समाप्ति दिनांक और समय', kn: 'ಮುಕ್ತಾಯದ ದಿನಾಂಕ ಮತ್ತು ಸಮಯ' },
        'Active Status': { hi: 'सक्रिय स्थिति', kn: 'ಸಕ್ರಿಯ ಸ್ಥಿತಿ' },
        '— inactive elections cannot receive ballots': { hi: '— निष्क्रिय चुनाव में मत नहीं डाले जा सकते', kn: '— ನಿಷ್ಕ್ರಿಯ ಚುನಾವಣೆಗಳಲ್ಲಿ ಮತ ಚಲಾಯಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ' },
        'Update Election': { hi: 'चुनाव अपडेट करें', kn: 'ಚುನಾವಣೆ ನವೀಕರಿಸಿ' },
        'Edit Election': { hi: 'चुनाव संपादित करें', kn: 'ಚುನಾವಣೆ ಸಂಪಾದಿಸಿ' },
        'Edit': { hi: 'संपादित करें', kn: 'ಸಂಪಾದಿಸಿ' },
        'Cancel': { hi: 'रद्द करें', kn: 'ರದ್ದುಮಾಡಿ' },
        'Preview': { hi: 'पूर्वावलोकन', kn: 'ಪೂರ್ವವೀಕ್ಷಣೆ' },
        'Configure': { hi: 'कॉन्फ़िगर करें', kn: 'ಹೊಂದಿಸಿ' },
        'e.g. Municipal General Election 2026': { hi: 'उदा. नगर महासभा चुनाव 2026', kn: 'ಉದಾ. ಪುರಸಭೆ ಸಾರ್ವತ್ರಿಕ ಚುನಾವಣೆ 2026' },
        'Provide context, jurisdiction, and voting eligibility rules...': { hi: 'संदर्भ, क्षेत्राधिकार और पात्रता नियम लिखें...', kn: 'ಸಂದರ್ಭ, ವ್ಯಾಪ್ತಿ ಮತ್ತು ಅರ್ಹತಾ ನಿಯಮಗಳನ್ನು ನಮೂದಿಸಿ...' },
        'No elections configured. Click "+ Create Election" above to start.': { hi: 'कोई चुनाव सेट नहीं है। शुरू करने के लिए ऊपर "+ चुनाव बनाएं" क्लिक करें।', kn: 'ಯಾವುದೇ ಚುನಾವಣೆಗಳಿಲ್ಲ. ಪ್ರಾರಂಭಿಸಲು ಮೇಲಿನ "+ ಚುನಾವಣೆ ರಚಿಸಿ" ಕ್ಲಿಕ್ ಮಾಡಿ.' },
        'No elections currently configured.': { hi: 'वर्तमान में कोई चुनाव नियोजित नहीं है।', kn: 'ಪ್ರಸ್ತುತ ಯಾವುದೇ ಚುನಾವಣೆಗಳನ್ನು ನಿಗದಿಪಡಿಸಲಾಗಿಲ್ಲ.' },

        // Candidates & New Candidate
        'Manage Candidates': { hi: 'उम्मीदवार प्रबंधित करें', kn: 'ಅಭ್ಯರ್ಥಿಗಳನ್ನು ನಿರ್ವಹಿಸಿ' },
        'Add Candidate': { hi: 'उम्मीदवार जोड़ें', kn: 'ಅಭ್ಯರ್ಥಿ ಸೇರಿಸಿ' },
        'Registering candidate for': { hi: 'उम्मीदवार पंजीकरण:', kn: 'ಅಭ್ಯರ್ಥಿ ನೋಂದಣಿ:' },
        'Nominees for': { hi: 'नामांकित उम्मीदवार:', kn: 'ನಾಮನಿರ್ದೇಶಿತರು:' },
        'Candidate Full Name': { hi: 'उम्मीदवार का पूरा नाम', kn: 'ಅಭ್ಯರ್ಥಿಯ ಪೂರ್ಣ ಹೆಸರು' },
        'Political Party / Affiliation': { hi: 'राजनीतिक दल / संबद्धता', kn: 'ರಾಜಕೀಯ ಪಕ್ಷ / ಸಂಯೋಜನೆ' },
        'Biography & Platform': { hi: 'जीवनी और घोषणापत्र', kn: 'ಜೀವನಚರಿತ್ರೆ ಮತ್ತು ಪ್ರಣಾಳಿಕೆ' },
        'Candidate background and political manifesto summary...': { hi: 'उम्मीदवार की पृष्ठभूमि और मुख्य बिंदु...', kn: 'ಅಭ್ಯರ್ಥಿಯ ಹಿನ್ನೆಲೆ ಮತ್ತು ಪ್ರಣಾಳಿಕೆಯ ಸಾರಾಂಶ...' },
        'e.g. Independent, Green Alliance': { hi: 'उदा. स्वतंत्र, जन मंच', kn: 'ಉದಾ. ಸ್ವತಂತ್ರ, ಹಸಿರು ಮೈತ್ರಿ' },
        'Click to upload candidate headshot': { hi: 'उम्मीदवार की फोटो अपलोड करने के लिए क्लिक करें', kn: 'ಅಭ್ಯರ್ಥಿಯ ಭಾವಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ' },
        'No Candidates Added': { hi: 'कोई उम्मीदवार नहीं जोड़ा गया', kn: 'ಯಾವುದೇ ಅಭ್ಯರ್ಥಿಗಳನ್ನು ಸೇರಿಸಲಾಗಿಲ್ಲ' },
        'No Candidates Registered': { hi: 'कोई उम्मीदवार पंजीकृत नहीं', kn: 'ಯಾವುದೇ ಅಭ್ಯರ್ಥಿಗಳು ನೋಂದಾಯಿಸಲ್ಪಟ್ಟಿಲ್ಲ' },
        'Click "+ Add Candidate" above to register nominees for this election.': { hi: 'उम्मीदवार जोड़ने के लिए ऊपर "+ उम्मीदवार जोड़ें" पर क्लिक करें।', kn: 'ಅಭ್ಯರ್ಥಿಗಳನ್ನು ನೋಂದಾಯಿಸಲು ಮೇಲಿನ "+ ಅಭ್ಯರ್ಥಿ ಸೇರಿಸಿ" ಕ್ಲಿಕ್ ಮಾಡಿ.' },
        'Official candidate profiles have not yet been registered for this election.': { hi: 'इस चुनाव के लिए अभी तक आधिकारिक उम्मीदवार प्रोफ़ाइल पंजीकृत नहीं हुए हैं।', kn: 'ಈ ಚುನಾವಣೆಗೆ ಅಧಿಕೃತ ಅಭ್ಯರ್ಥಿ ವಿವರಗಳನ್ನು ಇನ್ನೂ ನೋಂದಾಯಿಸಲಾಗಿಲ್ಲ.' },
        'Approved': { hi: 'स्वीकृत', kn: 'ಅನುಮೋದಿಸಲಾಗಿದೆ' },
        'Verify': { hi: 'सत्यापित करें', kn: 'ಪರಿಶೀಲಿಸಿ' },
        'Photo': { hi: 'फोटो', kn: 'ಫೋಟೋ' },
        'Candidate': { hi: 'उम्मीदवार', kn: 'ಅಭ್ಯರ್ಥಿ' },
        'Party': { hi: 'दल', kn: 'ಪಕ್ಷ' },
        'Candidates': { hi: 'उम्मीदवार', kn: 'ಅಭ್ಯರ್ಥಿಗಳು' },

        // Manage Users
        'Manage Users': { hi: 'उपयोगकर्ता प्रबंधित करें', kn: 'ಬಳಕೆದಾರರನ್ನು ನಿರ್ವಹಿಸಿ' },
        'Enrolled Directory': { hi: 'नामांकित निर्देशिका', kn: 'ನೋಂದಾಯಿತ ಪಟ್ಟಿ' },
        'Biometric verification & National ID tracking': { hi: 'बायोमेट्रिक सत्यापन और राष्ट्रीय आईडी ट्रैकिंग', kn: 'ಬಯೋಮೆಟ್ರಿಕ್ ಪರಿಶೀಲನೆ ಮತ್ತು ರಾಷ್ಟ್ರೀಯ ಐಡಿ ಟ್ರ್ಯಾಕಿಂಗ್' },
        'Voter Roster': { hi: 'मतदाता सूची', kn: 'ಮತದಾರರ ಪಟ್ಟಿ' },
        'User': { hi: 'उपयोगकर्ता', kn: 'ಬಳಕೆದಾರ' },
        'Role': { hi: 'भूमिका', kn: 'ಪಾತ್ರ' },
        'Verification': { hi: 'सत्यापन', kn: 'ಪರಿಶೀಲನೆ' },
        'Joined': { hi: 'शामिल तिथि', kn: 'ಸೇರಿದ ದಿನಾಂಕ' },
        'Actions': { hi: 'कार्रवाई', kn: 'ಕ್ರಿಯೆಗಳು' },
        'Approve': { hi: 'स्वीकृत करें', kn: 'ಅನುಮೋದಿಸಿ' },
        'Unverify': { hi: 'असत्यापित करें', kn: 'ಪರಿಶೀಲನೆ ರದ್ದುಮಾಡಿ' },
        'Make Admin': { hi: 'एडमिन बनाएं', kn: 'ನಿರ್ವಾಹಕರನ್ನಾಗಿ ಮಾಡಿ' },
        'Revoke Admin': { hi: 'एडमिन हटाएं', kn: 'ನಿರ್ವಾಹಕ ಹಕ್ಕು ಹಿಂಪಡೆಯಿರಿ' },
        'Delete': { hi: 'हटाएं', kn: 'ಅಳಿಸಿ' },
        'Delete User': { hi: 'उपयोगकर्ता हटाएं', kn: 'ಬಳಕೆದಾರರನ್ನು ಅಳಿಸಿ' },
        '(you)': { hi: '(आप)', kn: '(ನೀವು)' },
        'Admin': { hi: 'एडमिन', kn: 'ನಿರ್ವಾಹಕ' },
        'Voter': { hi: 'मतदाता', kn: 'ಮತದಾರ' },
        'Verified': { hi: 'सत्यापित', kn: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ' },
        'Pending Review': { hi: 'समीक्षा लंबित', kn: 'ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ' },

        // Audit Ledger
        'Audit & Traceability Ledger': { hi: 'ऑडिट और ट्रेसबिलिटी लेजर', kn: 'ಆಡಿಟ್ ಮತ್ತು ಟ್ರೇಸಬಿಲಿಟಿ ಲೆಡ್ಜರ್' },
        'Immutable SHA-256 hash-chained event records for end-to-end election traceability and cryptographic certification.': { hi: 'संपूर्ण चुनाव पारदर्शिता और क्रिप्टोग्राफ़िक प्रमाणन के लिए अपरिवर्तनीय SHA-256 हैश-चेन रिकॉर्ड।', kn: 'ಸಂಪೂರ್ಣ ಚುನಾವಣಾ ಪಾರದರ್ಶಕತೆ ಮತ್ತು ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಪ್ರಮಾಣೀಕರಣಕ್ಕಾಗಿ ಬದಲಾಯಿಸಲಾಗದ SHA-256 ಹ್ಯಾಶ್-ಚೈನ್ ದಾಖಲೆಗಳು.' },
        'Verify Chain Integrity': { hi: 'चेन अखंडता सत्यापित करें', kn: 'ಚೈನ್ ಸಮಗ್ರತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ' },
        'Total Audited Events': { hi: 'कुल ऑडिटेड घटनाएं', kn: 'ಒಟ್ಟು ಆಡಿಟ್ ಆದ ಘಟನೆಗಳು' },
        'Ledger Integrity': { hi: 'लेजर अखंडता', kn: 'ಲೆಡ್ಜರ್ ಸಮಗ್ರತೆ' },
        'SHA-256 Validated': { hi: 'SHA-256 सत्यापित', kn: 'SHA-256 ಪರಿಶೀಲಿಸಲಾಗಿದೆ' },
        'Cryptographic Hash-Chain Verified': { hi: 'क्रिप्टोग्राफ़िक हैश-चेन सत्यापित', kn: 'ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಹ್ಯಾಶ್-ಚೈನ್ ಪರಿಶೀಲಿಸಲಾಗಿದೆ' },
        'Immutable Event Sequence': { hi: 'अपरिवर्तनीय घटना क्रम', kn: 'ಬದಲಾಯಿಸಲಾಗದ ಘಟನೆಗಳ ಸರಣಿ' },
        '(Latest 150 events)': { hi: '(नवीनतम 150 घटनाएं)', kn: '(ಇತ್ತೀಚಿನ 150 ಘಟನೆಗಳು)' },
        '# ID': { hi: '# आईडी', kn: '# ಐಡಿ' },
        'Timestamp (UTC)': { hi: 'समय (UTC)', kn: 'ಸಮಯ (UTC)' },
        'Actor': { hi: 'कर्ता', kn: 'ಕಾರ್ಯನಿರ್ವಾಹಕ' },
        'Action Event': { hi: 'कार्य घटना', kn: 'ಕ್ರಿಯೆ ಘಟನೆ' },
        'Entity': { hi: 'इकाई', kn: 'ಘಟಕ' },
        'Event Details': { hi: 'घटना विवरण', kn: 'ಘಟನೆಯ ವಿವರಗಳು' },
        'Hash Signature': { hi: 'हैश हस्ताक्षर', kn: 'ಹ್ಯಾಶ್ ಸಹಿ' },
        'IP Address': { hi: 'IP पता', kn: 'IP ವಿಳಾಸ' },
        'No audit events recorded yet.': { hi: 'अभी तक कोई ऑडिट घटना दर्ज नहीं हुई है।', kn: 'ಇನ್ನೂ ಯಾವುದೇ ಆಡಿಟ್ ಘಟನೆಗಳು ದಾಖಲಾಗಿಲ್ಲ.' },
        'System actions and cast ballots will automatically generate tamper-evident chained entries.': { hi: 'सिस्टम कार्य और डाले गए मत स्वचालित रूप से छेड़छाड़-रोधी श्रृंखला प्रविष्टियां बनाएंगे।', kn: 'ಸಿಸ್ಟಮ್ ಕ್ರಿಯೆಗಳು ಮತ್ತು ಚಲಾಯಿಸಿದ ಮತಗಳು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸುರಕ್ಷಿತ ಸರಣಿ ದಾಖಲೆಗಳನ್ನು ರಚಿಸುತ್ತವೆ.' },
        'Verification request failed.': { hi: 'सत्यापन अनुरोध विफल रहा।', kn: 'ಪರಿಶೀಲನಾ ವಿನಂತಿ ವಿಫಲವಾಗಿದೆ.' },

        // Queries
        'User Queries': { hi: 'उपयोगकर्ता प्रश्न', kn: 'ಬಳಕೆದಾರರ ಪ್ರಶ್ನೆಗಳು' },
        'Review and respond to voter inquiries and support requests': { hi: 'मतदाताओं की पूछताछ और सहायता अनुरोधों की समीक्षा व उत्तर दें', kn: 'ಮತದಾರರ ವಿಚಾರಣೆಗಳು ಮತ್ತು ಸಹಾಯ ವಿನಂತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಉತ್ತರಿಸಿ' },
        'Draft official administrator response...': { hi: 'आधिकारिक प्रशासक उत्तर लिखें...', kn: 'ಅಧಿಕೃತ ನಿರ್ವಾಹಕರ ಉತ್ತರವನ್ನು ಬರೆಯಿರಿ...' },
        'Send Response': { hi: 'उत्तर भेजें', kn: 'ಉತ್ತರ ಕಳುಹಿಸಿ' },
        'Official Response': { hi: 'आधिकारिक उत्तर', kn: 'ಅಧಿಕೃತ ಉತ್ತರ' },
        'No Queries Registered': { hi: 'कोई प्रश्न दर्ज नहीं', kn: 'ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳು ದಾಖಲಾಗಿಲ್ಲ' },
        'Queries submitted from the Voter Help Center will appear here for administrative triage.': { hi: 'मतदाता सहायता केंद्र से भेजे गए प्रश्न यहां दिखाई देंगे।', kn: 'ಮತದಾರರ ಸಹಾಯ ಕೇಂದ್ರದಿಂದ ಸಲ್ಲಿಸಿದ ಪ್ರಶ್ನೆಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.' },

        // Results Pages (Admin & Voter)
        'Election Results': { hi: 'चुनाव परिणाम', kn: 'ಚುನಾವಣಾ ಫಲಿತಾಂಶಗಳು' },
        'Official Results': { hi: 'आधिकारिक परिणाम', kn: 'ಅಧಿಕೃತ ಫಲಿತಾಂಶಗಳು' },
        'Certified Candidate Standings': { hi: 'प्रमाणित उम्मीदवार स्थिति', kn: 'ಪ್ರಮಾಣೀಕೃತ ಅಭ್ಯರ್ಥಿ ಶ್ರೇಣಿ' },
        'Tabulated tally of certified votes by candidate': { hi: 'उम्मीदवार अनुसार प्रमाणित मतों की तालिका', kn: 'ಅಭ್ಯರ್ಥಿವಾರು ಪ್ರಮಾಣೀಕೃತ ಮತಗಳ ಪಟ್ಟಿ' },
        'Tabulated tally of certified votes recorded per candidate': { hi: 'प्रति उम्मीदवार दर्ज प्रमाणित मतों का विवरण', kn: 'ಪ್ರತಿ ಅಭ್ಯರ್ಥಿಗೆ ದಾಖಲಾದ ಪ್ರಮಾಣೀಕೃತ ಮತಗಳ ಪಟ್ಟಿ' },
        'Candidate Performance Breakdown': { hi: 'उम्मीदवार प्रदर्शन विवरण', kn: 'ಅಭ್ಯರ್ಥಿಗಳ ಕಾರ್ಯಕ್ಷಮತೆ ವಿವರ' },
        'Download CSV': { hi: 'CSV डाउनलोड करें', kn: 'CSV ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ' },
        'Total Votes Cast': { hi: 'कुल डाले गए मत', kn: 'ಒಟ್ಟು ಚಲಾಯಿಸಿದ ಮತಗಳು' },
        'Total Ballots': { hi: 'कुल मतपत्र', kn: 'ಒಟ್ಟು ಮತಪತ್ರಗಳು' },
        'Total ballots cast:': { hi: 'कुल डाले गए मत:', kn: 'ಒಟ್ಟು ಚಲಾಯಿಸಿದ ಮತಗಳು:' },
        'Participation': { hi: 'भागीदारी', kn: 'ಭಾಗವಹಿಸುವಿಕೆ' },
        'Participation Rate': { hi: 'भागीदारी दर', kn: 'ಭಾಗವಹಿಸುವಿಕೆ ಪ್ರಮಾಣ' },
        'Leading': { hi: 'अग्रणी', kn: 'ಮುನ್ನಡೆ' },
        'Projected Winner': { hi: 'संभावित विजेता', kn: 'ನಿರೀಕ್ಷಿತ ವಿಜೇತ' },
        'Winner': { hi: 'विजेता', kn: 'ವಿಜೇತ' },
        'Rank': { hi: 'रैंक', kn: 'ಶ್ರೇಣಿ' },
        'Votes': { hi: 'मत', kn: 'ಮತಗಳು' },
        'Percentage': { hi: 'प्रतिशत', kn: 'ಶೇಕಡಾವಾರು' },
        'Certified Final': { hi: 'प्रमाणित अंतिम', kn: 'ಪ್ರಮಾಣೀಕೃತ ಅಂತಿಮ' },
        'Final Certified': { hi: 'अंतिम प्रमाणित', kn: 'ಅಂತಿಮ ಪ್ರಮಾಣೀಕೃತ' },
        'Active (Live Results)': { hi: 'सक्रिय (लाइव परिणाम)', kn: 'ಸಕ್ರಿಯ (ನೇರ ಫಲಿತಾಂಶಗಳು)' },
        'Concluded (Certified)': { hi: 'समाप्त (प्रमाणित)', kn: 'ಮುಕ್ತಾಯಗೊಂಡಿದೆ (ಪ್ರಮಾಣೀಕೃತ)' },
        'Election Period': { hi: 'चुनाव अवधि', kn: 'ಚುನಾವಣೆ ಅವಧಿ' },
        'Vote Security': { hi: 'मत सुरक्षा', kn: 'ಮತ ಭದ್ರತೆ' },
        'Ranked by Valid Ballots Cast': { hi: 'वैध मतों के आधार पर क्रमबद्ध', kn: 'ಮಾನ್ಯ ಮತಗಳ ಆಧಾರದ ಮೇಲೆ ಶ್ರೇಣೀಕೃತ' },
        'Verified Voter': { hi: 'सत्यापित मतदाता', kn: 'ಪರಿಶೀಲಿಸಿದ ಮತದಾರ' },
        'Ballot Encryption': { hi: 'मतपत्र एन्क्रिप्शन', kn: 'ಮತಪತ್ರ ಎನ್‌ಕ್ರಿಪ್ಶನ್' },
        'SHA-256 Validated': { hi: 'SHA-256 सत्यापित', kn: 'SHA-256 ಪರಿಶೀಲಿಸಲಾಗಿದೆ' },
        'No votes recorded yet for this election.': { hi: 'इस चुनाव के लिए अभी तक कोई मत दर्ज नहीं हुआ है।', kn: 'ಈ ಚುನಾವಣೆಗೆ ಇನ್ನೂ ಯಾವುದೇ ಮತಗಳು ದಾಖಲಾಗಿಲ್ಲ.' },
        'No Results Yet': { hi: 'अभी तक कोई परिणाम नहीं', kn: 'ಇನ್ನೂ ಯಾವುದೇ ಫಲಿತಾಂಶಗಳಿಲ್ಲ' },
        'Results will appear here once voting is underway.': { hi: 'मतदान शुरू होने के बाद परिणाम यहां दिखाई देंगे।', kn: 'ಮತದಾನ ಪ್ರಾರಂಭವಾದ ನಂತರ ಫಲಿತಾಂಶಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.' },
        'Certified by Smart-Elect Result & Reporting Autonomous Agent. Ballots verified against unique relational constraints and zero-tampering audit chains.': { hi: 'Smart-Elect परिणाम एवं रिपोर्टिंग एजेंट द्वारा प्रमाणित। अद्वितीय डेटाबेस बाधाओं और छेड़छाड़-रोधी ऑडिट चेन द्वारा सत्यापित।', kn: 'Smart-Elect ಫಲಿತಾಂಶ ಮತ್ತು ವರದಿ ಏಜೆಂಟ್‌ನಿಂದ ಪ್ರಮಾಣೀಕೃತವಾಗಿದೆ. ಅನನ್ಯ ನಿರ್ಬಂಧಗಳು ಮತ್ತು ತಿದ್ದುಪಡಿ-ನಿರೋಧಕ ಆಡಿಟ್ ಸರಣಿಯಿಂದ ಪರಿಶೀಲಿಸಲಾಗಿದೆ.' },
        'Results': { hi: 'परिणाम', kn: 'ಫಲಿತಾಂಶಗಳು' },
        'Election Results & Analytics': { hi: 'चुनाव परिणाम और विश्लेषण', kn: 'ಚುನಾವಣಾ ಫಲಿತಾಂಶಗಳು ಮತ್ತು ವಿಶ್ಲೇಷಣೆ' },
        'Explore interactive vote share pie charts, candidate bar graphs, and certified tallies.': { hi: 'इंटरैक्टिव मत हिस्सेदारी पाई चार्ट, उम्मीदवार बार ग्राफ और प्रमाणित मतगणना देखें।', kn: 'ಸಂವಾದಾತ್ಮಕ ಮತ ಹಂಚಿಕೆ ಪೈ ಚಾರ್ಟ್‌ಗಳು, ಅಭ್ಯರ್ಥಿ ಬಾರ್ ಗ್ರಾಫ್‌ಗಳು ಮತ್ತು ಪ್ರಮಾಣೀಕೃತ ಎಣಿಕೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ.' },
        'Select Concluded Election': { hi: 'संपन्न चुनाव चुनें', kn: 'ಮುಕ್ತಾಯಗೊಂಡ ಚುನಾವಣೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ' },
        'Winning Margin': { hi: 'जीत का अंतर', kn: 'ಗೆಲುವಿನ ಅಂತರ' },
        'Vote lead over next candidate': { hi: 'अगले उम्मीदवार से मतों की बढ़त', kn: 'ಮುಂದಿನ ಅಭ್ಯರ್ಥಿಗಿಂತ ಮತಗಳ ಮುನ್ನಡೆ' },
        'No Votes Yet': { hi: 'अभी कोई मत नहीं', kn: 'ಇನ್ನೂ ಮತಗಳಿಲ್ಲ' },
        'Awaiting ballots': { hi: 'मतपत्रों की प्रतीक्षा', kn: 'ಮತಪತ್ರಗಳ ನಿರೀಕ್ಷೆಯಲ್ಲಿದೆ' },
        'Vote Share Distribution': { hi: 'मत हिस्सेदारी वितरण', kn: 'ಮತ ಹಂಚಿಕೆ ವಿತರಣೆ' },
        'Candidate vote percentage share': { hi: 'उम्मीदवार के मत प्रतिशत की हिस्सेदारी', kn: 'ಅಭ್ಯರ್ಥಿಗಳ ಮತ ಶೇಕಡಾವಾರು ಹಂಚಿಕೆ' },
        'Pie': { hi: 'पाई', kn: 'ಪೈ' },
        'Doughnut': { hi: 'डोनट', kn: 'ಡೋನಟ್' },
        'Candidate Vote Comparison': { hi: 'उम्मीदवार मत तुलना', kn: 'ಅಭ್ಯರ್ಥಿ ಮತಗಳ ಹೋಲಿಕೆ' },
        'Vote count breakdown across candidates': { hi: 'उम्मीदवारों के बीच मत संख्या का विवरण', kn: 'ಅಭ್ಯರ್ಥಿಗಳ ನಡುವೆ ಮತಗಳ ಎಣಿಕೆ ವಿವರ' },
        'Vertical': { hi: 'ऊर्ध्वाधर', kn: 'ಲಂಬ' },
        'Horizontal': { hi: 'क्षैतिज', kn: 'ಅಡ್ಡ' },
        'No candidates registered for this election.': { hi: 'इस चुनाव के लिए कोई उम्मीदवार पंजीकृत नहीं है।', kn: 'ಈ ಚುನಾವಣೆಗೆ ಯಾವುದೇ ಅಭ್ಯರ್ಥಿಗಳು ನೋಂದಾಯಿಸಲ್ಪಟ್ಟಿಲ್ಲ.' },
        'No Concluded Elections Yet': { hi: 'अभी तक कोई संपन्न चुनाव नहीं है', kn: 'ಇನ್ನೂ ಯಾವುದೇ ಮುಕ್ತಾಯಗೊಂಡ ಚುನಾವಣೆಗಳಿಲ್ಲ' },
        'To protect ballot integrity, interactive pie charts, bar graphs, and certified vote tallies are published automatically once an election concludes.': { hi: 'मतपत्र की निष्पक्षता बनाए रखने के लिए, चुनाव समाप्त होते ही इंटरैक्टिव पाई चार्ट, बार ग्राफ और प्रमाणित मतगणना स्वतः प्रकाशित हो जाती है।', kn: 'ಮತಪತ್ರದ ಸಮಗ್ರತೆಯನ್ನು ಕಾಪಾಡಲು, ಚುನಾವಣೆ ಮುಕ್ತಾಯವಾದ ತಕ್ಷಣ ಸಂವಾದಾತ್ಮಕ ಪೈ ಚಾರ್ಟ್‌ಗಳು, ಬಾರ್ ಗ್ರಾಫ್‌ಗಳು ಮತ್ತು ಪ್ರಮಾಣೀಕೃತ ಎಣಿಕೆಗಳು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಪ್ರಕಟವಾಗುತ್ತವೆ.' },
        'UPCOMING': { hi: 'आगामी', kn: 'ಮುಂಬರುವ' },

        // AI Center
        '5 NODES ONLINE': { hi: '5 नोड्स ऑनलाइन', kn: '5 ನೋಡ್‌ಗಳು ಆನ್‌ಲೈನ್' },
        'Agentic AI for Automated Election Administration and Monitoring': { hi: 'स्वचालित चुनाव प्रशासन और निगरानी के लिए एजेंटिक AI', kn: 'ಸ್ವಯಂಚಾಲಿತ ಚುನಾವಣಾ ಆಡಳಿತ ಮತ್ತು ಮೇಲ್ವಿಚಾರಣೆಗಾಗಿ ಏಜೆಂಟಿಕ್ AI' },
        'Coordinated micro-agents continuously monitor turnout bursts, audit integrity anomalies, and generate certified executive reports.': { hi: 'समन्वित माइक्रो-एजेंट लगातार मतदान, अखंडता विसंगतियों की निगरानी करते हैं और प्रमाणित रिपोर्ट तैयार करते हैं।', kn: 'ಸಂಯೋಜಿತ ಮೈಕ್ರೋ-ಏಜೆಂಟ್‌ಗಳು ನಿರಂತರವಾಗಿ ಮತದಾನ, ಸಮಗ್ರತೆಯ ಅಸಂಗತತೆಗಳನ್ನು ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡುತ್ತವೆ ಮತ್ತು ಪ್ರಮಾಣೀಕೃತ ವರದಿಗಳನ್ನು ರಚಿಸುತ್ತವೆ.' },
        'Run Agent Scan': { hi: 'एजेंट स्कैन चलाएं', kn: 'ಏಜೆಂಟ್ ಸ್ಕ್ಯಾನ್ ನಡೆಸಿ' },
        'Rescan Anomaly Agent': { hi: 'विसंगति एजेंट पुनः स्कैन करें', kn: 'ಅಸಂಗತತೆ ಏಜೆಂಟ್ ಮರುಸ್ಕ್ಯಾನ್ ಮಾಡಿ' },
        'System Health': { hi: 'सिस्टम स्वास्थ्य', kn: 'ಸಿಸ್ಟಮ್ ಆರೋಗ್ಯ' },
        'Risk Level': { hi: 'जोखिम स्तर', kn: 'ಅಪಾಯದ ಮಟ್ಟ' },
        'Pending AI Alerts': { hi: 'लंबित AI अलर्ट', kn: 'ಬಾಕಿ ಇರುವ AI ಎಚ್ಚರಿಕೆಗಳು' },
        'Monitored Elections': { hi: 'निगरानी में चुनाव', kn: 'ಮೇಲ್ವಿಚಾರಣೆಯಲ್ಲಿರುವ ಚುನಾವಣೆಗಳು' },
        'Autonomous Agent Fleet': { hi: 'स्वायत्त एजेंट बेड़ा', kn: 'ಸ್ವಯಂಚಾಲಿತ ಏಜೆಂಟ್ ಸಮೂಹ' },
        'Autonomous synchronized micro-agent fleet with real-time telemetry': { hi: 'रीयल-टाइम टेलीमेट्री के साथ स्वायत्त सिंक्रनाइज़्ड माइक्रो-एजेंट बेड़ा', kn: 'ನೈಜ-ಸಮಯದ ಟೆಲಿಮೆಟ್ರಿಯೊಂದಿಗೆ ಸ್ವಯಂಚಾಲಿತ ಮೈಕ್ರೋ-ಏಜೆಂಟ್ ಸಮೂಹ' },
        'All micro-agents nominal': { hi: 'सभी माइक्रो-एजेंट सामान्य', kn: 'ಎಲ್ಲಾ ಮೈಕ್ರೋ-ಏಜೆಂಟ್‌ಗಳು ಸಾಮಾನ್ಯವಾಗಿವೆ' },
        'Decision Support': { hi: 'निर्णय सहायता', kn: 'ನಿರ್ಧಾರ ಬೆಂಬಲ' },
        'Human-in-the-Loop Active': { hi: 'मानव-समीक्षा सक्रिय', kn: 'ಮಾನವ-ಪರಿಶೀಲನೆ ಸಕ್ರಿಯ' },
        'Human-in-the-Loop Anomaly Gate': { hi: 'मानव-समीक्षा विसंगति गेट', kn: 'ಮಾನವ-ಪರಿಶೀಲನೆ ಅಸಂಗತತೆ ಗೇಟ್' },
        'Human-in-the-Loop Anomaly & Integrity Review Gate': { hi: 'मानव-समीक्षा विसंगति एवं अखंडता गेट', kn: 'ಮಾನವ-ಪರಿಶೀಲನೆ ಅಸಂಗತತೆ ಮತ್ತು ಸಮಗ್ರತೆ ಪರಿಶೀಲನಾ ಗೇಟ್' },
        'Administrative Copilot': { hi: 'प्रशासनिक कोपायलट', kn: 'ಆಡಳಿತಾತ್ಮಕ ಕೋಪೈಲಟ್' },
        'Administrative AI Copilot': { hi: 'प्रशासनिक AI कोपायलट', kn: 'ಆಡಳಿತಾತ್ಮಕ AI ಕೋಪೈಲಟ್' },
        'Smart-Elect Administrative Copilot': { hi: 'Smart-Elect प्रशासनिक कोपायलट', kn: 'Smart-Elect ಆಡಳಿತಾತ್ಮಕ ಕೋಪೈಲಟ್' },
        'Election Surveillance & Checklists': { hi: 'चुनाव निगरानी और चेकलिस्ट', kn: 'ಚುನಾವಣಾ ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ಪರಿಶೀಲನಾಪಟ್ಟಿ' },
        'Executive Election Reporting': { hi: 'कार्यकारी चुनाव रिपोर्टिंग', kn: 'ಕಾರ್ಯನಿರ್ವಾಹಕ ಚುನಾವಣಾ ವರದಿ' },
        'Autonomous Executive Election Reporting': { hi: 'स्वायत्त कार्यकारी चुनाव रिपोर्टिंग', kn: 'ಸ್ವಯಂಚಾಲಿತ ಕಾರ್ಯನಿರ್ವಾಹಕ ಚುನಾವಣಾ ವರದಿ' },
        'Continuous Election Surveillance': { hi: 'निरंतर चुनाव निगरानी', kn: 'ನಿರಂತರ ಚುನಾವಣಾ ಮೇಲ್ವಿಚಾರಣೆ' },
        'Administrative Pre-Flight Checklists': { hi: 'प्रशासनिक पूर्व-जांच सूची', kn: 'ಆಡಳಿತಾತ್ಮಕ ಪೂರ್ವ-ಪರಿಶೀಲನಾ ಪಟ್ಟಿ' },
        'Ask Copilot about elections, turnout, administrative procedures, checklists...': { hi: 'कोपायलट से चुनाव, मतदान, प्रक्रिया या चेकलिस्ट के बारे में पूछें...', kn: 'ಚುನಾವಣೆ, ಮತದಾನ, ಆಡಳಿತ ಪ್ರಕ್ರಿಯೆ ಅಥವಾ ಪರಿಶೀಲನಾಪಟ್ಟಿ ಬಗ್ಗೆ ಕೋಪೈಲಟ್ ಅನ್ನು ಕೇಳಿ...' },
        'Send': { hi: 'भेजें', kn: 'ಕಳುಹಿಸಿ' },
        '● Autonomous Decision-Support Engine': { hi: '● स्वायत्त निर्णय-सहायता इंजन', kn: '● ಸ್ವಯಂಚಾಲಿತ ನಿರ್ಧಾರ-ಬೆಂಬಲ ಎಂಜಿನ್' },
        'I am your': { hi: 'मैं आपका', kn: 'ನಾನು ನಿಮ್ಮ' },
        '. I provide real-time status debriefs, administrative pre-flight checklists, biometric verification assistance, and anomaly guidance. How may I assist your election operations today?': { hi: ' हूँ। मैं रीयल-टाइम स्थिति, पूर्व-जांच सूची, बायोमेट्रिक सहायता और विसंगति मार्गदर्शन प्रदान करता हूँ। आज मैं आपकी कैसे सहायता कर सकता हूँ?', kn: ' ಆಗಿದ್ದೇನೆ. ನಾನು ನೈಜ-ಸಮಯದ ಸ್ಥಿತಿ, ಪೂರ್ವ-ಪರಿಶೀಲನಾ ಪಟ್ಟಿ, ಬಯೋಮೆಟ್ರಿಕ್ ಸಹಾಯ ಮತ್ತು ಅಸಂಗತತೆ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತೇನೆ. ಇಂದು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?' },
        '🗳️ Election Status': { hi: '🗳️ चुनाव स्थिति', kn: '🗳️ ಚುನಾವಣಾ ಸ್ಥಿತಿ' },
        '📊 Voter Turnout': { hi: '📊 मतदान प्रतिशत', kn: '📊 ಮತದಾನ ಪ್ರಮಾಣ' },
        '👥 Pending Voters': { hi: '👥 लंबित मतदाता', kn: '👥 ಬಾಕಿ ಮತದಾರರು' },
        '📋 Pre-Flight Checklist': { hi: '📋 पूर्व-जांच सूची', kn: '📋 ಪೂರ್ವ-ಪರಿಶೀಲನಾ ಪಟ್ಟಿ' },
        '⚠️ Security Audit': { hi: '⚠️ सुरक्षा ऑडिट', kn: '⚠️ ಭದ್ರತಾ ಆಡಿಟ್' },
        'All Security & Integrity Gates Clear': { hi: 'सभी सुरक्षा और अखंडता गेट सुरक्षित', kn: 'ಎಲ್ಲಾ ಭದ್ರತೆ ಮತ್ತು ಸಮಗ್ರತೆ ಗೇಟ್‌ಗಳು ಸುರಕ್ಷಿತವಾಗಿವೆ' },
        'No temporal window violations, rapid ballot bursts, or biometric inconsistencies detected. All operations adhere to standard voting protocols.': { hi: 'कोई समय-सीमा उल्लंघन, अचानक मत वृद्धि या बायोमेट्रिक विसंगति नहीं मिली। सभी प्रक्रियाएं मानक प्रोटोकॉल के अनुरूप हैं।', kn: 'ಯಾವುದೇ ಸಮಯ ಮಿತಿ ಉಲ್ಲಂಘನೆ, ವೇಗದ ಮತ ಏರಿಳಿತ ಅಥವಾ ಬಯೋಮೆಟ್ರಿಕ್ ಅಸಂಗತತೆ ಕಂಡುಬಂದಿಲ್ಲ.' },
        'Authorize / Resolve': { hi: 'स्वीकृत / हल करें', kn: 'ಅನುಮೋದಿಸಿ / ಪರಿಹರಿಸಿ' },
        'Dismiss': { hi: 'खारिज करें', kn: 'ವಜಾಗೊಳಿಸಿ' },
        'Select Election Target': { hi: 'चुनाव चुनें', kn: 'ಚುನಾವಣೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ' },
        'Generate Certified Report': { hi: 'प्रमाणित रिपोर्ट बनाएं', kn: 'ಪ್ರಮಾಣೀಕೃತ ವರದಿ ರಚಿಸಿ' },
        'Copy Markdown': { hi: 'मार्कडाउन कॉपी करें', kn: 'ಮಾರ್ಕ್‌ಡೌನ್ ನಕಲಿಸಿ' },
        'Print / PDF': { hi: 'प्रिंट / PDF', kn: 'ಮುದ್ರಿಸಿ / PDF' },
        'Show Markdown Output': { hi: 'मार्कडाउन आउटपुट दिखाएं', kn: 'ಮಾರ್ಕ್‌ಡೌನ್ ಔಟ್‌ಪುಟ್ ತೋರಿಸಿ' },
        'Official Executive Report': { hi: 'आधिकारिक कार्यकारी रिपोर्ट', kn: 'ಅಧಿಕೃತ ಕಾರ್ಯನಿರ್ವಾಹಕ ವರದಿ' },
        'Cryptographically Certified Audit Document': { hi: 'क्रिप्टोग्राफ़िक रूप से प्रमाणित ऑडिट दस्तावेज़', kn: 'ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಆಗಿ ಪ್ರಮಾಣೀಕೃತ ಆಡಿಟ್ ದಾಖಲೆ' },
        'View Cryptographic Ledger →': { hi: 'क्रिप्टोग्राफ़िक लेजर देखें →', kn: 'ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಲೆಡ್ಜರ್ ವೀಕ್ಷಿಸಿ →' },
        'Evaluate real-time biometric liveness, turnout paces, and audit integrity rules': { hi: 'रीयल-टाइम बायोमेट्रिक लाइवनेस, मतदान गति और ऑडिट अखंडता नियमों का मूल्यांकन करें', kn: 'ನೈಜ-ಸಮಯದ ಬಯೋಮೆಟ್ರಿಕ್ ಲೈವ್‌ನೆಸ್, ಮತದಾನ ವೇಗ ಮತ್ತು ಆಡಿಟ್ ಸಮಗ್ರತೆಯನ್ನು ಮೌಲ್ಯಮಾಪನ ಮಾಡಿ' },
        'never executed autonomously': { hi: 'कभी भी स्वचालित रूप से लागू नहीं किए जाते', kn: 'ಎಂದಿಗೂ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಜಾರಿಗೊಳಿಸಲಾಗುವುದಿಲ್ಲ' },
        'Certified report copied to clipboard!': { hi: 'प्रमाणित रिपोर्ट क्लिपबोर्ड पर कॉपी की गई!', kn: 'ಪ್ರಮಾಣೀಕೃತ ವರದಿಯನ್ನು ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ನಕಲಿಸಲಾಗಿದೆ!' },

        // Voter Pages (Home, Elections Directory, Election Detail / Ballot, Profile, Help)
        'NIST AI 100-1 Compliant Voting Platform': { hi: 'NIST AI 100-1 अनुरूप मतदान मंच', kn: 'NIST AI 100-1 ಅನುಗುಣ ಮತದಾನ ವೇದಿಕೆ' },
        'Smart-Elect couples real-time facial recognition verification with immutable SHA-256 hash-chained ledgers and autonomous agentic monitoring.': { hi: 'Smart-Elect रीयल-टाइम फेस रिकग्निशन, अपरिवर्तनीय SHA-256 हैश-चेन लेजर और स्वायत्त एजेंटिक निगरानी को एक साथ लाता है।', kn: 'Smart-Elect ನೈಜ-ಸಮಯದ ಮುಖ ಗುರುತಿಸುವಿಕೆ, ಬದಲಾಯಿಸಲಾಗದ SHA-256 ಹ್ಯಾಶ್-ಚೈನ್ ಲೆಡ್ಜರ್ ಮತ್ತು ಸ್ವಯಂಚಾಲಿತ ಏಜೆಂಟಿಕ್ ಮೇಲ್ವಿಚಾರಣೆಯನ್ನು ಒಳಗೊಂಡಿದೆ.' },
        'Welcome, Administrator.': { hi: 'स्वागत है, प्रशासक।', kn: 'ಸ್ವಾಗತ, ನಿರ್ವಾಹಕರೇ.' },
        'Biometric Face Authentication': { hi: 'बायोमेट्रिक फेस प्रमाणीकरण', kn: 'ಬಯೋಮೆಟ್ರಿಕ್ ಮುಖ ದೃಢೀಕರಣ' },
        'Immutable SHA-256 Ledger': { hi: 'अपरिवर्तनीय SHA-256 लेजर', kn: 'ಬದಲಾಯಿಸಲಾಗದ SHA-256 ಲೆಡ್ಜರ್' },
        'Elections Directory': { hi: 'चुनाव निर्देशिका', kn: 'ಚುನಾವಣೆಗಳ ಪಟ್ಟಿ' },
        'Participate in verified democratic ballots and inspect historical certified election tallies.': { hi: 'सत्यापित लोकतांत्रिक मतदान में भाग लें और प्रमाणित चुनाव परिणाम देखें।', kn: 'ಪರಿಶೀಲಿಸಿದ ಪ್ರಜಾಸತ್ತಾತ್ಮಕ ಮತದಾನದಲ್ಲಿ ಭಾಗವಹಿಸಿ ಮತ್ತು ಪ್ರಮಾಣೀಕೃತ ಫಲಿತಾಂಶಗಳನ್ನು ವೀಕ್ಷಿಸಿ.' },
        'Live Ballots': { hi: 'लाइव मतपत्र', kn: 'ನೇರ ಮತಪತ್ರಗಳು' },
        'Currently open ballots accepting secure voter participation': { hi: 'वर्तमान में खुले सुरक्षित मतदान', kn: 'ಪ್ರಸ್ತುತ ತೆರೆದಿರುವ ಸುರಕ್ಷಿತ ಮತದಾನಗಳು' },
        'Ongoing ballots accepting verified voter participation': { hi: 'चल रहे सत्यापित मतदान', kn: 'ನಡೆಯುತ್ತಿರುವ ಪರಿಶೀಲಿಸಿದ ಮತದಾನಗಳು' },
        'Upcoming Elections': { hi: 'आगामी चुनाव', kn: 'ಮುಂಬರುವ ಚುನಾವಣೆಗಳು' },
        'Scheduled ballots opening soon': { hi: 'जल्द खुलने वाले निर्धारित मतदान', kn: 'ಶೀಘ್ರದಲ್ಲೇ ಪ್ರಾರಂಭವಾಗಲಿರುವ ನಿಗದಿತ ಮತದಾನಗಳು' },
        'Past Elections': { hi: 'पिछले चुनाव', kn: 'ಹಿಂದಿನ ಚುನಾವಣೆಗಳು' },
        'Concluded elections with immutable verified results': { hi: 'सत्यापित परिणामों के साथ समाप्त चुनाव', kn: 'ಪ್ರಮಾಣೀಕೃತ ಫಲಿತಾಂಶಗಳೊಂದಿಗೆ ಮುಕ್ತಾಯಗೊಂಡ ಚುನಾವಣೆಗಳು' },
        'No Active Elections': { hi: 'कोई सक्रिय चुनाव नहीं', kn: 'ಯಾವುದೇ ಸಕ್ರಿಯ ಚುನಾವಣೆಗಳಿಲ್ಲ' },
        'No past elections recorded yet.': { hi: 'अभी तक कोई पिछला चुनाव दर्ज नहीं हुआ है।', kn: 'ಇನ್ನೂ ಯಾವುದೇ ಹಿಂದಿನ ಚುನಾವಣೆಗಳು ದಾಖಲಾಗಿಲ್ಲ.' },
        'Check back later for scheduled future elections or review past tallies below.': { hi: 'आगामी चुनावों के लिए बाद में जांचें या नीचे पिछले परिणाम देखें।', kn: 'ಮುಂಬರುವ ಚುನಾವಣೆಗಳಿಗಾಗಿ ನಂತರ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಕೆಳಗಿನ ಹಿಂದಿನ ಫಲಿತಾಂಶಗಳನ್ನು ವೀಕ್ಷಿಸಿ.' },
        'View Certified Results': { hi: 'प्रमाणित परिणाम देखें', kn: 'ಪ್ರಮಾಣೀಕೃತ ಫಲಿತಾಂಶಗಳನ್ನು ವೀಕ್ಷಿಸಿ' },
        'View Details': { hi: 'विवरण देखें', kn: 'ವಿವರಗಳನ್ನು ವೀಕ್ಷಿಸಿ' },
        'View Results': { hi: 'परिणाम देखें', kn: 'ಫಲಿತಾಂಶಗಳನ್ನು ವೀಕ್ಷಿಸಿ' },
        'Live Ballot': { hi: 'लाइव मतपत्र', kn: 'ನೇರ ಮತಪತ್ರ' },
        'Official Ballot': { hi: 'आधिकारिक मतपत्र', kn: 'ಅಧಿಕೃತ ಮತಪತ್ರ' },
        'Review candidate credentials and cast your certified cryptographically signed ballot.': { hi: 'उम्मीदवारों का विवरण देखें और अपना प्रमाणित क्रिप्टोग्राफ़िक मत डालें।', kn: 'ಅಭ್ಯರ್ಥಿಗಳ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಪ್ರಮಾಣೀಕೃತ ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಮತವನ್ನು ಚಲಾಯಿಸಿ.' },
        'POLLS OPEN': { hi: 'मतदान प्रारंभ', kn: 'ಮತದಾನ ಪ್ರಾರಂಭ' },
        'POLLS CLOSE': { hi: 'मतदान समापन', kn: 'ಮತದಾನ ಮುಕ್ತಾಯ' },
        'CANDIDATES': { hi: 'उम्मीदवार', kn: 'ಅಭ್ಯರ್ಥಿಗಳು' },
        'Ballot Recorded': { hi: 'मतपत्र दर्ज', kn: 'ಮತಪತ್ರ ದಾಖಲಾಗಿದೆ' },
        'Your vote has been cryptographically signed and stored in the immutable audit ledger.': { hi: 'आपका मत क्रिप्टोग्राफ़िक रूप से हस्ताक्षरित कर अपरिवर्तनीय ऑडिट लेजर में सुरक्षित किया गया है।', kn: 'ನಿಮ್ಮ ಮತವನ್ನು ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಆಗಿ ಸಹಿ ಮಾಡಿ ಬದಲಾಯಿಸಲಾಗದ ಆಡಿಟ್ ಲೆಡ್ಜರ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ.' },
        'Your Vote': { hi: 'आपका मत', kn: 'ನಿಮ್ಮ ಮತ' },
        'You cast your ballot for this candidate': { hi: 'आपने इस उम्मीदवार को मत दिया है', kn: 'ನೀವು ಈ ಅಭ್ಯರ್ಥಿಗೆ ಮತ ಚಲಾಯಿಸಿದ್ದೀರಿ' },
        'Verification Required': { hi: 'सत्यापन आवश्यक', kn: 'ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ' },
        'Your voter profile is currently pending verification. Please contact system admin.': { hi: 'आपकी मतदाता प्रोफ़ाइल सत्यापन के लिए लंबित है। कृपया सिस्टम एडमिन से संपर्क करें।', kn: 'ನಿಮ್ಮ ಮತದಾರರ ಪ್ರೊಫೈಲ್ ಪರಿಶೀಲನೆಗಾಗಿ ಬಾಕಿ ಇದೆ. ದಯವಿಟ್ಟು ಸಿಸ್ಟಮ್ ನಿರ್ವಾಹಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.' },
        'Eligible to Vote': { hi: 'मतदान के लिए पात्र', kn: 'ಮತದಾನಕ್ಕೆ ಅರ್ಹ' },
        'Your voter ID is verified. Select your preferred candidate below to cast your ballot.': { hi: 'आपकी मतदाता आईडी सत्यापित है। मतदान के लिए नीचे अपना पसंदीदा उम्मीदवार चुनें।', kn: 'ನಿಮ್ಮ ಮತದಾರರ ಗುರುತು ಪರಿಶೀಲಿಸಲಾಗಿದೆ. ಮತ ಚಲಾಯಿಸಲು ಕೆಳಗೆ ನಿಮ್ಮ ನೆಚ್ಚಿನ ಅಭ್ಯರ್ಥಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.' },
        'Voting Concluded': { hi: 'मतदान समाप्त', kn: 'ಮತದಾನ ಮುಕ್ತಾಯ' },
        'Voting Not Started': { hi: 'मतदान शुरू नहीं हुआ', kn: 'ಮತದಾನ ಪ್ರಾರಂಭವಾಗಿಲ್ಲ' },
        'Cast Ballot': { hi: 'मत डालें', kn: 'ಮತ ಚಲಾಯಿಸಿ' },
        'Ballot Already Submitted': { hi: 'मत पहले ही डाला जा चुका है', kn: 'ಮತವನ್ನು ಈಗಾಗಲೇ ಸಲ್ಲಿಸಲಾಗಿದೆ' },
        'Voting Not Open': { hi: 'मतदान खुला नहीं है', kn: 'ಮತದಾನ ತೆರೆದಿಲ್ಲ' },
        'Voted': { hi: 'मत दिया', kn: 'ಮತ ಚಲಾಯಿಸಲಾಗಿದೆ' },
        'Scheduled': { hi: 'निर्धारित', kn: 'ನಿಗದಿತ' },
        'Archived': { hi: 'संग्रहीत', kn: 'ಸಂಗ್ರಹಿಸಲಾಗಿದೆ' },

        // Voter Profile
        'My Profile': { hi: 'मेरी प्रोफ़ाइल', kn: 'ನನ್ನ ಪ್ರೊಫೈಲ್' },
        'Identity details, verification status, and biometric Face ID': { hi: 'पहचान विवरण, सत्यापन स्थिति और बायोमेट्रिक फेस आईडी', kn: 'ಗುರುತಿನ ವಿವರಗಳು, ಪರಿಶೀಲನೆ ಸ್ಥಿತಿ ಮತ್ತು ಬಯೋಮೆಟ್ರಿಕ್ ಫೇಸ್ ಐಡಿ' },
        'Full Legal Name': { hi: 'पूरा कानूनी नाम', kn: 'ಪೂರ್ಣ ಕಾನೂನು ಹೆಸರು' },
        'Registered Email': { hi: 'पंजीकृत ईमेल', kn: 'ನೋಂದಾಯಿತ ಇಮೇಲ್' },
        'National ID Document': { hi: 'राष्ट्रीय पहचान दस्तावेज़', kn: 'ರಾಷ್ಟ್ರೀಯ ಗುರುತಿನ ದಾಖಲೆ' },
        'Biometric Encoding': { hi: 'बायोमेट्रिक एन्कोडिंग', kn: 'ಬಯೋಮೆಟ್ರಿಕ್ ಎನ್‌ಕೋಡಿಂಗ್' },
        'Active with anti-spoofing enabled': { hi: 'एंटी-स्पूफ़िंग सक्षम के साथ सक्रिय', kn: 'ಆಂಟಿ-ಸ್ಪೂಫಿಂಗ್ ಸಕ್ರಿಯದೊಂದಿಗೆ ಚಾಲನೆಯಲ್ಲಿದೆ' },
        '128-d Vector Enrolled': { hi: '128-d वेक्टर नामांकित', kn: '128-d ವೆಕ್ಟರ್ ನೋಂದಾಯಿತ' },
        'Enrollment Pending': { hi: 'नामांकन लंबित', kn: 'ನೋಂದಣಿ ಬಾಕಿ ಇದೆ' },

        // Help Center
        'Help & Knowledge Base': { hi: 'सहायता और ज्ञान केंद्र', kn: 'ಸಹಾಯ ಮತ್ತು ಜ್ಞಾನ ಕೇಂದ್ರ' },
        'Help Center': { hi: 'सहायता केंद्र', kn: 'ಸಹಾಯ ಕೇಂದ್ರ' },
        'Find answers to common questions about using Smart-Elect': { hi: 'Smart-Elect उपयोग से जुड़े सामान्य प्रश्नों के उत्तर खोजें', kn: 'Smart-Elect ಬಳಸುವ ಕುರಿತು ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಗಳನ್ನು ಪಡೆಯಿರಿ' },
        'How to Vote': { hi: 'मतदान कैसे करें', kn: 'ಮತ ಚಲಾಯಿಸುವುದು ಹೇಗೆ' },
        'Open an active election, select your candidate, and confirm your vote.': { hi: 'सक्रिय चुनाव खोलें, अपना उम्मीदवार चुनें और अपना मत पुष्टि करें।', kn: 'ಸಕ್ರಿಯ ಚುನಾವಣೆಯನ್ನು ತೆರೆಯಿರಿ, ನಿಮ್ಮ ಅಭ್ಯರ್ಥಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ನಿಮ್ಮ ಮತವನ್ನು ದೃಢೀಕರಿಸಿ.' },
        'Your face encoding is encrypted and stored safely for zero-spoof voting.': { hi: 'ज़ीरो-स्पूफ़ मतदान के लिए आपका फेस एन्कोडिंग एन्क्रिप्टेड और सुरक्षित रूप से संग्रहीत है।', kn: 'ಸುರಕ್ಷಿತ ಮತದಾನಕ್ಕಾಗಿ ನಿಮ್ಮ ಮುಖದ ಎನ್‌ಕೋಡಿಂಗ್ ಅನ್ನು ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿ ಸುರಕ್ಷಿತವಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ.' },
        'Your vote is recorded securely in the SHA-256 ledger only once per voter.': { hi: 'प्रति मतदाता केवल एक बार SHA-256 लेजर में आपका मत सुरक्षित रूप से दर्ज होता है।', kn: 'ಪ್ರತಿ ಮತದಾರರಿಗೆ ಒಮ್ಮೆ ಮಾತ್ರ ನಿಮ್ಮ ಮತವು SHA-256 ಲೆಡ್ಜರ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ದಾಖಲಾಗುತ್ತದೆ.' },
        'Use a unique password and never share your voter credentials with anyone.': { hi: 'अद्वितीय पासवर्ड उपयोग करें और अपने लॉगिन विवरण किसी के साथ साझा न करें।', kn: 'ವಿಶಿಷ್ಟ ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಿ ಮತ್ತು ನಿಮ್ಮ ಮತದಾರರ ವಿವರಗಳನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.' },
        'Password Safety': { hi: 'पासवर्ड सुरक्षा', kn: 'ಪಾಸ್‌ವರ್ಡ್ ಸುರಕ್ಷತೆ' },
        'Voting Guide': { hi: 'मतदान मार्गदर्शिका', kn: 'ಮತದಾನ ಮಾರ್ಗದರ್ಶಿ' },
        'Submit a Query': { hi: 'प्रश्न भेजें', kn: 'ಪ್ರಶ್ನೆ ಸಲ್ಲಿಸಿ' },
        'Submit Query': { hi: 'प्रश्न सबमिट करें', kn: 'ಪ್ರಶ್ನೆ ಸಲ್ಲಿಸಿ' },
        'Your Question or Issue': { hi: 'आपका प्रश्न या समस्या', kn: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಅಥವಾ ಸಮಸ್ಯೆ' },
        'Describe your issue or query for the admin support team...': { hi: 'एडमिन सहायता टीम के लिए अपनी समस्या या प्रश्न लिखें...', kn: 'ನಿರ್ವಾಹಕ ಸಹಾಯ ತಂಡಕ್ಕಾಗಿ ನಿಮ್ಮ ಸಮಸ್ಯೆ ಅಥವಾ ಪ್ರಶ್ನೆಯನ್ನು ವಿವರಿಸಿ...' },

        // Auth & Error Pages
        'Welcome back': { hi: 'वापसी पर स्वागत है', kn: 'ಮರಳಿ ಸ್ವಾಗತ' },
        'Sign in to your Smart-Elect account': { hi: 'अपने Smart-Elect खाते में साइन इन करें', kn: 'ನಿಮ್ಮ Smart-Elect ಖಾತೆಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ' },
        'Email address': { hi: 'ईमेल पता', kn: 'ಇಮೇಲ್ ವಿಳಾಸ' },
        'Password': { hi: 'पासवर्ड', kn: 'ಪಾಸ್‌ವರ್ಡ್' },
        'Confirm Password': { hi: 'पासवर्ड की पुष्टि करें', kn: 'ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ' },
        'New Password': { hi: 'नया पासवर्ड', kn: 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್' },
        'Confirm New Password': { hi: 'नए पासवर्ड की पुष्टि करें', kn: 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ' },
        'Enter new password': { hi: 'नया पासवर्ड दर्ज करें', kn: 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ' },
        'Repeat new password': { hi: 'नया पासवर्ड दोबारा लिखें', kn: 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಮತ್ತೆ ನಮೂದಿಸಿ' },
        'Show / Hide Password': { hi: 'पासवर्ड दिखाएं / छिपाएं', kn: 'ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸಿ / ಮರೆಮಾಡಿ' },
        'Show password': { hi: 'पासवर्ड दिखाएं', kn: 'ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸಿ' },
        'Hide password': { hi: 'पासवर्ड छिपाएं', kn: 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆಮಾಡಿ' },
        'Biometric Face Verification': { hi: 'बायोमेट्रिक फेस सत्यापन', kn: 'ಬಯೋಮೆಟ್ರಿಕ್ ಮುಖ ಪರಿಶೀಲನೆ' },
        'Biometric Face Enrollment': { hi: 'बायोमेट्रिक फेस नामांकन', kn: 'ಬಯೋಮೆಟ್ರಿಕ್ ಮುಖ ನೋಂದಣಿ' },
        'Biometric Re-enrollment': { hi: 'बायोमेट्रिक पुनः नामांकन', kn: 'ಬಯೋಮೆಟ್ರಿಕ್ ಮರು-ನೋಂದಣಿ' },
        'Accounts with enrolled Face ID must capture a live face snapshot via camera to sign in.': { hi: 'नामांकित फेस आईडी वाले खातों को साइन इन करने के लिए कैमरे से लाइव फेस कैप्चर करना आवश्यक है।', kn: 'ನೋಂದಾಯಿತ ಫೇಸ್ ಐಡಿ ಹೊಂದಿರುವ ಖಾತೆಗಳು ಸೈನ್ ಇನ್ ಆಗಲು ಕ್ಯಾಮೆರಾದ ಮೂಲಕ ನೇರ ಮುಖದ ಚಿತ್ರವನ್ನು ಸೆರೆಹಿಡಿಯಬೇಕು.' },
        '• Position face in a well-lit environment': { hi: '• चेहरे को अच्छी रोशनी में रखें', kn: '• ಮುಖವನ್ನು ಉತ್ತಮ ಬೆಳಕಿರುವ ಸ್ಥಳದಲ್ಲಿ ಇರಿಸಿ' },
        '• Look directly at the camera sensor': { hi: '• सीधे कैमरा सेंसर की ओर देखें', kn: '• ನೇರವಾಗಿ ಕ್ಯಾಮೆರಾ ಸೆನ್ಸಾರ್ ಕಡೆಗೆ ನೋಡಿ' },
        'Capture an updated facial embedding via webcam.': { hi: 'वेबकैम से अपडेटेड फेस इमेज कैप्चर करें।', kn: 'ವೆಬ್‌ಕ್ಯಾಮ್ ಮೂಲಕ ನವೀಕರಿಸಿದ ಮುಖದ ಚಿತ್ರವನ್ನು ಸೆರೆಹಿಡಿಯಿರಿ.' },
        'Waiting for face detection...': { hi: 'चेहरे की पहचान की प्रतीक्षा...', kn: 'ಮುಖದ ಪತ್ತೆಗಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ...' },
        'Start Camera': { hi: 'कैमरा शुरू करें', kn: 'ಕ್ಯಾಮೆರಾ ಪ್ರಾರಂಭಿಸಿ' },
        'Capture Photo': { hi: 'फोटो कैप्चर करें', kn: 'ಫೋಟೋ ಸೆರೆಹಿಡಿಯಿರಿ' },
        'Retake Photo': { hi: 'दोबारा फोटो लें', kn: 'ಮತ್ತೆ ಫೋಟೋ ತೆಗೆಯಿರಿ' },
        'Forgot your password?': { hi: 'पासवर्ड भूल गए?', kn: 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರುವಿರಾ?' },
        'Forgot password?': { hi: 'पासवर्ड भूल गए?', kn: 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರುವಿರಾ?' },
        'Restore face': { hi: 'चेहरा पुनर्स्थापित करें', kn: 'ಮುಖ ಮರುಸ್ಥಾಪಿಸಿ' },
        'Restore Face Encoding': { hi: 'फेस एन्कोडिंग पुनर्स्थापित करें', kn: 'ಮುಖದ ಎನ್‌ಕೋಡಿಂಗ್ ಮರುಸ್ಥಾಪಿಸಿ' },
        'Re-register biometric facial features for your voter profile': { hi: 'अपनी मतदाता प्रोफ़ाइल के लिए बायोमेट्रिक चेहरा पुनः दर्ज करें', kn: 'ನಿಮ್ಮ ಮತದಾರರ ಪ್ರೊಫೈಲ್‌ಗಾಗಿ ಬಯೋಮೆಟ್ರಿಕ್ ಮುಖವನ್ನು ಮರು-ನೋಂದಾಯಿಸಿ' },
        'Sign In': { hi: 'साइन इन करें', kn: 'ಸೈನ್ ಇನ್' },
        "Don't have an account?": { hi: 'खाता नहीं है?', kn: 'ಖಾತೆ ಇಲ್ಲವೇ?' },
        'Create New Account': { hi: 'नया खाता बनाएं', kn: 'ಹೊಸ ಖಾತೆ ರಚಿಸಿ' },
        'Create your account': { hi: 'अपना खाता बनाएं', kn: 'ನಿಮ್ಮ ಖಾತೆಯನ್ನು ರಚಿಸಿ' },
        'Join Smart-Elect verified voter directory today': { hi: 'आज ही Smart-Elect सत्यापित मतदाता निर्देशिका से जुड़ें', kn: 'ಇಂದೇ Smart-Elect ಪರಿಶೀಲಿಸಿದ ಮತದಾರರ ಪಟ್ಟಿಗೆ ಸೇರಿ' },
        'First Name': { hi: 'पहला नाम', kn: 'ಮೊದಲ ಹೆಸರು' },
        'Last Name': { hi: 'अंतिम नाम', kn: 'ಕೊನೆಯ ಹೆಸರು' },
        '(optional)': { hi: '(वैकल्पिक)', kn: '(ಐಚ್ಛಿಕ)' },
        'I agree to the democratic voting terms and privacy guidelines': { hi: 'मैं लोकतांत्रिक मतदान नियमों और गोपनीयता दिशानिर्देशों से सहमत हूं', kn: 'ಪ್ರಜಾಸತ್ತಾತ್ಮಕ ಮತದಾನ ನಿಯಮಗಳು ಮತ್ತು ಗೌಪ್ಯತೆ ಮಾರ್ಗಸೂಚಿಗಳಿಗೆ ನಾನು ಒಪ್ಪುತ್ತೇನೆ' },
        'Complete Registration': { hi: 'पंजीकरण पूरा करें', kn: 'ನೋಂದಣಿ ಪೂರ್ಣಗೊಳಿಸಿ' },
        'Already registered?': { hi: 'पहले से पंजीकृत हैं?', kn: 'ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಿದ್ದೀರಾ?' },
        'Sign In to Existing Account': { hi: 'मौजूदा खाते में साइन इन करें', kn: 'ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಖಾತೆಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ' },
        'Reset Password': { hi: 'पासवर्ड रीसेट करें', kn: 'ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ' },
        'Choose a new password for your account': { hi: 'अपने खाते के लिए नया पासवर्ड चुनें', kn: 'ನಿಮ್ಮ ಖಾತೆಗೆ ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ' },
        'Send Reset Link': { hi: 'रीसेट लिंक भेजें', kn: 'ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಕಳುಹಿಸಿ' },
        "Enter your registered email and we'll send you a recovery link": { hi: 'अपना पंजीकृत ईमेल दर्ज करें और हम आपको रिकवरी लिंक भेजेंगे', kn: 'ನಿಮ್ಮ ನೋಂದಾಯಿತ ಇಮೇಲ್ ನಮೂದಿಸಿ, ನಾವು ಮರುಪಡೆಯುವಿಕೆ ಲಿಂಕ್ ಕಳುಹಿಸುತ್ತೇವೆ' },
        'Page Not Found': { hi: 'पृष्ठ नहीं मिला', kn: 'ಪುಟ ಕಂಡುಬಂದಿಲ್ಲ' },
        'The resource you requested could not be located in the Smart-Elect routing directory.': { hi: 'आपके द्वारा अनुरोधित संसाधन Smart-Elect रूटिंग निर्देशिका में नहीं मिला।', kn: 'ನೀವು ವಿನಂತಿಸಿದ ಪುಟವು Smart-Elect ಮಾರ್ಗ ಪಟ್ಟಿಯಲ್ಲಿ ಕಂಡುಬಂದಿಲ್ಲ.' },
        'Internal Server Error': { hi: 'आंतरिक सर्वर त्रुटि', kn: 'ಆಂತರಿಕ ಸರ್ವರ್ ದೋಷ' },
        'An unexpected exception occurred during request execution. The anomaly has been captured in audit telemetry.': { hi: 'अनुरोध निष्पादन के दौरान एक अप्रत्याशित त्रुटि हुई। यह घटना ऑडिट लॉग में दर्ज की गई है।', kn: 'ವಿನಂತಿಯನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುವಾಗ ಅನಿರೀಕ್ಷಿತ ದೋಷ ಸಂಭವಿಸಿದೆ. ಈ ಘಟನೆಯನ್ನು ಆಡಿಟ್ ದಾಖಲೆಯಲ್ಲಿ ನಮೂದಿಸಲಾಗಿದೆ.' },
        'Cryptographic Audit Ledger active': { hi: 'क्रिप्टोग्राफ़िक ऑडिट लेजर सक्रिय', kn: 'ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಆಡಿಟ್ ಲೆಡ್ಜರ್ ಸಕ್ರಿಯವಾಗಿದೆ' },
        'System Health': { hi: 'सिस्टम स्वास्थ्य', kn: 'ಸಿಸ್ಟಮ್ ಆರೋಗ್ಯ' },
        'Camera active. Look at the camera and click Capture Photo.': { hi: 'कैमरा सक्रिय है। कैमरे की ओर देखें और फोटो कैप्चर करें क्लिक करें।', kn: 'ಕ್ಯಾಮೆರಾ ಸಕ್ರಿಯವಾಗಿದೆ. ಕ್ಯಾಮೆರಾ ಕಡೆ ನೋಡಿ ಫೋಟೋ ಸೆರೆಹಿಡಿಯಿರಿ ಕ್ಲಿಕ್ ಮಾಡಿ.' },
        'Verifying face image...': { hi: 'चेहरे की छवि सत्यापित हो रही है...', kn: 'ಮುಖದ ಚಿತ್ರವನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...' },
        'Face aligned! Click Capture Photo.': { hi: 'चेहरा संरेखित है! फोटो कैप्चर करें क्लिक करें।', kn: 'ಮುಖ ಸರಿಯಾಗಿದೆ! ಫೋಟೋ ಸೆರೆಹಿಡಿಯಿರಿ ಕ್ಲಿಕ್ ಮಾಡಿ.' },
        'Position your face clearly in the camera...': { hi: 'अपना चेहरा कैमरे के सामने स्पष्ट रखें...', kn: 'ನಿಮ್ಮ ಮುಖವನ್ನು ಕ್ಯಾಮೆರಾದಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಇರಿಸಿ...' },

        // Remaining AI Center, Audit, Election Detail, Help, Index, Profile, Results & Flash Messages
        'LEDGER': { hi: 'लेजर', kn: 'ಲೆಡ್ಜರ್' },
        'LIVE': { hi: 'लाइव', kn: 'ಲೈವ್' },
        'Enter ↵': { hi: 'एंटर ↵', kn: 'ಎಂಟರ್ ↵' },
        'Autonomous monitoring, biometric liveness verification, fraud anomaly heuristics, and certified reporting.': { hi: 'स्वायत्त निगरानी, बायोमेट्रिक लाइवनेस सत्यापन, धोखाधड़ी पहचान और प्रमाणित रिपोर्टिंग।', kn: 'ಸ್ವಯಂಚಾಲಿತ ಮೇಲ್ವಿಚಾರಣೆ, ಬಯೋಮೆಟ್ರಿಕ್ ಲೈವ್‌ನೆಸ್ ಪರಿಶೀಲನೆ, ವಂಚನೆ ಪತ್ತೆ ಮತ್ತು ಪ್ರಮಾಣೀಕೃತ ವರದಿ.' },
        'Evaluated by Anomaly Agent': { hi: 'विसंगति एजेंट द्वारा मूल्यांकित', kn: 'ಅಸಂಗತತೆ ಏಜೆಂಟ್‌ನಿಂದ ಮೌಲ್ಯಮಾಪನ ಮಾಡಲಾಗಿದೆ' },
        'Verified Voters': { hi: 'सत्यापित मतदाता', kn: 'ಪರಿಶೀಲಿಸಿದ ಮತದಾರರು' },
        '100% Voters Verified': { hi: '100% मतदाता सत्यापित', kn: '100% ಮತದಾರರು ಪರಿಶೀಲಿಸಲಾಗಿದೆ' },
        'Telemetry Sync:': { hi: 'टेलीमेट्री सिंक:', kn: 'ಟೆಲಿಮೆಟ್ರಿ ಸಿಂಕ್:' },
        'Administrative Action Shortcuts': { hi: 'प्रशासनिक त्वरित कार्य', kn: 'ಆಡಳಿತಾತ್ಮಕ ತ್ವರಿತ ಕ್ರಿಯೆಗಳು' },
        'Verify Voter Registrations': { hi: 'मतदाता पंजीकरण सत्यापित करें', kn: 'ಮತದಾರರ ನೋಂದಣಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ' },
        'NIST AI Risk Management Framework': { hi: 'NIST AI जोखिम प्रबंधन ढांचा', kn: 'NIST AI ಅಪಾಯ ನಿರ್ವಹಣಾ ಚೌಕಟ್ಟು' },
        'In accordance with NIST AI 100-1 election security guidelines, consequential election decisions (such as candidate disqualification or vote invalidation) are': { hi: 'NIST AI 100-1 चुनाव सुरक्षा दिशानिर्देशों के अनुसार, महत्वपूर्ण चुनावी निर्णय (जैसे उम्मीदवार अयोग्यता या मत अमान्यकरण)', kn: 'NIST AI 100-1 ಚುನಾವಣಾ ಭದ್ರತಾ ಮಾರ್ಗಸೂಚಿಗಳ ಪ್ರಕಾರ, ಪ್ರಮುಖ ಚುನಾವಣಾ ನಿರ್ಧಾರಗಳನ್ನು (ಅಭ್ಯರ್ಥಿ ಅನರ್ಹತೆ ಅಥವಾ ಮತ ರದ್ದತಿ ಮುಂತಾದವು)' },
        '. The AI Copilot advises and flags; human administrators verify and authorize.': { hi: '। AI कोपायलट सलाह और संकेत देता है; मानव प्रशासक सत्यापित और अधिकृत करते हैं।', kn: '. AI ಕೋಪೈಲಟ್ ಸಲಹೆ ನೀಡುತ್ತದೆ ಮತ್ತು ಗುರುತಿಸುತ್ತದೆ; ಮಾನವ ನಿರ್ವಾಹಕರು ಪರಿಶೀಲಿಸಿ ಅನುಮೋದಿಸುತ್ತಾರೆ.' },
        'Continuous inspection of voting velocity surges, out-of-window temporal violations, and voter authentication anomalies.': { hi: 'मतदान गति वृद्धि, समय-सीमा उल्लंघन और मतदाता प्रमाणीकरण विसंगतियों का निरंतर निरीक्षण।', kn: 'ಮತದಾನ ವೇಗ ಏರಿಳಿತ, ಸಮಯ ಮಿತಿ ಉಲ್ಲಂಘನೆ ಮತ್ತು ಮತದಾರರ ದೃಢೀಕರಣ ಅಸಂಗತತೆಗಳ ನಿರಂತರ ಪರಿಶೀಲನೆ.' },
        'Compile certified executive summaries, calculate margins of victory, audit ballot encryption compliance, and seal reports.': { hi: 'प्रमाणित सारांश तैयार करें, जीत का अंतर गणना करें, मतपत्र एन्क्रिप्शन जांचें और रिपोर्ट सील करें।', kn: 'ಪ್ರಮಾಣೀಕೃತ ಸಾರಾಂಶಗಳನ್ನು ರಚಿಸಿ, ಗೆಲುವಿನ ಅಂತರವನ್ನು ಲೆಕ್ಕಹಾಕಿ, ಮತಪತ್ರ ಎನ್‌ಕ್ರಿಪ್ಶನ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತು ವರದಿಗಳನ್ನು ದೃಢೀಕರಿಸಿ.' },
        'Reference: --': { hi: 'संदर्भ: --', kn: 'ಉಲ್ಲೇಖ: --' },
        'Voter Turnout': { hi: 'मतदान प्रतिशत', kn: 'ಮತದಾನ ಪ್ರಮಾಣ' },
        'None': { hi: 'कोई नहीं', kn: 'ಯಾವುದೂ ಇಲ್ಲ' },
        'Margin: --': { hi: 'अंतर: --', kn: 'ಅಂತರ: --' },
        'AES/Fernet Payload': { hi: 'AES/फर्नेट पेलोड', kn: 'AES/ಫರ್ನೆಟ್ ಪೇಲೋಡ್' },
        '1. Candidate Contestation Check': { hi: '1. उम्मीदवार प्रतियोगिता जांच', kn: '1. ಅಭ್ಯರ್ಥಿ ಸ್ಪರ್ಧಾ ಪರಿಶೀಲನೆ' },
        'Ensure at least 2 qualified candidates are registered per election before opening.': { hi: 'शुरू करने से पहले प्रति चुनाव कम से कम 2 योग्य उम्मीदवार पंजीकृत सुनिश्चित करें।', kn: 'ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ಪ್ರತಿ ಚುನಾವಣೆಗೆ ಕನಿಷ್ಠ 2 ಅರ್ಹ ಅಭ್ಯರ್ಥಿಗಳು ನೋಂದಾಯಿಸಲ್ಪಟ್ಟಿದ್ದಾರೆ ಎಂದು ಖಚಿತಪಡಿಸಿ.' },
        'System automatically monitors candidate thresholds': { hi: 'सिस्टम स्वतः उम्मीदवार सीमा की निगरानी करता है', kn: 'ಸಿಸ್ಟಮ್ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಅಭ್ಯರ್ಥಿಗಳ ಸಂಖ್ಯೆಯನ್ನು ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡುತ್ತದೆ' },
        '2. Biometric Model & Liveness Verification': { hi: '2. बायोमेट्रिक मॉडल और लाइवनेस सत्यापन', kn: '2. ಬಯೋಮೆಟ್ರಿಕ್ ಮಾದರಿ ಮತ್ತು ಲೈವ್‌ನೆಸ್ ಪರಿಶೀಲನೆ' },
        'Haar cascade face, eye, and micro-motion texture models initialized.': { hi: 'हार कैस्केड चेहरा, आंख और माइक्रो-मोशन लाइवनेस मॉडल प्रारंभ।', kn: 'ಹಾರ್ ಕ್ಯಾಸ್ಕೇಡ್ ಮುಖ, ಕಣ್ಣು ಮತ್ತು ಮೈಕ್ರೋ-ಮೋಷನ್ ಲೈವ್‌ನೆಸ್ ಮಾದರಿಗಳು ಸಕ್ರಿಯವಾಗಿವೆ.' },
        '3. Cryptographic Ledger Hash-Chain': { hi: '3. क्रिप्टोग्राफ़िक लेजर हैश-चेन', kn: '3. ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಲೆಡ್ಜರ್ ಹ್ಯಾಶ್-ಚೈನ್' },
        'Audit logs anchored with SHA-256 sequential hashes.': { hi: 'SHA-256 क्रमिक हैश के साथ ऑडिट लॉग सुरक्षित।', kn: 'SHA-256 ಅನುಕ್ರಮ ಹ್ಯಾಶ್‌ಗಳೊಂದಿಗೆ ಆಡಿಟ್ ದಾಖಲೆಗಳು ಸುರಕ್ಷಿತವಾಗಿವೆ.' },
        '✓ Cryptographic Hash-Chain Verified': { hi: '✓ क्रिप्टोग्राफ़िक हैश-चेन सत्यापित', kn: '✓ ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಹ್ಯಾಶ್-ಚೈನ್ ಪರಿಶೀಲಿಸಲಾಗಿದೆ' },
        '⚠️ Tampering / Discrepancy Detected': { hi: '⚠️ छेड़छाड़ / विसंगति पाई गई', kn: '⚠️ ತಿದ್ದುಪಡಿ / ವ್ಯತ್ಯಾಸ ಕಂಡುಬಂದಿದೆ' },
        'SHA-256 Chaining Enforced': { hi: 'SHA-256 चेनिंग लागू', kn: 'SHA-256 ಚೈನಿಂಗ್ ಜಾರಿಯಲ್ಲಿದೆ' },
        'Election': { hi: 'चुनाव', kn: 'ಚುನಾವಣೆ' },
        'Results Summary': { hi: 'परिणाम सारांश', kn: 'ಫಲಿತಾಂಶಗಳ ಸಾರಾಂಶ' },
        'Ballot Overview': { hi: 'मतपत्र विवरण', kn: 'ಮತಪತ್ರದ ವಿವರ' },
        'Select Candidate to Vote': { hi: 'मत देने के लिए उम्मीदवार चुनें', kn: 'ಮತ ಚಲಾಯಿಸಲು ಅಭ್ಯರ್ಥಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ' },
        'Registered Candidates': { hi: 'पंजीकृत उम्मीदवार', kn: 'ನೋಂದಾಯಿತ ಅಭ್ಯರ್ಥಿಗಳು' },
        'Certified candidates nominated for this ballot': { hi: 'इस मतपत्र के लिए नामांकित प्रमाणित उम्मीदवार', kn: 'ಈ ಮತಪತ್ರಕ್ಕೆ ನಾಮನಿರ್ದೇಶನಗೊಂಡ ಪ್ರಮಾಣೀಕೃತ ಅಭ್ಯರ್ಥಿಗಳು' },
        'Nomination Pending Verification': { hi: 'नामांकन सत्यापन लंबित', kn: 'ನಾಮನಿರ್ದೇಶನ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ' },
        'Account Verification Required': { hi: 'खाता सत्यापन आवश्यक', kn: 'ಖಾತೆ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ' },
        'Once an election ends, you can view verified results from your dashboard.': { hi: 'चुनाव समाप्त होने के बाद आप अपने डैशबोर्ड से सत्यापित परिणाम देख सकते हैं।', kn: 'ಚುನಾವಣೆ ಮುಕ್ತಾಯಗೊಂಡ ನಂತರ ನಿಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಿಂದ ಪರಿಶೀಲಿಸಿದ ಫಲಿತಾಂಶಗಳನ್ನು ವೀಕ್ಷಿಸಬಹುದು.' },
        'Face Enrollment': { hi: 'फेस नामांकन', kn: 'ಮುಖ ನೋಂದಣಿ' },
        'Submit a query or contact system administrators to restore biometric access.': { hi: 'बायोमेट्रिक पहुंच बहाल करने के लिए प्रश्न भेजें या एडमिन से संपर्क करें।', kn: 'ಬಯೋಮೆಟ್ರಿಕ್ ಪ್ರವೇಶವನ್ನು ಮರುಸ್ಥಾಪಿಸಲು ಪ್ರಶ್ನೆ ಸಲ್ಲಿಸಿ ಅಥವಾ ನಿರ್ವಾಹಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.' },
        'Register as Voter': { hi: 'मतदाता के रूप में पंजीकरण करें', kn: 'ಮತದಾರರಾಗಿ ನೋಂದಾಯಿಸಿ' },
        '128-dimensional facial embeddings verify voter identity with real-time liveness detection, preventing spoofing and duplicate ballots.': { hi: '128-आयामी फेस एम्बेडिंग और रीयल-टाइम लाइवनेस जांच धोखाधड़ी और दोहरे मतदान को रोकती है।', kn: '128-ಆಯಾಮದ ಮುಖದ ಎಂಬೆಡಿಂಗ್‌ಗಳು ಮತ್ತು ನೈಜ-ಸಮಯದ ಲೈವ್‌ನೆಸ್ ಪತ್ತೆ ನಕಲಿ ಮತ್ತು ಪುನರಾವರ್ತಿತ ಮತದಾನವನ್ನು ತಡೆಯುತ್ತದೆ.' },
        'Every cast vote and system event is linked via a cryptographically chained entry hash, ensuring end-to-end mathematical tamper resistance.': { hi: 'प्रत्येक मत और सिस्टम घटना क्रिप्टोग्राफ़िक हैश-चेन से जुड़ी है, जिससे पूर्ण छेड़छाड़-रोधी सुरक्षा मिलती है।', kn: 'ಪ್ರತಿ ಮತ ಮತ್ತು ಸಿಸ್ಟಮ್ ಘಟನೆಯು ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಹ್ಯಾಶ್-ಚೈನ್‌ನಿಂದ ಜೋಡಿಸಲ್ಪಟ್ಟಿದ್ದು, ಸಂಪೂರ್ಣ ತಿದ್ದುಪಡಿ-ನಿರೋಧಕ ಸುರಕ್ಷತೆ ನೀಡುತ್ತದೆ.' },
        'View All': { hi: 'सभी देखें', kn: 'ಎಲ್ಲವನ್ನೂ ವೀಕ್ಷಿಸಿ' },
        'Administrator': { hi: 'प्रशासक', kn: 'ನಿರ್ವಾಹಕ' },
        'Registered Voter': { hi: 'पंजीकृत मतदाता', kn: 'ನೋಂದಾಯಿತ ಮತದಾರ' },
        'Verification Pending': { hi: 'सत्यापन लंबित', kn: 'ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ' },
        'Log Out': { hi: 'लॉग आउट', kn: 'ಲಾಗ್ ಔಟ್' },
        '· Updated': { hi: '· अपडेट किया गया', kn: '· ನವೀಕರಿಸಲಾಗಿದೆ' },
        'Login successful! Welcome back.': { hi: 'लॉगिन सफल! वापसी पर स्वागत है।', kn: 'ಲಾಗಿನ್ ಯಶಸ್ವಿಯಾಗಿದೆ! ಮರಳಿ ಸ್ವಾಗತ.' },
        'Login successful! Biometric face verification passed.': { hi: 'लॉगिन सफल! बायोमेट्रिक फेस सत्यापन उत्तीर्ण।', kn: 'ಲಾಗಿನ್ ಯಶಸ್ವಿಯಾಗಿದೆ! ಬಯೋಮೆಟ್ರಿಕ್ ಮುಖ ಪರಿಶೀಲನೆ ಯಶಸ್ವಿಯಾಗಿದೆ.' },
        'Registration successful! Please sign in.': { hi: 'पंजीकरण सफल! कृपया साइन इन करें।', kn: 'ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿದೆ! ದಯವಿಟ್ಟು ಸೈನ್ ಇನ್ ಮಾಡಿ.' },
        'Registration successful with biometric Face ID enrolled! Please sign in.': { hi: 'बायोमेट्रिक फेस आईडी के साथ पंजीकरण सफल! कृपया साइन इन करें।', kn: 'ಬಯೋಮೆಟ್ರಿಕ್ ಫೇಸ್ ಐಡಿ ನೋಂದಣಿಯೊಂದಿಗೆ ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿದೆ! ದಯವಿಟ್ಟು ಸೈನ್ ಇನ್ ಮಾಡಿ.' }
    };

    const PATTERN_RULES = [
        {
            re: /^(\d+)\s+Candidates$/i,
            hi: (m) => `${m[1]} उम्मीदवार`,
            kn: (m) => `${m[1]} ಅಭ್ಯರ್ಥಿಗಳು`
        },
        {
            re: /^Closes\s+(.+)$/,
            hi: (m) => `समापन ${m[1]}`,
            kn: (m) => `ಮುಕ್ತಾಯ ${m[1]}`
        },
        {
            re: /^Starts:\s+(.+)\s+at\s+(.+)$/,
            hi: (m) => `प्रारंभ: ${m[1]} को ${m[2]} बजे`,
            kn: (m) => `ಪ್ರಾರಂಭ: ${m[1]} ರಂದು ${m[2]} ಕ್ಕೆ`
        },
        {
            re: /^Ends:\s+(.+)\s+at\s+(.+)$/,
            hi: (m) => `समापन: ${m[1]} को ${m[2]} बजे`,
            kn: (m) => `ಮುಕ್ತಾಯ: ${m[1]} ರಂದು ${m[2]} ಕ್ಕೆ`
        },
        {
            re: /^Starts\s+(.+)$/,
            hi: (m) => `प्रारंभ ${m[1]}`,
            kn: (m) => `ಪ್ರಾರಂಭ ${m[1]}`
        },
        {
            re: /^Ends\s+(.+)$/,
            hi: (m) => `समापन ${m[1]}`,
            kn: (m) => `ಮುಕ್ತಾಯ ${m[1]}`
        },
        {
            re: /^Ended:\s+(.+)$/,
            hi: (m) => `समाप्त: ${m[1]}`,
            kn: (m) => `ಮುಕ್ತಾಯಗೊಂಡಿದೆ: ${m[1]}`
        },
        {
            re: /^Created\s+(.+)$/,
            hi: (m) => `निर्मित ${m[1]}`,
            kn: (m) => `ರಚಿಸಲಾಗಿದೆ ${m[1]}`
        },
        {
            re: /^Vote for\s+(.+)$/,
            hi: (m) => `${m[1]} को मत दें`,
            kn: (m) => `${m[1]} ಅವರಿಗೆ ಮತ ನೀಡಿ`
        },
        {
            re: /^Candidate:\s+(.+)$/,
            hi: (m) => `उम्मीदवार: ${m[1]}`,
            kn: (m) => `ಅಭ್ಯರ್ಥಿ: ${m[1]}`
        },
        {
            re: /^Entry Hash:\s+(.+)$/,
            hi: (m) => `प्रविष्टि हैश: ${m[1]}`,
            kn: (m) => `ನಮೂದು ಹ್ಯಾಶ್: ${m[1]}`
        },
        {
            re: /^Welcome back,\s*(.+)!$/,
            hi: (m) => `वापसी पर स्वागत है, ${m[1]}!`,
            kn: (m) => `ಮರಳಿ ಸ್ವಾಗತ, ${m[1]}!`
        },
        {
            re: /^(\d+)\s+votes?\s+tallied$/,
            hi: (m) => `${m[1]} मत गिने गए`,
            kn: (m) => `${m[1]} ಮತಗಳು ಎಣಿಸಲ್ಪಟ್ಟಿವೆ`
        },
        {
            re: /^(\d+)\s+total\s+votes?$/,
            hi: (m) => `कुल ${m[1]} मत`,
            kn: (m) => `ಒಟ್ಟು ${m[1]} ಮತಗಳು`
        },
        {
            re: /^(\d+)\s+votes?$/,
            hi: (m) => `${m[1]} मत`,
            kn: (m) => `${m[1]} ಮತಗಳು`
        },
        {
            re: /^(\d+)\s+registered$/,
            hi: (m) => `${m[1]} पंजीकृत`,
            kn: (m) => `${m[1]} ನೋಂದಾಯಿತ`
        },
        {
            re: /^(\d+)\s+Registered$/,
            hi: (m) => `${m[1]} पंजीकृत`,
            kn: (m) => `${m[1]} ನೋಂದಾಯಿತ`
        },
        {
            re: /^(\d+)\s+Active$/,
            hi: (m) => `${m[1]} सक्रिय`,
            kn: (m) => `${m[1]} ಸಕ್ರಿಯ`
        },
        {
            re: /^(\d+)\s+Pending Review$/,
            hi: (m) => `${m[1]} समीक्षा लंबित`,
            kn: (m) => `${m[1]} ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ`
        },
        {
            re: /^(\d+)\s+pending ID review$/,
            hi: (m) => `${m[1]} आईडी समीक्षा लंबित`,
            kn: (m) => `${m[1]} ಐಡಿ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ`
        },
        {
            re: /^(\d+)\s+awaiting response$/,
            hi: (m) => `${m[1]} उत्तर की प्रतीक्षा में`,
            kn: (m) => `${m[1]} ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯುತ್ತಿದೆ`
        },
        {
            re: /^(\d+)\s+total elections registered$/,
            hi: (m) => `कुल ${m[1]} चुनाव पंजीकृत`,
            kn: (m) => `ಒಟ್ಟು ${m[1]} ಚುನಾವಣೆಗಳು ನೋಂದಾಯಿತ`
        },
        {
            re: /^(\d+)\s+total quer(?:y|ies)\s*·?$/,
            hi: (m) => `कुल ${m[1]} प्रश्न ·`,
            kn: (m) => `ಒಟ್ಟು ${m[1]} ಪ್ರಶ್ನೆಗಳು ·`
        },
        {
            re: /^(\d+)\s+registered voters & administrators in the identity directory\.$/,
            hi: (m) => `पहचान निर्देशिका में ${m[1]} पंजीकृत मतदाता और प्रशासक।`,
            kn: (m) => `ಗುರುತಿನ ಪಟ್ಟಿಯಲ್ಲಿ ${m[1]} ನೋಂದಾಯಿತ ಮತದಾರರು ಮತ್ತು ನಿರ್ವಾಹಕರು.`
        },
        {
            re: /^(\d+)\s+ballots recorded out of\s+(\d+)\s+eligible voters\.$/,
            hi: (m) => `${m[2]} पात्र मतदाताओं में से ${m[1]} मतपत्र दर्ज हुए।`,
            kn: (m) => `${m[2]} ಅರ್ಹ ಮತದಾರರಲ್ಲಿ ${m[1]} ಮತಗಳು ದಾಖಲಾಗಿವೆ.`
        },
        {
            re: /^(\d+)\s+ballots recorded out of\s+(\d+)\s+registered users\.$/,
            hi: (m) => `${m[2]} पंजीकृत उपयोगकर्ताओं में से ${m[1]} मतपत्र दर्ज हुए।`,
            kn: (m) => `${m[2]} ನೋಂದಾಯಿತ ಬಳಕೆದಾರರಲ್ಲಿ ${m[1]} ಮತಗಳು ದಾಖಲಾಗಿವೆ.`
        },
        {
            re: /^View Recently Resolved \/ Dismissed Alerts \((\d+)\)$/,
            hi: (m) => `हाल ही में हल / खारिज अलर्ट देखें (${m[1]})`,
            kn: (m) => `ಇತ್ತೀಚೆಗೆ ಪರಿಹರಿಸಿದ / ವಜಾಗೊಳಿಸಿದ ಎಚ್ಚರಿಕೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ (${m[1]})`
        },
        {
            re: /^Candidates:\s*(\d+)\s*·\s*Ballots cast:\s*(\d+)$/,
            hi: (m) => `उम्मीदवार: ${m[1]} · डाले गए मत: ${m[2]}`,
            kn: (m) => `ಅಭ್ಯರ್ಥಿಗಳು: ${m[1]} · ಚಲಾಯಿಸಿದ ಮತಗಳು: ${m[2]}`
        },
        {
            re: /^Preliminary\s*·\s*ends in\s*(\d+)h$/,
            hi: (m) => `प्रारंभिक · ${m[1]} घंटे में समाप्त`,
            kn: (m) => `ಪ್ರಾಥಮಿಕ · ${m[1]} ಗಂಟೆಯಲ್ಲಿ ಮುಕ್ತಾಯ`
        },
        {
            re: /^This election ended on\s+(.+)\.$/,
            hi: (m) => `यह चुनाव ${m[1]} को समाप्त हुआ।`,
            kn: (m) => `ಈ ಚುನಾವಣೆ ${m[1]} ರಂದು ಮುಕ್ತಾಯಗೊಂಡಿತು.`
        },
        {
            re: /^Polls officially open on\s+(.+)\s+at\s+(.+)\.$/,
            hi: (m) => `मतदान आधिकारिक रूप से ${m[1]} को ${m[2]} बजे खुलेगा।`,
            kn: (m) => `ಮತದಾನ ಅಧಿಕೃತವಾಗಿ ${m[1]} ರಂದು ${m[2]} ಕ್ಕೆ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.`
        },
        {
            re: /^(.+)\s+·\s+Official Certified Tally$/,
            hi: (m) => `${m[1]} · आधिकारिक प्रमाणित मतगणना`,
            kn: (m) => `${m[1]} · ಅಧಿಕೃತ ಪ್ರಮಾಣೀಕೃತ ಎಣಿಕೆ`
        },
        {
            re: /^All\s+(\d+)\s+audit entries verified.+$/,
            hi: (m) => `सभी ${m[1]} ऑडिट प्रविष्टियां क्रिप्टोग्राफ़िक हैश-चेन से सत्यापित हैं। कोई छेड़छाड़ नहीं मिली।`,
            kn: (m) => `ಎಲ್ಲಾ ${m[1]} ಆಡಿಟ್ ನಮೂದುಗಳನ್ನು ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಹ್ಯಾಶ್-ಚೈನ್ ಮೂಲಕ ಪರಿಶೀಲಿಸಲಾಗಿದೆ. ಯಾವುದೇ ತಿದ್ದುಪಡಿ ಕಂಡುಬಂದಿಲ್ಲ.`
        },
        {
            re: /^(.+)\s+has been verified\.$/,
            hi: (m) => `${m[1]} को सत्यापित किया गया है।`,
            kn: (m) => `${m[1]} ಅವರನ್ನು ಪರಿಶೀಲಿಸಲಾಗಿದೆ.`
        },
        {
            re: /^(.+)\s+has been unverified\.$/,
            hi: (m) => `${m[1]} को असत्यापित किया गया है।`,
            kn: (m) => `${m[1]} ಅವರ ಪರಿಶೀಲನೆಯನ್ನು ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ.`
        },
        {
            re: /^User\s+(.+)\s+has been deleted\.$/,
            hi: (m) => `उपयोगकर्ता ${m[1]} को हटा दिया गया है।`,
            kn: (m) => `ಬಳಕೆದಾರ ${m[1]} ಅವರನ್ನು ಅಳಿಸಲಾಗಿದೆ.`
        },
        {
            re: /^Total Ballots:\s*(\d+)$/,
            hi: (m) => `कुल मतपत्र: ${m[1]}`,
            kn: (m) => `ಒಟ್ಟು ಮತಪತ್ರಗಳು: ${m[1]}`
        },
        {
            re: /^Results unlock\s+(.+)\s+at\s+(.+)$/,
            hi: (m) => `परिणाम ${m[1]} को ${m[2]} बजे उपलब्ध होंगे`,
            kn: (m) => `ಫಲಿತಾಂಶಗಳು ${m[1]} ರಂದು ${m[2]} ಕ್ಕೆ ಲಭ್ಯವಾಗುತ್ತವೆ`
        }
    ];

    let isApplying = false;
    let observerInitialized = false;
    let pendingMutationTimer = null;

    function getCurrentLanguage() {
        const stored = localStorage.getItem('smart_elect_lang') || 'en';
        return I18N_DICTIONARY[stored] ? stored : 'en';
    }

    function t(key, params) {
        const lang = getCurrentLanguage();
        const dict = I18N_DICTIONARY[lang] || I18N_DICTIONARY.en;
        let text = dict[key] !== undefined ? dict[key] : (I18N_DICTIONARY.en[key] || '');
        if (params) {
            Object.keys(params).forEach(function(paramKey) {
                text = text.replace(new RegExp('\\{' + paramKey + '\\}', 'g'), String(params[paramKey]));
            });
        }
        return text;
    }

    function translateText(origText, lang) {
        if (!origText || lang === 'en') return origText;
        const normalized = origText.replace(/\s+/g, ' ').trim();
        if (!normalized) return origText;

        const exact = PHRASE_MAP[normalized];
        if (exact && exact[lang]) return exact[lang];

        for (let i = 0; i < PATTERN_RULES.length; i++) {
            const rule = PATTERN_RULES[i];
            const m = normalized.match(rule.re);
            if (m && rule[lang]) return rule[lang](m);
        }
        return origText;
    }

    function extractParams(el) {
        const params = {};
        Array.from(el.attributes).forEach(function(attr) {
            if (attr.name.startsWith('data-i18n-') && attr.name !== 'data-i18n-placeholder' && attr.name !== 'data-i18n-title') {
                const paramName = attr.name.slice('data-i18n-'.length);
                params[paramName] = attr.value;
            }
        });
        return params;
    }

    function shouldSkipTextNode(node) {
        let cur = node.parentElement;
        while (cur) {
            const tag = cur.tagName;
            if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'CODE' || tag === 'PRE') {
                return true;
            }
            if (cur.hasAttribute('data-i18n') || cur.hasAttribute('data-no-i18n')) {
                return true;
            }
            cur = cur.parentElement;
        }
        return false;
    }

    function translateDomNodes(root, lang) {
        const scope = root || document.body;
        if (!scope) return;

        // 1. Explicit data-i18n attributes
        scope.querySelectorAll('[data-i18n]').forEach(function(el) {
            const key = el.getAttribute('data-i18n');
            const translated = t(key, extractParams(el));
            if (translated && el.textContent !== translated) {
                el.textContent = translated;
            }
        });
        scope.querySelectorAll('[data-i18n-placeholder]').forEach(function(el) {
            const key = el.getAttribute('data-i18n-placeholder');
            const translated = t(key);
            if (translated) el.setAttribute('placeholder', translated);
        });
        scope.querySelectorAll('[data-i18n-title]').forEach(function(el) {
            const key = el.getAttribute('data-i18n-title');
            const translated = t(key);
            if (translated) el.setAttribute('title', translated);
        });

        // 2. Fallback attribute translation (placeholders, titles, aria-labels, submit values)
        scope.querySelectorAll('input[placeholder], textarea[placeholder], [title], [aria-label], input[type="submit"], input[type="button"]').forEach(function(el) {
            if (el.hasAttribute('data-no-i18n')) return;
            if (!el.hasAttribute('data-i18n-placeholder') && el.hasAttribute('placeholder')) {
                if (el.dataset.i18nOrigPlaceholder === undefined) {
                    el.dataset.i18nOrigPlaceholder = el.getAttribute('placeholder');
                }
                const next = lang === 'en'
                    ? el.dataset.i18nOrigPlaceholder
                    : translateText(el.dataset.i18nOrigPlaceholder, lang);
                if (el.getAttribute('placeholder') !== next) el.setAttribute('placeholder', next);
            }
            if (!el.hasAttribute('data-i18n-title') && el.hasAttribute('title')) {
                if (el.dataset.i18nOrigTitle === undefined) {
                    el.dataset.i18nOrigTitle = el.getAttribute('title');
                }
                const next = lang === 'en'
                    ? el.dataset.i18nOrigTitle
                    : translateText(el.dataset.i18nOrigTitle, lang);
                if (el.getAttribute('title') !== next) el.setAttribute('title', next);
            }
            if (el.hasAttribute('aria-label')) {
                if (el.dataset.i18nOrigAria === undefined) {
                    el.dataset.i18nOrigAria = el.getAttribute('aria-label');
                }
                const next = lang === 'en'
                    ? el.dataset.i18nOrigAria
                    : translateText(el.dataset.i18nOrigAria, lang);
                if (el.getAttribute('aria-label') !== next) el.setAttribute('aria-label', next);
            }
            if ((el.tagName === 'INPUT') && (el.type === 'submit' || el.type === 'button')) {
                if (el.dataset.i18nOrigValue === undefined) {
                    el.dataset.i18nOrigValue = el.value;
                }
                const next = lang === 'en'
                    ? el.dataset.i18nOrigValue
                    : translateText(el.dataset.i18nOrigValue, lang);
                if (el.value !== next) el.value = next;
            }
        });

        // 3. TreeWalker over visible text nodes across every page/feature
        const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, null);
        let textNode;
        while ((textNode = walker.nextNode())) {
            if (shouldSkipTextNode(textNode)) continue;
            const raw = textNode.nodeValue;
            if (!raw || !raw.trim()) continue;

            if (textNode.__i18nOrig === undefined) {
                textNode.__i18nOrig = raw;
            }
            const orig = textNode.__i18nOrig;
            const leadMatch = orig.match(/^\s*/);
            const trailMatch = orig.match(/\s*$/);
            const leading = leadMatch ? leadMatch[0] : '';
            const trailing = trailMatch ? trailMatch[0] : '';
            const coreOrig = orig.trim();

            const targetCore = lang === 'en' ? coreOrig : translateText(coreOrig, lang);
            const nextVal = leading + targetCore + trailing;
            if (textNode.nodeValue !== nextVal) {
                textNode.nodeValue = nextVal;
            }
        }
    }

    function applyTranslations(root) {
        const lang = getCurrentLanguage();
        isApplying = true;
        try {
            translateDomNodes(root || document.body, lang);
        } finally {
            isApplying = false;
        }
    }

    function ensureObserver() {
        if (observerInitialized || typeof MutationObserver === 'undefined' || !document.body) return;
        observerInitialized = true;
        const observer = new MutationObserver(function(mutations) {
            if (isApplying) return;
            const hasRelevant = mutations.some(function(m) {
                return m.type === 'childList' && m.addedNodes && m.addedNodes.length > 0;
            });
            if (!hasRelevant) return;
            if (pendingMutationTimer) clearTimeout(pendingMutationTimer);
            pendingMutationTimer = setTimeout(function() {
                pendingMutationTimer = null;
                applyTranslations(document.body);
            }, 30);
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }

    function setAppLanguage(lang) {
        const normalized = I18N_DICTIONARY[lang] ? lang : 'en';
        localStorage.setItem('smart_elect_lang', normalized);
        document.documentElement.lang = normalized;

        const badge = document.getElementById('lang-current-code');
        if (badge) badge.textContent = normalized.toUpperCase();

        document.querySelectorAll('[data-lang-option]').forEach(function(btn) {
            const isSelected = btn.getAttribute('data-lang-option') === normalized;
            btn.classList.toggle('bg-emerald-500/10', isSelected);
            btn.classList.toggle('text-emerald-500', isSelected);
        });

        applyTranslations(document.body);
        ensureObserver();

        const dd = document.getElementById('lang-switcher-dropdown');
        if (dd) dd.classList.add('hidden');

        window.dispatchEvent(new CustomEvent('smart-elect:lang-changed', { detail: { lang: normalized } }));
    }

    window.I18N_DICTIONARY = I18N_DICTIONARY;
    window.PHRASE_MAP = PHRASE_MAP;
    window.getCurrentLanguage = getCurrentLanguage;
    window.t = t;
    window.applyTranslations = applyTranslations;
    window.setAppLanguage = setAppLanguage;
})();
