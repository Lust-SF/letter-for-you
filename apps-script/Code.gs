const SHEET_NAME = 'Elecciones';

function doPost(request) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const data = JSON.parse(request.postData.contents);
    const sheet = getSheet();

    sheet.appendRow([
      data.id || '',
      data.choice || '',
      data.timestamp || '',
      new Date()
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(error) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  const sheet = getSheet();
  const values = sheet.getDataRange().getValues();
  const rows = values.slice(1);

  const summary = {
    total: rows.length,
    choice16: rows.filter((row) => String(row[1]) === '16').length,
    choice17: rows.filter((row) => String(row[1]) === '17').length
  };

  return ContentService
    .createTextOutput(JSON.stringify(summary))
    .setMimeType(ContentService.MimeType.JSON);
}

function getSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['ID', 'Eleccion', 'Fecha ISO', 'Fecha recibida']);
  }

  return sheet;
}
