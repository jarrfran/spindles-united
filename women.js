/* Spindles Women's player interest form (unlisted page, data-su="women").
   - Buttons with data-w-open open the form in a pop-up. Linking to the page with #interest-form opens it straight away.
   - Submissions go to the "Spindles Women's Interest" Google Sheet through its Apps Script web app (CONFIG.endpoint),
     which saves the answers as a new row and emails everyone on its notify list. Source: forms/women-interest.gs
   To change the form: edit FIELDS below. New columns appear in the sheet automatically. */
(function () {
  if (window.SUWomen) return;

  var CONFIG = {
    endpoint: 'https://script.google.com/macros/s/AKfycbydsEVn0ghW1Sd8YYu0ljyc8QAOTtqS8Nw0HleGJOPcCV17nCs8Zq11jrtxQP1E3dCz/exec' // Web app URL of the Apps Script (ends in /exec). Empty = form shows a "not switched on yet" note.
  };

  var POSITIONS = ['Goalkeeper', 'Defender', 'Midfielder', 'Forward'];
  var LEVELS = ['High school', 'Club / academy (ECNL, GA, etc.)', 'College: NCAA D1', 'College: NCAA D2', 'College: NCAA D3', 'College: NAIA / JUCO', 'Semi-pro / amateur league', 'Recreational'];
  function f(type, label, o) { o = o || {}; o.type = type; o.label = label; return o; }
  var SECTIONS = [
    { title: 'About you', fields: [
      f('text', 'First name', { req: true, auto: 'given-name' }),
      f('text', 'Last name', { req: true, auto: 'family-name' }),
      f('email', 'Email', { req: true, auto: 'email' }),
      f('tel', 'Phone', { auto: 'tel' }),
      f('number', 'Age', { req: true, small: true, min: 14, max: 60 }),
      f('text', 'City of residence during summer', { help: 'Spindles is based in Cohoes, NY.' })
    ] },
    { title: 'Your football', fields: [
      f('checks', 'Position(s)', { req: true, options: POSITIONS, wide: true }),
      f('select', 'Highest level played', { req: true, options: LEVELS }),
      f('text', 'Current or most recent club(s)', { help: 'College, high school, club, amateur, etc.' }),
      f('url', 'Highlight video or profile link', { placeholder: 'https://', wide: true }),
      f('textarea', 'Why do you want to play for Spindles?', { wide: true })
    ] },
    { title: '', fields: [
      f('check', 'Keep me posted with Spindles news and updates', { wide: true })
    ] }
  ];
  var FIELDS = [];
  SECTIONS.forEach(function (s) { s.fields.forEach(function (fd) { fd._id = 'w' + FIELDS.length; FIELDS.push(fd); }); });

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var CSS = '' +
    '.su-wf{position:fixed;inset:0;z-index:10000;display:grid;place-items:center;padding:24px;background:rgba(10,10,11,.55);opacity:0;transition:opacity .25s cubic-bezier(.23,1,.32,1)}' +
    '.su-wf.is-open{opacity:1}' +
    '.su-wf-card{position:relative;width:min(720px,100%);max-height:min(88vh,920px);overflow:auto;overscroll-behavior:contain;background:#fff;color:#161616;border-radius:20px;box-shadow:0 24px 80px rgba(0,0,0,.35);font-family:var(--su-body,arboria,Arial,sans-serif);transform:scale(.96);transition:transform .25s cubic-bezier(.23,1,.32,1)}' +
    '.su-wf.is-open .su-wf-card{transform:none}' +
    '.su-wf-head{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:24px 28px 18px;background:#fff;border-bottom:1px solid #ececee}' +
    '.su-wf-head small{display:block;color:#d21f2b;font-size:13px;font-weight:600}' +
    '.su-wf-head h2{margin:6px 0 0;font-size:clamp(24px,3vw,30px);line-height:1.1}' +
    '.su-wf-x{flex:none;width:40px;height:40px;border-radius:12px;border:1px solid #e2e2e4;background:#f6f6f7;font-size:22px;line-height:1;color:#161616;cursor:pointer}' +
    '.su-wf-x:active{transform:scale(.95)}' +
    '.su-wf-body{padding:8px 28px 28px}' +
    '.su-wf-sec{margin-top:22px}.su-wf-sec h3{font-size:15px;margin:0 0 12px;color:#5d6066;font-weight:600}' +
    '.su-wf-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px 16px}' +
    '.su-wf-f{display:flex;flex-direction:column;gap:7px;min-width:0}.su-wf-f.wide{grid-column:1/-1}' +
    '.su-wf-f>label,.su-wf-f>span.su-wf-l{font-size:14px;font-weight:600}.su-wf-f i{font-style:normal;color:#d21f2b;margin-left:3px}' +
    '.su-wf-f small{color:#6b6d71;font-size:12px;line-height:1.5}' +
    '.su-wf-f input:not([type=checkbox]),.su-wf-f select,.su-wf-f textarea{box-sizing:border-box;width:100%;min-height:48px;padding:12px 14px;border:1px solid #d8d8db;border-radius:12px;background:#fafafa;color:#161616;font:16px/1.4 var(--su-body,arboria,Arial,sans-serif)}' +
    '.su-wf-f textarea{min-height:120px;resize:vertical}' +
    '.su-wf-f input:focus-visible,.su-wf-f select:focus-visible,.su-wf-f textarea:focus-visible{outline:2px solid #d21f2b;outline-offset:2px;border-color:#d21f2b;background:#fff}' +
    '.su-wf-checks{display:flex;flex-wrap:wrap;gap:8px}' +
    '.su-wf-checks label{display:inline-flex;align-items:center;gap:8px;padding:10px 14px;border:1px solid #d8d8db;border-radius:12px;background:#fafafa;font-size:15px;cursor:pointer;user-select:none;-webkit-user-select:none}' +
    '.su-wf-checks label:has(input:checked){border-color:#d21f2b;background:#fff3f4}' +
    '.su-wf-checks input,.su-wf-one input{accent-color:#d21f2b;width:18px;height:18px}' +
    '.su-wf-one{display:flex;align-items:flex-start;gap:10px;font-size:15px;font-weight:500;cursor:pointer}' +
    '.su-wf-f.is-bad input,.su-wf-f.is-bad select,.su-wf-f.is-bad textarea,.su-wf-f.is-bad .su-wf-checks label{border-color:#c4202b}' +
    '.su-wf-f.is-bad>small.su-wf-err{display:block;color:#c4202b}.su-wf-err{display:none}' +
    '.su-wf .su-wf-go,.su-wf .su-wf-close{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 24px;border-radius:12px;border:1px solid rgba(0,0,0,.5);background:linear-gradient(180deg,#d6414b 0%,#ce1d29 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 -1px 0 rgba(0,0,0,.3);color:#fff;font:700 15px/1 var(--su-body,arboria,Arial,sans-serif);letter-spacing:-.01em;cursor:pointer;transition:transform .16s cubic-bezier(.23,1,.32,1),filter .15s ease}' +
    '.su-wf .su-wf-go:hover,.su-wf .su-wf-close:hover{filter:brightness(1.06) saturate(1.05)}.su-wf .su-wf-go:active,.su-wf .su-wf-close:active{transform:scale(.97);filter:brightness(.96)}.su-wf .su-wf-go:disabled{opacity:.6;cursor:default}' +
    '.su-wf-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}' +
    '.su-wf-foot{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-top:26px}' +
    '.su-wf-msg{color:#c4202b;font-size:14px}' +
    '.su-wf-done{text-align:center;padding:48px 28px 56px}.su-wf-done b{display:inline-grid;place-items:center;width:56px;height:56px;border-radius:50%;background:#d21f2b;color:#fff;font-size:26px}' +
    '.su-wf-done h3{font-size:26px;margin:18px 0 0}.su-wf-done p{color:#5d6066;margin:10px auto 24px;max-width:40ch;line-height:1.6}' +
    '@media (max-width:640px){.su-wf{padding:0;place-items:end stretch}.su-wf-card{width:100%;max-height:92vh;max-height:92dvh;border-radius:20px 20px 0 0;transform:translateY(24px)}.su-wf-grid{grid-template-columns:1fr}.su-wf-head{padding:20px 20px 14px}.su-wf-body{padding:4px 20px calc(24px + env(safe-area-inset-bottom,0px))}}' +
    '@media (prefers-reduced-motion:reduce){.su-wf,.su-wf-card{transition:opacity .15s ease!important;transform:none!important}}';

  function fieldHTML(fd) {
    var id = fd._id, star = fd.req ? '<i aria-hidden="true">*</i>' : '', help = fd.help ? '<small id="' + id + '-h">' + esc(fd.help) + '</small>' : '';
    var desc = fd.help ? ' aria-describedby="' + id + '-h"' : '', req = fd.req ? ' required aria-required="true"' : '';
    var cls = 'su-wf-f' + (fd.wide || fd.type === 'textarea' ? ' wide' : '');
    var err = '<small class="su-wf-err">' + (fd.type === 'checks' ? 'Pick at least one.' : 'Please fill this in.') + '</small>';
    if (fd.type === 'checks') return '<div class="' + cls + '" data-f="' + id + '" role="group" aria-labelledby="' + id + '-l"><span class="su-wf-l" id="' + id + '-l">' + esc(fd.label) + star + '</span><div class="su-wf-checks">' +
      fd.options.map(function (o) { return '<label><input type="checkbox" name="' + id + '" value="' + esc(o) + '">' + esc(o) + '</label>'; }).join('') + '</div>' + help + err + '</div>';
    if (fd.type === 'check') return '<div class="' + cls + '" data-f="' + id + '"><label class="su-wf-one"><input type="checkbox" id="' + id + '" name="' + id + '" value="Yes">' + esc(fd.label) + '</label></div>';
    var input;
    if (fd.type === 'select') input = '<select id="' + id + '" name="' + id + '"' + req + desc + '><option value="">Choose one</option>' + fd.options.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select>';
    else if (fd.type === 'textarea') input = '<textarea id="' + id + '" name="' + id + '"' + req + desc + '></textarea>';
    else input = '<input type="' + fd.type + '" id="' + id + '" name="' + id + '"' + req + desc +
      (fd.auto ? ' autocomplete="' + fd.auto + '"' : '') + (fd.placeholder ? ' placeholder="' + esc(fd.placeholder) + '"' : '') +
      (fd.min != null ? ' min="' + fd.min + '"' : '') + (fd.max != null ? ' max="' + fd.max + '"' : '') +
      (fd.type === 'number' ? ' inputmode="numeric"' : '') + (fd.type === 'email' ? ' autocapitalize="none" spellcheck="false"' : '') + '>';
    return '<div class="' + cls + '" data-f="' + id + '"><label for="' + id + '">' + esc(fd.label) + star + '</label>' + input + help + err + '</div>';
  }

  var ov = null, lastFocus = null;
  function formHTML() {
    return '<form class="su-wf-form" novalidate><div class="su-wf-head"><div><small>Spindles Women’s</small><h2 id="su-wf-title">Player Interest Form</h2></div><button type="button" class="su-wf-x" aria-label="Close">×</button></div>' +
      '<div class="su-wf-body">' + SECTIONS.map(function (s) {
        return '<div class="su-wf-sec">' + (s.title ? '<h3>' + esc(s.title) + '</h3>' : '') + '<div class="su-wf-grid">' + s.fields.map(fieldHTML).join('') + '</div></div>';
      }).join('') +
      '<div class="su-wf-hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>' +
      '<div class="su-wf-foot"><button type="submit" class="su-club-btn su-stream-btn su-wf-go">Submit</button><span class="su-wf-msg" role="alert" hidden></span></div></div></form>';
  }
  function val(fd, form) {
    if (fd.type === 'checks') return Array.prototype.filter.call(form.querySelectorAll('input[name="' + fd._id + '"]'), function (i) { return i.checked; }).map(function (i) { return i.value; }).join(', ');
    var el = form.querySelector('#' + fd._id);
    if (fd.type === 'check') return el.checked ? 'Yes' : 'No';
    return el ? el.value.trim() : '';
  }
  function check(form) {
    var bad = null;
    FIELDS.forEach(function (fd) {
      var box = form.querySelector('[data-f="' + fd._id + '"]'), v = val(fd, form), wrong = false;
      if (fd.req && !v) wrong = true;
      if (v && fd.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) wrong = true;
      if (v && fd.type === 'number' && (isNaN(+v) || (fd.min != null && +v < fd.min) || (fd.max != null && +v > fd.max))) wrong = true;
      box.classList.toggle('is-bad', wrong);
      var inp = box.querySelector('input,select,textarea'); if (inp && fd.type !== 'checks') inp.setAttribute('aria-invalid', wrong ? 'true' : 'false');
      if (wrong && !bad) bad = box;
    });
    if (bad) {
      bad.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
      var i = bad.querySelector('input,select,textarea'); if (i) setTimeout(function () { try { i.focus({ preventScroll: true }); } catch (e) {} }, 250);
    }
    return !bad;
  }
  function close() {
    if (!ov) return;
    var o = ov; ov = null;
    o.classList.remove('is-open');
    document.documentElement.style.overflow = '';
    setTimeout(function () { o.remove(); }, 260);
    if (location.hash === '#interest-form') history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function open() {
    if (ov) return;
    lastFocus = document.activeElement;
    ov = document.createElement('div');
    ov.className = 'su-wf';
    ov.innerHTML = '<div class="su-wf-card" role="dialog" aria-modal="true" aria-labelledby="su-wf-title">' + formHTML() + '</div>';
    document.body.appendChild(ov);
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (ov) ov.classList.add('is-open'); }); });
    var card = ov.querySelector('.su-wf-card'), form = ov.querySelector('form');
    ov.addEventListener('mousedown', function (e) { if (e.target === ov) close(); });
    ov.querySelector('.su-wf-x').onclick = close;
    ov.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = Array.prototype.filter.call(card.querySelectorAll('button,input,select,textarea,a[href]'), function (x) { return !x.disabled && x.tabIndex !== -1 && x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
    form.addEventListener('input', function (e) { var b = e.target.closest('.su-wf-f.is-bad'); if (b) b.classList.remove('is-bad'); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = form.querySelector('.su-wf-msg'); msg.hidden = true;
      if (!check(form)) return;
      if (!CONFIG.endpoint) { msg.textContent = 'Online submissions aren’t switched on yet. Please check back soon.'; msg.hidden = false; return; }
      var btn = form.querySelector('.su-wf-go'); btn.disabled = true; btn.textContent = 'Sending…';
      var out = FIELDS.map(function (fd) { return { label: fd.label, value: val(fd, form) }; });
      var first = val(FIELDS[0], form), lastN = val(FIELDS[1], form), email = val(FIELDS[2], form);
      fetch(CONFIG.endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ form: 'women-interest', title: 'Spindles Women’s Player Interest', fields: out, email: email, name: (first + ' ' + lastN).trim(), website: form.website.value, page: location.href }) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j || !j.ok) throw new Error((j && j.error) || 'failed');
          card.innerHTML = '<div class="su-wf-head"><div><small>Spindles Women’s</small><h2 id="su-wf-title">Player Interest Form</h2></div><button type="button" class="su-wf-x" aria-label="Close">×</button></div>' +
            '<div class="su-wf-done" role="status"><b aria-hidden="true">✓</b><h3>Thanks, ' + esc(first) + '. You’re on the list.</h3><p>We’ll be in touch at ' + esc(email) + ' as plans for Spindles Women’s come together.</p><button type="button" class="su-club-btn su-stream-btn su-wf-close">Done</button></div>';
          card.querySelectorAll('.su-wf-x,.su-wf-close').forEach(function (b) { b.onclick = close; });
          card.scrollTop = 0; card.querySelector('.su-wf-close').focus();
        })
        .catch(function () {
          btn.disabled = false; btn.textContent = 'Submit';
          msg.textContent = 'Sorry, that didn’t go through. Please try again in a moment.'; msg.hidden = false;
        });
    });
    setTimeout(function () { var i = form.querySelector('input'); if (i) i.focus({ preventScroll: true }); }, 60);
  }

  window.SUWomen = function (root) {
    if (!document.getElementById('su-wf-css')) { var st = document.createElement('style'); st.id = 'su-wf-css'; st.textContent = CSS; document.head.appendChild(st); }
    root.addEventListener('click', function (e) { if (e.target.closest('[data-w-open]')) { e.preventDefault(); open(); } });
    if (location.hash === '#interest-form' || location.hash === '#form') setTimeout(open, 300);
  };
  window.SUWomen.open = open;
})();
