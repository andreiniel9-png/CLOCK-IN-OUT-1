# Clock In/Out System – Column-per-Name

A deployable time-tracking system that saves to Google Sheets using Google Apps Script (free, no Cloud project required).  
**Each person who clocks in/out gets their own dedicated column** in the spreadsheet, so you can track everyone's hours side‑by‑side.

## Architecture

```
┌─────────────────┐     HTTPS POST      ┌──────────────────────┐
│   Frontend      │ ──────────────────► │  Google Apps Script  │
│   (HTML/JS)     │                     │  (Web App Deploy)    │
└─────────────────┘                     └──────────┬───────────┘
                                                   │
                                                   ▼
                                          ┌──────────────────────┐
                                          │   Google Sheets      │
                                          │   (Your Spreadsheet) │
                                          └──────────────────────┘
```

## Quick Setup

### 1. Prepare Your Google Sheet

1. Create a new Google Sheet at [sheets.google.com](https://sheets.google.com)
2. The script will **auto‑initialize** column headers – you only need column **A** for dates.
3. Copy the **Spreadsheet ID** from the URL:
   ```
   https://docs.google.com/spreadsheets/d/YOUR_SPREADSHEET_ID/edit
   ```

### 2. Deploy the Google Apps Script Backend

1. Go to [script.google.com](https://script.google.com)
2. Click **New Project** → name it "Clock In/Out Backend"
3. Replace the code in `Code.gs` with the content from `backend/Code.gs`
4. Replace `YOUR_SPREADSHEET_ID` with your actual Spreadsheet ID
5. Click **Deploy** → **New Deployment**
6. Choose **Web App** type
7. Settings:
   - **Execute as**: `Me (your account)`
   - **Who has access**: `Anyone` (or `Anyone with Google account` for more security)
8. Deploy and authorize when prompted
9. Copy the **Web App URL** (looks like `https://script.google.com/macros/s/SCRIPT_ID/exec`)

### 3. Configure the Frontend

1. Open `frontend/config.js`
2. Replace:
   ```javascript
   const API_URL = 'https://script.google.com/macros/s/SCRIPT_ID/exec';
   ```

### 4. Deploy the Frontend

**Option A: Netlify (Free)**
1. Push this folder to GitHub
2. Connect to Netlify
3. Build command: (none)
4. Publish directory: `frontend`
5. Deploy!

**Option B: Vercel (Free)**
1. Push to GitHub
2. Import in Vercel
3. Root directory: `frontend`
4. Deploy!

**Option C: GitHub Pages**
1. Push to GitHub
2. Settings → Pages → Deploy from branch
3. Select the `frontend` folder or move its contents to the root

## Project Structure

```
clock-in-out-project/
├── backend/
│   └── Code.gs              # Google Apps Script backend (column‑per‑name logic)
├── frontend/
│   ├── index.html           # Main clock in/out page
│   ├── config.js            # Configuration (API URL)
│   ├── style.css            # Minimal styling
│   └── app.js               # Frontend logic
└── README.md                # This file
```

## How It Works – Column‑Per‑Name

- When a name is clocked in/out, the script **finds or creates a column** for that name in row 1.
- Column A (index 1) always holds **today's date** (auto‑filled).
- Each subsequent column (B, C, D, …) is named after a person and holds their **time‑action strings**, e.g. `"09:05:23 - Clock In"`.
- If a name is not yet in the headers, a **new column** is created automatically.
- This lets you see everyone's punches in one row – no need for separate sheets per person.

### Example Sheet After a Few Punches

| A (Date) | B (Alice) | C (Bob) | D (Charlie) |
|----------|-----------|---------|-------------|
| 2026‑12‑11 | 09:00:00 - Clock In | | |
| 2026‑12‑11 | | 17:30:00 - Clock Out | |
| 2026‑12‑12 | 08:55:00 - Clock In | 09:10:00 - Clock In | |

## Features

- ✅ Each person gets **their own column** – easy side‑by‑side comparison
- ✅ Auto‑creates columns for new names
- ✅ Clock In / Clock Out buttons
- ✅ Auto‑saves to Google Sheets with timestamp
- ✅ Shows today's records for the entered name
- ✅ Works on mobile and desktop
- ✅ Free hosting on Netlify/Vercel/GitHub Pages
- ✅ Free backend on Google Apps Script

## Records‑Fetcher GET Endpoint

The deployed web app also supports a **GET** request to retrieve records:

```
GET https://script.google.com/macros/s/SCRIPT_ID/exec?name=Alice&date=2026-12-11
```

Returns JSON of all of Alice's punches on that date (time + action). Useful for building dashboards or exporting.

## Troubleshooting

**"Script function not found" error**
- Make sure you deployed as **Web App**, not "Library" or "Add-on"

**CORS / "Clock In button doesn't work" fix**
- The fix: Updated backend to set `.setAccessible(ContentService.Accessibility.PUBLIC)` and updated frontend to remove `mode: 'no-cors'` (now uses `credentials: 'include'` + `await response.json()`).
- If still failing: After deploying the new backend, re‑deploy or refresh the frontend. The browser must load the new JS that talks to the updated backend.
- Check the Apps Script **Executions** log for any runtime errors.

**Records not appearing**
1. Check Apps Script **Executions** log for errors
2. Verify Spreadsheet ID is correct (replace `YOUR_SPREADSHEET_ID` in Code.gs)
3. Make sure the sheet is freshly created or has the auto‑initialized headers (column A = Date)

**Column already exists for a name?**
- If you type the exact same name (case‑sensitive match in header), it re‑uses the existing column. Use consistent capitalisation.

**Want to test locally?**
- Open `frontend/index.html` directly in browser (UI works, sheet saving requires deployed URL with CORS fix)
- For full local testing, use a local server: `npx serve frontend`