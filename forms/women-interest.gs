/**
 * Spindles Women's player interest form: Google Apps Script backend.
 *
 * Lives in the "Spindles Women's Interest 2027" Google Sheet (jarron@spindlesunited.com) (Extensions → Apps Script).
 * Deployed as a web app (Execute as: Me, Who has access: Anyone). The page's women.js posts each submission here.
 * Each submission:
 *   1. is added as a new row on the "Responses" tab (new questions become new columns automatically)
 *   2. is emailed to everyone in NOTIFY, with Reply-To set to the player
 *
 * To change who gets emailed: edit NOTIFY below, save, then Deploy → Manage deployments → Edit → New version → Deploy.
 */
var NOTIFY = [
  // Add one address per line, e.g. 'name@example.com',
  // Left empty, it emails the Google account that owns this sheet.
];
var SHEET_NAME = 'Responses';

function doPost(e) {
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (data.website) return json_({ ok: true }); // spam trap filled in: pretend it worked, save nothing
    var fields = Array.isArray(data.fields) ? data.fields.slice(0, 60) : [];
    if (!fields.length) return json_({ ok: false, error: 'empty' });

    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      var ss = SpreadsheetApp.getActiveSpreadsheet();
      var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
      var headers = sh.getLastColumn() ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0] : [];
      if (!headers.length || !headers[0]) { headers = ['Submitted']; }
      fields.forEach(function (f) {
        var label = String(f.label || '').slice(0, 120);
        if (label && headers.indexOf(label) === -1) headers.push(label);
      });
      if (headers.indexOf('Page') === -1) headers.push('Page');
      sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
      sh.setFrozenRows(1);
      var row = headers.map(function (h) {
        if (h === 'Submitted') return new Date();
        if (h === 'Page') return String(data.page || '').slice(0, 300);
        var hit = fields.filter(function (f) { return f.label === h; })[0];
        return hit ? clean_(hit.value) : '';
      });
      sh.appendRow(row);
    } finally {
      lock.releaseLock();
    }

    var to = NOTIFY.filter(function (x) { return /@/.test(x); });
    if (!to.length) { try { to = [Session.getEffectiveUser().getEmail()]; } catch (e) {} } // no list yet: email the sheet's owner
    if (to.length) {
      var name = clean_(data.name) || 'A player';
      var rows = fields.map(function (f) {
        return '<tr><td style="padding:6px 12px 6px 0;color:#6b6d71;vertical-align:top;white-space:nowrap">' + html_(f.label) + '</td><td style="padding:6px 0;vertical-align:top">' + html_(f.value || '—').replace(/\n/g, '<br>') + '</td></tr>';
      }).join('');
      var opts = {
        name: 'Spindles United',
        htmlBody: '<div style="font-family:Arial,sans-serif;font-size:14px;color:#161616"><p><b>New Spindles Women\'s player interest</b></p><table style="border-collapse:collapse">' + rows + '</table><p style="margin-top:18px"><a href="' + SpreadsheetApp.getActiveSpreadsheet().getUrl() + '">Open the sheet</a></p></div>'
      };
      var reply = clean_(data.email);
      if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(reply)) opts.replyTo = reply;
      MailApp.sendEmail(to.join(','), 'Spindles Women\'s interest: ' + name, 'New Spindles Women\'s player interest from ' + name + '. Open the sheet to see the answers.', opts);
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message || err).slice(0, 200) });
  }
}

function doGet() { return json_({ ok: true, service: 'Spindles Women\'s interest form' }); }

function clean_(v) {
  var s = String(v == null ? '' : v).slice(0, 4000);
  return /^[=+\-@]/.test(s) ? "'" + s : s; // keep answers from running as spreadsheet formulas
}
function html_(v) { return String(v == null ? '' : v).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
