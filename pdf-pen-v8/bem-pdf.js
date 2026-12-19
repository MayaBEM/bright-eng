/* Bright EngMath PDF viewer core (v8). No framework. Works with any pdf.js document (PDFDocumentProxy).
   createPdfViewer({ container, pdf }) fills `container` with:
     - a scrolling area that holds one box per page: <div data-bk-page> (the screen pen sticks ink to these)
     - a small control bar: previous / "3 / 12" / next | zoom out / "125%" / zoom in | Fit
   Zoom: Ctrl/Cmd + wheel, trackpad pinch (Chrome, Edge, Firefox, Safari), two-finger pinch on iPad, Ctrl +, Ctrl -, Ctrl 0, and the buttons.
   Pages are drawn again sharp after each zoom. Far-away pages give their memory back. */
(function (global) {
  'use strict';
  var CSS = [
    '.bkv{position:relative;width:100%;height:100%;overflow:hidden;font-family:\'Archivo\',system-ui,-apple-system,\'Segoe UI\',sans-serif}',
    '.bkv *{box-sizing:border-box;border-radius:0}',
    '.bkv-scroll{position:absolute;inset:0;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y;overscroll-behavior:contain}',
    '.bkv-inner{padding:12px 12px 84px;min-width:100%}',
    '.bkv-page{position:relative;margin:0 auto 12px;background:#fff;box-shadow:0 1px 3px rgba(27,27,31,.18),0 4px 14px rgba(27,27,31,.08)}',
    '.bkv-page canvas{position:absolute;inset:0;width:100%;height:100%;display:block}',
    '.bkv-page canvas.bkv-det{inset:auto}',
    '.bkv-ctl{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);z-index:5;display:flex;align-items:stretch;background:#FFFDF8;color:#1B1B1F;border:2px solid #1B1B1F;box-shadow:4px 4px 0 #F2B705,4px 4px 0 2px #1B1B1F;user-select:none;-webkit-user-select:none;white-space:nowrap;max-width:calc(100% - 16px)}',
    '.bkv-ctl button{width:40px;height:40px;display:grid;place-items:center;border:0;padding:0;background:transparent;color:inherit;cursor:pointer;touch-action:manipulation;font:800 13px/1 inherit}',
    '.bkv-ctl button:hover:not(:disabled){background:#F1EADC}',
    '.bkv-ctl button:active:not(:disabled){background:#F2B705}',
    '.bkv-ctl button:disabled{opacity:.3;cursor:default}',
    '.bkv-ctl button:focus-visible{outline:3px solid #F2B705;outline-offset:-3px}',
    '.bkv-ctl svg{width:20px;height:20px}',
    '.bkv-ctl .bkv-fit{width:auto;padding:0 12px;font-weight:800;font-size:13px}',
    '.bkv-ctl .bkv-pg,.bkv-ctl .bkv-zm{display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;font-variant-numeric:tabular-nums;padding:0 4px}',
    '.bkv-ctl .bkv-pg{min-width:70px;cursor:pointer}',
    '.bkv-ctl .bkv-zm{min-width:52px}',
    '.bkv-ctl i{width:2px;background:#D8CEBB;margin:6px 2px}',
    '.bkv-go{width:44px;height:26px;border:2px solid #1B1B1F;font:800 13px/1 inherit;text-align:center;padding:0;-moz-appearance:textfield}',
    '.bkv-go::-webkit-inner-spin-button{-webkit-appearance:none}',
    '@media (pointer:coarse){.bkv-ctl button{width:44px;height:44px}}',
    '@media (max-width:420px){.bkv-ctl button{width:36px}.bkv-ctl .bkv-fit{padding:0 8px}.bkv-ctl .bkv-pg{min-width:58px}}',
    '@media print{.bkv-ctl{display:none}}'
  ].join('\n');
  var P = 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" stroke-linejoin="miter"';
  var IC = {
    prev: '<svg viewBox="0 0 24 24" ' + P + '><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" ' + P + '><path d="M9 5l7 7-7 7"/></svg>',
    out: '<svg viewBox="0 0 24 24" ' + P + '><path d="M5 12h14"/></svg>',
    'in': '<svg viewBox="0 0 24 24" ' + P + '><path d="M5 12h14M12 5v14"/></svg>'
  };
  var MINZ = 0.25, MAXZ = 5;

  function createPdfViewer(opts) {
    var host = opts.container, pdf = opts.pdf, onPage = opts.onPage || function () {};
    if (!document.getElementById('bkv-css')) { var st = document.createElement('style'); st.id = 'bkv-css'; st.textContent = CSS; document.head.appendChild(st); }
    host.innerHTML = '';
    var wrap = document.createElement('div'); wrap.className = 'bkv';
    wrap.innerHTML = '<div class="bkv-scroll" tabindex="0"><div class="bkv-inner"></div></div>' +
      '<div class="bkv-ctl" data-bk-ui role="toolbar" aria-label="Page and zoom">' +
        '<button type="button" data-v="prev" title="Previous page" aria-label="Previous page">' + IC.prev + '</button>' +
        '<span class="bkv-pg" title="Go to a page" role="button" tabindex="0" aria-live="polite">1 / 1</span>' +
        '<button type="button" data-v="next" title="Next page" aria-label="Next page">' + IC.next + '</button><i></i>' +
        '<button type="button" data-v="out" title="Zoom out (Ctrl -)" aria-label="Zoom out">' + IC.out + '</button>' +
        '<span class="bkv-zm" aria-live="polite">100%</span>' +
        '<button type="button" data-v="in" title="Zoom in (Ctrl +)" aria-label="Zoom in">' + IC['in'] + '</button><i></i>' +
        '<button type="button" class="bkv-fit" data-v="fit" title="Fit the page width, or the whole page (Ctrl 0)">Whole page</button>' +
      '</div>';
    host.appendChild(wrap);
    var sc = wrap.querySelector('.bkv-scroll'), inner = wrap.querySelector('.bkv-inner'), ctl = wrap.querySelector('.bkv-ctl');
    var pgEl = wrap.querySelector('.bkv-pg'), zmEl = wrap.querySelector('.bkv-zm'), fitBtn = wrap.querySelector('.bkv-fit');
    var N = pdf.numPages, pages = [], zoom = 1, baseW = 0, cur = 1, dead = false, PAD = 12, GAP = 12;
    var DPR = Math.min(window.devicePixelRatio || 1, 3);

    function baseWidth() { return Math.max(200, Math.min(sc.clientWidth - PAD * 2, 1400)); }
    function layout() {
      baseW = baseWidth();
      var w = Math.round(baseW * zoom), maxW = 0;
      pages.forEach(function (p) { var pw = Math.round(w * p.vw / p.maxVw); p.el.style.width = pw + 'px'; p.el.style.height = Math.round(pw * p.vh / p.vw) + 'px'; p.cssW = pw; if (pw > maxW) maxW = pw; });
      inner.style.width = Math.max(sc.clientWidth, maxW + PAD * 2) + 'px';
      zmEl.textContent = Math.round(zoom * 100) + '%';
      if (fitBtn) fitBtn.textContent = Math.abs(zoom - 1) < 1e-3 && pages.length && pageZoom() < 0.98 ? 'Whole page' : 'Fit width';
      ctl.querySelector('[data-v="out"]').disabled = zoom <= MINZ + 1e-3;
      ctl.querySelector('[data-v="in"]').disabled = zoom >= MAXZ - 1e-3;
      window.dispatchEvent(new Event('bemink:redraw'));
    }
    // keep the spot under (cx, cy) still while the zoom changes
    function anchorAt(cx, cy) {
      var best = null, bd = 1e9;
      pages.forEach(function (p) { var r = p.el.getBoundingClientRect(), d = cy < r.top ? r.top - cy : cy > r.bottom ? cy - r.bottom : 0; if (d < bd) { bd = d; best = { p: p, fx: (cx - r.left) / r.width, fy: (cy - r.top) / r.height }; } });
      return best;
    }
    function setZoom(z, cx, cy) {
      z = Math.max(MINZ, Math.min(MAXZ, z)); if (Math.abs(z - zoom) < 1e-4 || !pages.length) return;
      var sr = sc.getBoundingClientRect();
      if (cx == null) { cx = sr.left + sc.clientWidth / 2; cy = sr.top + sc.clientHeight / 2; }
      var a = anchorAt(cx, cy);
      zoom = z; layout();
      if (a) { var r = a.p.el.getBoundingClientRect(); sc.scrollLeft += r.left + a.fx * r.width - cx; sc.scrollTop += r.top + a.fy * r.height - cy; }
      schedule();
    }
    function zoomAt(k, cx, cy) { setZoom(zoom * k, cx, cy); }
    // Fit: page width fits the screen (100%). Press again: the whole page fits, top to bottom.
    function pageZoom() { var p = pages[cur - 1] || pages[0]; return p ? Math.max(MINZ, Math.min(1, (sc.clientHeight - PAD - 64) / (baseW * p.vh / p.maxVw))) : 1; }
    function fit(whole) {
      if (whole === undefined) whole = Math.abs(zoom - 1) < 1e-3 && pageZoom() < 0.98;
      var n = cur; zoom = whole ? pageZoom() : 1; layout(); sc.scrollLeft = 0; goto(n); schedule();
      fitBtn.textContent = Math.abs(zoom - 1) < 1e-3 && pageZoom() < 0.98 ? 'Whole page' : 'Fit width';
    }
    function goto(n, fy) {
      n = Math.max(1, Math.min(N, n)); var p = pages[n - 1]; if (!p) return;
      sc.scrollTop = p.el.offsetTop - PAD + (fy ? fy * p.el.offsetHeight : 0);
      cur = n; label(); schedule();
    }
    function label() { pgEl.textContent = cur + ' / ' + N; ctl.querySelector('[data-v="prev"]').disabled = cur <= 1; ctl.querySelector('[data-v="next"]').disabled = cur >= N; }
    function track() {
      var sr = sc.getBoundingClientRect(), line = sr.top + Math.min(sc.clientHeight * 0.35, 260), n = cur;
      for (var i = 0; i < pages.length; i++) { var r = pages[i].el.getBoundingClientRect(); if (r.bottom + GAP > line) { n = i + 1; break; } }
      if (sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 2) n = N;
      if (n !== cur) { cur = n; label(); onPage(cur, N); }
    }

    // ── drawing pages: only those near the screen, sharp for the current zoom
    var timer = 0;
    function schedule() { clearTimeout(timer); timer = setTimeout(renderNear, 140); }
    function renderNear() {
      if (dead) return;
      var sr = sc.getBoundingClientRect(), H = sc.clientHeight;
      pages.forEach(function (p) {
        var r = p.el.getBoundingClientRect();
        var near = r.bottom > sr.top - H * 1.2 && r.top < sr.bottom + H * 1.2, far = r.bottom < sr.top - H * 4 || r.top > sr.bottom + H * 4;
        if (near) draw(p); else { if (p.det) { if (p.dtask) { try { p.dtask.cancel(); } catch (e) {} p.dtask = null; } p.det.c.width = 0; p.det.c.remove(); p.det = null; } if (far && p.canvas) { if (p.task) { try { p.task.cancel(); } catch (e) {} p.task = null; } p.canvas.width = p.canvas.height = 0; p.canvas.remove(); p.canvas = null; p.drawnW = 0; } }
      });
    }
    // the whole page once (at most 8M pixels); when zoomed in further, a sharp piece for the part on screen
    function draw(p) {
      var k = p.cssW * DPR / p.vw, cap = Math.min(1, Math.sqrt(8e6 / (p.vw * k * p.vh * k)), 8192 / (p.vw * k)), kb = k * cap;
      if (!p.canvas || Math.abs(p.drawnW - p.vw * kb) > 2) paint(p, kb, null);
      if (cap < 0.98) piece(p, k); else if (p.det) { p.det.c.remove(); p.det = null; }
    }
    function piece(p, k) {
      var r = p.el.getBoundingClientRect(), s = sc.getBoundingClientRect(), W = sc.clientWidth, H = sc.clientHeight;
      var v = { x0: Math.max(0, s.left - r.left), y0: Math.max(0, s.top - r.top), x1: Math.min(r.width, s.left + W - r.left), y1: Math.min(r.height, s.top + H - r.top) };
      if (v.x1 <= v.x0 || v.y1 <= v.y0) return;
      var d = p.det;
      if (d && Math.abs(d.k - k) < 1e-6 && d.x0 <= v.x0 + 1 && d.y0 <= v.y0 + 1 && d.x1 >= v.x1 - 1 && d.y1 >= v.y1 - 1) return;
      var m = 0.5, g;
      do { g = { x0: Math.max(0, v.x0 - W * m), y0: Math.max(0, v.y0 - H * m), x1: Math.min(r.width, v.x1 + W * m), y1: Math.min(r.height, v.y1 + H * m) }; m -= 0.1; }
      while (m > 0 && (g.x1 - g.x0) * (g.y1 - g.y0) * DPR * DPR > 14e6);
      g.k = k; paint(p, k, g);
    }
    function paint(p, k, g) {
      var key = g ? 'dtask' : 'task';
      if (p[key]) { try { p[key].cancel(); } catch (e) {} p[key] = null; }
      var c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true');
      if (g) { c.width = Math.ceil((g.x1 - g.x0) * DPR); c.height = Math.ceil((g.y1 - g.y0) * DPR); }
      else { c.width = Math.ceil(p.vw * k); c.height = Math.ceil(p.vh * k); }
      pdf.getPage(p.n).then(function (page) {
        if (dead) return;
        var o = { canvasContext: c.getContext('2d'), viewport: page.getViewport({ scale: k }), canvas: c };
        if (g) o.transform = [1, 0, 0, 1, -g.x0 * DPR, -g.y0 * DPR];
        var task = page.render(o); p[key] = task;
        return task.promise.then(function () {
          if (p[key] !== task) return; p[key] = null;
          if (g) {
            var w = p.cssW; c.className = 'bkv-det';
            c.style.left = g.x0 / w * 100 + '%'; c.style.top = g.y0 / (w * p.vh / p.vw) * 100 + '%'; c.style.width = (g.x1 - g.x0) / w * 100 + '%'; c.style.height = (g.y1 - g.y0) / (w * p.vh / p.vw) * 100 + '%';
            if (p.det) p.det.c.remove(); g.c = c; p.det = g; p.el.appendChild(c);
          } else {
            if (p.canvas) p.canvas.remove();
            p.el.insertBefore(c, p.el.firstChild); p.canvas = c; p.drawnW = c.width;
          }
        });
      }).catch(function () {});
    }

    // ── input
    sc.addEventListener('scroll', function () { track(); schedule(); }, { passive: true });
    sc.addEventListener('wheel', function (e) {
      if (!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      var dy = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 400 : 1);
      zoomAt(Math.exp(-dy * 0.01), e.clientX, e.clientY);
    }, { passive: false });
    var gs = 1, useGesture = 'ongesturestart' in window;
    function gStart(e) { e.preventDefault(); gs = 1; }
    function gChange(e) { e.preventDefault(); if (e.scale && gs) zoomAt(e.scale / gs, e.clientX, e.clientY); gs = e.scale; }
    if (useGesture) { sc.addEventListener('gesturestart', gStart); sc.addEventListener('gesturechange', gChange); sc.addEventListener('gestureend', function (e) { e.preventDefault(); }); }
    else {
      var t0 = null;
      sc.addEventListener('touchstart', function (e) { if (e.touches.length === 2) t0 = dist(e); }, { passive: true });
      sc.addEventListener('touchmove', function (e) {
        if (e.touches.length !== 2 || !t0) return;
        var d = dist(e), m = midT(e); if (e.cancelable) e.preventDefault();
        zoomAt(d / t0, m.x, m.y); t0 = d;
      }, { passive: false });
      sc.addEventListener('touchend', function (e) { if (e.touches.length < 2) t0 = null; }, { passive: true });
    }
    function dist(e) { var a = e.touches[0], b = e.touches[1]; return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); }
    function midT(e) { var a = e.touches[0], b = e.touches[1]; return { x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 }; }
    function key(e) {
      if (!wrap.isConnected) return;
      var t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      var mod = e.ctrlKey || e.metaKey, k = e.key;
      if (mod && (k === '=' || k === '+')) { e.preventDefault(); zoomAt(1.2); }
      else if (mod && (k === '-' || k === '_')) { e.preventDefault(); zoomAt(1 / 1.2); }
      else if (mod && k === '0') { e.preventDefault(); fit(false); }
      else if (!mod && !e.altKey && (k === 'PageDown' || k === 'PageUp') && !sc.contains(document.activeElement)) { e.preventDefault(); goto(cur + (k === 'PageDown' ? 1 : -1)); }
    }
    document.addEventListener('keydown', key);
    ctl.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var v = b.dataset.v;
      if (v === 'prev') goto(cur - 1); else if (v === 'next') goto(cur + 1);
      else if (v === 'in') zoomAt(1.25); else if (v === 'out') zoomAt(1 / 1.25); else if (v === 'fit') fit();
    });
    function askPage() {
      if (pgEl.querySelector('input')) return;
      pgEl.innerHTML = '<input class="bkv-go" type="number" min="1" max="' + N + '" value="' + cur + '" aria-label="Go to page">';
      var inp = pgEl.querySelector('input'); inp.focus(); inp.select();
      function done(go) { var n = parseInt(inp.value, 10); label(); if (go && n) goto(n); }
      inp.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') done(true); if (e.key === 'Escape') done(false); });
      inp.addEventListener('blur', function () { done(true); });
    }
    pgEl.addEventListener('click', askPage);
    pgEl.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); askPage(); } });
    var ro = window.ResizeObserver ? new ResizeObserver(function () { if (baseW && Math.abs(baseWidth() - baseW) > 1) { var a = anchorAt(sc.getBoundingClientRect().left + 1, sc.getBoundingClientRect().top + 2); layout(); if (a) goto(a.p.n, a.fy); schedule(); } }) : null;

    // ── build the page boxes (sizes first, pictures later)
    var api = {
      zoomAt: zoomAt, setZoom: setZoom, fit: function () { fit(false); }, fitPage: function () { fit(true); }, goto: goto,
      get zoom() { return zoom; }, get page() { return cur; }, get pages() { return N; },
      next: function () { goto(cur + 1); }, prev: function () { goto(cur - 1); },
      destroy: function () { dead = true; clearTimeout(timer); document.removeEventListener('keydown', key); if (ro) ro.disconnect(); pages.forEach(function (p) { if (p.task) try { p.task.cancel(); } catch (e) {} }); host.innerHTML = ''; }
    };
    sc.dataset.bkViewer = '1'; sc._bkViewer = api;
    api.ready = (async function () {
      var sizes = [];
      for (var n = 1; n <= N; n++) { var pg = await pdf.getPage(n); if (dead) return; var vp = pg.getViewport({ scale: 1 }); sizes.push([vp.width, vp.height]); }
      var maxVw = Math.max.apply(null, sizes.map(function (s) { return s[0]; }));
      sizes.forEach(function (s, i) {
        var el = document.createElement('div'); el.className = 'bkv-page'; el.setAttribute('data-bk-page', String(i + 1)); el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'Page ' + (i + 1));
        inner.appendChild(el); pages.push({ n: i + 1, el: el, vw: s[0], vh: s[1], maxVw: maxVw, canvas: null, task: null, drawnW: 0, cssW: 0 });
      });
      layout(); label(); renderNear(); if (ro) ro.observe(sc);
      return api;
    })();
    return api;
  }
  global.BemPdf = { createPdfViewer: createPdfViewer };
})(typeof window !== 'undefined' ? window : this);
