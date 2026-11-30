/**
 * Hirushi & Yasitha – Wedding Invitation
 * RSVP + Wishes → Google Sheets
 *
 * Sheet: https://docs.google.com/spreadsheets/d/14gzB3HVZZsxyHC74Z0V25BtooyIYnLGL6EDhPLn4zpI
 * The "RSVP" and "Wishes" tabs and their headers are created automatically.
 */

const SPREADSHEET_ID = '14gzB3HVZZsxyHC74Z0V25BtooyIYnLGL6EDhPLn4zpI';
const TIMEZONE = 'Asia/Colombo';
const HEADER_BG = '#B65A75'; // rose
const HEADER_FG = '#FFFFFF';
const BAND_BG = '#FCEBEF'; // light rose stripe

const SHEETS = {
  RSVP: {
    name: 'RSVP',
    headers: ['Timestamp', 'Full Name', 'Phone', 'Attendance', 'No. of Guests', 'Note', 'Invited As'],
    widths: [160, 200, 130, 160, 110, 300, 200],
    toRow: (p) => [now_(), p.name, p.phone, p.attendance, Number(p.guests) || 0, p.message, p.invitedAs],
  },
  WISHES: {
    name: 'Wishes',
    headers: ['Timestamp', 'Name', 'Message', 'Invited As'],
    widths: [160, 200, 460, 200],
    toRow: (p) => [now_(), p.name, p.message, p.invitedAs],
  },
};

/* ------------------------------ Web app ------------------------------ */

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const payload = parsePayload_(e);
    // Accepts {sheet:"RSVP"|"WISHES"} (also {type:"rsvp"|"wish"})
    let key = String(payload.sheet || payload.type || '').toUpperCase();
    if (key === 'WISH') key = 'WISHES';
    const config = SHEETS[key];
    if (!config) return json_({ ok: false, error: 'Unknown sheet. Use RSVP or WISHES.' });

    const clean = {};
    Object.keys(payload).forEach((k) => (clean[k] = sanitize_(payload[k])));

    const sheet = getSheet_(config);
    sheet.appendRow(config.toRow(clean));
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String((err && err.message) || err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json_({ ok: true, message: 'Hirushi & Yasitha invitation endpoint is running.' });
}

/** Run once from the editor (optional) to create both tabs immediately. */
function setupSheets() {
  Object.keys(SHEETS).forEach((k) => getSheet_(SHEETS[k]));
}

/* ------------------------------ Helpers ------------------------------ */

/** Returns the tab, creating it and writing styled headers when needed. */
function getSheet_(config) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(config.name);
  if (!sheet) sheet = ss.insertSheet(config.name);

  const n = config.headers.length;
  const current = sheet.getLastRow() > 0 ? sheet.getRange(1, 1, 1, n).getValues()[0] : [];
  const hasHeaders = config.headers.every((h, i) => current[i] === h);

  if (!hasHeaders) {
    if (sheet.getLastRow() > 0) sheet.insertRowBefore(1);
    sheet.getRange(1, 1, 1, n)
      .setValues([config.headers])
      .setFontWeight('bold')
      .setFontColor(HEADER_FG)
      .setBackground(HEADER_BG)
      .setHorizontalAlignment('center')
      .setVerticalAlignment('middle');
    sheet.setRowHeight(1, 32);
    sheet.setFrozenRows(1);
    config.widths.forEach((w, i) => sheet.setColumnWidth(i + 1, w));
    sheet.getRange(2, 1, sheet.getMaxRows() - 1, n).setWrap(true).setVerticalAlignment('top');

    // Alternating light-rose rows (skip if banding already exists)
    if (sheet.getBandings().length === 0) {
      sheet.getRange(1, 1, sheet.getMaxRows(), n)
        .applyRowBanding(SpreadsheetApp.BandingTheme.PINK, true, false)
        .setHeaderRowColor(HEADER_BG)
        .setFirstRowColor('#FFFFFF')
        .setSecondRowColor(BAND_BG);
    }

    // Remove the empty default "Sheet1" once our tabs exist
    const def = ss.getSheetByName('Sheet1');
    if (def && def.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(def);
  }
  return sheet;
}

function parsePayload_(e) {
  const body = e && e.postData && e.postData.contents;
  if (body) {
    try {
      return JSON.parse(body);
    } catch (_) {
      /* fall through to form params */
    }
  }
  return (e && e.parameter) || {};
}

/** Trims, limits length and stops spreadsheet formula injection. */
function sanitize_(value) {
  let s = String(value == null ? '' : value).trim().slice(0, 1000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function now_() {
  return Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm:ss');
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
