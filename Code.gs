// Google Apps Script backend for Clock In/Out system
// Replace YOUR_SPREADSHEET_ID with the ID of your Google Sheet created earlier.
const SHEET_ID = 'YOUR_SPREADSHEET_ID';
const SHEET_NAME = 'Sheet1'; // Change if your data is on a different sheet

// Entry point for POST requests.
function doPost(e) {
  try {
    const params = JSON.parse(e.postData.contents);
    const name = params.name || 'Unknown';
    const action = params.action || 'Clock In';
    const notes = params.notes || '';
    const now = new Date();

    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];

    // Ensure headers exist.
    if (sheet.getRange('A1').getValue() === '') {
      sheet.getRange('A1:E1').setValues([
        ['Date', 'Name', 'Action', 'Time', 'Notes']
      ]);
    }

    const date = Utilities.formatDate(now, ss.getSpreadsheetTimeZone(), 'yyyy-MM-dd');
    const time = Utilities.formatDate(now, ss.getSpreadsheetTimeZone(), 'HH:mm:ss');
    sheet.appendRow([date, name, action, time, notes]);

    return ContentService.createTextOutput(JSON.stringify({ status: 'success', message: 'Record added' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    Logger.log(err);
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional GET endpoint to fetch records for a given name and optional date.
function doGet(e) {
  const name = (e.parameter.name || '').trim();
  const date = (e.parameter.date || '').trim();

  const ss = SpreadsheetApp.openById(SHEET_ID);
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const rows = data.slice(1);

  const filtered = rows.filter(row => {
    if (name && row[1].toString().toLowerCase() !== name.toLowerCase()) return false;
    if (date && row[0].toString() !== date) return false;
    return true;
  });

  const result = filtered.map(row => {
    return {
      date: row[0],
      name: row[1],
      action: row[2],
      time: row[3],
      notes: row[4]
    };
  });

  return ContentService.createTextOutput(JSON.stringify({ status: 'success', data: result }))
    .setMimeType(ContentService.MimeType.JSON);
}
