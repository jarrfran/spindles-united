/* Contact page (data-su="contact").
   - Our own contact form sits in [data-c-form] (pages/contact.html). Squarespace's old form block on the page is hidden once ours is in place.
   - "Joining as a player" opens the player profile questions; sponsors and general messages never see them.
   - Submissions go to the "Spindles United Contact Form" Google Sheet through its Apps Script web app (CONFIG.endpoint),
     which saves each one as a new row and emails everyone on its notify list. Source: forms/contact.gs
   - The three reason cards at the top tick the matching reason and scroll to the form. ?reason=player|sponsor|volunteer does the same on arrival. */
(function () {
  if (window.SUContact) return;

  var CONFIG = {
    endpoint: 'https://script.google.com/macros/s/AKfycbz42HgKt096MjtgrasvXEj9ZcnnmdST4XXyLiMrpiTJi9yjntBKiX9zmrqsImVfTLFA/exec' // Web app URL of the Apps Script (ends in /exec). Empty = Squarespace's old form stays in use.
  };

  var REASONS = { player: 'Joining as a player', sponsor: 'Sponsoring the club', volunteer: 'Volunteering', other: 'Something else' };
  var POSITIONS = ['Goalkeeper', 'Defender', 'Midfielder', 'Forward'];
  var LEVELS = ['High school', 'Club / academy (ECNL, MLS NEXT, etc.)', 'College: NCAA D1', 'College: NCAA D2', 'College: NCAA D3', 'College: NAIA / JUCO', 'Semi-pro / amateur league', 'Recreational'];
  function f(type, label, o) { o = o || {}; o.type = type; o.label = label; return o; }
  var SECTIONS = [
    { title: 'Your details', fields: [
      f('text', 'First name', { req: true, auto: 'given-name' }),
      f('text', 'Last name', { req: true, auto: 'family-name' }),
      f('email', 'Email', { req: true, auto: 'email' }),
      f('tel', 'Phone', { auto: 'tel' })
    ] },
    { title: 'What’s this about?', fields: [
      f('checks', 'Reason for contact', { req: true, options: [REASONS.player, REASONS.sponsor, REASONS.volunteer, REASONS.other], wide: true, key: 'reason', help: 'Pick as many as apply.' }),
      f('text', 'Business or organization', { wide: true, auto: 'organization', when: REASONS.sponsor }),
      f('textarea', 'Message', { req: true, wide: true, notWhen: REASONS.player, optNote: 'Optional for players' })
    ] },
    { title: 'Player profile', when: REASONS.player, intro: 'The UPL is an 18+ league. Players need to be 18 by the start of the season in mid-May.', fields: [
      f('number', 'Age', { req: true, small: true, min: 15, max: 60 }),
      f('text', 'City of residence during summer', { help: 'Spindles plays in Waterford, NY.' }),
      f('checks', 'Position(s)', { req: true, options: POSITIONS, wide: true }),
      f('select', 'Highest level played', { req: true, options: LEVELS }),
      f('text', 'Current or most recent club(s)', { help: 'College, high school, club, amateur, etc.' }),
      f('url', 'Highlight video or profile link', { placeholder: 'https://', wide: true, note: 'If available' }),
      f('textarea', 'Why do you want to play for Spindles?', { wide: true }),
      f('textarea', 'Tell us more about you as a player and a person', { wide: true, tall: true, help: 'Your playing background, what you do away from football, anything that helps us get to know you. Write as much as you like.' })
    ] },
    { title: '', fields: [
      f('check', 'Keep me posted with Spindles news and updates', { wide: true })
    ] }
  ];
  var FIELDS = [];
  SECTIONS.forEach(function (s) { s.fields.forEach(function (fd) { fd._id = 'c' + FIELDS.length; fd._sec = s; FIELDS.push(fd); }); });
  var REASON_FIELD = FIELDS.filter(function (fd) { return fd.key === 'reason'; })[0];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function reduce() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }

  var CSS = '' +
    '.su-contact-form-area{background:#f7f7f7;padding:clamp(36px,5vw,64px) 0 clamp(56px,7vw,96px);scroll-margin-top:90px}' +
    '.su-contact-form-area .su-cf-head{max-width:720px;margin:0 0 clamp(20px,2.6vw,28px)}.su-contact-form-area .su-cf-head h2{margin:10px 0 0}' +
    '.su-cf-card{background:#fff;color:#161616;border:1px solid #e2e2e4;border-radius:20px;box-shadow:0 1px 2px rgba(0,0,0,.04);font-family:var(--su-body,arboria,Arial,sans-serif)}' +
    '.su-cf-body{padding:clamp(8px,2vw,12px) clamp(22px,4vw,40px) clamp(26px,4vw,40px)}' +
    '.su-cf-sec{margin-top:34px}.su-cf-card .su-cf-sec h3{font:700 clamp(20px,2vw,23px)/1.25 var(--su-body,arboria,Arial,sans-serif)!important;margin:0 0 18px;color:#161616;letter-spacing:-.01em!important;text-transform:none!important}' +
    '.su-cf-sec>.su-cf-intro{margin:-8px 0 18px;color:#5d6066;font-size:14px;line-height:1.55;max-width:62ch}' +
    '.su-cf-sec.is-player{margin-top:30px;padding:clamp(18px,2.4vw,26px);border:1px solid #f1cdd0;border-radius:16px;background:#fffafa}.su-cf-sec.is-player h3{margin-top:0}' +
    '.su-cf-sec[hidden],.su-cf-f[hidden]{display:none!important}' +
    '.su-cf-reveal{animation:suCfIn .34s cubic-bezier(.23,1,.32,1) both}@keyframes suCfIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}' +
    '@media (prefers-reduced-motion:reduce){.su-cf-reveal{animation:none}}' +
    '.su-cf-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px 18px}' +
    '.su-cf-f{display:flex;flex-direction:column;gap:7px;min-width:0}.su-cf-f.wide{grid-column:1/-1}' +
    '.su-cf-f>label,.su-cf-f>span.su-cf-l{font-size:14px;font-weight:600}.su-cf-f i{font-style:normal;color:#d21f2b;margin-left:3px}' +
    '.su-cf-f small{color:#6b6d71;font-size:12px;line-height:1.5}.su-cf-f .su-cf-note{margin-left:8px;color:#8a8c91;font-size:13px;font-weight:400}' +
    '.su-cf-f input:not([type=checkbox]),.su-cf-f select,.su-cf-f textarea{box-sizing:border-box;width:100%;min-height:50px;padding:12px 14px;border:1px solid #d8d8db;border-radius:12px;background:#fafafa;color:#161616;font:16px/1.4 var(--su-body,arboria,Arial,sans-serif);transition:border-color .15s ease,background-color .15s ease}' +
    '.su-cf-f textarea{min-height:140px;resize:vertical}.su-cf-f textarea.is-tall{min-height:200px}' +
    '.su-cf-f input:focus-visible,.su-cf-f select:focus-visible,.su-cf-f textarea:focus-visible{outline:2px solid #d21f2b;outline-offset:2px;border-color:#d21f2b;background:#fff}' +
    '.su-cf-checks{display:flex;flex-wrap:wrap;gap:8px}' +
    '.su-cf-card .su-cf-checks label{min-height:0!important;height:auto!important;margin:0!important;line-height:1.2!important}' +
    '.su-cf-checks label{display:inline-flex;align-items:center;gap:8px;padding:11px 15px;border:1px solid #d8d8db;border-radius:12px;background:#fafafa;font-size:15px;cursor:pointer;user-select:none;-webkit-user-select:none;transition:border-color .16s ease,background-color .16s ease,transform .16s cubic-bezier(.23,1,.32,1)}.su-cf-checks label:active{transform:scale(.98)}' +
    '@media (hover:hover) and (pointer:fine){.su-cf-checks label:hover{border-color:#b9bac0}.su-cf-checks label:has(input:checked):hover{border-color:#d21f2b}}' +
    '.su-cf-checks label:has(input:checked){border-color:#d21f2b;background:#fff3f4}' +
    '.su-cf-one{display:flex;align-items:center;gap:10px;font-size:15px;font-weight:500;cursor:pointer}' +
    '.su-cf-f.is-bad input,.su-cf-f.is-bad select,.su-cf-f.is-bad textarea,.su-cf-f.is-bad .su-cf-checks label{border-color:#c4202b}' +
    '.su-cf-f.is-bad>small.su-cf-err{display:block;color:#c4202b}.su-cf-err{display:none}' +
    '.su-cf-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}' +
    '.su-cf-foot{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-top:30px;padding-top:24px;border-top:1px solid #ececee}' +
    '.su-cf-msg{color:#c4202b;font-size:14px}' +
    '.su-cf-go{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 28px;border-radius:12px;border:1px solid rgba(0,0,0,.5);background:linear-gradient(180deg,#d6414b 0%,#ce1d29 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 -1px 0 rgba(0,0,0,.3);color:#fff;font:700 16px/1 var(--su-body,arboria,Arial,sans-serif);letter-spacing:-.01em;cursor:pointer;transition:transform .16s cubic-bezier(.23,1,.32,1),filter .15s ease}' +
    '@media (hover:hover) and (pointer:fine){.su-cf-go:hover{filter:brightness(1.06) saturate(1.05)}}.su-cf-go:active{transform:scale(.97);filter:brightness(.96)}.su-cf-go:disabled{opacity:.6;cursor:default}' +
    '.su-cf-done{text-align:center;padding:56px 28px 60px;outline:none}.su-cf-done b{display:inline-grid;place-items:center;width:56px;height:56px;border-radius:50%;background:#d21f2b;color:#fff;font-size:26px}' +
    '.su-cf-done h3{font-size:26px;margin:18px 0 0;color:#161616}.su-cf-done p{color:#5d6066;margin:10px auto 0;max-width:42ch;line-height:1.6}' +
    '.su-cf-done .su-club-btn{margin-top:24px}' +
    '.su-contact-old-form{display:none!important}' +
    '@media (max-width:640px){.su-cf-grid{grid-template-columns:1fr}.su-cf-go{width:100%}.su-cf-sec.is-player{padding:16px}}';

  function fieldHTML(fd) {
    var id = fd._id, star = (fd.req ? '<i aria-hidden="true">*</i>' : '') + (fd.optNote ? '<span class="su-cf-note" data-opt hidden>' + esc(fd.optNote) + '</span>' : '') + (fd.note ? '<span class="su-cf-note">' + esc(fd.note) + '</span>' : '');
    var help = fd.help ? '<small id="' + id + '-h">' + esc(fd.help) + '</small>' : '';
    var desc = fd.help ? ' aria-describedby="' + id + '-h"' : '', req = fd.req ? ' aria-required="true"' : '';
    var cls = 'su-cf-f' + (fd.wide || fd.type === 'textarea' ? ' wide' : '');
    var cond = fd.when ? ' data-when="' + esc(fd.when) + '" hidden' : '';
    var err = '<small class="su-cf-err">' + (fd.type === 'checks' ? 'Pick at least one.' : fd.type === 'email' ? 'Please enter a valid email.' : 'Please fill this in.') + '</small>';
    if (fd.type === 'checks') return '<div class="' + cls + '" data-f="' + id + '" role="group" aria-labelledby="' + id + '-l"' + cond + '><span class="su-cf-l" id="' + id + '-l">' + esc(fd.label) + star + '</span><div class="su-cf-checks">' +
      fd.options.map(function (o) { return '<label><input type="checkbox" name="' + id + '" value="' + esc(o) + '">' + esc(o) + '</label>'; }).join('') + '</div>' + help + err + '</div>';
    if (fd.type === 'check') return '<div class="' + cls + '" data-f="' + id + '"' + cond + '><label class="su-cf-one"><input type="checkbox" id="' + id + '" name="' + id + '" value="Yes">' + esc(fd.label) + '</label></div>';
    var input;
    if (fd.type === 'select') input = '<select id="' + id + '" name="' + id + '"' + req + desc + '><option value="">Choose one</option>' + fd.options.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select>';
    else if (fd.type === 'textarea') input = '<textarea id="' + id + '" name="' + id + '"' + (fd.tall ? ' class="is-tall"' : '') + req + desc + '></textarea>';
    else input = '<input type="' + fd.type + '" id="' + id + '" name="' + id + '"' + req + desc +
      (fd.auto ? ' autocomplete="' + fd.auto + '"' : '') + (fd.placeholder ? ' placeholder="' + esc(fd.placeholder) + '"' : '') +
      (fd.min != null ? ' min="' + fd.min + '"' : '') + (fd.max != null ? ' max="' + fd.max + '"' : '') +
      (fd.type === 'number' ? ' inputmode="numeric"' : '') + (fd.type === 'email' ? ' autocapitalize="none" spellcheck="false"' : '') + '>';
    return '<div class="' + cls + '" data-f="' + id + '"' + cond + '><label for="' + id + '">' + esc(fd.label) + star + '</label>' + input + help + err + '</div>';
  }

  function formHTML() {
    return '<form class="su-cf-form" novalidate><div class="su-cf-body">' + SECTIONS.map(function (s) {
        return '<div class="su-cf-sec' + (s.when === REASONS.player ? ' is-player' : '') + '"' + (s.when ? ' data-when="' + esc(s.when) + '" hidden' : '') + '>' +
          (s.title ? '<h3>' + esc(s.title) + '</h3>' : '') + (s.intro ? '<p class="su-cf-intro">' + esc(s.intro) + '</p>' : '') +
          '<div class="su-cf-grid">' + s.fields.map(fieldHTML).join('') + '</div></div>';
      }).join('') +
      '<div class="su-cf-hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>' +
      '<div class="su-cf-foot"><button type="submit" class="su-cf-go">Send Message</button><span class="su-cf-msg" role="alert" hidden></span></div></div></form>';
  }

  function reasons(form) { return Array.prototype.filter.call(form.querySelectorAll('input[name="' + REASON_FIELD._id + '"]'), function (i) { return i.checked; }).map(function (i) { return i.value; }); }
  function shown(fd, form) {
    var picked = reasons(form);
    if (fd.when && picked.indexOf(fd.when) < 0) return false;
    if (fd._sec.when && picked.indexOf(fd._sec.when) < 0) return false;
    return true;
  }
  function required(fd, form) { return fd.req && !(fd.notWhen && reasons(form).indexOf(fd.notWhen) >= 0); }
  function val(fd, form) {
    if (fd.type === 'checks') return Array.prototype.filter.call(form.querySelectorAll('input[name="' + fd._id + '"]'), function (i) { return i.checked; }).map(function (i) { return i.value; }).join(', ');
    var el = form.querySelector('#' + fd._id);
    if (fd.type === 'check') return el.checked ? 'Yes' : 'No';
    return el ? el.value.trim() : '';
  }
  /* Show or hide the player questions (and the sponsor's organization field) to match the ticked reasons */
  function sync(form, animate) {
    var picked = reasons(form);
    form.querySelectorAll('[data-when]').forEach(function (el) {
      var on = picked.indexOf(el.getAttribute('data-when')) >= 0, was = !el.hidden;
      el.hidden = !on;
      if (on && !was && animate) { el.classList.remove('su-cf-reveal'); void el.offsetWidth; el.classList.add('su-cf-reveal'); }
    });
    FIELDS.forEach(function (fd) {
      if (!fd.notWhen) return;
      var box = form.querySelector('[data-f="' + fd._id + '"]'), opt = picked.indexOf(fd.notWhen) >= 0;
      box.querySelector('i').hidden = opt;
      var n = box.querySelector('[data-opt]'); if (n) n.hidden = !opt;
      box.querySelector('textarea,input').setAttribute('aria-required', opt ? 'false' : 'true');
      if (opt) box.classList.remove('is-bad');
    });
  }
  function check(form) {
    var bad = null;
    FIELDS.forEach(function (fd) {
      var box = form.querySelector('[data-f="' + fd._id + '"]'), v = val(fd, form), wrong = false;
      if (shown(fd, form)) {
        if (required(fd, form) && !v) wrong = true;
        if (v && fd.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) wrong = true;
        if (v && fd.type === 'number' && (isNaN(+v) || (fd.min != null && +v < fd.min) || (fd.max != null && +v > fd.max))) wrong = true;
      }
      box.classList.toggle('is-bad', wrong);
      var inp = box.querySelector('input,select,textarea'); if (inp && fd.type !== 'checks') inp.setAttribute('aria-invalid', wrong ? 'true' : 'false');
      if (wrong && !bad) bad = box;
    });
    if (bad) {
      bad.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'center' });
      var i = bad.querySelector('input,select,textarea'); if (i) setTimeout(function () { try { i.focus({ preventScroll: true }); } catch (e) {} }, 250);
    }
    return !bad;
  }

  function tick(form, reasonKey) {
    var label = REASONS[reasonKey]; if (!label) return null;
    var box = Array.prototype.filter.call(form.querySelectorAll('input[name="' + REASON_FIELD._id + '"]'), function (i) { return i.value === label; })[0];
    if (box && !box.checked) { box.checked = true; sync(form, true); }
    if (box) { var g = box.closest('.su-cf-f'); if (g) g.classList.remove('is-bad'); }
    return box;
  }

  function mount(card, root) {
    card.innerHTML = formHTML();
    var form = card.querySelector('form');
    function changed(e) { var b = e.target.closest('.su-cf-f.is-bad'); if (b) b.classList.remove('is-bad'); if (e.target.name === REASON_FIELD._id) { sync(form, true); markCards(root, form); } }
    form.addEventListener('input', changed); form.addEventListener('change', changed);
    sync(form, false);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = form.querySelector('.su-cf-msg'); msg.hidden = true;
      if (!check(form)) return;
      var btn = form.querySelector('.su-cf-go'); btn.disabled = true; btn.textContent = 'Sending…';
      // only what the person could see is sent; hidden player questions are left out
      var out = FIELDS.filter(function (fd) { return shown(fd, form); }).map(function (fd) { return { label: fd.label, value: val(fd, form) }; });
      var first = val(FIELDS[0], form), lastN = val(FIELDS[1], form), email = val(FIELDS[2], form), picked = reasons(form);
      fetch(CONFIG.endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ form: 'contact', title: 'Spindles United contact form', fields: out, reasons: picked, email: email, name: (first + ' ' + lastN).trim(), website: form.website.value, page: location.href }) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j || !j.ok) throw new Error((j && j.error) || 'failed');
          var player = picked.indexOf(REASONS.player) >= 0;
          card.innerHTML = '<div class="su-cf-done" role="status" tabindex="-1"><b aria-hidden="true">✓</b><h3>Thanks, ' + esc(first) + '. Message received.</h3><p>' +
            (player ? 'Your player details are with the club. We’ll be in touch at ' + esc(email) + ' about tryouts and next steps.' : 'Your message is with the club. We’ll get back to you at ' + esc(email) + '.') +
            '</p><a class="su-club-btn su-recap-btn" href="/">Back to the Club</a></div>';
          card.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'center' });
          card.querySelector('.su-cf-done').focus({ preventScroll: true });
        })
        .catch(function () {
          btn.disabled = false; btn.textContent = 'Send Message';
          msg.textContent = 'Sorry, that didn’t go through. Please try again in a moment, or email jarron@spindlesunited.com.'; msg.hidden = false;
        });
    });
    return form;
  }
  function markCards(root, form) {
    var picked = reasons(form);
    root.querySelectorAll('[data-contact-reason]').forEach(function (a) { a.classList.toggle('is-selected', picked.indexOf(REASONS[a.dataset.contactReason]) >= 0); });
  }
  function goToForm(root, focusEl) {
    var sec = root.querySelector('#su-contact-form'); if (!sec) return;
    sec.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' });
    if (focusEl) setTimeout(function () { try { focusEl.focus({ preventScroll: true }); } catch (e) {} }, reduce() ? 50 : 600);
  }

  /* Hide Squarespace's old form block (and its page section when that is all it holds). It renders late, so keep looking for a while. */
  function hideOldForm(el) {
    var tries = 0;
    function look() {
      var scope = el.closest('main,#page') || document;
      Array.prototype.forEach.call(scope.querySelectorAll('.sqs-block-form,[data-sqsp-block="form"],.sqs-block-website-component,.sqs-block-code'), function (b) {
        if (b.contains(el) || b.querySelector('[data-su]') || b.closest('header,footer,#footer-sections,[data-su]')) return;
        if (!b.querySelector('form')) return;
        var s = b.closest('.page-section,section[data-section-id]');
        if (s && !s.contains(el) && s.querySelectorAll('.sqs-block').length === 1) s.classList.add('su-contact-old-form');
        else (b.closest('.fe-block') || b).classList.add('su-contact-old-form');
      });
      if (++tries < 20) setTimeout(look, tries < 5 ? 300 : 1000);
    }
    look();
  }

  window.SUContact = function (el) {
    var root = el.querySelector('.su-contact-page'); if (!root) return;
    var card = root.querySelector('[data-c-form]');
    if (!card || !CONFIG.endpoint) { var area = root.querySelector('.su-contact-form-area'); if (area) area.remove(); return; } // old Squarespace form stays
    if (!document.getElementById('su-cf-css')) { var st = document.createElement('style'); st.id = 'su-cf-css'; st.textContent = CSS; document.head.appendChild(st); }
    var form = mount(card, root);
    hideOldForm(el);
    root.addEventListener('click', function (e) {
      var link = e.target.closest('[data-contact-reason]'); if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      var box = tick(form, link.dataset.contactReason); markCards(root, form);
      goToForm(root, link.dataset.contactReason === 'player' ? form.querySelector('input') : box);
    });
    var reason = new URLSearchParams(location.search).get('reason');
    if (REASONS[reason]) { tick(form, reason); markCards(root, form); setTimeout(function () { goToForm(root, null); }, 400); }
    else if (location.hash === '#su-contact-form' || location.hash === '#form') setTimeout(function () { goToForm(root, null); }, 400);
  };
})();
