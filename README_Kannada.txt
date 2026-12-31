PM POSHAN ಕನ್ನಡ ವೆಬ್ ಅಪ್ಲಿಕೇಶನ್ – ಪ್ರಾರಂಭಿಕ ಪ್ಯಾಕೇಜ್

ಒಳಗೊಂಡಿರುವ ಫೈಲ್‌ಗಳು:
1. index.html – ವೆಬ್ ಪುಟ
2. style.css – ವಿನ್ಯಾಸ
3. app.js – ವೆಬ್ ಲಾಜಿಕ್
4. Code.gs – Google Sheets Apps Script backend

ಹಂತ 1: Google Sheet ಸಿದ್ಧಪಡಿಸಿ
- ಹೊಸ Google Spreadsheet ತೆರೆಯಿರಿ.
- Extensions > Apps Script ತೆರೆಯಿರಿ.
- Code.gs ಒಳಗಿನ ಹಳೆಯ ಕೋಡ್ ತೆಗೆದು ಈ ಪ್ಯಾಕೇಜಿನ Code.gs ಕೋಡ್ ಅಂಟಿಸಿ.
- ADMIN_PASSWORD ಅನ್ನು ಬಲವಾದ ಪಾಸ್‌ವರ್ಡ್‌ಗೆ ಬದಲಾಯಿಸಿ.
- Save ಮಾಡಿ.

ಹಂತ 2: Apps Script Deploy
- Deploy > New deployment > Select type: Web app.
- Execute as: Me.
- Who has access: Anyone with the link (ನಿಮ್ಮ ಸಂಸ್ಥೆಯ ನೀತಿಗೆ ಅನುಗುಣವಾಗಿ).
- Deploy ಒತ್ತಿ, ಅನುಮತಿ ನೀಡಿ.
- Web app URL ನಕಲಿಸಿ.

ಹಂತ 3: ವೆಬ್‌ಸೈಟ್ ಸಂಪರ್ಕ
- app.js ತೆರೆಯಿರಿ.
- API_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE" ಸಾಲಿನಲ್ಲಿ ನಿಮ್ಮ Web App URL ಅಂಟಿಸಿ.
- ಎಲ್ಲ ನಾಲ್ಕು ವೆಬ್ ಫೈಲ್‌ಗಳನ್ನು GitHub repositoryಗೆ upload ಮಾಡಿ.
- GitHub repository Settings > Pages > Deploy from branch > main / root ಆಯ್ಕೆ ಮಾಡಿ.
- ಸಿಗುವ Pages URL ತೆರೆಯಿರಿ.

ಮೊದಲ ಲಾಗಿನ್:
- Username: admin
- Password: ನೀವು Code.gs ನಲ್ಲಿ ಹೊಂದಿಸಿದ ADMIN_PASSWORD
- ಮೊದಲ ಬಳಕೆಗೆ ಮೊದಲು default password ಬದಲಾಯಿಸಲೇಬೇಕು.

ಮುಖ್ಯ ಸೂಚನೆ:
- ಇದು ಕಾರ್ಯನಿರ್ವಹಿಸುವ ಮೂಲ ಆವೃತ್ತಿ; ಅಧಿಕೃತ ಇಲಾಖೆಯ MIS/APF ನಮೂನೆಗಳ ನಿಖರ ಮಾದರಿ ಇನ್ನೂ ಸೇರಿಸಿಲ್ಲ.
- Login token ತಾತ್ಕಾಲಿಕವಾಗಿದ್ದು 6 ಗಂಟೆ ಮಾನ್ಯ.
- Google Apps Script Web App URL ಸಾರ್ವಜನಿಕವಾಗಿ ಕರೆಸಬಹುದಾದ್ದರಿಂದ ಶಾಲೆಯ ವೈಯಕ್ತಿಕ/ಸಂವೇದನಾಶೀಲ ವಿದ್ಯಾರ್ಥಿ ಮಾಹಿತಿ ಹಾಕಬೇಡಿ; ಇಲಾಖೆಯ/ಶಾಲೆಯ ಅನುಮತಿ ಮತ್ತು ಸಂಸ್ಥೆಯ ಭದ್ರತಾ ನಿಯಮ ಪಾಲಿಸಿ.
- ಎರಡನೇ ಶಾಲೆಯ ಹೆಸರು GHPS NARASAPUR ಎಂದು ತಾತ್ಕಾಲಿಕವಾಗಿ ಇಡಲಾಗಿದೆ; index.html ನ schoolSelect ನಲ್ಲಿ ಬದಲಾಯಿಸಬಹುದು.
