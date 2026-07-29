/**
 * Swim On The Go with Nicky — lead collector.
 *
 * Paste this into the Apps Script editor of the Google Sheet that will hold
 * the leads, then deploy it as a web app (Execute as: Me, Who has access:
 * Anyone). Setup steps are in the README.
 */

// The tab the leads are written into. Created automatically if it is missing.
var SHEET_NAME = 'Leads';

// Put an address here to get an email for every lead. Leave it empty for none.
var NOTIFY_EMAIL = '';

/**
 * Receives a lead from the website form.
 * The site posts with Content-Type text/plain, which keeps it a simple request
 * so the browser never sends a CORS preflight.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var data = readPayload_(e);

    var row = [
      new Date(),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.comments || '',
      data.source || ''
    ];

    getSheet_().appendRow(row);

    if (NOTIFY_EMAIL) {
      notify_(data);
    }

    return json_({ result: 'success' });
  } catch (err) {
    // Written to the sheet's execution log so a failure is never silent.
    console.error(err);
    return json_({ result: 'error', message: err.toString() });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Open the web app URL in a browser to confirm the deployment is live.
 * If you see this JSON, the URL is correct and ready to paste into the site.
 */
function doGet() {
  return json_({
    result: 'ok',
    message: 'Lead collector is live. Post a lead to this same URL.'
  });
}

/** Accepts a JSON body, and falls back to form fields if one is ever sent. */
function readPayload_(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (err) {
      // Not JSON, fall through to the parameters below.
    }
  }
  return (e && e.parameter) || {};
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['Time', 'Name', 'Email', 'Phone', 'Comments', 'Source']);
    sheet.getRange('A1:F1').setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function notify_(data) {
  var body =
    'New lead from the website.\n\n' +
    'Name: ' + (data.name || '') + '\n' +
    'Email: ' + (data.email || '') + '\n' +
    'Phone: ' + (data.phone || '') + '\n' +
    'Comments: ' + (data.comments || '') + '\n' +
    'Page: ' + (data.source || '') + '\n';

  MailApp.sendEmail(NOTIFY_EMAIL, 'New swimming class enquiry', body);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
