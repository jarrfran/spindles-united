/**
 * Spindles United contact form: Google Apps Script backend.
 *
 * Lives in the "Spindles United Contact Form" Google Sheet (jarron@spindlesunited.com), Extensions → Apps Script.
 * Deployed as a web app (Execute as: Me, Who has access: Anyone). The contact page's contact.js posts each submission here.
 * Every kind of message comes here: player interest, sponsors, volunteers and general questions.
 * Each submission:
 *   1. is added as a new row at the top of the "Responses" tab (newest first), with Status "New" and its Reason(s)
 *   2. is emailed to everyone in NOTIFY, with Reply-To set to the person who wrote in
 *
 * setup() lays out and styles the Responses tab. Run it once from the editor (it's safe to run again).
 * To change who gets emailed: edit NOTIFY, save, then Deploy → Manage deployments → Edit → New version → Deploy.
 */
var NOTIFY = [
  'jarron@spindlesunited.com',
  'jordan@spindlesunited.com',
  'jadesso.10@gmail.com'
];
var SHEET_NAME = 'Responses';

/* Column order on the sheet. h must match the form's field labels in contact.js; label is the header shown on the sheet. */
var COLUMNS = [
  { h: 'Submitted', w: 150 },
  { h: 'Status', w: 110 },
  { h: 'Reason for contact', label: 'Reason', w: 190, wrap: true },
  { h: 'First name', w: 120 },
  { h: 'Last name', w: 130 },
  { h: 'Email', w: 220 },
  { h: 'Phone', w: 130 },
  { h: 'Business or organization', label: 'Organization', w: 170 },
  { h: 'Message', w: 340, wrap: true },
  { h: 'Age', w: 60, center: true },
  { h: 'City of residence during summer', label: 'Summer city', w: 150 },
  { h: 'Position(s)', label: 'Positions', w: 170 },
  { h: 'Highest level played', label: 'Highest level', w: 190 },
  { h: 'Current or most recent club(s)', label: 'Club(s)', w: 190 },
  { h: 'Highlight video or profile link', label: 'Highlights', w: 200 },
  { h: 'Why do you want to play for Spindles?', label: 'Why Spindles', w: 320, wrap: true },
  { h: 'Tell us more about you as a player and a person', label: 'About the player', w: 380, wrap: true },
  { h: 'Keep me posted with Spindles news and updates', label: 'News opt-in', w: 100 },
  { h: 'Notes', w: 260, wrap: true }
];
var STATUSES = ['New', 'Replied', 'Follow up', 'Closed'];
/* Short names for the email subject */
var KINDS = { 'Joining as a player': 'Player interest', 'Sponsoring the club': 'Sponsor', 'Volunteering': 'Volunteer', 'Something else': 'General' };
var RED = '#d21f2b', INK = '#161616', BAND = '#f6f6f7';

function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    var first = ss.getSheets()[0];
    if (ss.getSheets().length === 1 && first.getLastRow() === 0) { sh = first.setName(SHEET_NAME); }
    else { sh = ss.insertSheet(SHEET_NAME, 0); }
  }
  var n = COLUMNS.length;
  // a column added to COLUMNS later is inserted in place, so answers already on the sheet stay under their headers
  for (var k = 0; k < n - 1 && k < sh.getMaxColumns(); k++) {
    var have = String(sh.getRange(1, k + 1).getValue() || '');
    if (have && have !== (COLUMNS[k].label || COLUMNS[k].h) && have === (COLUMNS[k + 1].label || COLUMNS[k + 1].h)) sh.insertColumnBefore(k + 1);
  }
  if (sh.getMaxColumns() < n) sh.insertColumnsAfter(sh.getMaxColumns(), n - sh.getMaxColumns());
  if (sh.getMaxColumns() > n) sh.deleteColumns(n + 1, sh.getMaxColumns() - n);
  if (sh.getMaxRows() < 500) sh.insertRowsAfter(sh.getMaxRows(), 500 - sh.getMaxRows());

  var head = sh.getRange(1, 1, 1, n);
  head.setValues([COLUMNS.map(function (c) { return c.label || c.h; })])
    .setBackground(RED).setFontColor('#ffffff').setFontWeight('bold').setFontFamily('Montserrat').setFontSize(10)
    .setVerticalAlignment('middle').setWrap(true);
  sh.setRowHeight(1, 40);
  sh.setFrozenRows(1);
  sh.setFrozenColumns(5);
  COLUMNS.forEach(function (c, i) { sh.setColumnWidth(i + 1, c.w); });

  var body = sh.getRange(2, 1, sh.getMaxRows() - 1, n);
  body.setFontFamily('Montserrat').setFontSize(10).setFontColor(INK).setVerticalAlignment('top').setWrap(false);
  sh.getRange(2, 1, sh.getMaxRows() - 1, 1).setNumberFormat('mmm d, yyyy h:mm am/pm');
  COLUMNS.forEach(function (c, i) {
    if (c.wrap) sh.getRange(2, i + 1, sh.getMaxRows() - 1, 1).setWrap(true);
    if (c.center) sh.getRange(2, i + 1, sh.getMaxRows() - 1, 1).setHorizontalAlignment('center');
  });

  sh.getBandings().forEach(function (b) { b.remove(); });
  sh.getRange(1, 1, sh.getMaxRows(), n).applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREY, true, false)
    .setHeaderRowColor(RED).setFirstRowColor('#ffffff').setSecondRowColor(BAND);

  var statusCol = sh.getRange(2, 2, sh.getMaxRows() - 1, 1);
  statusCol.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build())
    .setFontWeight('bold').setHorizontalAlignment('center');
  var rules = [
    ['New', '#fde7e9', '#a3141f'], ['Replied', '#e3f1e6', '#2f6b3d'], ['Follow up', '#fff4d6', '#8a5a00'], ['Closed', '#ececee', '#6b6d71']
  ].map(function (r) {
    return SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(r[0]).setBackground(r[1]).setFontColor(r[2]).setRanges([statusCol]).build();
  });
  sh.setConditionalFormatRules(rules);
  sh.setTabColor(RED);
  sortNewestFirst_(sh);
  ss.setActiveSheet(sh);
}

/* Newest submission first. setup() runs this; rows without a real date sort to the bottom. */
function sortNewestFirst_(sh) {
  var last = lastDataRow_(sh);
  if (last > 2) sh.getRange(2, 1, last - 1, COLUMNS.length).sort({ column: 1, ascending: false });
}

function doPost(e) {
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (data.website) return json_({ ok: true }); // spam trap filled in: pretend it worked, save nothing
    var fields = Array.isArray(data.fields) ? data.fields.slice(0, 60) : [];
    if (!fields.length) return json_({ ok: false, error: 'empty' });
    var byLabel = {};
    fields.forEach(function (f) { byLabel[String(f.label || '')] = f.value; });

    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      var ss = SpreadsheetApp.getActiveSpreadsheet();
      var sh = ss.getSheetByName(SHEET_NAME);
      if (!sh) { setup(); sh = ss.getSheetByName(SHEET_NAME); }
      var row = COLUMNS.map(function (c) {
        if (c.h === 'Submitted') return new Date();
        if (c.h === 'Status') return 'New';
        if (c.h === 'Notes') return '';
        return clean_(byLabel[c.h]);
      });
      // anything the form sends that has no column yet goes into Notes, so nothing is lost
      var extra = fields.filter(function (f) { return !COLUMNS.some(function (c) { return c.h === f.label; }); })
        .map(function (f) { return f.label + ': ' + f.value; }).join('\n');
      if (extra) row[row.length - 1] = clean_(extra);
      // newest submission goes at the top, right under the header
      var had = lastDataRow_(sh) >= 2;
      sh.insertRowBefore(2);
      var src = sh.getRange(had ? 3 : 4, 1, 1, row.length), dst = sh.getRange(2, 1, 1, row.length);
      src.copyTo(dst, SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
      src.copyTo(dst, SpreadsheetApp.CopyPasteType.PASTE_DATA_VALIDATION, false);
      dst.setValues([row]);
    } finally {
      lock.releaseLock();
    }

    var to = NOTIFY.filter(function (x) { return /@/.test(x); });
    if (!to.length) { try { to = [Session.getEffectiveUser().getEmail()]; } catch (e2) {} }
    if (to.length) {
      var name = clean_(data.name) || 'Someone';
      var picked = String(byLabel['Reason for contact'] || '').split(/,\s*/).filter(String);
      var kind = picked.map(function (r) { return KINDS[r] || r; }).join(' + ') || 'Message';
      var rows = fields.map(function (f) {
        return '<tr><td style="padding:7px 16px 7px 0;color:#6b6d71;vertical-align:top;white-space:nowrap;border-bottom:1px solid #eee">' + html_(f.label) +
          '</td><td style="padding:7px 0;vertical-align:top;border-bottom:1px solid #eee">' + html_(f.value || '—').replace(/\n/g, '<br>') + '</td></tr>';
      }).join('');
      var url = SpreadsheetApp.getActiveSpreadsheet().getUrl();
      var opts = {
        name: 'Spindles United',
        htmlBody: '<div style="font-family:Arial,sans-serif;font-size:14px;color:#161616;max-width:620px">' +
          '<div style="background:#d21f2b;color:#fff;padding:14px 18px;border-radius:10px 10px 0 0;font-weight:bold">Spindles United contact form: ' + html_(kind) + '</div>' +
          '<div style="border:1px solid #eee;border-top:0;padding:8px 18px 18px;border-radius:0 0 10px 10px"><table style="border-collapse:collapse;width:100%">' + rows + '</table>' +
          '<p style="margin:18px 0 0"><a href="' + url + '" style="color:#d21f2b;font-weight:bold">Open the sheet</a> &nbsp;·&nbsp; Reply to this email to answer ' + html_(name) + ' directly.</p></div></div>'
      };
      var reply = clean_(data.email);
      if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(reply)) opts.replyTo = reply;
      MailApp.sendEmail(to.join(','), 'Contact (' + kind + '): ' + name, 'New contact form message (' + kind + ') from ' + name + '. Open the sheet: ' + url, opts);
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message || err).slice(0, 200) });
  }
}

/* Run once from the editor if Google asks again for permission to send email. */
function checkEmail() {
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Spindles contact form: email check', 'Emails from the Spindles United contact form are working.');
}

function doGet() { return json_({ ok: true, service: 'Spindles United contact form' }); }

function lastDataRow_(sh) {
  var v = sh.getRange(1, 1, sh.getMaxRows(), 1).getValues();
  for (var i = v.length - 1; i >= 0; i--) if (v[i][0] !== '' && v[i][0] !== null) return i + 1;
  return 1;
}
function clean_(v) {
  var s = String(v == null ? '' : v).slice(0, 4000);
  return /^[=+\-@]/.test(s) ? "'" + s : s; // keep answers from running as spreadsheet formulas
}
function html_(v) { return String(v == null ? '' : v).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
