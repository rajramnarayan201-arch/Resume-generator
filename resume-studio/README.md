# ResumeCraft — 20-Template A4 Resume Page Studio

## Folder Structure
- `server.js` — Node.js backend & static file server (port 3456)
- `package.json` — Project metadata & `npm start` script
- `start-server.bat` — Windows double-click launcher (starts server & opens browser)
- `public/index.html` — Website pages (Home, All 20 Templates, Login, Resume Details Form, A4 Page)
- `public/styles.css` — All UI & 20 A4 resume template styles + print PDF rules
- `public/app.js` — 20-template renderer, photo framing, live preview, save/share logic
- `data/resumes.json` — Saved user resumes

## How to Run
1. Double-click `start-server.bat`
   **OR**
2. Run in terminal:
   ```bash
   node server.js
   ```
3. Open `http://localhost:3456` in your browser.
