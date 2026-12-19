/* Bright EngMath Annotate (screen pen) v8. One file for every page: <script src="/bem-ink.js" defer></script>
   Nothing drawn is ever saved: Close, a reload or leaving the page wipes it. Only tool settings are kept. */
(function () {
  if (window.__bemInk || document.getElementById('bemink')) return;
  try { if (window.top !== window && window.top.document.getElementById('bemink')) return; } catch (e) {}
  var CSS = "#bemink, #bemink * { box-sizing: border-box; border-radius: 0 !important; }\n#bemink { --k-ink: #1B1B1F; --k-paper: #FFFDF8; --k-paper2: #F1EADC; --k-rule: #D8CEBB; --k-hi: #F2B705; --k-ease: cubic-bezier(.2,.8,.2,1); font-family: 'Archivo', system-ui, -apple-system, 'Segoe UI', sans-serif; -webkit-tap-highlight-color: transparent; }\n#bemink .bk-layer { position: fixed; inset: 0; width: 100vw; height: 100vh; z-index: 2147483000; pointer-events: none; display: none; touch-action: none; }\n#bemink.on .bk-layer { display: block; }\n#bemink.on.draw .bk-live { pointer-events: auto; }\n#bemink.draw .bk-live { cursor: crosshair; }\n#bemink.draw[data-bktool=\"text\"] .bk-live { cursor: text; }\n#bemink.draw[data-bktool=\"select\"] .bk-live { cursor: move; }\n#bemink.draw[data-bktool=\"stamp\"] .bk-live, #bemink.draw[data-bktool=\"laser\"] .bk-live { cursor: pointer; }\n#bemink.draw[data-bktool=\"eraser\"] .bk-live { cursor: none; }\n\n/* launcher */\n#bemink .bk-launch { position: fixed; z-index: 2147483002; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; width: 44px; height: 62px; padding: 0; background: var(--k-paper); color: var(--k-ink); border: 2px solid var(--k-ink); border-right: 0; box-shadow: -4px 4px 0 var(--k-hi), -4px 4px 0 2px var(--k-ink); font-weight: 800; font-size: 10px; line-height: 1; font-family: inherit; letter-spacing: .02em; cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none; transition: transform .12s var(--k-ease); }\n#bemink .bk-launch:hover { transform: translateX(-3px); }\n#bemink .bk-launch:active { transform: translateX(1px); }\n#bemink .bk-launch svg { width: 22px; height: 22px; flex: none; }\n#bemink .bk-launch.bk-l { border-right: 2px solid var(--k-ink); border-left: 0; box-shadow: 4px 4px 0 var(--k-hi), 4px 4px 0 2px var(--k-ink); }\n#bemink .bk-launch.bk-l:hover { transform: translateX(3px); }\n#bemink.on .bk-launch { display: none; }\n\n/* toolbar */\n#bemink .bk-bar { position: fixed; z-index: 2147483003; display: none; align-items: stretch; background: var(--k-paper); color: var(--k-ink); border: 2px solid var(--k-ink); box-shadow: 5px 5px 0 var(--k-hi), 5px 5px 0 2px var(--k-ink); user-select: none; -webkit-user-select: none; max-width: calc(100vw - 16px); touch-action: none; }\n#bemink.on .bk-bar { display: flex; }\n#bemink .bk-bar { border-radius: 16px !important; overflow: hidden; }\n#bemink .bk-launch { border-radius: 14px 0 0 14px !important; }\n#bemink .bk-launch.bk-l { border-radius: 0 14px 14px 0 !important; }\n#bemink .bk-c, #bemink .bk-q, #bemink .bk-prev, #bemink .bk-qmore i { border-radius: 50% !important; }\n#bemink .bk-hlc { mix-blend-mode: multiply; }\n#bemink .bk-board { position: fixed; inset: 0; z-index: 2147482999; display: none; background-color: #FFFDF8; background-image: linear-gradient(rgba(27,27,31,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(27,27,31,.07) 1px, transparent 1px); background-size: 40px 40px; touch-action: none; }\n#bemink.on.board .bk-board { display: block; }\n#bemink .bk-bnav { position: fixed; right: 14px; top: 50%; transform: translateY(-50%); z-index: 2147483002; display: none; flex-direction: column; align-items: center; background: var(--k-paper); color: var(--k-ink); border: 2px solid var(--k-ink); box-shadow: 4px 4px 0 var(--k-hi), 4px 4px 0 2px var(--k-ink); }\n#bemink.on.board .bk-bnav { display: flex; }\n#bemink .bk-bnav button { width: 52px; height: 52px; display: grid; place-items: center; border: 0; background: transparent; color: var(--k-ink); cursor: pointer; touch-action: manipulation; }\n#bemink .bk-bnav button:hover:not(:disabled) { background: var(--k-hi); }\n#bemink .bk-bnav button:disabled { opacity: .3; cursor: default; }\n#bemink .bk-bpage { font-weight: 800; font-size: 11px; padding: 4px 2px; border-top: 2px solid var(--k-rule); border-bottom: 2px solid var(--k-rule); width: 100%; text-align: center; white-space: nowrap; }\n#bemink.bk-right .bk-bnav { right: auto; left: 14px; }\n#bemink .bk-grip { width: 16px; flex: none; display: grid; place-items: center; background: var(--k-ink); cursor: grab; touch-action: none; }\n#bemink .bk-grip i { display: block; width: 8px; height: 22px; background-image: radial-gradient(var(--k-paper) 1.6px, transparent 1.8px); background-size: 4px 5px; }\n#bemink .bk-main { display: flex; flex-direction: column; flex: 1; min-width: 0; }\n#bemink .bk-quick { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; padding: 7px 8px 8px; border-top: 2px solid var(--k-rule); }\n#bemink .bk-quick .bk-q { width: 30px; height: 30px; border: 2px solid var(--k-ink); padding: 0; cursor: pointer; flex: none; transition: transform .1s var(--k-ease); }\n#bemink .bk-quick .bk-q[aria-pressed=\"true\"] { box-shadow: 0 0 0 2px var(--k-paper), 0 0 0 4px var(--k-ink); transform: translateY(-1px); }\n#bemink .bk-qs { width: 30px; height: 30px; border: 2px solid var(--k-ink); background: var(--k-paper); display: grid; place-items: center; padding: 0; cursor: pointer; flex: none; color: var(--k-ink); }\n#bemink .bk-qs[aria-pressed=\"true\"] { background: var(--k-hi); }\n#bemink .bk-qmore { width: auto; padding: 0 8px; gap: 6px; display: flex; font-weight: 800; font-size: 11px; font-family: inherit; }\n#bemink .bk-qmore i { width: 16px; height: 16px; border: 1.5px solid var(--k-ink); background: conic-gradient(#D7372B, #F2B705, #7CC242, #0E9C9A, #1C5FAF, #7B3FB8, #E4467C, #D7372B); }\n#bemink .bk-qsep { width: 2px; height: 24px; background: var(--k-rule); margin: 0 3px; }\n#bemink.bk-vert .bk-main { flex-direction: row; }\n#bemink.bk-vert .bk-quick { display: grid; grid-auto-flow: column; border-top: 0; border-left: 2px solid var(--k-rule); padding: 8px 7px; align-content: start; }\n#bemink.bk-vert .bk-qsep { width: 24px; height: 2px; margin: 3px 0; }\n#bemink .bk-btns { display: flex; flex-wrap: wrap; flex: 1; align-items: center; gap: 2px; padding: 3px 4px; }\n#bemink .bk-sep { width: 2px; height: 26px; background: var(--k-rule); margin: 0 4px; flex: none; }\n#bemink .bk-b { position: relative; width: 40px; height: 40px; padding: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; border: 2px solid transparent; background: transparent; color: var(--k-ink); font-weight: 800; font-size: 10px; line-height: 1; font-family: inherit; letter-spacing: .01em; white-space: nowrap; cursor: pointer; touch-action: manipulation; transition: transform .1s var(--k-ease), box-shadow .1s var(--k-ease), background-color .12s; }\n#bemink .bk-b svg { width: 22px; height: 22px; flex: none; }\n#bemink .bk-bar .bk-b > span:not([class]) { display: none; }\n#bemink .bk-b[aria-pressed=\"true\"] { box-shadow: 2px 2px 0 var(--k-ink) !important; transform: translate(-1px, -1px) !important; }\n#bemink .bk-swatch { display: block; width: 24px; height: 24px; border-radius: 50% !important; background: var(--k-cur, #D7372B); border: 2px solid var(--k-ink); box-shadow: inset 0 0 0 2px #fff; }\n#bemink .bk-mic { display: grid; place-items: center; }\n#bemink .bk-mic svg, #bemink .bk-mic .bk-ic-shape svg, #bemink .bk-mic .bk-ic-stamp svg { width: 22px; height: 22px; }\n#bemink .bk-morebox { padding: 8px; }\n#bemink .bk-mgrid { display: grid; grid-template-columns: repeat(4, 64px); gap: 4px; }\n#bemink .bk-mgrid .bk-b { width: 64px; height: 58px; padding: 4px 1px 9px; gap: 5px; font-size: 10.5px; }\n#bemink .bk-mgrid .bk-b svg { width: 24px; height: 24px; }\n#bemink .bk-mini { position: fixed; z-index: 2147483003; display: none; place-items: center; width: 48px; height: 48px; padding: 0; background: var(--k-paper); color: var(--k-ink); border: 2px solid var(--k-ink); box-shadow: 3px 3px 0 var(--k-hi), 3px 3px 0 2px var(--k-ink); cursor: pointer; touch-action: manipulation; border-radius: 14px !important; }\n#bemink .bk-mini svg { width: 24px; height: 24px; }\n#bemink .bk-mini .bk-tint { left: 12px; right: 12px; bottom: 6px; }\n#bemink.on.mini .bk-bar { display: none; }\n#bemink.on.mini .bk-mini { display: grid; }\n#bemink .bk-b:hover:not(:disabled) { background: var(--k-paper2); border-color: var(--k-rule); }\n#bemink .bk-b[aria-pressed=\"true\"], #bemink .bk-b[aria-pressed=\"true\"]:hover { background: var(--k-hi); color: var(--k-ink); border-color: var(--k-ink); box-shadow: 3px 3px 0 var(--k-ink); transform: translate(-2px, -2px); }\n#bemink .bk-b:active:not(:disabled) { transform: translate(1px, 1px); box-shadow: 0 0 0 var(--k-ink); }\n#bemink .bk-b:disabled { opacity: .3; cursor: default; background: transparent; }\n#bemink .bk-b:focus-visible { outline: 3px solid var(--k-hi); outline-offset: -3px; }\n#bemink .bk-tint { position: absolute; left: 10px; right: 10px; bottom: 3px; height: 3px; background: var(--k-cur, #D7372B); box-shadow: 0 0 0 1px rgba(27,27,31,.35); }\n#bemink .bk-sw { width: 27px; height: 27px; border: 2px solid currentColor; display: grid; place-items: center; background: #fff; }\n#bemink .bk-sw i { display: block; background: var(--k-ink); }\n#bemink .bk-b.bk-close { background: var(--k-ink); color: var(--k-paper); border-color: var(--k-ink); }\n#bemink .bk-b.bk-close:hover { background: #D7372B; border-color: var(--k-ink); color: #fff; }\n/* docked on the left or right: tall toolbar */\n#bemink.bk-vert .bk-bar { flex-direction: column; max-width: none; max-height: calc(100vh - 16px); }\n#bemink.bk-vert .bk-grip { width: auto; height: 24px; }\n#bemink.bk-vert .bk-grip i { width: 22px; height: 8px; background-size: 5px 4px; }\n#bemink.bk-vert .bk-btns { display: grid; grid-auto-flow: column; gap: 1px; padding: 5px; }\n#bemink.bk-vert .bk-sep { display: none; }\n\n/* flyouts */\n#bemink .bk-fly { position: fixed; z-index: 2147483004; display: none; background: var(--k-paper); color: var(--k-ink); border: 2px solid var(--k-ink); box-shadow: 5px 5px 0 var(--k-ink); padding: 10px; touch-action: manipulation; max-height: calc(100vh - 16px); overflow: auto; }\n#bemink .bk-fly.open { display: block; }\n#bemink .bk-fly h6 { margin: 0 0 7px; font-weight: 800; font-size: 11px; line-height: 1; font-family: inherit; letter-spacing: .12em; text-transform: uppercase; }\n#bemink .bk-fly h6 + .bk-row { margin-bottom: 10px; }\n#bemink .bk-row { display: flex; gap: 6px; flex-wrap: wrap; }\n#bemink .bk-row.bk-pal { display: grid; grid-template-columns: repeat(7, 40px); }\n#bemink .bk-c { width: 40px; height: 40px; border: 2px solid var(--k-ink); padding: 0; cursor: pointer; }\n#bemink .bk-c[aria-pressed=\"true\"] { box-shadow: 0 0 0 3px var(--k-paper), 0 0 0 5px var(--k-ink); }\n#bemink .bk-o { min-width: 48px; height: 44px; padding: 0 8px; border: 2px solid var(--k-ink); background: var(--k-paper); color: var(--k-ink); display: grid; place-items: center; cursor: pointer; font-weight: 800; font-size: 12px; line-height: 1; font-family: inherit; }\n#bemink .bk-o svg { width: 26px; height: 26px; }\n#bemink .bk-o[aria-pressed=\"true\"] { background: var(--k-hi); box-shadow: 2px 2px 0 var(--k-ink); }\n#bemink .bk-dot { background: currentColor; display: block; }\n#bemink .bk-ring { display: block; border: 2.5px solid currentColor; border-radius: 50% !important; }\n#bemink .bk-pick { display: grid; gap: 8px; margin-bottom: 12px; }\n#bemink .bk-pick canvas { display: block; width: 100%; border: 2px solid var(--k-ink); touch-action: none; cursor: crosshair; }\n#bemink .bk-sv { height: 120px; }\n#bemink .bk-hue { height: 26px; }\n#bemink .bk-cur { display: flex; align-items: center; gap: 8px; font-weight: 800; font-size: 13px; letter-spacing: .04em; }\n#bemink .bk-prev { width: 30px; height: 30px; border: 2px solid var(--k-ink); flex: none; }\n#bemink .bk-stk { display: grid; grid-template-columns: repeat(3, auto); gap: 8px; margin-bottom: 0; }\n#bemink .bk-sk { height: 40px; padding: 0 9px; border: 2px solid var(--k-ink); box-shadow: 3px 3px 0 var(--k-ink); font-family: 'Archivo Black', 'Arial Black', system-ui, sans-serif; font-size: 12px; letter-spacing: .02em; cursor: pointer; white-space: nowrap; }\n#bemink .bk-sk.bk-burst { clip-path: polygon(50% 0, 61% 18%, 82% 9%, 80% 31%, 100% 38%, 86% 55%, 98% 74%, 76% 76%, 72% 98%, 54% 86%, 36% 100%, 30% 78%, 8% 82%, 15% 61%, 0 46%, 18% 34%, 10% 13%, 32% 18%); box-shadow: none; border: 0; height: 52px; }\n#bemink .bk-sk[aria-pressed=\"true\"] { outline: 3px solid var(--k-ink); outline-offset: 3px; }\n\n/* selection actions */\n#bemink .bk-selbar { position: fixed; z-index: 2147483002; display: none; background: var(--k-paper); border: 2px solid var(--k-ink); box-shadow: 4px 4px 0 var(--k-ink); }\n#bemink .bk-selbar.open { display: flex; }\n#bemink .bk-selbar button { display: flex; align-items: center; gap: 6px; height: 42px; padding: 0 12px; border: 0; background: transparent; color: var(--k-ink); font-weight: 800; font-size: 13px; font-family: inherit; cursor: pointer; touch-action: manipulation; }\n#bemink .bk-selbar button + button { border-left: 2px solid var(--k-ink); }\n#bemink .bk-selbar button:hover { background: var(--k-hi); }\n#bemink .bk-selbar svg { width: 20px; height: 20px; }\n\n/* text entry + toast */\n#bemink .bk-text { position: fixed; z-index: 2147483001; min-width: 60px; padding: 2px 4px; margin: 0; border: 2px dashed var(--k-ink); background: rgba(255, 253, 248, .85); font-weight: 800; line-height: 1.15; outline: none; white-space: pre; resize: none; overflow: hidden; font-family: inherit; }\n#bemink .bk-toast { position: fixed; left: 50%; bottom: 22px; z-index: 2147483005; transform: translateX(-50%); background: var(--k-ink); color: var(--k-paper); padding: 10px 16px; font-weight: 700; font-size: 14px; line-height: 1.3; font-family: inherit; border: 2px solid var(--k-paper); box-shadow: 4px 4px 0 var(--k-hi); pointer-events: none; opacity: 0; transition: opacity .2s; max-width: calc(100vw - 30px); text-align: center; }\n#bemink .bk-toast.show { opacity: 1; }\n@media (max-width: 400px) { #bemink .bk-row.bk-pal { grid-template-columns: repeat(7, 34px); } #bemink .bk-c { width: 34px; height: 34px; } #bemink .bk-stk { grid-template-columns: repeat(2, auto); } }\n@media (max-width: 480px) { #bemink .bk-bar .bk-b { width: 36px; height: 38px; } #bemink .bk-btns { padding: 2px; gap: 1px; } #bemink .bk-sep { display: none; } #bemink .bk-b svg { width: 20px; height: 20px; } #bemink .bk-grip { width: 12px; } #bemink .bk-launch { height: 58px; } #bemink .bk-mgrid { grid-template-columns: repeat(4, 58px); } #bemink .bk-mgrid .bk-b { width: 58px; } }\n@media (pointer: coarse) and (min-width: 600px) { #bemink .bk-bar .bk-b { width: 44px; height: 44px; } }\n@media print { #bemink { display: none !important; } }\n";
  function boot() {
    if (window.__bemInk || document.getElementById('bemink')) return;
    var st = document.createElement('style'); st.id = 'bemink-css'; st.textContent = CSS; (document.head || document.documentElement).appendChild(st);
    var d = document.createElement('div'); d.id = 'bemink'; d.setAttribute('data-bktool', 'pen'); d.setAttribute('aria-live', 'polite'); document.body.appendChild(d);
(function () {
  'use strict';
  if (window.__bemInk) return;
  var root = document.getElementById('bemink');
  var KEY = 'bemink:v1';   // only tool settings (colour, size, toolbar place). Drawings are never stored.
  var COLORS = [['Red', '#D7372B'], ['Orange', '#F2701F'], ['Yellow', '#F2B705'], ['Lime', '#7CC242'], ['Green', '#1D7A45'], ['Teal', '#0E9C9A'], ['Sky blue', '#3FA9F5'], ['Blue', '#1C5FAF'], ['Purple', '#7B3FB8'], ['Pink', '#E4467C'], ['Brown', '#8A5A2B'], ['Gray', '#8C8A85'], ['Black', '#1B1B1F'], ['White', '#FFFFFF']];
  var QUICK = ['#D7372B','#F2701F','#F2B705','#1D7A45','#1C5FAF','#7B3FB8','#E4467C','#8A5A2B','#1B1B1F','#FFFFFF'];
  var SIZES = [['Thin', 3], ['Medium', 6], ['Thick', 11]];
  var ERASERS = [['Small', 10], ['Medium', 22], ['Large', 42]];
  var SHAPES = ['line', 'arrow', 'box', 'oval', 'tri', 'rtri'];
  var STAMPS = ['tick', 'cross', 'star', 'q'];
  var STAMPCOL = { tick: '#1D7A45', cross: '#D7372B', star: '#F2B705', q: '#3FA9F5' };
  var STK = {
    great: ['GREAT JOB!', '#1D7A45', '#FFFFFF'], well: ['WELL DONE!', '#1C5FAF', '#FFFFFF'], super: ['SUPER!', '#F2701F', '#FFFFFF'],
    wow: ['WOW!', '#E4467C', '#FFFFFF'], nice: ['NICE WORK!', '#0E9C9A', '#FFFFFF'], keep: ['KEEP GOING!', '#7B3FB8', '#FFFFFF'],
    tryagain: ['TRY AGAIN', '#F2B705', '#1B1B1F'], aplus: ['A+', '#F2B705', '#1B1B1F', 1], hundred: ['100', '#D7372B', '#FFFFFF', 1]
  };
  var STKORDER = ['great', 'well', 'super', 'wow', 'nice', 'keep', 'tryagain', 'aplus', 'hundred'];
  var STKFONT = "'Archivo Black', 'Arial Black', system-ui, sans-serif";

  // ── icons
  var P = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" stroke-linejoin="miter"';
  var IC = {
    pen: '<svg viewBox="0 0 24 24" ' + P + '><path d="M4 20l1.2-4.8L15.8 4.6l3.6 3.6L8.8 18.8z"/><path d="M13.4 7l3.6 3.6"/></svg>',
    mouse: '<svg viewBox="0 0 24 24" ' + P + '><path d="M6 3l12 9.5-5.6.9 3.3 6.8-2.6 1.2-3.3-6.8L6 18.5z"/></svg>',
    select: '<svg viewBox="0 0 24 24" ' + P + '><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><path d="M12 8v8M8 12h8"/></svg>',
    hl: '<svg viewBox="0 0 24 24" ' + P + '><path d="M9 14l-2 6h6l-1-4"/><path d="M9 14l8.5-10 3 3L12 16z"/><path d="M3 21h8" stroke-width="3"/></svg>',
    laser: '<svg viewBox="0 0 24 24" ' + P + '><path d="M3 21l8-8"/><path d="M14 4v3M20 10h-3M18.4 5.6l-2.1 2.1"/><rect x="11" y="9" width="4" height="4" fill="currentColor"/></svg>',
    line: '<svg viewBox="0 0 24 24" ' + P + '><path d="M4 20L20 4"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" ' + P + '><path d="M4 20L19 5"/><path d="M10 5h9v9"/></svg>',
    box: '<svg viewBox="0 0 24 24" ' + P + '><rect x="4" y="6" width="16" height="12"/></svg>',
    oval: '<svg viewBox="0 0 24 24" ' + P + '><ellipse cx="12" cy="12" rx="8.5" ry="6.5"/></svg>',
    tri: '<svg viewBox="0 0 24 24" ' + P + '><path d="M12 4l8.5 15h-17z"/></svg>',
    rtri: '<svg viewBox="0 0 24 24" ' + P + '><path d="M4.5 4.5v15h15z"/><path d="M4.5 15h4.5v4.5"/></svg>',
    text: '<svg viewBox="0 0 24 24" ' + P + '><path d="M5 6V4h14v2M12 4v16M9 20h6"/></svg>',
    sticker: '<svg viewBox="0 0 24 24" ' + P + '><path d="M4 4h16v10l-6 6H4z"/><path d="M14 20v-6h6"/><path d="M8.5 9.5l2 2 4-4"/></svg>',
    tick: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="square"><path d="M4.5 12.5l5 5L19.5 6.5"/></svg>',
    cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="square"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.4l-6.1 3.5 1.5-6.8-5.2-4.6 6.9-.7z"/></svg>',
    q: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square"><path d="M8 8.5a4 4 0 1 1 5.5 3.7c-1 .5-1.5 1.3-1.5 2.3v1"/><path d="M12 19.5v.5"/></svg>',
    eraser: '<svg viewBox="0 0 24 24" ' + P + '><path d="M3.5 15.5l9.5-9.5 7 7-7.5 7.5H8z"/><path d="M8.5 11l7 7"/><path d="M13 20.5h8"/></svg>',
    undo: '<svg viewBox="0 0 24 24" ' + P + '><path d="M9 5L4 10l5 5"/><path d="M4 10h10a6 6 0 0 1 0 12h-3"/></svg>',
    redo: '<svg viewBox="0 0 24 24" ' + P + '><path d="M15 5l5 5-5 5"/><path d="M20 10H10a6 6 0 0 0 0 12h3"/></svg>',
    board: '<svg viewBox="0 0 24 24" ' + P + '><rect x="3" y="4" width="18" height="12"/><path d="M12 16v3M8 21l4-2 4 2"/><path d="M7 12l3-3 2 2 4-4"/></svg>',
    clear: '<svg viewBox="0 0 24 24" ' + P + '><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/></svg>',
    dup: '<svg viewBox="0 0 24 24" ' + P + '><rect x="8" y="8" width="12" height="12"/><path d="M16 4H4v12"/></svg>',
    close: '<svg viewBox="0 0 24 24" ' + P + '><path d="M6 6l12 12M18 6L6 18"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3.5" y="10.5" width="4" height="4"/><rect x="10" y="10.5" width="4" height="4"/><rect x="16.5" y="10.5" width="4" height="4"/></svg>',
    mini: '<svg viewBox="0 0 24 24" ' + P + '><path d="M4 4h16v16H4z"/><path d="M8 15h8"/></svg>'
  };
  var LABEL = { line: 'Line', arrow: 'Arrow', box: 'Box', oval: 'Oval', tri: 'Triangle', rtri: 'Right triangle', tick: 'Tick', cross: 'Cross', star: 'Star', q: 'Question mark' };

  // ── settings (never drawings)
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  var st = {
    on: false, mini: false, tool: 'pen', dash: !!saved.dash, color: saved.color || '#D7372B', size: saved.size || 6, er: saved.er || 22,
    shape: SHAPES.indexOf(saved.shape) >= 0 ? saved.shape : 'arrow', stamp: saved.stamp || 'tick', penOnly: false,
    dock: saved.dock || { side: 'top', pos: 0.5 }
  };
  if (STAMPS.indexOf(st.stamp) < 0 && !STK[st.stamp]) st.stamp = 'tick';
  var ops = [], undoS = [], redoS = [], nid = 0, sel = null;
  function persist() { try { localStorage.setItem(KEY, JSON.stringify({ dash: st.dash, color: st.color, size: st.size, er: st.er, shape: st.shape, stamp: st.stamp, dock: st.dock, launch: saved.launch })); } catch (e) {} }

  // ── DOM
  function btn(act, label, icon, extra) { var tint = /^tool:(pen|hl|shape|text)$/.test(act) ? '<i class="bk-tint"></i>' : ''; return '<button type="button" class="bk-b" data-act="' + act + '" title="' + label + (extra || '') + '" aria-label="' + label + '">' + icon + '<span>' + label + '</span>' + tint + '</button>'; }
  function stkBtn(k) { var d = STK[k]; return '<button type="button" class="bk-sk' + (d[3] ? ' bk-burst' : '') + '" data-stamp="' + k + '" style="background:' + d[1] + ';color:' + d[2] + '" aria-label="Sticker ' + d[0] + '">' + d[0] + '</button>'; }
  root.innerHTML =
    '<div class="bk-board" aria-hidden="true"></div>' +
    '<div class="bk-bnav" role="group" aria-label="Whiteboard pages"><button type="button" data-act="bup" title="Scroll up" aria-label="Scroll the whiteboard up"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M5 15l7-7 7 7"/></svg></button><span class="bk-bpage">Page 1</span><button type="button" data-act="bdn" title="Scroll down for more space" aria-label="Scroll the whiteboard down"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M5 9l7 7 7-7"/></svg></button></div>' +
    '<canvas class="bk-layer bk-hlc" aria-hidden="true"></canvas>' +
    '<canvas class="bk-layer bk-base" aria-hidden="true"></canvas>' +
    '<canvas class="bk-layer bk-live" aria-label="Drawing layer"></canvas>' +
    '<button type="button" class="bk-launch" data-act="open" title="Draw on the screen" aria-label="Open the screen pen">' + IC.pen + '<span class="bk-lbl">Pen</span></button>' +
    '<button type="button" class="bk-mini" data-act="unmini" title="Show the pen tools" aria-label="Show the pen tools">' + IC.pen + '<i class="bk-tint"></i></button>' +
    '<div class="bk-bar" role="toolbar" aria-label="Annotate tools">' +
      '<div class="bk-grip" title="Drag to any side of the screen" aria-hidden="true"><i></i></div>' +
      '<div class="bk-main"><div class="bk-btns">' +
        btn('tool:mouse', 'Mouse', IC.mouse, ': click and scroll the page (M)') + btn('tool:pen', 'Pen', IC.pen, ' (P)') + btn('tool:hl', 'Highlight', IC.hl, ' (H)') + btn('tool:eraser', 'Eraser', IC.eraser, ': tap again for the size (E)') +
        '<button type="button" class="bk-b bk-cbtn" data-act="color" title="Color, size and dotted line" aria-label="Color, size and dotted line"><i class="bk-swatch"></i><span>Color</span></button>' +
        btn('undo', 'Undo', IC.undo, ' (Ctrl+Z)') +
        '<button type="button" class="bk-b bk-more" data-act="more" title="More: select, laser, shapes, text, stickers, board" aria-label="More tools" aria-pressed="false"><span class="bk-mic"></span><span>More</span></button>' +
        '<span class="bk-sep"></span>' +
        btn('mini', 'Hide', IC.mini, ': shrink the tools to a small button') +
        '<button type="button" class="bk-b bk-close" data-act="close" title="Close the pen and wipe the screen" aria-label="Close the pen">' + IC.close + '<span>Close</span></button>' +
      '</div></div>' +
    '</div>' +
    '<div class="bk-fly bk-morebox" data-fly="more" role="dialog" aria-label="More tools"><div class="bk-mgrid">' +
      btn('tool:select', 'Select', IC.select, ': move, turn, copy (V)') + btn('tool:laser', 'Laser', IC.laser, ' (L)') + btn('tool:shape', 'Shape', '<span class="bk-ic-shape"></span>') + btn('tool:text', 'Text', IC.text, ' (T)') +
      btn('tool:stamp', 'Sticker', '<span class="bk-ic-stamp"></span>') + btn('redo', 'Redo', IC.redo, ' (Ctrl+Y)') + btn('clear', 'Clear', IC.clear) + btn('board', 'Board', IC.board, ': blank page over the screen') +
    '</div></div>' +
    '<div class="bk-fly" data-fly="color" role="dialog" aria-label="Color and size"><h6>Color</h6><div class="bk-row bk-pal">' +
      COLORS.map(function (c) { return '<button type="button" class="bk-c" data-color="' + c[1] + '" style="background:' + c[1] + '" title="' + c[0] + '" aria-label="' + c[0] + '"></button>'; }).join('') +
      '</div><h6>Any color</h6><div class="bk-pick"><canvas class="bk-sv" aria-label="Pick shade"></canvas><canvas class="bk-hue" aria-label="Pick color"></canvas>' +
      '<div class="bk-cur"><span class="bk-prev"></span><span class="bk-hex"></span></div><div class="bk-row bk-mine" aria-label="Your colors"></div></div>' +
      '<h6>Size and line</h6><div class="bk-row">' +
      SIZES.map(function (s, i) { var d = [6, 11, 17][i]; return '<button type="button" class="bk-o" data-size="' + s[1] + '" title="' + s[0] + '" aria-label="' + s[0] + '"><i class="bk-dot" style="width:' + d + 'px;height:' + d + 'px"></i></button>'; }).join('') +
      '<span style="width:10px"></span><button type="button" class="bk-o" data-dash="0" title="Solid line" aria-label="Solid line"><svg viewBox="0 0 20 20" width="20" height="20"><path d="M2 10h16" stroke="currentColor" stroke-width="3"/></svg></button>' +
      '<button type="button" class="bk-o" data-dash="1" title="Dotted line" aria-label="Dotted line"><svg viewBox="0 0 20 20" width="20" height="20" fill="currentColor"><rect x="1" y="8.5" width="3" height="3"/><rect x="6.5" y="8.5" width="3" height="3"/><rect x="12" y="8.5" width="3" height="3"/><rect x="17" y="8.5" width="3" height="3"/></svg></button>' +
    '</div></div>' +
    '<div class="bk-fly" data-fly="shape" role="dialog" aria-label="Shapes"><h6>Shape</h6><div class="bk-row">' +
      SHAPES.map(function (s) { return '<button type="button" class="bk-o" data-shape="' + s + '" title="' + LABEL[s] + '" aria-label="' + LABEL[s] + '">' + IC[s] + '</button>'; }).join('') +
    '</div><h6 style="margin-top:10px;letter-spacing:.02em;text-transform:none;font-weight:700">Use Select to move, turn or copy a shape.</h6></div>' +
    '<div class="bk-fly" data-fly="stamp" role="dialog" aria-label="Stamps and stickers"><h6>Stamp</h6><div class="bk-row">' +
      STAMPS.map(function (s) { return '<button type="button" class="bk-o" data-stamp="' + s + '" style="color:' + STAMPCOL[s] + '" title="' + LABEL[s] + '" aria-label="' + LABEL[s] + '">' + IC[s] + '</button>'; }).join('') +
    '</div><h6>Sticker</h6><div class="bk-row bk-stk">' + STKORDER.map(stkBtn).join('') + '</div></div>' +
    '<div class="bk-fly" data-fly="eraser" role="dialog" aria-label="Eraser size"><h6>Eraser size</h6><div class="bk-row">' +
      ERASERS.map(function (e) { var d = Math.round(e[1] * 0.9 + 6); return '<button type="button" class="bk-o" style="width:64px;height:64px" data-er="' + e[1] + '" title="' + e[0] + '" aria-label="' + e[0] + ' eraser"><i class="bk-ring" style="width:' + d + 'px;height:' + d + 'px"></i></button>'; }).join('') +
    '</div></div>' +
    '<div class="bk-selbar" role="toolbar" aria-label="Selected item"><button type="button" data-sel="dup">' + IC.dup + 'Duplicate</button><button type="button" data-sel="del">' + IC.clear + 'Delete</button></div>' +
    '<div class="bk-toast" role="status"></div>';

  var $ = function (s) { return root.querySelector(s); };
  var hlc = $('.bk-hlc'), hctx = hlc.getContext('2d');
  var base = $('.bk-base'), live = $('.bk-live'), bar = $('.bk-bar'), launch = $('.bk-launch'), toast = $('.bk-toast'), selbar = $('.bk-selbar'), mini = $('.bk-mini');
  var bctx = base.getContext('2d'), lctx = live.getContext('2d');
  var board = $('.bk-board'), bnav = $('.bk-bnav'), bpage = $('.bk-bpage');
  var W = 0, H = 0, DPR = 1;
  var boardOn = false, keep = null, boardY = 0;
  // Ink sticks to what it was written on: the page, a box that scrolls inside the app, or the whiteboard.
  // A PDF page ([data-bk-page]) is an anchor too: its ink is kept in page units, so it grows and shrinks with zoom.
  var anchors = [], curAn = 'w', Z1 = { s: 1, tx: 0, ty: 0 }, PAGEW = 1000;
  function sx() { return window.pageXOffset || document.documentElement.scrollLeft || 0; }
  function sy() { return window.pageYOffset || document.documentElement.scrollTop || 0; }
  function clipOf(el, r) {
    if (el._bkSc === undefined || (el._bkSc && !el._bkSc.isConnected)) el._bkSc = scrollerOf(el.parentElement);
    var a = { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
    if (el._bkSc) { var q = el._bkSc.getBoundingClientRect(); a.left = Math.max(a.left, q.left); a.top = Math.max(a.top, q.top); a.right = Math.min(a.right, q.right); a.bottom = Math.min(a.bottom, q.bottom); }
    a.width = a.right - a.left; a.height = a.bottom - a.top; return a;
  }
  function T(an) {
    if (an === 'b') return { s: 1, tx: 0, ty: -boardY };
    if (an === 'w' || an == null) return { s: 1, tx: -sx(), ty: -sy() };
    var el = anchors[an]; if (!el || !el.isConnected) return null;
    var r = el.getBoundingClientRect(); if (!r.width || !r.height) return null;
    if (el.hasAttribute('data-bk-page')) return { s: r.width / PAGEW, tx: r.left, ty: r.top, r: clipOf(el, r) };
    return { s: 1, tx: r.left + el.clientLeft - el.scrollLeft, ty: r.top + el.clientTop - el.scrollTop, r: r };
  }
  function docPt(e) { var o = T(curAn) || Z1; return { x: (e.clientX - o.tx) / o.s, y: (e.clientY - o.ty) / o.s }; }
  function to(an, p) {
    var a = T(curAn) || Z1, b = T(an); if (!b) return null;
    var cx = p.x * a.s + a.tx, cy = p.y * a.s + a.ty;
    return { x: (cx - b.tx) / b.s, y: (cy - b.ty) / b.s, r: b.r, s: b.s, cx: cx, cy: cy };
  }
  var SCROLLY = /(auto|scroll|overlay)/;
  function scrollerOf(el) {
    var se = document.scrollingElement || document.documentElement;
    while (el && el !== se && el !== document.documentElement) {
      if (el.nodeType === 1) {
        var cs = getComputedStyle(el);
        if ((SCROLLY.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1) || (SCROLLY.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 1)) return el;
      }
      el = el.parentElement || (el.parentNode && el.parentNode.host) || null;
    }
    return null;
  }
  function idx(el) { var k = anchors.indexOf(el); if (k < 0) { anchors.push(el); k = anchors.length - 1; } return k; }
  function anchorAt(x, y) {
    if (boardOn) return 'b';
    var els = document.elementsFromPoint ? document.elementsFromPoint(x, y) : [], el = null;
    for (var i = 0; i < els.length; i++) if (!root.contains(els[i])) { el = els[i]; break; }
    var pg = el && el.closest && el.closest('[data-bk-page]'); if (pg) return idx(pg);
    var sc = scrollerOf(el); if (!sc) return 'w';
    return idx(sc);
  }
  // what a finger or the wheel should move: the box around a PDF page, not the page itself
  function scrollAnAt(x, y) {
    var an = anchorAt(x, y), el = anchors[an];
    if (el && el.hasAttribute && el.hasAttribute('data-bk-page')) { var sc = scrollerOf(el.parentElement); return sc ? idx(sc) : 'w'; }
    return an;
  }
  function viewerAt(x, y) {
    if (boardOn) return null;
    var els = document.elementsFromPoint ? document.elementsFromPoint(x, y) : [];
    for (var i = 0; i < els.length; i++) { if (root.contains(els[i])) continue; var v = els[i].closest && els[i].closest('[data-bk-viewer]'); if (v && v._bkViewer) return v._bkViewer; }
    return null;
  }
  function scrollAn(an, dx, dy) {
    if (an === 'b') boardY = Math.max(0, boardY + dy);
    else if (an === 'w' || an == null) window.scrollBy(dx, dy);
    else if (anchors[an]) { anchors[an].scrollLeft += dx; anchors[an].scrollTop += dy; }
    queueRedraw();
  }
  // run fn with ctx set to the item's own space; ink in a scrolling box is clipped to that box
  function inAn(ctx, an, fn) {
    var o = T(an); if (!o) return;
    if (o.r && (o.r.width <= 0 || o.r.height <= 0)) return;
    ctx.save(); ctx.setTransform(DPR * o.s, 0, 0, DPR * o.s, DPR * o.tx, DPR * o.ty);
    if (o.r) { ctx.beginPath(); ctx.rect((o.r.left - o.tx) / o.s, (o.r.top - o.ty) / o.s, o.r.width / o.s, o.r.height / o.s); ctx.clip(); }
    fn(ctx, o.s); ctx.restore();
  }
  function uiFont() { return getComputedStyle(root).fontFamily; }

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2.5);
    W = window.innerWidth; H = window.innerHeight;
    [hlc, base, live].forEach(function (c) { c.width = Math.round(W * DPR); c.height = Math.round(H * DPR); c.style.width = W + 'px'; c.style.height = H + 'px'; });
    redraw(); drawLive(); placeBar(); placeLaunch();
  }

  // ── geometry: every item keeps its own shape; tx/ty/rot move and turn it about its centre
  function stampSize(o) { return 22 + o.w * 3; }
  function fontPx(o) { return 16 + o.w * 3.2; }
  function stkFont(o) { return 16 + o.w * 2; }
  function stkGeom(o) {
    var d = STK[o.s], f = stkFont(o);
    if (d[3]) { var R = f * 1.55; return { w: 2 * R + 16, h: 2 * R + 16, R: R, f: f }; }
    bctx.font = '400 ' + f + 'px ' + STKFONT; var tw = bctx.measureText(d[0]).width;
    return { w: tw + f * 1.3 + 12, h: f * 1.75 + 12, tw: tw, f: f };
  }
  function textW(o) { var ls = o.text.split('\n'); bctx.font = '800 ' + fontPx(o) + 'px ' + uiFont(); return Math.max.apply(null, ls.map(function (l) { return bctx.measureText(l).width; })); }
  function rawBox(o) {
    var h;
    if (o.t === 'pen' || o.t === 'hl') { var x1 = 1e9, y1 = 1e9, x2 = -1e9, y2 = -1e9; o.pts.forEach(function (p) { if (p.x < x1) x1 = p.x; if (p.y < y1) y1 = p.y; if (p.x > x2) x2 = p.x; if (p.y > y2) y2 = p.y; }); h = o.w / 2; return { x1: x1 - h, y1: y1 - h, x2: x2 + h, y2: y2 + h }; }
    if (o.t === 'shape') { h = o.w / 2 + (o.s === 'arrow' ? 6 + o.w * 1.3 : 0); return { x1: Math.min(o.a.x, o.b.x) - h, y1: Math.min(o.a.y, o.b.y) - h, x2: Math.max(o.a.x, o.b.x) + h, y2: Math.max(o.a.y, o.b.y) + h }; }
    var z = o.z || 1;
    if (o.t === 'stamp') { h = stampSize(o) / 2 * z; return { x1: o.x - h, y1: o.y - h, x2: o.x + h, y2: o.y + h }; }
    if (o.t === 'stk') { var g = stkGeom(o); return { x1: o.x - g.w / 2 * z, y1: o.y - g.h / 2 * z, x2: o.x + g.w / 2 * z, y2: o.y + g.h / 2 * z }; }
    if (o.t === 'text') { return { x1: o.x - 4 * z, y1: o.y - 2 * z, x2: o.x + (textW(o) + 4) * z, y2: o.y + (o.text.split('\n').length * fontPx(o) * 1.15 + 2) * z }; }
    return { x1: 0, y1: 0, x2: 0, y2: 0 };
  }
  function ctr(o) { if (!o._c) { var b = rawBox(o); o._c = { x: (b.x1 + b.x2) / 2, y: (b.y1 + b.y2) / 2 }; } return o._c; }
  function moved(o) { return !!(o.rot || o.tx || o.ty); }
  function toWorld(o, p) { if (!moved(o)) return p; var c = ctr(o), r = o.rot || 0, dx = p.x - c.x, dy = p.y - c.y; return { x: c.x + (o.tx || 0) + dx * Math.cos(r) - dy * Math.sin(r), y: c.y + (o.ty || 0) + dx * Math.sin(r) + dy * Math.cos(r) }; }
  function toLocal(o, p) { if (!moved(o)) return p; var c = ctr(o), r = -(o.rot || 0), dx = p.x - c.x - (o.tx || 0), dy = p.y - c.y - (o.ty || 0); return { x: c.x + dx * Math.cos(r) - dy * Math.sin(r), y: c.y + dx * Math.sin(r) + dy * Math.cos(r) }; }

  // ── drawing (document coords; context follows the page scroll)
  function smoothPath(ctx, pts) {
    ctx.beginPath();
    if (pts.length === 1) { ctx.moveTo(pts[0].x, pts[0].y); ctx.lineTo(pts[0].x + 0.01, pts[0].y); return; }
    ctx.moveTo(pts[0].x, pts[0].y);
    for (var i = 1; i < pts.length - 1; i++) { var mx = (pts[i].x + pts[i + 1].x) / 2, my = (pts[i].y + pts[i + 1].y) / 2; ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my); }
    var l = pts[pts.length - 1]; ctx.lineTo(l.x, l.y);
  }
  function drawStroke(ctx, o) {
    ctx.strokeStyle = o.color; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (o.t === 'hl') {
      ctx.globalAlpha = 0.5; ctx.lineCap = 'butt'; ctx.lineWidth = o.w;
      smoothPath(ctx, o.pts); ctx.stroke();
    } else if (o.dash) {
      ctx.lineWidth = o.w; ctx.setLineDash([0.01, o.w * 2.2 + 4]); smoothPath(ctx, o.pts); ctx.stroke(); ctx.setLineDash([]);
    } else if (o.pr) {
      var p = o.pts; ctx.lineWidth = o.w * (0.45 + p[0].p);
      if (p.length === 1) { smoothPath(ctx, p); ctx.stroke(); }
      for (var i = 1; i < p.length; i++) {
        ctx.beginPath(); ctx.lineWidth = o.w * (0.35 + 1.1 * ((p[i].p + p[i - 1].p) / 2));
        var a = i > 1 ? { x: (p[i - 2].x + p[i - 1].x) / 2, y: (p[i - 2].y + p[i - 1].y) / 2 } : p[0];
        var b = i === p.length - 1 ? p[i] : { x: (p[i - 1].x + p[i].x) / 2, y: (p[i - 1].y + p[i].y) / 2 };
        ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(p[i - 1].x, p[i - 1].y, b.x, b.y); ctx.stroke();
      }
    } else { ctx.lineWidth = o.w; smoothPath(ctx, o.pts); ctx.stroke(); }
  }
  function shapePts(o) {
    var x1 = Math.min(o.a.x, o.b.x), x2 = Math.max(o.a.x, o.b.x), y1 = Math.min(o.a.y, o.b.y), y2 = Math.max(o.a.y, o.b.y);
    if (o.s === 'box') return [{ x: x1, y: y1 }, { x: x2, y: y1 }, { x: x2, y: y2 }, { x: x1, y: y2 }];
    if (o.s === 'tri') return [{ x: (x1 + x2) / 2, y: y1 }, { x: x2, y: y2 }, { x: x1, y: y2 }];
    if (o.s === 'rtri') return [{ x: x1, y: y1 }, { x: x2, y: y2 }, { x: x1, y: y2 }];
    return null;
  }
  function drawShape(ctx, o) {
    var a = o.a, b = o.b; ctx.strokeStyle = o.color; ctx.fillStyle = o.color; ctx.lineWidth = o.w; ctx.lineCap = 'round'; ctx.lineJoin = o.dash ? 'round' : 'miter';
    if (o.dash) ctx.setLineDash([0.01, o.w * 2.2 + 4]);
    ctx.beginPath();
    var poly = shapePts(o);
    if (poly) { poly.forEach(function (p, i) { i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); }); ctx.closePath(); }
    else if (o.s === 'oval') ctx.ellipse((a.x + b.x) / 2, (a.y + b.y) / 2, Math.max(1, Math.abs(b.x - a.x) / 2), Math.max(1, Math.abs(b.y - a.y) / 2), 0, 0, Math.PI * 2);
    else {
      var ang = Math.atan2(b.y - a.y, b.x - a.x), hl = 10 + o.w * 2.6, len = Math.hypot(b.x - a.x, b.y - a.y);
      var end = (o.s === 'arrow' && len > hl) ? { x: b.x - Math.cos(ang) * hl * 0.8, y: b.y - Math.sin(ang) * hl * 0.8 } : b;
      ctx.moveTo(a.x, a.y); ctx.lineTo(end.x, end.y);
    }
    ctx.stroke(); ctx.setLineDash([]);
    if (o.s === 'rtri') { var q = Math.min(18, Math.abs(b.x - a.x) / 4, Math.abs(b.y - a.y) / 4), x1 = Math.min(a.x, b.x), y2 = Math.max(a.y, b.y); ctx.lineWidth = Math.max(2, o.w * 0.6); ctx.beginPath(); ctx.moveTo(x1, y2 - q); ctx.lineTo(x1 + q, y2 - q); ctx.lineTo(x1 + q, y2); ctx.stroke(); }
    if (o.s === 'arrow') {
      var ang2 = Math.atan2(b.y - a.y, b.x - a.x), h = 10 + o.w * 2.6;
      ctx.beginPath(); ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x - h * Math.cos(ang2 - 0.42), b.y - h * Math.sin(ang2 - 0.42));
      ctx.lineTo(b.x - h * Math.cos(ang2 + 0.42), b.y - h * Math.sin(ang2 + 0.42));
      ctx.closePath(); ctx.fill();
    }
  }
  function drawStamp(ctx, o) {
    var s = stampSize(o), col = STAMPCOL[o.s] || o.color; ctx.translate(o.x, o.y); ctx.scale(s / 24, s / 24); ctx.translate(-12, -12);
    var outline = '#FFFFFF';
    function paths(fn) { ctx.lineCap = 'square'; ctx.lineJoin = 'miter'; ctx.strokeStyle = outline; ctx.lineWidth = 6; fn(); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 3.4; fn(); ctx.stroke(); }
    if (o.s === 'tick') paths(function () { ctx.beginPath(); ctx.moveTo(4.5, 12.5); ctx.lineTo(9.5, 17.5); ctx.lineTo(19.5, 6.5); });
    else if (o.s === 'cross') paths(function () { ctx.beginPath(); ctx.moveTo(6, 6); ctx.lineTo(18, 18); ctx.moveTo(18, 6); ctx.lineTo(6, 18); });
    else if (o.s === 'star') {
      ctx.beginPath(); [[12, 2.5], [14.9, 8.8], [21.8, 9.5], [16.6, 14.1], [18.1, 20.9], [12, 17.4], [5.9, 20.9], [7.4, 14.1], [2.2, 9.5], [9.1, 8.8]].forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath();
      ctx.lineJoin = 'miter'; ctx.strokeStyle = '#1B1B1F'; ctx.lineWidth = 1.6; ctx.stroke(); ctx.fillStyle = col; ctx.fill();
    } else paths(function () { ctx.beginPath(); ctx.moveTo(8, 8.5); ctx.arc(12, 8.5, 4, Math.PI, Math.PI * 0.35, false); ctx.lineTo(12, 15); ctx.moveTo(12, 19); ctx.lineTo(12, 19.6); });
  }
  function burstPath(ctx, x, y, R) { ctx.beginPath(); for (var i = 0; i < 32; i++) { var r = i % 2 ? R * 0.78 : R, a = -Math.PI / 2 + i * Math.PI / 16; ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } ctx.closePath(); }
  function drawSticker(ctx, o) {
    var d = STK[o.s], g = stkGeom(o), x = o.x, y = o.y;
    ctx.lineJoin = 'miter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (d[3]) {
      burstPath(ctx, x + 5, y + 5, g.R); ctx.fillStyle = '#1B1B1F'; ctx.fill();
      burstPath(ctx, x, y, g.R); ctx.strokeStyle = '#1B1B1F'; ctx.lineWidth = 12; ctx.stroke(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 7; ctx.stroke(); ctx.fillStyle = d[1]; ctx.fill();
      ctx.font = '400 ' + Math.round(g.f * 1.05) + 'px ' + STKFONT; ctx.fillStyle = d[2]; ctx.fillText(d[0], x, y + 1);
      return;
    }
    var w = g.w - 12, h = g.h - 12, l = x - w / 2, t = y - h / 2;
    ctx.fillStyle = '#1B1B1F'; ctx.fillRect(l - 4, t - 4 + 0, w + 8 + 5, h + 8 + 5);
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(l - 4, t - 4, w + 8, h + 8);
    ctx.strokeStyle = '#1B1B1F'; ctx.lineWidth = 2.5; ctx.strokeRect(l - 4, t - 4, w + 8, h + 8);
    ctx.fillStyle = d[1]; ctx.fillRect(l + 1, t + 1, w - 2, h - 2);
    ctx.font = '400 ' + g.f + 'px ' + STKFONT; ctx.fillStyle = d[2]; ctx.fillText(d[0], x, y + 1);
  }
  function drawText(ctx, o) {
    ctx.font = '800 ' + fontPx(o) + 'px ' + uiFont(); ctx.textBaseline = 'top'; ctx.lineJoin = 'round';
    var lh = fontPx(o) * 1.15, outline = (o.color.toUpperCase() === '#FFFFFF') ? '#1B1B1F' : '#FFFFFF';
    o.text.split('\n').forEach(function (ln, i) { ctx.lineWidth = Math.max(3, fontPx(o) / 7); ctx.strokeStyle = outline; ctx.strokeText(ln, o.x, o.y + i * lh); ctx.fillStyle = o.color; ctx.fillText(ln, o.x, o.y + i * lh); });
  }
  function drawOp(ctx, o) {
    ctx.save();
    if (moved(o)) { var c = ctr(o); ctx.translate(c.x + (o.tx || 0), c.y + (o.ty || 0)); ctx.rotate(o.rot || 0); ctx.translate(-c.x, -c.y); }
    if (o.z && o.z !== 1 && o.x != null) { ctx.translate(o.x, o.y); ctx.scale(o.z, o.z); ctx.translate(-o.x, -o.y); }
    if (o.t === 'pen' || o.t === 'hl') drawStroke(ctx, o); else if (o.t === 'shape') drawShape(ctx, o); else if (o.t === 'stamp') drawStamp(ctx, o); else if (o.t === 'stk') drawSticker(ctx, o); else if (o.t === 'text') drawText(ctx, o);
    ctx.restore();
  }
  function wipe(ctx, c) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, c.width, c.height); ctx.restore(); }
  var raf = 0;
  function redraw() {
    raf = 0; wipe(bctx, base); wipe(hctx, hlc); if (!st.on) return;
    if (boardOn) board.style.backgroundPosition = '0 ' + (-boardY) + 'px';
    ops.forEach(function (o) { inAn(o.t === 'hl' ? hctx : bctx, o.an, function (c) { drawOp(c, o); }); });
    if (cur && cur.t === 'hl') inAn(hctx, cur.an, function (c) { drawStroke(c, cur); });
    if (boardOn) { var pg = Math.floor((boardY + H / 3) / H) + 1; bpage.textContent = 'Page ' + pg; bnav.querySelector('[data-act="bup"]').disabled = boardY <= 0; }
  }
  function queueRedraw() { if (!raf) raf = requestAnimationFrame(function () { redraw(); drawLive(); }); }

  // ── live layer: stroke in progress, shape preview, laser, eraser circle, selection frame
  var cur = null, laser = [], laserRaf = 0, laserDown = false, ring = null;
  function selFrame(o, k) {
    k = k || 1; var b = rawBox(o), pad = 8 / k, c = [{ x: b.x1 - pad, y: b.y1 - pad }, { x: b.x2 + pad, y: b.y1 - pad }, { x: b.x2 + pad, y: b.y2 + pad }, { x: b.x1 - pad, y: b.y2 + pad }].map(function (p) { return toWorld(o, p); });
    var top = toWorld(o, { x: (b.x1 + b.x2) / 2, y: b.y1 - pad }), knob = toWorld(o, { x: (b.x1 + b.x2) / 2, y: b.y1 - pad - 34 / k });
    return { c: c, top: top, knob: knob };
  }
  function drawLive() {
    wipe(lctx, live);
    if (!st.on) { placeSelbar(); return; }
    if (cur && cur.t === 'pen') inAn(lctx, cur.an, function (c) { drawStroke(c, cur); });
    if (cur && cur.t === 'hl') queueRedraw();
    if (cur && cur.t === 'shape') inAn(lctx, cur.an, function (c) { drawShape(c, cur); });
    lctx.save(); lctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (laser.length) {
      var now = performance.now();
      laser = laser.filter(function (p) { return now - p.time < 650; });
      for (var i = 1; i < laser.length; i++) {
        var a = 1 - (now - laser[i].time) / 650; lctx.globalAlpha = Math.max(0, a);
        lctx.lineCap = 'round'; lctx.strokeStyle = 'rgba(215,55,43,.35)'; lctx.lineWidth = 16 * a + 4;
        lctx.beginPath(); lctx.moveTo(laser[i - 1].x, laser[i - 1].y); lctx.lineTo(laser[i].x, laser[i].y); lctx.stroke();
        lctx.strokeStyle = '#E8261A'; lctx.lineWidth = 5 * a + 2; lctx.stroke();
      }
      lctx.globalAlpha = 1;
      var hd = laser[laser.length - 1];
      if (hd && laserDown) { lctx.fillStyle = 'rgba(232,38,26,.3)'; lctx.beginPath(); lctx.arc(hd.x, hd.y, 14, 0, 7); lctx.fill(); lctx.fillStyle = '#E8261A'; lctx.beginPath(); lctx.arc(hd.x, hd.y, 6, 0, 7); lctx.fill(); }
    }
    if (ring) {
      lctx.beginPath(); lctx.arc(ring.cx, ring.cy, st.er, 0, Math.PI * 2);
      lctx.fillStyle = 'rgba(255,255,255,.35)'; lctx.fill(); lctx.lineWidth = 3; lctx.strokeStyle = '#FFFFFF'; lctx.stroke(); lctx.lineWidth = 1.5; lctx.strokeStyle = '#1B1B1F'; lctx.stroke();
    }
    lctx.restore();
    var so = getSel();
    if (so) inAn(lctx, so.an, function (lctx, k) {
      var f = selFrame(so, k);
      lctx.lineJoin = 'miter';
      [['#FFFFFF', 4, []], ['#1B1B1F', 2, [6, 4]]].forEach(function (s) {
        lctx.strokeStyle = s[0]; lctx.lineWidth = s[1] / k; lctx.setLineDash(s[2].map(function (v) { return v / k; })); lctx.beginPath(); f.c.forEach(function (p, i) { i ? lctx.lineTo(p.x, p.y) : lctx.moveTo(p.x, p.y); }); lctx.closePath(); lctx.stroke();
      });
      lctx.setLineDash([]); lctx.strokeStyle = '#1B1B1F'; lctx.lineWidth = 2 / k; lctx.beginPath(); lctx.moveTo(f.top.x, f.top.y); lctx.lineTo(f.knob.x, f.knob.y); lctx.stroke();
      lctx.save(); lctx.translate(f.knob.x, f.knob.y); lctx.rotate(so.rot || 0); lctx.scale(1 / k, 1 / k);
      lctx.fillStyle = '#F2B705'; lctx.fillRect(-10, -10, 20, 20); lctx.strokeStyle = '#1B1B1F'; lctx.lineWidth = 2; lctx.strokeRect(-10, -10, 20, 20);
      lctx.beginPath(); lctx.arc(0, 0, 4.5, -2.4, 1.2); lctx.stroke(); lctx.restore();
    });
    placeSelbar();
  }
  function laserLoop() { drawLive(); if (laser.length || laserDown) laserRaf = requestAnimationFrame(laserLoop); else { laserRaf = 0; drawLive(); } }

  // ── history
  function commit(next) { undoS.push(ops); if (undoS.length > 150) undoS.shift(); ops = next; redoS = []; changed(); }
  function changed() { if (sel && !getSel()) sel = null; queueRedraw(); syncUI(); }
  function undo() { if (!undoS.length) return; redoS.push(ops); ops = undoS.pop(); changed(); }
  function redo() { if (!redoS.length) return; undoS.push(ops); ops = redoS.pop(); changed(); }
  function clearAll() { if (!ops.length) return; sel = null; commit([]); say('Cleared. Tap Undo to bring it back.'); }
  function add(o) { o.id = ++nid; commit(ops.concat([o])); return o; }

  // ── hit tests (p in the item's own coords)
  function dSeg(p, a, b) { var dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l)) : 0; return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy); }
  function hits(o, p, R) {
    var r = R + (o.w || 0) / 2;
    if (o.t === 'pen' || o.t === 'hl') { if (o.pts.length === 1) return Math.hypot(p.x - o.pts[0].x, p.y - o.pts[0].y) < r; for (var i = 1; i < o.pts.length; i++) if (dSeg(p, o.pts[i - 1], o.pts[i]) < r) return true; return false; }
    if (o.t === 'shape') {
      var poly = shapePts(o);
      if (poly) { for (var k = 0; k < poly.length; k++) if (dSeg(p, poly[k], poly[(k + 1) % poly.length]) < r) return true; return false; }
      if (o.s === 'line' || o.s === 'arrow') return dSeg(p, o.a, o.b) < r;
      var cx = (o.a.x + o.b.x) / 2, cy = (o.a.y + o.b.y) / 2, rx = Math.max(1, Math.abs(o.b.x - o.a.x) / 2), ry = Math.max(1, Math.abs(o.b.y - o.a.y) / 2);
      return Math.abs(Math.hypot((p.x - cx) / rx, (p.y - cy) / ry) - 1) * Math.min(rx, ry) < r;
    }
    var b = rawBox(o); return p.x > b.x1 - R && p.x < b.x2 + R && p.y > b.y1 - R && p.y < b.y2 + R;
  }
  function inBox(o, p) { var b = rawBox(o), q = toLocal(o, p); return q.x > b.x1 - 8 && q.x < b.x2 + 8 && q.y > b.y1 - 8 && q.y < b.y2 + 8; }
  function inR(q) { return !q.r || (q.cx >= q.r.left && q.cx <= q.r.right && q.cy >= q.r.top && q.cy <= q.r.bottom); }
  function pick(p) {
    var q;
    for (var i = ops.length - 1; i >= 0; i--) { q = to(ops[i].an, p); if (q && inR(q) && hits(ops[i], toLocal(ops[i], q), 14 / q.s)) return ops[i]; }
    for (var j = ops.length - 1; j >= 0; j--) { q = to(ops[j].an, p); if (q && inR(q) && ops[j].t !== 'pen' && ops[j].t !== 'hl' && inBox(ops[j], q)) return ops[j]; }
    return null;
  }

  // ── round eraser: rubs out the part of a line it touches; shapes, text and stickers go in one touch
  var eraseStart = null;
  function bake(o) {
    if (!moved(o)) return o;
    var n = Object.assign({}, o, { pts: o.pts.map(function (p) { var q = toWorld(o, p); return { x: q.x, y: q.y, p: p.p }; }), rot: 0, tx: 0, ty: 0 }); delete n._c; return n;
  }
  function rubStroke(o, p, R) {
    var b = rawBox(bake(o)), cut = R + o.w * 0.3;
    if (p.x < b.x1 - cut || p.x > b.x2 + cut || p.y < b.y1 - cut || p.y > b.y2 + cut) return null;
    o = bake(o);
    var step = Math.max(1.5, R / 3), dense = [o.pts[0]];
    for (var i = 1; i < o.pts.length; i++) {
      var a = o.pts[i - 1], c = o.pts[i], n = Math.ceil(Math.hypot(c.x - a.x, c.y - a.y) / step);
      for (var k = 1; k <= n; k++) { var t = k / n; dense.push({ x: a.x + (c.x - a.x) * t, y: a.y + (c.y - a.y) * t, p: a.p + (c.p - a.p) * t }); }
    }
    var runs = [], run = [], hit = false;
    dense.forEach(function (q) { if (Math.hypot(q.x - p.x, q.y - p.y) < cut) { hit = true; if (run.length) runs.push(run); run = []; } else run.push(q); });
    if (!hit) return null;
    if (run.length) runs.push(run);
    return runs.filter(function (r) { return r.length > 1; }).map(function (r) { var n2 = Object.assign({}, o, { pts: r, id: ++nid }); delete n2._c; return n2; });
  }
  function eraseAt(p) {
    var out = [], changedAny = false;
    ops.forEach(function (o) {
      var q = to(o.an, p); if (!q || !inR(q)) { out.push(o); return; }
      if (o.t === 'pen' || o.t === 'hl') { var r = rubStroke(o, q, st.er / q.s); if (r) { changedAny = true; out.push.apply(out, r); } else out.push(o); }
      else if (hits(o, toLocal(o, q), st.er / q.s)) changedAny = true;
      else out.push(o);
    });
    if (changedAny) { if (!eraseStart) eraseStart = ops; ops = out; if (sel && !getSel()) sel = null; queueRedraw(); }
  }
  function endErase() { if (eraseStart) { undoS.push(eraseStart); redoS = []; eraseStart = null; syncUI(); } }

  // ── select: move, turn, duplicate, delete
  function getSel() { if (!sel) return null; for (var i = 0; i < ops.length; i++) if (ops[i].id === sel) return ops[i]; return null; }
  var drag = null;
  function startSelect(p) {
    var so = getSel();
    var ps = so && to(so.an, p);
    if (ps) {
      var f = selFrame(so, ps.s);
      if (Math.hypot(ps.x - f.knob.x, ps.y - f.knob.y) < 24 / ps.s) { curAn = so.an; drag = beginDrag(so, 'rot', ps); return; }
      if (inBox(so, ps)) { curAn = so.an; drag = beginDrag(so, 'move', ps); return; }
    }
    var o = pick(p);
    sel = o ? o.id : null; syncUI();
    if (o) { var po = to(o.an, p); curAn = o.an; drag = beginDrag(o, 'move', po); }
    drawLive();
  }
  function beginDrag(o, mode, p) {
    var c = Object.assign({}, o), before = ops;
    ops = ops.map(function (x) { return x === o ? c : x; });
    var cc = ctr(c), wc = { x: cc.x + (c.tx || 0), y: cc.y + (c.ty || 0) };
    return { o: c, mode: mode, before: before, p0: p, tx: c.tx || 0, ty: c.ty || 0, rot: c.rot || 0, a0: Math.atan2(p.y - wc.y, p.x - wc.x), wc: wc, moved: false };
  }
  function moveSelect(p) {
    if (!drag) return;
    var o = drag.o;
    if (drag.mode === 'move') { o.tx = drag.tx + p.x - drag.p0.x; o.ty = drag.ty + p.y - drag.p0.y; }
    else {
      var r = drag.rot + Math.atan2(p.y - drag.wc.y, p.x - drag.wc.x) - drag.a0, q = Math.PI / 2, near = Math.round(r / q) * q;
      if (Math.abs(r - near) < 0.07) r = near;    // snaps straight at 0, 90, 180, 270 degrees
      o.rot = r;
    }
    drag.moved = drag.moved || Math.hypot(p.x - drag.p0.x, p.y - drag.p0.y) > 2;
    queueRedraw();
  }
  function endSelect() { if (!drag) return; if (drag.moved) { undoS.push(drag.before); redoS = []; } drag = null; syncUI(); queueRedraw(); }
  function duplicateSel() { var o = getSel(); if (!o) return; var k = (T(o.an) || Z1).s, n = Object.assign({}, o, { tx: (o.tx || 0) + 26 / k, ty: (o.ty || 0) + 26 / k }); add(n); sel = n.id; syncUI(); queueRedraw(); }
  function deleteSel() { var o = getSel(); if (!o) return; sel = null; commit(ops.filter(function (x) { return x !== o; })); }
  function placeSelbar() {
    var o = st.on && st.tool === 'select' && !drag ? getSel() : null;
    selbar.classList.toggle('open', !!o); if (!o) return;
    var oo = T(o.an); if (!oo) { selbar.classList.remove('open'); return; }
    var f = selFrame(o, oo.s), pts = f.c.concat([f.knob]), xs = pts.map(function (p) { return p.x * oo.s + oo.tx; }), ys = pts.map(function (p) { return p.y * oo.s + oo.ty; });
    var bw = selbar.offsetWidth, bh = selbar.offsetHeight, x = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2 - bw / 2, y = Math.max.apply(null, ys) + 14;
    if (y + bh > H - 8) y = Math.min.apply(null, ys) - bh - 14;
    selbar.style.left = Math.max(8, Math.min(W - bw - 8, x)) + 'px'; selbar.style.top = Math.max(8, Math.min(H - bh - 8, y)) + 'px';
  }
  selbar.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.sel === 'dup') duplicateSel(); else deleteSel(); });

  // ── pointer input. Before an Apple Pencil is seen, a finger draws and two fingers move / pinch.
  // Once a Pencil is used: only the Pencil writes, one or two fingers move the page, two fingers pinch to zoom, a resting palm is ignored.
  var active = null, penDown = false, lastPen = 0;
  var touches = {}, pan = null, panHold = false, fling = 0;
  function nT() { return Object.keys(touches).length; }
  function mid() { var k = Object.keys(touches), x = 0, y = 0; k.forEach(function (i) { x += touches[i].x; y += touches[i].y; }); return { x: x / k.length, y: y / k.length }; }
  function spread() { var k = Object.keys(touches); return k.length < 2 ? 0 : Math.hypot(touches[k[0]].x - touches[k[1]].x, touches[k[0]].y - touches[k[1]].y); }
  function cancelInk() {
    cur = null;
    if (eraseStart) { ops = eraseStart; eraseStart = null; queueRedraw(); }
    if (drag) { ops = drag.before; drag = null; queueRedraw(); }
    active = null; ring = null; laserDown = false;
  }
  function startPan() {
    cancelInk(); cancelAnimationFrame(fling);
    var m = mid(); pan = { an: scrollAnAt(m.x, m.y), x: m.x, y: m.y, d: spread(), v: viewerAt(m.x, m.y), vx: 0, vy: 0, t: performance.now() }; panHold = true; drawLive();
  }
  function flingGo(p) {
    if (performance.now() - p.t > 80) return;
    var vx = p.vx * 16, vy = p.vy * 16;
    (function step() { if (Math.hypot(vx, vy) < 0.4) return; scrollAn(p.an, vx, vy); vx *= 0.93; vy *= 0.93; fling = requestAnimationFrame(step); })();
  }
  function uiAt(x, y) {
    var els = document.elementsFromPoint ? document.elementsFromPoint(x, y) : [];
    for (var i = 0; i < els.length; i++) { if (root.contains(els[i])) continue; var u = els[i].closest && els[i].closest('[data-bk-ui]'); return u ? (els[i].closest('button,input,select,a,[role="button"]') || u) : null; }
    return null;
  }
  var uiHit = null;
  function down(e) {
    if (!st.on || st.tool === 'mouse') return;
    var u = uiAt(e.clientX, e.clientY);
    if (u) { e.preventDefault(); uiHit = { el: u, id: e.pointerId }; return; }
    if (e.pointerType === 'pen') {
      if (!st.penOnly) { st.penOnly = true; say('Apple Pencil writes. Fingers move and zoom the page.'); }
      penDown = true; lastPen = performance.now();
      if (nT()) { touches = {}; pan = null; panHold = false; }
      cancelAnimationFrame(fling);
    }
    if (e.pointerType === 'touch') {
      e.preventDefault();
      if (st.penOnly && (penDown || performance.now() - lastPen < 350 || (e.width || 0) > 46 || (e.height || 0) > 46)) return;   // a palm
      touches[e.pointerId] = { x: e.clientX, y: e.clientY };
      try { live.setPointerCapture(e.pointerId); } catch (x) {}
      if (nT() >= 2 || (st.penOnly && !panHold)) { startPan(); return; }
      if (panHold || st.penOnly) return;
    }
    if (active !== null) return;
    if (e.button && e.button !== 0) return;
    curAn = anchorAt(e.clientX, e.clientY);
    var S = (T(curAn) || Z1).s;
    e.preventDefault(); closeFlys(); commitText();
    active = e.pointerId; try { live.setPointerCapture(e.pointerId); } catch (x) {}
    var p = docPt(e), t = st.tool;
    if (t === 'pen' || t === 'hl') {
      var pr = e.pointerType === 'pen' && e.pressure > 0 && e.pressure !== 0.5;
      cur = { t: t, an: curAn, color: st.color, w: (t === 'hl' ? st.size * 3 + 8 : st.size) / S, pts: [{ x: p.x, y: p.y, p: e.pressure || 0.5 }], pr: pr && !st.dash, dash: t === 'pen' && st.dash };
      drawLive();
    } else if (t === 'shape') cur = { t: 'shape', an: curAn, s: st.shape, color: st.color, w: Math.max(3, st.size) / S, a: p, b: p, dash: st.dash };
    else if (t === 'laser') { laserDown = true; laser.push({ x: e.clientX, y: e.clientY, time: performance.now() }); if (!laserRaf) laserLoop(); }
    else if (t === 'eraser') { eraseStart = null; ring = p; p.cx = e.clientX; p.cy = e.clientY; eraseAt(p); drawLive(); }
    else if (t === 'select') startSelect(p);
    else if (t === 'stamp') { add(STK[st.stamp] ? { t: 'stk', an: curAn, s: st.stamp, w: st.size, x: p.x, y: p.y, z: 1 / S } : { t: 'stamp', an: curAn, s: st.stamp, color: st.color, w: st.size, x: p.x, y: p.y, z: 1 / S }); active = null; }
    else if (t === 'text') { openText(p); active = null; }
  }
  function move(e) {
    if (e.pointerType === 'touch' && touches[e.pointerId]) {
      touches[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (pan) {
        e.preventDefault();
        var m = mid(), d = spread(), now = performance.now();
        if (pan.v && pan.d && d) { var k = d / pan.d; if (Math.abs(k - 1) > 0.004) { pan.v.zoomAt(k, m.x, m.y); pan.d = d; } }
        var dx = pan.x - m.x, dy = pan.y - m.y, dt = Math.max(1, now - pan.t);
        scrollAn(pan.an, dx, dy);
        pan.vx = 0.7 * pan.vx + 0.3 * dx / dt; pan.vy = 0.7 * pan.vy + 0.3 * dy / dt; pan.t = now; pan.x = m.x; pan.y = m.y;
        return;
      }
    }
    if (e.pointerType === 'mouse' && active === null && st.on) { var hov = !!uiAt(e.clientX, e.clientY); live.style.cursor = hov ? 'pointer' : ''; if (hov) { if (ring) { ring = null; drawLive(); } return; } }
    if (st.on && st.tool === 'eraser' && active === null && e.pointerType === 'mouse') { ring = { cx: e.clientX, cy: e.clientY }; drawLive(); }
    if (e.pointerId !== active) return;
    e.preventDefault();
    var evs = (e.getCoalescedEvents && ((cur && (cur.t === 'pen' || cur.t === 'hl')) || st.tool === 'eraser')) ? e.getCoalescedEvents() : [e];
    if (!evs.length) evs = [e];
    evs.forEach(function (ev) {
      var p = docPt(ev); p.cx = ev.clientX; p.cy = ev.clientY;
      if (st.tool === 'eraser') { ring = p; eraseAt(p); }
      else if (cur && (cur.t === 'pen' || cur.t === 'hl')) { var l = cur.pts[cur.pts.length - 1]; if (Math.hypot(p.x - l.x, p.y - l.y) > 1.2 / ((T(cur.an) || Z1).s)) cur.pts.push({ x: p.x, y: p.y, p: ev.pressure || 0.5 }); }
      else if (cur && cur.t === 'shape') cur.b = p;
      else if (st.tool === 'laser') laser.push({ x: ev.clientX, y: ev.clientY, time: performance.now() });
      else if (st.tool === 'select') moveSelect(p);
    });
    if (st.tool !== 'laser') drawLive();
  }
  function up(e) {
    if (uiHit && uiHit.id === e.pointerId) {
      var u = uiHit.el; uiHit = null;
      if (e.type === 'pointerup' && uiAt(e.clientX, e.clientY) === u && !u.disabled) { if (/^(INPUT|SELECT)$/.test(u.tagName)) u.focus(); else u.click(); }
      return;
    }
    if (e.pointerType === 'pen') { penDown = false; lastPen = performance.now(); }
    if (e.pointerType === 'touch' && touches[e.pointerId]) {
      delete touches[e.pointerId];
      var n = nT(), was = panHold;
      if (pan) {
        if (n >= (st.penOnly ? 1 : 2)) { var m = mid(); pan.x = m.x; pan.y = m.y; pan.d = spread(); }
        else { var p0 = pan; pan = null; if (!n && e.type === 'pointerup') flingGo(p0); }
      }
      if (!n) panHold = false;
      if (was) return;
    }
    if (e.pointerId !== active) return;
    active = null; laserDown = false;
    if (cur) {
      var o = cur; cur = null;
      if (o.t === 'shape' && Math.hypot(o.b.x - o.a.x, o.b.y - o.a.y) < 4 / ((T(o.an) || Z1).s)) { drawLive(); return; }
      if (o.t === 'hl' && o.pts.length > 2) o.pts = straighten(o.pts);
      add(o);
    }
    if (st.tool === 'eraser') { endErase(); if (e.pointerType !== 'mouse') ring = null; }
    if (st.tool === 'select') endSelect();
    drawLive();
  }
  function straighten(pts) {
    var a = pts[0], b = pts[pts.length - 1], len = Math.hypot(b.x - a.x, b.y - a.y); if (len < 40) return pts;
    var dev = 0; pts.forEach(function (p) { dev = Math.max(dev, dSeg(p, a, b)); });
    return dev < Math.max(9, len * 0.05) ? [a, b] : pts;
  }
  live.addEventListener('pointerdown', down);
  live.addEventListener('pointermove', move);
  live.addEventListener('pointerup', up);
  live.addEventListener('pointercancel', up);
  live.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && active === null) { ring = null; drawLive(); } });
  live.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  live.addEventListener('touchstart', function (e) { if (st.on && st.tool !== 'mouse') e.preventDefault(); }, { passive: false });
  live.addEventListener('touchmove', function (e) { if (st.on && st.tool !== 'mouse') e.preventDefault(); }, { passive: false });
  window.addEventListener('scroll', queueRedraw, { passive: true });
  document.addEventListener('scroll', function () { if (st.on && ops.length) queueRedraw(); }, { capture: true, passive: true });
  function wheel(e) {
    if (!st.on) return;
    var dy = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? H : 1), dx = e.deltaX * (e.deltaMode === 1 ? 32 : 1);
    if (e.ctrlKey || e.metaKey) {         // trackpad pinch or Ctrl + wheel: zoom the PDF under the pointer
      var v = viewerAt(e.clientX, e.clientY);
      if (v) { e.preventDefault(); v.zoomAt(Math.exp(-dy * 0.01), e.clientX, e.clientY); }
      return;
    }
    var an = scrollAnAt(e.clientX, e.clientY);
    if (an === 'w') return;               // the page scrolls by itself
    e.preventDefault(); scrollAn(an, dx, dy);
  }
  live.addEventListener('wheel', wheel, { passive: false });
  // Safari (Mac trackpad) pinch arrives as gesture events
  var gs = 1;
  live.addEventListener('gesturestart', function (e) { if (st.on) { e.preventDefault(); gs = 1; } });
  live.addEventListener('gesturechange', function (e) {
    if (!st.on) return; e.preventDefault();
    if (nT() >= 2) { gs = e.scale; return; }      // iPad: the finger pinch above already zooms
    var v = viewerAt(e.clientX, e.clientY); if (v && e.scale && gs) v.zoomAt(e.scale / gs, e.clientX, e.clientY); gs = e.scale;
  });
  window.addEventListener('bemink:redraw', function () { if (st.on) queueRedraw(); });
  board.addEventListener('wheel', wheel, { passive: false });
  (function () {                           // Mouse tool on the whiteboard: drag to scroll it
    var id = null, y0 = 0;
    board.addEventListener('pointerdown', function (e) { id = e.pointerId; y0 = e.clientY; try { board.setPointerCapture(id); } catch (x) {} e.preventDefault(); });
    board.addEventListener('pointermove', function (e) { if (e.pointerId !== id) return; scrollAn('b', 0, y0 - e.clientY); y0 = e.clientY; });
    function end(e) { if (e.pointerId === id) id = null; }
    board.addEventListener('pointerup', end); board.addEventListener('pointercancel', end);
  })();
  function boardStep(dir) {
    var from = boardY, goal = Math.max(0, boardY + dir * H * 0.8), t0 = performance.now();
    (function step(t) { var k = Math.min(1, Math.max(0, (t - t0) / 260)), q = 1 - Math.pow(1 - k, 3); boardY = from + (goal - from) * q; redraw(); drawLive(); if (k < 1) requestAnimationFrame(step); })(t0);
  }
  // an app that swaps screens without scrolling: redraw when a box that holds ink moves, hides or shows
  var sig = '';
  var lastVT = '';
  setInterval(function () {             // a PDF opens or closes under the pen: keep the tools off its header
    if (!st.on || document.hidden || st.dock.side !== 'top') return;
    var v = document.querySelector('[data-bk-viewer]'), k = v && v.isConnected ? Math.round(v.getBoundingClientRect().top) + '' : '-';
    if (k !== lastVT) { lastVT = k; placeBar(); }
  }, 500);
  setInterval(function () {
    if (!st.on || !anchors.length || document.hidden) return;
    var s = anchors.map(function (el) { var r = el.isConnected ? el.getBoundingClientRect() : { left: 0, top: 0, width: 0, height: 0 }; return [r.left | 0, r.top | 0, r.width | 0, r.height | 0, el.scrollTop | 0, el.scrollLeft | 0].join(','); }).join(';');
    if (s !== sig) { sig = s; queueRedraw(); }
  }, 350);
  // an app that goes full screen on one of its own boxes: bring the pen along
  function fsMove() {
    var fs = document.fullscreenElement || document.webkitFullscreenElement, tgt = document.body;
    if (fs && fs !== document.documentElement && fs !== document.body && !/^(CANVAS|VIDEO|IMG|IFRAME|svg)$/i.test(fs.tagName)) tgt = fs;
    if (root.parentNode !== tgt) tgt.appendChild(root);
    setTimeout(resize, 60);
  }
  document.addEventListener('fullscreenchange', fsMove); document.addEventListener('webkitfullscreenchange', fsMove);
  window.addEventListener('resize', resize);
  window.addEventListener('pagehide', function () { ops = []; undoS = []; redoS = []; keep = null; sel = null; boardY = 0; });

  // ── text tool
  var ta = null;
  function openText(p) {
    commitText();
    ta = document.createElement('textarea'); ta.className = 'bk-text'; ta.rows = 1; ta.setAttribute('aria-label', 'Type your note, then press Enter');
    var oo = T(curAn) || Z1; ta._an = curAn; ta._z = 1 / oo.s;
    ta.style.left = (p.x * oo.s + oo.tx - 6) + 'px'; ta.style.top = (p.y * oo.s + oo.ty - 4) + 'px';
    ta.style.color = st.color; ta.style.fontSize = (16 + st.size * 3.2) + 'px';
    if (st.color.toUpperCase() === '#FFFFFF') ta.style.background = 'rgba(27,27,31,.75)';
    ta._p = p; ta._w = st.size; ta._c = st.color;
    root.appendChild(ta);
    var fit = function () { ta.style.width = '10px'; ta.style.height = 'auto'; ta.style.width = Math.min(W - 20, ta.scrollWidth + 14) + 'px'; ta.style.height = ta.scrollHeight + 'px'; };
    ta.addEventListener('input', fit);
    ta.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); commitText(); } if (e.key === 'Escape') { ta.value = ''; commitText(); } });
    ta.addEventListener('blur', function () { setTimeout(commitText, 0); });
    fit(); ta.focus(); setTimeout(function () { ta && document.activeElement !== ta && ta.focus(); }, 0);
  }
  function commitText() {
    if (!ta) return; var t = ta, v = t.value.replace(/\s+$/, ''); ta = null; t.remove();
    if (v) add({ t: 'text', an: t._an, text: v, color: t._c, w: t._w, x: t._p.x, y: t._p.y, z: t._z });
  }

  // ── any-colour picker
  var hsv = { h: 0, s: .8, v: .85 }, mine = [];
  function hsv2hex(h, s, v) { var f = function (n) { var k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }; return '#' + [f(5), f(3), f(1)].map(function (x) { return ('0' + Math.round(x * 255).toString(16)).slice(-2); }).join('').toUpperCase(); }
  function hex2hsv(hex) { var n = parseInt(hex.slice(1), 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, h = 0;
    if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360; return { h: d ? h : hsv.h, s: mx ? d / mx : 0, v: mx }; }
  var sv = $('.bk-sv'), hue = $('.bk-hue');
  function fitCanvas(c) { var w = c.clientWidth, h = c.clientHeight, d = Math.min(window.devicePixelRatio || 1, 2); if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); return { x: x, w: w, h: h }; }
  function drawPicker() {
    var a = fitCanvas(sv), x = a.x, w = a.w, h = a.h, g;
    x.fillStyle = hsv2hex(hsv.h, 1, 1); x.fillRect(0, 0, w, h);
    g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    var mx = hsv.s * w, my = (1 - hsv.v) * h; x.lineWidth = 2; x.strokeStyle = '#fff'; x.strokeRect(mx - 7, my - 7, 14, 14); x.strokeStyle = '#1B1B1F'; x.strokeRect(mx - 9, my - 9, 18, 18);
    var b = fitCanvas(hue), y = b.x; g = y.createLinearGradient(0, 0, b.w, 0);
    for (var i = 0; i <= 6; i++) g.addColorStop(i / 6, hsv2hex(i * 60 % 360, 1, 1)); y.fillStyle = g; y.fillRect(0, 0, b.w, b.h);
    var hx = hsv.h / 360 * b.w; y.fillStyle = '#fff'; y.fillRect(hx - 3, 0, 6, b.h); y.strokeStyle = '#1B1B1F'; y.lineWidth = 2; y.strokeRect(hx - 4, 1, 8, b.h - 2);
    $('.bk-prev').style.background = st.color; $('.bk-hex').textContent = st.color;
  }
  function needsPen() { if (st.tool === 'mouse' || st.tool === 'eraser' || st.tool === 'laser' || st.tool === 'select') setTool('pen'); }
  function pickFrom(c, e) { var r = c.getBoundingClientRect(), px = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), py = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
    if (c === sv) { hsv.s = px; hsv.v = 1 - py; } else { hsv.h = Math.min(359.9, px * 360); if (hsv.s < .15 || hsv.v < .15) { hsv.s = .85; hsv.v = .85; } }
    st.color = hsv2hex(hsv.h, hsv.s, hsv.v); needsPen(); syncUI(); drawPicker(); }
  function renderMine() { $('.bk-mine').innerHTML = mine.map(function (c) { return '<button type="button" class="bk-c" data-color="' + c + '" style="background:' + c + '" title="' + c + '" aria-label="Your color ' + c + '"></button>'; }).join(''); syncUI(); }
  [sv, hue].forEach(function (c) {
    var id = null;
    c.addEventListener('pointerdown', function (e) { id = e.pointerId; e.preventDefault(); try { c.setPointerCapture(id); } catch (x) {} pickFrom(c, e); });
    c.addEventListener('pointermove', function (e) { if (e.pointerId === id) { e.preventDefault(); pickFrom(c, e); } });
    function end(e) { if (e.pointerId !== id) return; id = null; if (COLORS.every(function (k) { return k[1] !== st.color; }) && mine.indexOf(st.color) < 0) { mine.unshift(st.color); mine = mine.slice(0, 7); renderMine(); } persist(); }
    c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
  });

  // ── UI state
  function syncUI() {
    root.classList.toggle('on', st.on); root.classList.toggle('draw', st.on && st.tool !== 'mouse'); root.classList.toggle('board', boardOn); root.classList.toggle('mini', st.mini); root.querySelector('[data-act="board"]').setAttribute('aria-pressed', boardOn); root.dataset.bktool = st.tool;
    root.querySelectorAll('.bk-b[data-act^="tool:"]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.act === 'tool:' + st.tool); });
    $('.bk-ic-shape').innerHTML = IC[st.shape]; $('.bk-ic-stamp').innerHTML = STAMPS.indexOf(st.stamp) >= 0 ? IC[st.stamp] : IC.sticker;
    var inMore = ['select', 'laser', 'shape', 'text', 'stamp'].indexOf(st.tool) >= 0, mb = $('.bk-more');
    mb.setAttribute('aria-pressed', inMore || boardOn);
    mb.querySelector('.bk-mic').innerHTML = !inMore ? IC.more : st.tool === 'shape' ? IC[st.shape] : st.tool === 'stamp' ? $('.bk-ic-stamp').innerHTML : IC[st.tool];
    root.style.setProperty('--k-cur', st.color);
    root.querySelector('[data-act="undo"]').disabled = !undoS.length;
    root.querySelector('[data-act="redo"]').disabled = !redoS.length;
    root.querySelector('[data-act="clear"]').disabled = !ops.length;
    root.querySelectorAll('.bk-c').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.color === st.color); });
    root.querySelectorAll('[data-size]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.size === st.size); });
    root.querySelectorAll('[data-dash]').forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.dash === '1') === st.dash); });
    root.querySelectorAll('[data-er]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.er === st.er); });
    root.querySelectorAll('[data-shape]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.shape === st.shape); });
    root.querySelectorAll('[data-stamp]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.stamp === st.stamp); });
    placeSelbar();
  }
  var tt = 0;
  function say(msg) { toast.textContent = msg; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('show'); }, 2400); }
  function setTool(t) {
    commitText();
    if (t !== 'select') sel = null;
    st.tool = t; ring = null; drawLive(); syncUI();
    if (t === 'mouse') say('Mouse: click and scroll the page. Your marks stay until you close the pen.');
    if (t === 'select') say('Tap something to move it. Drag the yellow square to turn it.');
  }
  function openInk() { if (st.on) return; st.on = true; if (st.tool === 'mouse') st.tool = 'pen'; syncUI(); resize(); }
  function toggleBoard() {
    commitText(); closeFlys(); sel = null; cur = null; drag = null;
    var mine = { ops: ops, u: undoS, r: redoS }; pan = null; touches = {}; panHold = false;
    if (keep) { ops = keep.ops; undoS = keep.u; redoS = keep.r; } else { ops = []; undoS = []; redoS = []; }
    keep = mine; boardOn = !boardOn;
    if (boardOn && st.tool === 'mouse') st.tool = 'pen';
    syncUI(); redraw(); drawLive();
    say(boardOn ? 'Whiteboard on. Scroll down for more space. Tap Board to go back.' : 'Back to the game. The board is kept until you close the pen.');
  }
  function closeInk() { commitText(); closeFlys(); st.mini = false; boardOn = false; keep = null; boardY = 0; anchors = []; pan = null; touches = {}; panHold = false; st.on = false; cur = null; laser = []; ring = null; drag = null; sel = null; ops = []; undoS = []; redoS = []; syncUI(); placeLaunch(); redraw(); drawLive(); }

  function openFly(name, anchor) {
    var f = root.querySelector('.bk-fly[data-fly="' + name + '"]'), wasOpen = f.classList.contains('open');
    closeFlys(); if (wasOpen) return;
    f.classList.add('open');
    var r = anchor.getBoundingClientRect(), br = bar.getBoundingClientRect(), fw = f.offsetWidth, fh = f.offsetHeight, x, y;
    if (root.classList.contains('bk-vert')) {
      x = st.dock.side === 'left' ? br.right + 12 : br.left - fw - 12; y = r.top + r.height / 2 - fh / 2;
    } else {
      x = r.left + r.width / 2 - fw / 2;
      y = st.dock.side === 'bottom' ? br.top - fh - 12 : br.bottom + 12;
      if (y + fh > H - 8) y = r.top - fh - 8;
    }
    f.style.left = Math.max(8, Math.min(W - fw - 8, x)) + 'px'; f.style.top = Math.max(8, Math.min(H - fh - 8, y)) + 'px';
    if (name === 'color') { hsv = hex2hsv(st.color); drawPicker(); }
  }
  function closeFlys() { root.querySelectorAll('.bk-fly.open').forEach(function (f) { f.classList.remove('open'); }); }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
    if (b.classList.contains('bk-launch')) { if (dragMoved) return; openInk(); return; }
    var a = b.dataset.act;
    if (a && a.indexOf('tool:') === 0) {
      var t = a.slice(5), fly = (t === 'shape' || t === 'stamp' || t === 'eraser');
      var anc = b.closest('.bk-morebox') ? $('.bk-more') : b;
      if (fly && st.tool === t) { openFly(t, anc); return; }
      setTool(t); if (fly && t !== 'eraser') openFly(t, anc); else closeFlys(); return;
    }
    if (a === 'color') { openFly('color', b); return; }
    if (a === 'more') { openFly('more', b); return; }
    if (a === 'mini') { closeFlys(); commitText(); st.mini = true; syncUI(); placeBar(); return; }
    if (a === 'unmini') { st.mini = false; syncUI(); placeBar(); return; }
    if (a === 'undo') { closeFlys(); undo(); return; }
    if (a === 'redo') { closeFlys(); redo(); return; }
    if (a === 'clear') { closeFlys(); clearAll(); return; }
    if (a === 'board') { toggleBoard(); return; }
    if (a === 'bup') { boardStep(-1); return; }
    if (a === 'bdn') { boardStep(1); return; }
    if (a === 'close') { closeInk(); return; }
    if (b.dataset.color) { st.color = b.dataset.color; hsv = hex2hsv(st.color); needsPen(); persist(); syncUI(); closeFlys(); return; }
    if (b.dataset.size) { st.size = +b.dataset.size; needsPen(); persist(); syncUI(); closeFlys(); return; }
    if (b.dataset.dash) { st.dash = b.dataset.dash === '1'; if (st.tool !== 'shape') needsPen(); persist(); syncUI(); return; }
    if (b.dataset.er) { st.er = +b.dataset.er; persist(); syncUI(); closeFlys(); return; }
    if (b.dataset.shape) { st.shape = b.dataset.shape; setTool('shape'); persist(); closeFlys(); return; }
    if (b.dataset.stamp) { st.stamp = b.dataset.stamp; setTool('stamp'); persist(); closeFlys(); return; }
  });
  document.addEventListener('pointerdown', function (e) { if (!root.contains(e.target)) closeFlys(); }, true);

  // ── keyboard (only our keys; the app keeps A-D, 1-4, arrows, Space, Enter)
  document.addEventListener('keydown', function (e) {
    var tg = e.target; if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.isContentEditable)) return;
    if (!st.on) return;
    if (st.tool === 'mouse' && !root.querySelector('.bk-fly.open')) return;   // Mouse tool: every key belongs to the app
    var k = e.key.toLowerCase(), mod = e.ctrlKey || e.metaKey, hit = true;
    if (mod && k === 'z' && !e.shiftKey) undo();
    else if (mod && (k === 'y' || (k === 'z' && e.shiftKey))) redo();
    else if (mod && k === 'd' && getSel()) duplicateSel();
    else if (mod || e.altKey) hit = false;
    else if ((k === 'delete' || k === 'backspace') && getSel()) deleteSel();
    else if (k === 'escape') { if (root.querySelector('.bk-fly.open')) closeFlys(); else if (getSel()) { sel = null; syncUI(); drawLive(); } else if (st.tool !== 'mouse') setTool('mouse'); }
    else if (st.tool === 'mouse') hit = false;
    else if (k === 'p') setTool('pen'); else if (k === 'h') setTool('hl'); else if (k === 'l') setTool('laser');
    else if (k === 'e') setTool('eraser'); else if (k === 't') setTool('text'); else if (k === 'm') setTool('mouse'); else if (k === 'v') setTool('select');
    else hit = false;
    if (hit) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);

  // ── toolbar docks to any side: drag it near the top, bottom, left or right edge
  var dragMoved = false;
  function sideAt(x, y) { var d = [['left', x], ['right', W - x], ['top', y], ['bottom', H - y]]; d.sort(function (a, b) { return a[1] - b[1]; }); return d[0][0]; }
  function placeBar() {
    if (!st.on) return;
    var side = st.dock.side, vert = side === 'left' || side === 'right', btns = $('.bk-btns');
    root.classList.toggle('bk-vert', vert); root.classList.toggle('bk-right', side === 'right');
    var n = btns.querySelectorAll('.bk-b').length, maxR = Math.max(4, Math.floor((H - 40) / 46)), rows = Math.ceil(n / Math.ceil(n / maxR));
    btns.style.gridTemplateRows = vert ? 'repeat(' + rows + ', auto)' : '';
    var vEl = document.querySelector('[data-bk-viewer]'), vr = vEl && vEl.isConnected ? vEl.getBoundingClientRect() : null, topY = vr && vr.top > 8 && vr.top < H / 3 && vr.height > 0 ? vr.top + 6 : 8;
    if (st.mini) {                      // the small button sits where the toolbar was
      var mx = vert ? (side === 'left' ? 8 : W - 56) : st.dock.pos * W - 24, my = vert ? st.dock.pos * H - 24 : (side === 'top' ? topY : H - 58);
      mini.style.left = Math.max(6, Math.min(W - 56, mx)) + 'px'; mini.style.top = Math.max(6, Math.min(H - 56, my)) + 'px';
      return;
    }
    var w = bar.offsetWidth, h = bar.offsetHeight, x, y, pos = st.dock.pos;
    if (vert) { x = side === 'left' ? 8 : W - w - 14; y = pos * H - h / 2; }
    else { y = side === 'top' ? topY : H - h - 14; x = pos * W - w / 2; }
    bar.style.left = Math.max(6, Math.min(W - w - 8, x)) + 'px'; bar.style.top = Math.max(6, Math.min(H - h - 8, y)) + 'px';
  }
  (function () {
    var id = null, sx0, sy0;
    bar.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; id = e.pointerId; dragMoved = false; sx0 = e.clientX; sy0 = e.clientY; closeFlys(); try { bar.setPointerCapture(id); } catch (x) {} });
    bar.addEventListener('pointermove', function (e) {
      if (e.pointerId !== id) return; if (!dragMoved && Math.hypot(e.clientX - sx0, e.clientY - sy0) < 6) return; dragMoved = true; e.preventDefault();
      var side = sideAt(e.clientX, e.clientY); st.dock = { side: side, pos: (side === 'left' || side === 'right') ? e.clientY / H : e.clientX / W }; placeBar();
    });
    function end(e) { if (e.pointerId !== id) return; id = null; if (dragMoved) persist(); setTimeout(function () { dragMoved = false; }, 0); }
    bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', end);
  })();
  function placeLaunch() {
    // a slim tab on the right (or left) edge; drag it up, down or to the other side
    var w = launch.offsetWidth, h = launch.offsetHeight, pos = saved.launch || {};
    var left = pos.side ? pos.side === 'left' : (pos.x != null && pos.x < 0.5), y = (pos.side && pos.y != null ? pos.y : 0.62) * H - h / 2;
    launch.classList.toggle('bk-l', left);
    launch.style.left = (left ? 0 : W - w) + 'px'; launch.style.top = Math.max(8, Math.min(H - h - 8, y)) + 'px';
  }
  (function () {
    var id = null, sx0, sy0, ex, ey;
    launch.addEventListener('pointerdown', function (e) { id = e.pointerId; dragMoved = false; sx0 = e.clientX; sy0 = e.clientY; var r = launch.getBoundingClientRect(); ex = r.left; ey = r.top; try { launch.setPointerCapture(id); } catch (x) {} });
    launch.addEventListener('pointermove', function (e) { if (e.pointerId !== id) return; var dx = e.clientX - sx0, dy = e.clientY - sy0; if (!dragMoved && Math.hypot(dx, dy) < 6) return; dragMoved = true; e.preventDefault(); saved.launch = { side: e.clientX < W / 2 ? 'left' : 'right', y: (ey + dy + launch.offsetHeight / 2) / H }; placeLaunch(); });
    function end(e) { if (e.pointerId !== id) return; id = null; if (dragMoved) persist(); setTimeout(function () { dragMoved = false; }, 0); }
    launch.addEventListener('pointerup', end); launch.addEventListener('pointercancel', end);
    launch.addEventListener('keydown', function (e) { e.stopPropagation(); });
  })();

  resize(); syncUI();
  window.__bemInk = { open: openInk, close: closeInk, tool: setTool, get ops() { return ops; }, get boardY() { return boardY; }, at: function (o) { var f = T(o.an), q = o.pts ? o.pts[0] : o.a || o; return f ? { x: q.x * f.s + f.tx, y: q.y * f.s + f.ty } : null; }, get st() { return st; }, get sel() { return getSel(); }, select: function (id) { sel = id; syncUI(); drawLive(); }, undo: undo, redo: redo, clear: clearAll, duplicate: duplicateSel, dock: function (side, pos) { st.dock = { side: side, pos: pos == null ? .5 : pos }; placeBar(); } };
})();

  }
  if (document.body) boot(); else document.addEventListener('DOMContentLoaded', boot);
})();
