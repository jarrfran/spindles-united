/* Spindles United FC — page loader
   Finds every <div data-su="name"></div> on the Squarespace page, loads
   pages/name.html from GitHub Pages into it, then runs that page's behavior. */
(function () {
  var BASE = document.currentScript && document.currentScript.src
    ? new URL('.', document.currentScript.src).href
    : 'https://jarrfran.github.io/spindles-united/';
  var V = Math.floor(Date.now() / 12e4) + '-44'; // changes every 2 minutes, so edits show up fast
  var uiScript=document.createElement('script');uiScript.src=BASE+'ui.js?v='+V;document.head.appendChild(uiScript);
  var newsScript=document.createElement('script');newsScript.src=BASE+'news.js?v='+V;document.head.appendChild(newsScript);
  var navStyle=document.createElement('link');navStyle.rel='stylesheet';navStyle.id='su-navigation-style';navStyle.href=BASE+'header-menu.css?v='+V;if(!document.getElementById(navStyle.id))document.head.appendChild(navStyle);
  var mentionsScript=document.createElement('script');mentionsScript.src=BASE+'player-mentions.js?v='+V;var mentionsReady=new Promise(function(resolve,reject){mentionsScript.onload=function(){resolve(window.SUPlayerMentions);};mentionsScript.onerror=reject;});window.SUGetPlayerMentions=function(){return mentionsReady;};document.head.appendChild(mentionsScript);
  var blogScript=document.createElement('script');blogScript.src=BASE+'blog.js?v='+V;document.head.appendChild(blogScript);
  // Look: the unslop layer (quiet chrome, one red) is the default. ?unslop=0 brings back the older glass look for that tab.
  (function(){try{var q=location.search.match(/[?&]glass=(0|1)/);if(q)sessionStorage.setItem('su-glass',q[1]);var on=sessionStorage.getItem('su-glass')!=='0';}catch(e){var on=!/[?&]glass=0/.test(location.search);}
    var un=false;try{var uq=location.search.match(/[?&]unslop=(0|1)/);if(uq)sessionStorage.setItem('su-unslop',uq[1]);un=sessionStorage.getItem('su-unslop')!=='0';}catch(e){un=!/[?&]unslop=0/.test(location.search);}
    if(un&&!document.getElementById('su-unslop-style')){var ul=document.createElement('link');ul.rel='stylesheet';ul.id='su-unslop-style';ul.href=BASE+'unslop.css?v='+V;document.head.appendChild(ul);document.documentElement.classList.add('su-unslop');}
    if(un)on=false;
    var hv=false;try{var hq=location.search.match(/[?&]header=(new|old)/);if(hq)sessionStorage.setItem('su-header',hq[1]);hv=sessionStorage.getItem('su-header')==='new';}catch(e){hv=/[?&]header=new/.test(location.search);}
    if(hv&&!document.getElementById('su-hv2-style')){var hl=document.createElement('link');hl.rel='stylesheet';hl.id='su-hv2-style';hl.href=BASE+'header-v2.css?v='+V;document.head.appendChild(hl);document.documentElement.classList.add('su-hv2');}
    if(hv&&!window.__suHv3){window.__suHv3=1;(function(){var root=document.documentElement,raf=0,ro=window.ResizeObserver?new ResizeObserver(function(){sched();}):null,watched=null;
      function first(w){var c=w&&w.firstElementChild;while(c&&(/^(SCRIPT|STYLE|TEMPLATE)$/.test(c.tagName)||c.offsetHeight===0))c=c.nextElementSibling;return c;}
      function run(){raf=0;var h=document.querySelector('.su-club-hero');var m=h&&h.nextElementSibling;
        document.querySelectorAll('.su-hv3-lift').forEach(function(e){e.classList.remove('su-hv3-lift');});
        if(!m){root.classList.remove('su-hv3-ov');root.style.removeProperty('--hv3-ov');return;}
        var w=m.matches('.su-club-wrap')?m:(m.querySelector(':scope>.su-club-wrap')||m);var f=first(w);
        if(!f){return;}var top=f.getBoundingClientRect().top,rowH=0,row=[];
        for(var c=f;c;c=c.nextElementSibling){var r=c.getBoundingClientRect();if(Math.abs(r.top-top)>4)break;if(c.offsetHeight){rowH=Math.max(rowH,r.height);row.push(c);}}
        var art=f.matches('.su-article-layout')&&f.querySelector('.su-article-story>.su-article-meta+:is(.su-article-video,.su-article-match,figure)');root.classList.toggle('su-hv3-article',!!art);if(art){rowH=240;}
        if(rowH>0&&rowH<=280){if(art)row=[];row.forEach(function(e){var cs=getComputedStyle(e);var clear=/rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor)&&cs.backgroundImage==='none'&&!e.matches('.su-record-tabs,.su-roster-toolbar');(clear?[].slice.call(e.children):[e]).forEach(function(k){k.classList.add('su-hv3-lift');});});root.classList.add('su-hv3-ov');root.style.setProperty('--hv3-ov',Math.round(rowH/2)+'px');}
        else{root.classList.remove('su-hv3-ov');root.style.removeProperty('--hv3-ov');}
        if(ro&&watched!==f){if(watched)ro.unobserve(watched);ro.observe(f);watched=f;}}
      function sched(){if(!raf)raf=requestAnimationFrame(run);}
      new MutationObserver(sched).observe(document.documentElement,{childList:true,subtree:true});
      window.addEventListener('resize',sched);sched();})();}
    if(!on||document.getElementById('su-glass-style'))return;
    document.documentElement.classList.add('su-glass');
    var l=document.createElement('link');l.rel='stylesheet';l.id='su-glass-style';l.href=BASE+'glass.css?v='+V;document.head.appendChild(l);
    function defs(){if(document.getElementById('su-glass-defs'))return;var d=document.createElement('div');d.id='su-glass-defs';d.setAttribute('aria-hidden','true');d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';d.innerHTML='<svg width="0" height="0" focusable="false"><defs><linearGradient id="su-glass-ink" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b76"/><stop offset=".55" stop-color="#e2303d"/><stop offset="1" stop-color="#9e1220"/></linearGradient></defs></svg>';document.body.appendChild(d);}
    if(document.body)defs();else document.addEventListener('DOMContentLoaded',defs);
  })();
  var IMG = 'https://images.squarespace-cdn.com/content/v1/6702f19a9e93b178e9d17b01/';

  /* Squarespace resizes its own images with ?format=; an SVG needs no resizing, and one plain URL means one download */
  function sized(src, w) { return /\.svg$/.test(src) ? src : src + '?format=' + w; }

  var archiveReady, archiveBase;
  function getClubArchive(force) {
    if (!archiveReady) archiveReady = Promise.all([
      fetch(BASE+'data/club.json?v='+V).then(function(r){if(!r.ok)throw new Error('Archive unavailable');return r.json();}),
      new Promise(function(resolve){var script=document.createElement('script');script.src=BASE+'sheet-archive.js?v='+V;script.onload=function(){resolve(window.SUSheetArchive);};script.onerror=function(){resolve(null);};document.head.appendChild(script);})
    ]).then(function(values){archiveBase=values[0];return values[1];});
    return archiveReady.then(function(api){return api?api.load(archiveBase,force):archiveBase;});
  }
  window.SUGetClubArchive=getClubArchive;

  /* 2026 schedule (from /schedule): date -> [opponent, spindles goals, opponent goals, home?, competition, kickoff] */
  var SCHED = {"2026-05-17": ["Mohawk City FC", 0, 1, false, "UPL Matchweek 1", "Sun, May 17 · 6pm"], "2026-05-22": ["Collar City FC", 0, 1, false, "UPL Matchweek 2", "Fri, May 22 · 7pm"], "2026-05-29": ["Patroon United", 1, 0, true, "UPL Matchweek 3", "Fri, May 29 · 7:15pm"], "2026-06-07": ["United Soccer Group", 1, 0, true, "UPL Matchweek 4", "Sun, Jun 7 · 6pm"], "2026-06-14": ["Sacandaga Lakers", 3, 2, false, "UPL Matchweek 5", "Sun, Jun 14 · 2pm"], "2026-06-19": ["Mohawk City FC", 1, 2, true, "UPL Matchweek 6", "Fri, Jun 19 · 7:15pm"], "2026-06-28": ["Collar City FC", 1, 1, true, "UPL Matchweek 7", "Sun, Jun 28 · 6pm"], "2026-07-12": ["Patroon United", 4, 1, false, "UPL Matchweek 8", "Sun, Jul 12 · 4pm"], "2026-07-17": ["United Soccer Group", 2, 2, false, "UPL Matchweek 9", "Fri, Jul 17 · 6:30pm"], "2026-07-26": ["Sacandaga Lakers", 5, 0, true, "UPL Matchweek 10", "Sun, Jul 26 · 6pm"], "2026-08-02": ["United Soccer Group", 2, 0, true, "UPL Semi-Final", "Sun, Aug 2 · 4pm"], "2026-08-09": ["Patroon United", 2, 0, true, "UPL Final", "Sun, Aug 9 · 6pm"]};
  /* team -> [short name, crest] */
  var TEAMS = {"Spindles United": ["Spindles", "https://jarrfran.github.io/spindles-united/assets/brand/crest.svg"], "Mohawk City FC": ["Mohawk City", "92d88561-7c3f-4f10-854b-e4e021f05d17/mohawk-low.png"], "Collar City FC": ["Collar City", "8e857a58-a781-4ec8-b1bc-fadc67a44d99/collar-low.png"], "Patroon United": ["Patroon", "3788360b-37f3-41aa-9052-88e7648bc80a/patroon-low.png"], "United Soccer Group": ["USG", "bdfd0d5b-433f-4129-aebe-5ff0a86df3ad/usg-low.png"], "Sacandaga Lakers": ["Lakers", "58224db6-2b8e-4c64-9f5d-8a231961c0d8/lakers-low.png"]};
  /* Short hero headlines per post; the full blog title shows underneath */
  var SHORT = {"/news/2026-spindles-recap": "The 2026 Recap", "/news/8-9-2026-match": "Champions of Upstate", "/news/8-2-2026-match": "Back in the Final", "/news/7-26-2026-match": "Five Past the Lakers", "/news/7-17-2026-match": "A Point in the Push", "/news/7-12-2026-match": "Four Past the Leaders", "/news/6-28-2026-match": "Points Shared at Home", "/news/6-19-2026-match": "First Home Defeat", "/news/6-14-2026-match": "Last-Minute Winner", "/news/6-7-2026-match": "Another 1–0 at Home", "/news/5-29-2026-match": "Nine Men, First Win", "/news/5-22-2026-match": "Battle Across the Hudson", "/news/5-17-2026-match": "A Tough UPL Debut"};

  var esc = function (s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; };
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function slugDate(url) {
    var m = /\/news\/(\d+)-(\d+)-(\d{4})-match/.exec(url || '');
    if (!m) return null;
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return m[3] + '-' + p(+m[1]) + '-' + p(+m[2]);
  }
  function teamHTML(name, cls) {
    var t = TEAMS[name];
    return '<span class="' + cls + '"><img src="' + sized(/^https:/.test(t[1]) ? t[1] : IMG + t[1], '300w') + '" alt=""><span>' + esc(t[0]) + '</span></span>';
  }
  /* Match widget for a recap slide — mirrors match_widget() in build.py */
  function mwHTML(date) {
    var m = SCHED[date];
    if (!m) return '';
    var opp = m[0], us = m[1], them = m[2], home = m[3];
    var res = us > them ? 'W' : us === them ? 'D' : 'L';
    var hn = home ? 'Spindles United' : opp, an = home ? opp : 'Spindles United';
    var hg = home ? us : them, ag = home ? them : us;
    return '<aside class="su-mw" aria-label="' + esc(m[4]) + ': ' + esc(TEAMS[hn][0]) + ' ' + hg + ', ' + esc(TEAMS[an][0]) + ' ' + ag + '">' +
      '<p class="su-mw-comp"><span>' + esc(m[4]) + '</span><span class="su-res su-res-' + res.toLowerCase() + '">' + res + '</span></p>' +
      '<div class="su-mw-row">' + teamHTML(hn, 'su-mw-team') + '<span class="su-mw-score">' + '<span>' + hg + '</span><i aria-hidden="true"></i><span>' + ag + '</span></span>' + teamHTML(an, 'su-mw-team') + '</div>' +
      '<p class="su-mw-foot">' + esc(m[5]) + ' · ' + (home ? 'vs ' : 'at ') + esc(opp) + '</p></aside>';
  }
  /* Short hero headline: hand-written if listed, otherwise built from the match result — mirrors short_title() in build.py */
  function shortTitle(url, title) {
    var path = (url || '').replace(/^https?:\/\/[^/]+/, '');
    if (SHORT[path]) return SHORT[path];
    var m = SCHED[slugDate(path)];
    if (m) {
      var o = TEAMS[m[0]][0];
      if (m[1] > m[2]) return 'Win over ' + o;
      if (m[1] === m[2]) return 'Draw ' + (m[3] ? 'with ' : 'at ') + o;
      return 'Defeat ' + (m[3] ? 'to ' : 'at ') + o;
    }
    return title;
  }
  function fmtDate(p) {
    return new Date(p.publishOn || p.addedOn).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  /* ---------- Hero video previews ----------
     A post tagged "Video" whose body holds a YouTube video plays a muted clip from a random point in the
     middle of the video behind its hero slide; it rewinds to that point while the slide is hidden. The featured image shows until it plays. */
  // len = video length in seconds, so the clip can start straight at its random point (no seek, one buffer)
  // clip = our own short muted cut of the video (assets/home/<clip>-720.mp4, -480.mp4, -poster.jpg). It starts at once,
  // where the YouTube preview took seconds. Posts without a clip still fall back to the YouTube preview.
  var HERO_VIDEOS = { '/news/2026-spindles-recap': { id: 'fYVEUpYHzfE', len: 389, clip: 'recap-hero', clipLen: 26 } };
  function heroClip(p) { var v = HERO_VIDEOS[(p.fullUrl || '').replace(/^https?:\/\/[^/]+/, '')]; return v && v.clip ? v : null; }
  function postVideo(p) {
    var path = (p.fullUrl || '').replace(/^https?:\/\/[^/]+/, '');
    if (HERO_VIDEOS[path]) return HERO_VIDEOS[path].id;
    var tags = (p.tags || []).map(function (t) { return String(t).toLowerCase(); });
    if (tags.indexOf('video') < 0) return '';
    var m = String(p.body || '').match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
    return m ? m[1] : '';
  }
  var ytReady;
  function loadYT() {
    if (!ytReady) ytReady = new Promise(function (resolve) {
      if (window.YT && window.YT.Player) { resolve(window.YT); return; }
      var prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () { if (prev) try { prev(); } catch (e) {} resolve(window.YT); };
      var s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.async = true; document.head.appendChild(s);
    });
    return ytReady;
  }
  function heroVideo(slide, on) {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var save = navigator.connection && navigator.connection.saveData;
    var clip = slide.querySelector('.su-slide-clip');
    if (clip) {
      if (reduce || save) return; // the poster frame stays
      clearTimeout(clip._suOff);
      if (on) {
        if (!clip.getAttribute('src')) clip.src = clip.getAttribute('data-src');
        clip.muted = true;
        var pl = clip.play(); if (pl && pl.catch) pl.catch(function () {});
      } else if (clip.getAttribute('src')) {
        // let the slide fade out, then rewind so it starts from the top next time
        clip._suOff = setTimeout(function () { try { clip.pause(); clip.currentTime = 0; } catch (e) {} }, 900);
      }
      return;
    }
    var box = slide.querySelector('.su-slide-yt');
    if (!box) return;
    if (reduce || save) { slide.classList.add('su-yt-fallback'); return; }
    var st = box._su || (box._su = {});
    if (!on) { if (st.ready) try { st.player.pauseVideo(); setTimeout(function () { try { st.player.seekTo(st.start, true); st.player.pauseVideo(); } catch (e) {} }, 1000); } catch (e) {} return; }
    if (st.player) { if (st.ready) try { st.player.playVideo(); } catch (e) {} return; }
    var mount = document.createElement('div'); box.appendChild(mount);
    var len = +box.getAttribute('data-len') || 0;
    if (len) st.start = Math.floor(len * (0.3 + Math.random() * 0.4));
    setTimeout(function () { if (!box.classList.contains('is-playing') && !st.played) slide.classList.add('su-yt-fallback'); }, 8000);
    loadYT().then(function (YT) {
      st.player = new YT.Player(mount, {
        videoId: box.getAttribute('data-yt'), host: 'https://www.youtube-nocookie.com',
        playerVars: { autoplay: 1, mute: 1, controls: 0, playsinline: 1, rel: 0, modestbranding: 1, iv_load_policy: 3, disablekb: 1, fs: 0, cc_load_policy: 0, start: st.start || 0 },
        events: {
          onReady: function (e) {
            var p = e.target, d = p.getDuration() || 0;
            st.ready = true;
            p.mute();
            if (!len) { st.start = d > 60 ? Math.floor(d * (0.3 + Math.random() * 0.4)) : Math.max(0, Math.floor(d / 3)); p.seekTo(st.start, true); }
            if (!slide.classList.contains('is-active')) p.pauseVideo();
          },
          onStateChange: function (e) {
            clearTimeout(st.show);
            if (e.data === 1) {
              var from = e.target.getCurrentTime();
              (function wait() { st.show = setTimeout(function () { var t = 0; try { t = e.target.getCurrentTime(); } catch (err) {} if (t - from < 3.3) return wait(); st.played = true; slide.classList.remove('su-yt-fallback'); box.classList.add('is-playing'); }, 250); })();
            }
            else if (e.data !== 3) box.classList.remove('is-playing');
          },
          onError: function () { slide.classList.add('su-yt-fallback'); }
        }
      });
      var f = box.querySelector('iframe'); if (f) { f.setAttribute('tabindex', '-1'); f.setAttribute('aria-hidden', 'true'); f.title = 'Video preview'; }
    });
  }

  function videoLen(p) { var v = HERO_VIDEOS[(p.fullUrl || '').replace(/^https?:\/\/[^/]+/, '')]; return v && v.len || ''; }
  // Warm up YouTube only when a hero slide still uses its preview (posts with their own clip don't need it)
  function warmYT() {
    if (warmYT.done) return; warmYT.done = true;
    ['https://www.youtube-nocookie.com', 'https://www.youtube.com', 'https://i.ytimg.com'].forEach(function (h) {
      var l = document.createElement('link'); l.rel = 'preconnect'; l.href = h; document.head.appendChild(l);
    });
    if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) loadYT();
  }

  /* ---------- Hero carousel ---------- */
  function heroCarousel(hero) {
    var slidesBox = hero.querySelector('#su-slides');
    var dotsBox = hero.querySelector('#su-dots');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var idx = 0, paused = reduce, hover = false;

    function slides() { return slidesBox.querySelectorAll('.su-slide'); }
    function dots() { return dotsBox.querySelectorAll('.su-dot'); }
    function setPaused(p) {
      paused = p;
      hero.classList.toggle('is-paused', paused || hover);
      var b = hero.querySelector('[data-hero="pause"]');
      if (b) b.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    }
    function go(n) {
      var s = slides(), d = dots();
      if (!s.length) return;
      idx = (n + s.length) % s.length;
      s.forEach(function (el, i) {
        var on = i === idx;
        el.classList.toggle('is-active', on);
        el.setAttribute('aria-hidden', on ? 'false' : 'true');
        el.querySelectorAll('a').forEach(function (a) { if (on) a.removeAttribute('tabindex'); else a.setAttribute('tabindex', '-1'); });
        heroVideo(el, on);
        // start fetching the clip while the slide before it is showing
        if (i === (idx + 1) % s.length) { var nextClip = el.querySelector('.su-slide-clip'); if (nextClip && !nextClip.getAttribute('src') && !reduce && !(navigator.connection && navigator.connection.saveData)) { nextClip.preload = 'auto'; nextClip.src = nextClip.getAttribute('data-src'); } }
      });
      d.forEach(function (el, i) {
        el.classList.remove('is-active');
        if (i === idx) { void el.offsetWidth; el.classList.add('is-active'); el.setAttribute('aria-current', 'true'); }
        else el.removeAttribute('aria-current');
      });
    }
    /* Autoplay is driven by the progress-bar animation: when it finishes, advance. */
    dotsBox.addEventListener('animationend', function (ev) {
      if (ev.target.classList.contains('su-dot-fill') && !paused) go(idx + 1);
    });
    dotsBox.addEventListener('click', function (ev) {
      var b = ev.target.closest('.su-dot'); if (!b) return;
      go(Array.prototype.indexOf.call(dots(), b));
    });
    hero.querySelector('[data-hero="prev"]').addEventListener('click', function () { go(idx - 1); });
    hero.querySelector('[data-hero="next"]').addEventListener('click', function () { go(idx + 1); });
    var pauseBtn = hero.querySelector('[data-hero="pause"]');
    if (pauseBtn) pauseBtn.addEventListener('click', function () { setPaused(!paused); });
    hero.addEventListener('focusin', function () { hover = true; setPaused(paused); });
    hero.addEventListener('focusout', function (ev) { if (!hero.contains(ev.relatedTarget)) { hover = false; setPaused(paused); } });
    hero.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowLeft') go(idx - 1);
      if (ev.key === 'ArrowRight') go(idx + 1);
    });
    var x0 = null;
    hero.addEventListener('touchstart', function (ev) { x0 = ev.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (ev) {
      if (x0 == null) return;
      var dx = ev.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 45) go(idx + (dx < 0 ? 1 : -1));
    }, { passive: true });
    document.addEventListener('visibilitychange', function () { hero.classList.toggle('is-hidden', document.hidden); });

    setPaused(paused);
    go(0);

    return {
      /* Replace slides with the newest posts from the News blog */
      render: function (posts) {
        var n = posts.length;
        slidesBox.innerHTML = posts.map(function (p, i) {
          var cat = (p.categories && p.categories[0]) || 'News';
          var photo = p.assetUrl ? '<img class="su-slide-img" src="' + p.assetUrl + '?format=2500w" alt=""' + (i ? ' loading="lazy"' : '') + '>' : '';
          var yt = postVideo(p), hc = heroClip(p);
          if (hc) {
            var conn = navigator.connection && navigator.connection.effectiveType, small = /(^|-)(2g|3g)$/.test(conn || '');
            photo = '<video class="su-slide-img su-slide-clip" muted loop playsinline preload="none" disableremoteplayback tabindex="-1" aria-hidden="true" data-yt="' + yt + '" poster="' + BASE + 'assets/home/' + hc.clip + '-poster.jpg" data-src="' + BASE + 'assets/home/' + hc.clip + (small ? '-480' : '-720') + '.mp4"></video>';
          } else if (yt) photo = '<img class="su-slide-img su-slide-fallback" src="' + IMG + 'e4f24197-c744-4342-b3db-ba27f1fc9449/8-9-2026-match-185.jpg?format=2500w" alt="" loading="lazy"><div class="su-slide-yt" data-yt="' + yt + '" data-len="' + videoLen(p) + '" aria-hidden="true"></div>';
          return '<article class="su-slide" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' of ' + n + '">' + photo +
            '<div class="su-slide-inner su-wrap"><div class="su-slide-copy">' +
            '<p class="su-slide-meta"><span class="su-tag">' + esc(cat) + '</span><time>' + fmtDate(p) + '</time></p>' +
            '<h2 class="su-slide-title"><a href="' + p.fullUrl + '">' + esc(shortTitle(p.fullUrl, p.title)) + '</a></h2>' +
            '<p class="su-slide-sub">' + esc(p.title) + '</p>' +
            '<div class="su-hero-actions"><a class="su-btn su-btn-solid" href="' + p.fullUrl + '">Read the recap ' + ARROW + '</a></div>' +
            '</div>' + mwHTML(slugDate(p.fullUrl)) + '</div></article>';
        }).join('');
        dotsBox.innerHTML = posts.map(function (p, i) {
          var dc = heroClip(p);
          return '<button class="su-dot' + (postVideo(p) ? ' su-dot-long' : '') + '"' + (dc && dc.clipLen ? ' style="--su-dot-time:' + dc.clipLen + 's"' : '') + ' type="button" aria-label="Story ' + (i + 1) + ': ' + esc(shortTitle(p.fullUrl, p.title)) + '"><span class="su-dot-fill"></span></button>';
        }).join('');
        if (slidesBox.querySelector('.su-slide-yt')) warmYT();
        go(0);
      }
    };
  }

  /* Native horizontal scrolling plus gentle automatic movement. */
  function initTicker(root) {
    var viewport = root.querySelector('.su-tk-viewport');
    if (!viewport) return;
    var track = viewport.querySelector('.su-tk-track');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var holdUntil = 0, down = false, drag = false, startX = 0, startScroll = 0, previous = 0, autoCarry = 0;
    function hold() { holdUntil = performance.now() + 1400; }
    function cycleWidth() { var list = track.querySelector('.su-tk-list'); return list ? list.offsetWidth : 0; }
    function normalize() {
      var width = cycleWidth();
      if (width && viewport.scrollLeft >= width) viewport.scrollLeft -= width;
    }
    viewport.addEventListener('pointerdown', function (e) {
      down = true; drag = false; startX = e.clientX; startScroll = viewport.scrollLeft; hold();
    });
    window.addEventListener('pointermove', function (e) {
      if (!down || e.pointerType !== 'mouse') return;
      if (Math.abs(e.clientX - startX) > 5) drag = true;
      if (drag) { e.preventDefault(); viewport.scrollLeft = startScroll + startX - e.clientX; hold(); }
    });
    function release() { if (down) { down = false; hold(); } }
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    viewport.addEventListener('wheel', hold, { passive: true });
    viewport.addEventListener('scroll', function () {
      if (down || performance.now() < holdUntil) hold();
      normalize();
    }, { passive: true });
    viewport.addEventListener('click', function (e) { if (drag) { e.preventDefault(); drag = false; } }, true);
    viewport.addEventListener('dragstart', function (e) { e.preventDefault(); });
    viewport.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault(); hold();
        if (e.key === 'ArrowLeft' && viewport.scrollLeft < 202) viewport.scrollLeft += cycleWidth();
        viewport.scrollLeft += e.key === 'ArrowRight' ? 202 : -202;
      }
    });
    function frame(now) {
      if (!root.isConnected) return;
      var dt = previous ? Math.min((now - previous) / 1000, .05) : 0; previous = now;
      if (!reduce && !document.hidden && !down && now > holdUntil) {
        autoCarry += dt * 18;
        var pixels = Math.floor(autoCarry);
        if (pixels) { viewport.scrollLeft += pixels; autoCarry -= pixels; }
        normalize();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    /* A year-neutral data file keeps results newest-first across seasons. */
    getClubArchive().then(function (data) {
      var matches=Object.keys(data.schedules).flatMap(function(y){return data.schedules[y].matches.map(function(m){return Object.assign({},m,{url:m.scheduleUrl});});});
      if (!Array.isArray(matches) || !matches.length) return;
      matches.sort(function (a, b) { return b.date.localeCompare(a.date); });
      var html = matches.map(function (m) {
        var d = new Date(m.date + 'T12:00:00');
        var label = m.note || m.competition.replace(/UPL |CDSL /g, '').replace('Matchweek ', 'MW ');
        var winner = m.winner || (m.homeScore != null && m.awayScore != null && m.homeScore !== m.awayScore ? (m.homeScore > m.awayScore ? 'home' : 'away') : null);
        function row(side) {
          return '<span class="su-tk-team' + (winner && winner !== side ? ' is-loser' : '') + '" data-side="' + side + '"><span class="su-tk-name">' + esc(m[side]) + '</span><img src="' + esc(sized(m[side + 'Crest'], '100w')) + '" alt=""><b class="su-tk-goals">' + esc(m[side + 'Score'] == null ? '–' : m[side + 'Score']) + '</b></span>';
        }
        var spoken = m.homeScore == null ? 'No contest' : m.home + ' ' + m.homeScore + ', ' + m.away + ' ' + m.awayScore;
        return '<a class="su-tk-item" href="' + esc(m.url) + '" aria-label="' + esc(spoken + '. ' + (m.note || '')) + '"><span class="su-tk-card-head"><time datetime="' + esc(m.date) + '">' + d.toLocaleDateString('en-US', {month:'short',day:'numeric',year:'numeric'}) + '</time><span>' + esc(label) + '</span></span><span class="su-tk-match">' + row('home') + row('away') + '</span></a>';
      }).join('');
      if (down || performance.now() < holdUntil) return; // do not jump during an active swipe
      track.innerHTML = '<div class="su-tk-list">' + html + '</div><div class="su-tk-list" aria-hidden="true">' + html.replace(/<a /g, '<a tabindex="-1" ') + '</div>';
      viewport.scrollLeft = 0;
    }).catch(function () { /* retain verified static results */ });
  }


  /* Compact dark results strip above every page header (home keeps its own ticker).
     Content width, a Full Schedule button on the left, the last 10 matches with the newest on the right.
     No automatic movement: swipe or drag back through older games. */
  var ABBR = {'Spindles':'SUN','Patroon':'PAT','USG':'USG','Lakers':'SLSC','Collar City':'CCFC','Mohawk City':'MCFC','Back Heel FC':'BHFC','Beestera':'BEE','Deathwish':'DW','FCSB':'FCSB','Highlanders':'HIG','Ligon FC':'LFC','Motherland Bros':'MB','Rascals':'RAS','Vassi Realty':'VR'};
  function abbr(name) { return ABBR[name] || String(name || '').replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase(); }
  window.SUAbbr = abbr;
  function liteTicker(nav) {
    var viewport = nav.querySelector('.su-tkl-viewport'), list = nav.querySelector('.su-tkl-list');
    var down = false, drag = false, startX = 0, startScroll = 0;
    viewport.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; down = true; drag = false; startX = e.clientX; startScroll = viewport.scrollLeft; });
    window.addEventListener('pointermove', function (e) { if (!down) return; if (Math.abs(e.clientX - startX) > 5) drag = true; if (drag) { e.preventDefault(); viewport.scrollLeft = startScroll + startX - e.clientX; } });
    window.addEventListener('pointerup', function () { down = false; });
    viewport.addEventListener('click', function (e) { if (drag) { e.preventDefault(); drag = false; } }, true);
    viewport.addEventListener('dragstart', function (e) { e.preventDefault(); });
    function edges() { nav.classList.toggle('is-start', viewport.scrollLeft <= 2); nav.classList.toggle('is-end', viewport.scrollLeft >= viewport.scrollWidth - viewport.clientWidth - 2); }
    nav.querySelectorAll('.su-tkl-arrow').forEach(function (b) { b.addEventListener('click', function () { viewport.scrollBy({ left: (b.classList.contains('is-prev') ? -1 : 1) * Math.max(170, viewport.clientWidth * .7), behavior: 'smooth' }); }); });
    viewport.addEventListener('scroll', edges, { passive: true });
    getClubArchive().then(function (data) {
      var matches = Object.keys(data.schedules).flatMap(function (y) { return data.schedules[y].matches; });
      matches.sort(function (a, b) { return b.date.localeCompare(a.date); });
      matches = matches.slice(0, 10).reverse();
      list.innerHTML = matches.map(function (m) {
        var d = new Date(m.date + 'T12:00:00');
        var label = m.note || m.competition.replace(/UPL |CDSL /g, '').replace('Matchweek ', 'MW ');
        var winner = m.winner || (m.homeScore != null && m.awayScore != null && m.homeScore !== m.awayScore ? (m.homeScore > m.awayScore ? 'home' : 'away') : null);
        function row(side) {
          return '<span class="su-tk-team' + (winner && winner !== side ? ' is-loser' : '') + '"><img src="' + esc(sized(m[side + 'Crest'], '100w')) + '" alt=""><span class="su-tk-name" title="' + esc(m[side]) + '">' + esc(abbr(m[side])) + '</span><b class="su-tk-goals">' + esc(m[side + 'Score'] == null ? '–' : m[side + 'Score']) + '</b></span>';
        }
        var spoken = m.homeScore == null ? 'No contest: ' + m.home + ' vs ' + m.away : m.home + ' ' + m.homeScore + ', ' + m.away + ' ' + m.awayScore;
        return '<a class="su-tk-item" href="' + esc(m.scheduleUrl) + '" aria-label="' + esc(spoken + (m.note ? '. ' + m.note : '')) + '"><span class="su-tk-card-head"><time datetime="' + esc(m.date) + '">' + d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + '</time><span>' + esc(label) + '</span></span><span class="su-tk-match">' + row('home') + row('away') + '</span></a>';
      }).join('');
      list.insertAdjacentHTML('afterbegin', '<a class="su-tk-item su-tkl-more" href="/schedule"><span>Full<br>Schedule</span></a>');
      viewport.scrollLeft = viewport.scrollWidth;
      edges();
    }).catch(function () { nav.hidden = true; });
  }
  function makeLiteNav() {
    var nav = document.createElement('nav');
    nav.className = 'su-ticker-lite is-start is-end';
    nav.setAttribute('aria-label', 'Recent results');
    nav.innerHTML = '<div class="su-club-wrap su-tkl-wrap"><div class="su-tkl-panel"><button class="su-tkl-arrow is-prev" type="button" aria-label="Older results">' + ARROW + '</button><div class="su-tkl-viewport" tabindex="0" aria-label="Last 10 results, newest on the right. Swipe or scroll for older games"><div class="su-tkl-list"></div></div><button class="su-tkl-arrow is-next" type="button" aria-label="Newer results">' + ARROW + '</button></div></div>';
    return nav;
  }
  function globalTicker() {
    if (document.querySelector('.su-home,.su-women-page')) return;
    var hero = document.querySelector('.su-club-hero,.su-profile-hero');
    if (!hero) return;
    var prev = hero.previousElementSibling;
    if (prev && prev.classList.contains('su-ticker-lite')) return;
    document.querySelectorAll('.su-ticker-lite').forEach(function (n) { n.remove(); });
    var nav = makeLiteNav();
    hero.before(nav);
    liteTicker(nav);
  }

  /* ---------- Load-in motion (Dec 1, 2026) ----------
     Cards, widgets and header text rise in as they come into view, a short stagger per group.
     Big stat numbers count up once. The results strip slides in as one piece.
     Nothing moves for visitors who ask for reduced motion, and nothing is hidden if this script never runs. */
  var SU_REDUCE = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var RV_SEL = ['.su-club-heading>div>*', '.su-club-heading>.su-season-picker', '.su-club-season-facts>div', '.su-join-steps li', '.su-join-note', '.su-roster-toolbar', '.su-roster-card',
    '.su-fixture', '.su-story-card', '.su-ncard', '.su-xcard', '.su-promo', '.su-home .su-card', '.su-table-card', '.su-stat', '.su-mw',
    '.su-sponsor-card', '.su-sponsor-intro', '.su-partner', '.su-contact-reason', '.su-contact-direct', '.su-record-tabs', '.su-record-metrics', '.su-record-section',
    '.su-record-leader', '.su-timeline-card', '.su-season-jumps', '.su-season-story', '.su-about-intro', '.su-article-widget', '.su-article-feature', '.su-store-card',
    '.su-join-section', '.su-join-faqs details', '.su-table tbody tr',
    /* Dec 15, 2026: everything else that used to just appear */
    '.su-slide-copy', '.su-hero-ui', '.su-block-head', '.su-season-recap', '.su-player-rail', '.su-final-layout>*',
    '.su-club-list-heading', '.su-match-month', '.su-club-source', '.su-news-heading', '.su-news-season-label', '.su-roster-count',
    '.su-record-heading', '.su-record-callout', '.su-record-note', '.su-record-toolbar',
    '.su-about-story', '.su-about-editorial', '.su-about-break', '.su-about-columns', '.su-about-crest', '.su-about-next', '.su-founder-grid>*',
    '.su-sponsor-opportunity', '.su-w-intro>*', '.su-w-points>li', '.su-w-form .su-w-head', '.su-wf-card',
    '.su-footer-col', '.su-footer-bottom', '.su-footer-social', '.su-roster-page .su-club-main h2', '.su-about-founders>.su-club-eyebrow', '.su-about-founders>h2', '.su-home .su-sponsors .su-btn',
    '.su-record-table-wrap', '.su-profile-nav', '.su-profile-identity>*', '.su-news-filters', '.su-news-more', '.su-article-copy', '.su-article-back',
    '.su-store-hero .su-club-wrap>*', '.su-store-section-head', '.su-store-controls', '.su-store-search', '.su-store-kits', '.su-store-visit'].join(',');
  var CU_SEL = '.su-stat-v,.su-stat-value,.su-club-season-facts b';
  var CU_RE = /^([+\-−]?)(\d{1,3}(?:,\d{3})+|\d+)(%?)$/;
  function countUp(el) {
    var m = CU_RE.exec(el.textContent.trim());
    if (!m) return;
    var target = +m[2].replace(/,/g, '');
    if (m[2].length === 4 && target >= 1900 && target <= 2100) return; // years stay put
    if (target < 2) return;
    var t0 = 0, dur = Math.min(1400, 700 + target * 6), fmt = m[2].indexOf(',') > -1;
    function frame(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3), v = Math.round(target * e);
      el.textContent = m[1] + (fmt ? v.toLocaleString('en-US') : v) + m[3];
      if (p < 1) requestAnimationFrame(frame);
    }
    el.textContent = m[1] + '0' + m[3];
    requestAnimationFrame(frame);
  }
  var rvIO = null, cuIO = null;
  if (!SU_REDUCE && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('su-motion');
    rvIO = new IntersectionObserver(function (entries) {
      // tall blocks (long tables, forms) count as in view once a strip of them shows, not 6% of their height
      var shown = entries.filter(function (e) { return e.isIntersecting && (e.intersectionRatio >= 0.06 || e.intersectionRect.height >= 48); }).map(function (e) { return e.target; });
      shown.sort(function (a, b) { var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return (ra.top - rb.top) || (ra.left - rb.left); });
      shown.forEach(function (el, i) {
        rvIO.unobserve(el);
        var d = Math.min(i * 55, 440);
        el.style.setProperty('--rv-d', d + 'ms');
        el.setAttribute('data-rv', 'in');
        setTimeout(function () { el.removeAttribute('data-rv'); el.style.removeProperty('--rv-d'); }, d + 800);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: [0, 0.004, 0.01, 0.02, 0.04, 0.06] });
    cuIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { cuIO.unobserve(e.target); setTimeout(function () { countUp(e.target); }, 150); } });
    }, { threshold: 0.4 });
  }
  function reveal() {
    if (!rvIO) return;
    document.querySelectorAll(RV_SEL).forEach(function (el) {
      if (el.__suRv) return;
      el.__suRv = 1;
      if (el.closest('.su-ticker-lite,.su-ticker')) return;
      var p = el.parentElement && el.parentElement.closest('[data-rv=""]');
      if (p) return; // its container is already rising in
      el.setAttribute('data-rv', '');
      rvIO.observe(el);
    });
    document.querySelectorAll(CU_SEL).forEach(function (el) {
      if (el.__suCu) return;
      el.__suCu = 1;
      cuIO.observe(el);
    });
  }
  (function () {
    var raf = 0;
    function sched() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; globalTicker(); reveal(); }); }
    function start() { new MutationObserver(sched).observe(document.body, { childList: true, subtree: true }); sched(); }
    if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  })();

  var hlsReady;
  function getHls() {
    if (window.Hls) return Promise.resolve(window.Hls);
    if (!hlsReady) hlsReady = new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/hls.js@1.5.13/dist/hls.min.js';
      script.onload = function () { window.Hls ? resolve(window.Hls) : reject(); };
      script.onerror = reject; document.head.appendChild(script);
    });
    return hlsReady;
  }
  function initStatVideos(root) {
    var videos = root.querySelectorAll('.su-stat-video');
    if (!videos.length || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    var epoch = performance.now() / 1000;
    function play(video) {
      if (!video._suVisible || document.hidden) return;
      var offset = +video.getAttribute('data-offset');
      if (Number.isFinite(video.duration) && video.duration > 1) {
        try { video.currentTime = (performance.now() / 1000 - epoch + offset) % video.duration; } catch (e) {}
      }
      video.play().catch(function () {});
    }
    function start(video) {
      if (video.dataset.started) { if (video.readyState >= 1) play(video); return; }
      video.dataset.started = '1';
      video.preload = 'auto';
      video.addEventListener('loadedmetadata', function () { play(video); });
      var source = video.getAttribute('data-hls');
      if (!window.MediaSource && video.canPlayType('application/vnd.apple.mpegurl')) { video.src = source; video.load(); return; }
      getHls().then(function (Hls) {
        if (!root.isConnected || !Hls.isSupported()) return;
        var hls = new Hls({startPosition:+video.getAttribute('data-offset'),capLevelToPlayerSize:true,maxBufferLength:8,maxMaxBufferLength:16,startLevel:0});
        video._suHls = hls; hls.loadSource(source); hls.attachMedia(video);
      }).catch(function () { /* retain the video's poster */ });
    }
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var v = entry.target; v._suVisible = entry.isIntersecting;
          if (entry.isIntersecting) { if (v._suHls) v._suHls.startLoad(); start(v); }
          else { v.pause(); if (v._suHls) v._suHls.stopLoad(); }
        });
      }, {threshold:.08});
      videos.forEach(function (v) { observer.observe(v); });
    } else videos.forEach(function (v) { v._suVisible = true; start(v); });
    document.addEventListener('visibilitychange', function () {
      videos.forEach(function (v) { if (document.hidden) v.pause(); else if (v._suVisible) play(v); });
    });
  }

  /* ---------- Per-page behavior ---------- */
  var INIT = {
    home: function (el) {
      var root = el.querySelector('.su-home');
      if (!root) return;

      /* Let the hero fill the screen below the Squarespace header */
      var header = document.querySelector('header#header, header');
      /* Match the content width to the Squarespace nav bar: whatever width is set for the
         header in Squarespace, every section lines up with the logo on the left and the
         Store button on the right. */
      var setHeader = function () {
        root.style.setProperty('--su-header', (header ? header.offsetHeight : 0) + 'px');
        var inner = header && (header.querySelector('.header-display-desktop .header-inner') || header.querySelector('.header-inner'));
        var r = inner && inner.getBoundingClientRect();
        if (r && r.width > 600) {
          root.style.setProperty('--su-content', Math.round(r.width) + 'px');
          root.style.setProperty('--su-gutter', Math.max(16, Math.round(r.left)) + 'px');
        } else {
          root.style.removeProperty('--su-content');
          root.style.removeProperty('--su-gutter');
        }
      };
      setHeader(); window.addEventListener('resize', setHeader);

      (function(){var old=root.querySelector('.su-ticker');if(old){var nav=makeLiteNav();old.replaceWith(nav);liteTicker(nav);}else{initTicker(root);}})();
      initStatVideos(root);

      var hero = root.querySelector('#su-hero');
      var carousel = hero ? heroCarousel(hero) : null;
      /* Keep the built-in slides hidden until the live News posts arrive, so the old fallback story never flashes. */
      var showHero = function () { if (hero) hero.classList.remove('is-pending'); };
      setTimeout(showHero, 4000);
      if(hero)getClubArchive().then(function(archive){
        function updateHero(){
          hero.querySelectorAll('.su-slide').forEach(function(slide){
            var recap=slide.querySelector('.su-slide-copy .su-btn:not(.su-hero-watch)'),widget=slide.querySelector('.su-mw');
            if(!recap)return;
            if(!recap.parentElement.classList.contains('su-hero-actions')){var actions=document.createElement('div');actions.className='su-hero-actions';recap.before(actions);actions.appendChild(recap);}
            recap.classList.remove('su-btn-solid');recap.classList.add('su-btn-line');
            var yt=slide.querySelector('.su-slide-yt,.su-slide-clip');
            if(yt&&!slide.querySelector('.su-hero-watch')){var wv=document.createElement('a');wv.className='su-btn su-btn-solid su-hero-watch';wv.href='https://www.youtube.com/watch?v='+yt.getAttribute('data-yt');wv.textContent='Watch the Video';wv.target='_blank';wv.rel='noopener';if(slide.getAttribute('aria-hidden')==='true')wv.tabIndex=-1;recap.after(wv);}
            var dt=slugDate(recap.getAttribute('href')),match;
            Object.keys(archive.schedules).some(function(y){match=archive.schedules[y].matches.find(function(m){return m.date===dt;});return !!match;});
            if(!match)return;
            if(widget&&widget.tagName!=='A'){
              var link=document.createElement('a');link.className=widget.className;link.href=match.scheduleUrl||'/schedule?season='+dt.slice(0,4)+'#match-'+match.id;link.innerHTML=widget.innerHTML;link.setAttribute('aria-label','View match details: '+match.home+' vs '+match.away);if(widget.hasAttribute('tabindex'))link.tabIndex=widget.tabIndex;widget.replaceWith(link);
            }
            if(match.video&&!slide.querySelector('.su-hero-watch')){
              var watch=document.createElement('a');watch.className='su-btn su-btn-solid su-hero-watch';watch.href=match.video;watch.textContent='Watch the Stream';watch.target='_blank';watch.rel='noopener';if(slide.getAttribute('aria-hidden')==='true')watch.tabIndex=-1;recap.after(watch);
            }
          });
        }
        updateHero();new MutationObserver(updateHero).observe(hero.querySelector('#su-slides'),{childList:true});
      });

      /* --- Click-to-load YouTube (keeps the page fast) --- */
      root.querySelectorAll('.su-video[data-video]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var f = document.createElement('iframe');
          f.src = 'https://www.youtube-nocookie.com/embed/' + btn.getAttribute('data-video') + '?autoplay=1&rel=0';
          f.title = btn.getAttribute('data-title') || 'UPL Final live stream';
          f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
          f.allowFullscreen = true;
          btn.innerHTML = '';
          btn.appendChild(f);
          btn.style.cursor = 'default';
        }, { once: true });
      });

      /* --- Carousel arrows for the horizontal rails --- */
      root.querySelectorAll('[data-rail-wrap]').forEach(function (wrap) {
        var rail = wrap.querySelector('.su-rail');
        if (!rail) return;
        wrap.querySelectorAll('[data-rail]').forEach(function (b) {
          b.addEventListener('click', function () {
            var dir = b.getAttribute('data-rail') === 'next' ? 1 : -1;
            rail.scrollBy({ left: dir * rail.clientWidth * 0.8, behavior: 'smooth' });
          });
        });
      });

      /* --- Hero (5 newest) + Latest news grid (next 4) from the Squarespace News blog --- */
      var grid = root.querySelector('#su-news-grid');
      if (!window.fetch) { showHero(); return; }
      fetch('/news?format=json', { credentials: 'same-origin' })
        .then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (data) {
          var items = (data && data.items) || [];
          if (carousel && items.length >= 3) carousel.render(items.slice(0, 5));
          showHero();
          var rest = items.slice(5, 9);
          if (grid && rest.length) {
            grid.innerHTML = rest.map(function (p) {
              var cat = (p.categories && p.categories[0]) || 'News';
              var img = p.assetUrl ? '<img loading="lazy" src="' + p.assetUrl + '?format=750w" alt="">' : '';
              return '<a class="su-ncard" href="' + p.fullUrl + '"><div class="su-ncard-img">' + img + '</div>' +
                '<div class="su-ncard-body"><h3>' + esc(p.title) + '</h3>' +
                '<p class="su-meta"><span class="su-tag">' + esc(cat) + '</span><time>' + fmtDate(p) + '</time></p><span class="su-ncard-cta">Read story</span></div></a>';
            }).join('');
          }
        })
        .catch(function () { /* keep fallback items */ showHero(); });
    }
  };

  /* Load archive behavior only on schedule and roster pages. */
  var clubModule;
  function initClubPage(name, el) {
    if (!clubModule) clubModule = new Promise(function(resolve,reject) {
      if (window.SUClubPages) { resolve(window.SUClubPages); return; }
      var script=document.createElement('script');script.src=BASE+'club-pages.js?v='+V;
      script.onload=function(){window.SUClubPages?resolve(window.SUClubPages):reject();};script.onerror=reject;document.head.appendChild(script);
    });
    clubModule.then(function(api){api[name](el);}).catch(function(){el.innerHTML='<p>Unable to load this page. Please refresh to try again.</p>';});
  }
  INIT.schedule=function(el){initClubPage('schedule',el);};
  INIT.roster=function(el){initClubPage('roster',el);};
  var recordModule;
  window.SUGetRecordBook=function(){
    if(!recordModule)recordModule=new Promise(function(resolve,reject){
      if(window.SURecordBook){resolve(window.SURecordBook);return;}
      var script=document.createElement('script');script.src=BASE+'record-book.js?v='+V;
      script.onload=function(){window.SURecordBook?resolve(window.SURecordBook):reject();};script.onerror=reject;document.head.appendChild(script);
    });return recordModule;
  };
  INIT.stats=function(el){window.SUGetRecordBook().then(function(api){api.stats(el);});};

  INIT.store=function(el){
    var style=document.createElement('link');style.rel='stylesheet';style.href=BASE+'store.css?v='+V;document.head.appendChild(style);
    var api=document.createElement('script');api.src=BASE+'store-api.js?v='+V;
    api.onload=function(){var script=document.createElement('script');script.src=BASE+'store.js?v='+V;script.onload=function(){window.SUStore(el);};script.onerror=function(){el.innerHTML='<p>The store could not load. Please refresh.</p>';};document.head.appendChild(script);};
    api.onerror=function(){el.innerHTML='<p>The store could not connect. Please refresh.</p>';};document.head.appendChild(api);
  };

  /* Spindles Women's: unlisted page. Keep it out of search results and load its pop-up form. */
  INIT.women=function(el){
    if(!document.querySelector('meta[name="robots"][content*="noindex"]')){var m=document.createElement('meta');m.name='robots';m.content='noindex, nofollow';document.head.appendChild(m);}
    function go(){if(window.SUWomen)window.SUWomen(el);}
    if(window.SUWomen){go();return;}
    var script=document.createElement('script');script.src=BASE+'women.js?v='+V;script.onload=go;document.head.appendChild(script);
  };
  INIT.join=function(el){if(window.SUJoin){window.SUJoin(el);return;}var script=document.createElement('script');script.src=BASE+'join.js?v='+V;script.onload=function(){if(window.SUJoin)window.SUJoin(el);};document.head.appendChild(script);};
  INIT.about=function(){};
  INIT.history=function(el){INIT.seasons(el);};
  INIT.sponsors=function(){};
  INIT.seasons=function(el){var script=document.createElement('script');script.src=BASE+'seasons.js?v='+V;script.onload=function(){window.SUSeasons(el);};document.head.appendChild(script);};

  INIT.footer=function(el){var year=el.querySelector('.su-footer-year');if(year)year.textContent=new Date().getFullYear();};

  INIT.contact=function(el){
    if(window.SUContact){window.SUContact(el,getHls);return;}
    var script=document.createElement('script');script.src=BASE+'contact.js?v='+V;
    script.onload=function(){if(window.SUContact)window.SUContact(el,getHls);};
    document.head.appendChild(script);
  };

  window.SUGetClubPages=function(){return new Promise(function(resolve,reject){if(window.SUClubPages){resolve(window.SUClubPages);return;}var script=document.createElement('script');script.src=BASE+'club-pages.js?v='+V;script.onload=function(){resolve(window.SUClubPages);};script.onerror=reject;document.head.appendChild(script);});};

  /* ---------- Loader ---------- */
  function load(el) {
    var name = el.getAttribute('data-su');
    if (!name || el.getAttribute('data-su-loaded')) return;
    el.setAttribute('data-su-loaded', '1');
    el.setAttribute('aria-busy','true');
    var cacheKey='su-page-'+V+'-'+name,cached;try{cached=sessionStorage.getItem(cacheKey);}catch(e){}
    (cached?Promise.resolve(cached):fetch(BASE + 'pages/' + name + '.html?v=' + V).then(function(r){if(!r.ok)throw new Error(r.status);return r.text();}).then(function(html){try{sessionStorage.setItem(cacheKey,html);}catch(e){}return html;}))
      .then(function (html) {
        el.innerHTML = html;el.removeAttribute('aria-busy');
        if (INIT[name]) { try { INIT[name](el); } catch (e) { console.warn('Spindles:', name, e); } }
      })
      .catch(function (e) { el.removeAttribute('aria-busy');console.warn('Spindles: could not load page "' + name + '"', e); });
  }
  function scan() {
    if(location.pathname.replace(/\/$/,'')==='/stats'&&!document.querySelector('[data-su="stats"]')){
      var legacy=document.getElementById('suf');
      if(legacy){legacy.hidden=true;legacy.style.setProperty('display','none','important');var fresh=document.createElement('div');fresh.setAttribute('data-su','stats');legacy.before(fresh);}
    }
    document.querySelectorAll('[data-su]').forEach(load);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan);
  else scan();
  window.addEventListener('mercury:load', scan); // Squarespace in-site navigation
})();
