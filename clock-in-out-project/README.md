# Clock In/Out System

A deployable time-tracking system that saves to Google Sheets using Google Apps Script (free, no Cloud project required).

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
2. Name it "Clock In/Out Records" (or any name)
3. In **Row 1**, add these headers exactly:
   - `A1`: `Date`
   - `B1`: `Name`
   - `C1`: `Action`
   - `D1`: `Time`
   - `E1`: `Notes`
4. Copy the **Spreadsheet ID** from the URL:
   ```
   https://docs.google.com/spreadsheets/d/YOUR_SPREADSHEET_ID/edit
   ```

### 2. Deploy Google Apps Script Backend

1. Go to [script.google.com](https://script.google.com)
2. Click **New Project**
3. Name it "Clock In/Out Backend"
4. Replace `Code.gs` with the content from `backend/Code.gs`
5. Replace `YOUR_SPREADSHEET_ID` in the code with your actual Spreadsheet ID
6. Click **Deploy** → **New Deployment**
7. Choose **Web App** type
8. Settings:
   - **Execute as**: Me (your account)
   - **Who has access**: Anyone (or Anyone with Google account for more security)
9. Click **Deploy** and **Authorize** when prompted
10. Copy the **Web App URL** (looks like `https://script.google.com/macros/s/SCRIPT_ID/exec`)

### 3. Configure Frontend

1. Open `frontend/config.js`
2. Replace `YOUR_APPS_SCRIPT_WEB_APP_URL` with your Web App URL from step 2

### 4. Deploy Frontend

**Option A: Netlify (Free)**
1. Push this folder to GitHub
2. Connect to Netlify
3. Build command: (none)
4. Publish directory: `frontend`
4. Deploy!

**Option B: Vercel (Free)**
1. Push to GitHub
2. Import in Vercel
3. Root directory: `frontend`
4. Deploy!

**Option C: GitHub Pages**
1. Push to GitHub
2. Settings → Pages → Deploy from branch
3. Select `frontend` folder or move contents to root

## Project Structure

```
clock-in-out-project/
├── backend/
│   └── Code.gs              # Google Apps Script backend
├── frontend/
│   ├── index.html           # Main clock in/out page
│   ├── config.js            # Configuration (API URL)
│   ├── style.css            # Styling
│   └── app.js               # Frontend logic
└── README.md                # This file
```

## Features

- ✅ Simple name input (no login required)
- ✅ Clock In / Clock Out buttons
- ✅ Auto-saves to Google Sheets with timestamp
- ✅ Shows today's records for the entered name
- ✅ Works on mobile and desktop
- ✅ Free hosting on Netlify/Vercel/GitHub Pages
- ✅ Free backend on Google Apps Script

## Sheet Format

| Date | Name | Action | Time | Notes |
|------|------|--------|------|-------|
| 2026-12-11 | John Doe | Clock In | 09:00:15 | |
| 2026-12-11 | John Doe | Clock Out | 17:30:42 | |

## Troubleshooting

**"Script function not found" error**
- Make sure you deployed as **Web App**, not "Library" or "Add-on"

**CORS errors**
- Apps Script Web Apps don't support CORS preflight. The frontend uses `mode: 'no-cors'` which works but doesn't return response data. Check the sheet directly to verify.

**Records not appearing**
1. Check Apps Script **Executions** log for errors
2. Verify Spreadsheet ID is correct
3. Make sure the sheet has headers in row 1

**Want to test locally?**
- Open `frontend/index.html` directly in browser (won't save to sheets due to CORS, but UI works)
- For full local testing, use a local server: `npx serve frontend`