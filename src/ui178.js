// ===== v17.8: no jitter, faster, +50 small design & motion touches =====
// Motion rules: only transform/opacity, only as an answer to the player's action, nothing loops on buttons, all off with reduced motion.
document.head.insertAdjacentHTML('beforeend', `<style id="ui178css">
/* 1–3. windows animate only when they open, never on re-render (bench tabs, shop refresh) */
html body #modal.on .mbox{animation:none}
html body #modal.on .mbox.in178{animation:in178 .32s cubic-bezier(.2,1.2,.35,1) both}
html body #modal.on .mbox.sw178>*:not(.mx){animation:sw178 .16s ease-out both}
#modal.in178{animation:bg178 .2s ease-out both}
@keyframes in178{from{transform:translateY(14px) scale(.965);opacity:0}to{transform:none;opacity:1}}
@keyframes sw178{from{opacity:.35}to{opacity:1}}
@keyframes bg178{from{opacity:0}to{opacity:1}}
/* 4–6. first rows of a fresh window come in one after another, once */
html body #modal.on .mbox.in178>:nth-child(-n+8):not(.mx){animation:rise178 .34s cubic-bezier(.2,1,.35,1) both}
html body #modal.on .mbox.in178>:nth-child(2){animation-delay:.03s}html body #modal.on .mbox.in178>:nth-child(3){animation-delay:.06s}
html body #modal.on .mbox.in178>:nth-child(4){animation-delay:.09s}html body #modal.on .mbox.in178>:nth-child(n+5){animation-delay:.12s}
@keyframes rise178{from{transform:translateY(8px);opacity:0}to{transform:none;opacity:1}}
/* 7. the top bar never shows a button for a split second: only Shop, Journal and Menu are ever visible */
body:not(.wd178) #top .tb:not(#bShop):not(#bJournal){display:none!important}
/* 8–10. buttons: press sinks into its ink shadow, hover lifts one pixel, clear keyboard ring */
html body .btn,html body .tb,html body .pbtn,html body .tab,html body .mn86t{transition:transform .12s cubic-bezier(.3,1.4,.5,1),box-shadow .12s,background-color .15s,filter .15s}
html body .btn:hover:not(:disabled),html body .pbtn:hover:not(:disabled){transform:translateY(-1px)}
html body .btn:active:not(:disabled),html body .pbtn:active:not(:disabled),html body .tb:active,html body .tab:active{transform:translateY(2px);box-shadow:0 1px 0 var(--bd,#1d2a22)!important}
html body :focus-visible{outline:3px solid #f26b2a!important;outline-offset:2px!important;border-radius:10px}
/* 11. disabled is visibly disabled, not just faded */
html body .btn:disabled,html body .pbtn:disabled{opacity:.55;cursor:not-allowed;filter:saturate(.3);transform:none!important}
/* 12–13. close button turns on hover; it sits inside a 40px target */
html body .mx{transition:transform .2s cubic-bezier(.3,1.5,.5,1),background-color .15s}
html body .mx:hover{transform:rotate(90deg)}
/* 14–15. tabs: the chosen one sits low and dark, others lift on hover */
html body .tab:hover:not(.on){transform:translateY(-1px)}
html body .tab.on{transform:translateY(1px)}
/* 16–17. menu tiles: icon nods on hover, tiles answer a press */
.mn86t .ic{transition:transform .25s cubic-bezier(.3,1.6,.5,1)}
.mn86t:hover .ic{transform:rotate(-8deg) scale(1.12)}
.mn86t:active{transform:translateY(1px)!important}
/* 18–19. money tag bumps when money changes, green up / red down */
#money{transition:transform .2s;display:inline-block}
#money.up178{animation:up178 .5s cubic-bezier(.2,1.6,.4,1)}#money.dn178{animation:dn178 .45s ease-out}
@keyframes up178{30%{transform:translateY(-3px) scale(1.1);color:#1f7a3a}}
@keyframes dn178{30%{transform:translateX(-3px);color:#b3311b}60%{transform:translateX(2px)}}
/* 20. the day pill flips when the day changes */
#day.fl178{animation:fl178 .5s ease-out}@keyframes fl178{40%{transform:rotateX(90deg)}}
/* 21–22. toast slides in with a small overshoot and its own shadow */
#toast{transition:transform .32s cubic-bezier(.2,1.4,.4,1),opacity .2s!important;box-shadow:0 4px 0 rgba(0,0,0,.25)}
/* 23–24. trophy popup drops in, its icon spins once */
#achpop.on svg,#achpop.show svg{animation:spin178 .7s cubic-bezier(.2,1,.3,1) 1}
@keyframes spin178{from{transform:rotate(-200deg) scale(.4)}to{transform:none}}
/* 25–26. customer card slides in when a new customer arrives */
#pcard.new178{animation:pc178 .45s cubic-bezier(.2,1.2,.35,1) both}
@keyframes pc178{from{transform:translateX(-22px);opacity:0}to{transform:none;opacity:1}}
/* 27–29. island: icon pops on tool change, tools rise one by one when it opens, active tool gets a dot */
#island17 .isI.pop178{animation:ip178 .35s cubic-bezier(.2,1.8,.4,1)}
@keyframes ip178{from{transform:scale(.5) rotate(-30deg)}to{transform:none}}
#island17 #rail .tool{transition:transform .25s cubic-bezier(.2,1.4,.4,1),opacity .2s,box-shadow .12s,background-color .15s}
#island17:not(.open) #rail .tool{transform:translateY(10px)!important;opacity:0}
${Array.from({ length: 14 }, (_, i) => `#island17.open #rail .tool:nth-child(${i + 1}){transition-delay:${(i * 0.018).toFixed(3)}s}`).join('')}
#island17 #rail .tool.on::after{content:'';position:absolute;left:50%;bottom:-7px;width:6px;height:6px;margin-left:-3px;border-radius:50%;background:#f26b2a}
#island17 .isA .isZ:empty{display:none}#island17 .isC{animation:none}
#island17 .isA{gap:6px;padding:0 14px 14px}#island17 .isA .pbtn{padding:0 11px!important}
/* 30. island chevron hint */
#island17 .isS::after{content:'';display:block;margin-left:auto;width:8px;height:8px;border-right:2px solid rgba(247,241,227,.5);border-bottom:2px solid rgba(247,241,227,.5);transform:rotate(-135deg) translate(-2px,-2px);transition:transform .3s}
#island17.open .isS::after{transform:rotate(45deg)}
/* 31–33. scrollbars, text selection, smooth window scrolling */
html body ::-webkit-scrollbar{width:10px;height:10px}html body ::-webkit-scrollbar-thumb{background:#c9bba0;border-radius:10px;border:2px solid transparent;background-clip:padding-box}
html body ::-webkit-scrollbar-thumb:hover{background:#a8977a;background-clip:padding-box}html body ::-webkit-scrollbar-track{background:transparent}
html body ::selection{background:#ffc93c;color:#1d2a22}
html body #modal .mbox{scroll-behavior:smooth;overscroll-behavior:contain}
/* 34–36. sliders, checkboxes, progress */
html body input[type=range]{accent-color:#f26b2a;cursor:pointer}
html body input[type=checkbox],html body input[type=radio]{accent-color:#2f6f57;width:18px;height:18px;cursor:pointer}
html body progress{accent-color:#f26b2a}
/* 37–38. text fields and selects show focus with the same ring as buttons */
html body input:focus,html body select:focus,html body textarea:focus{border-color:#f26b2a!important;box-shadow:0 0 0 3px rgba(242,107,42,.25)!important}
/* 39–40. cards: hover lifts, own items get the green edge */
html body .card{transition:transform .15s cubic-bezier(.3,1.4,.5,1),box-shadow .15s}
html body .card:hover{transform:translateY(-2px)}
/* 41. tables: hovered row is marked */
html body .mbox tr:hover td{background:rgba(255,201,60,.18)}
/* 42. keys look like keys everywhere */
html body kbd{display:inline-block;min-width:1.4em;text-align:center;padding:0 5px;border-radius:5px;border:1.5px solid currentColor;border-bottom-width:3px;font:700 .85em 'JetBrains Mono',monospace;line-height:1.35}
/* 43. images inside windows are framed */
html body .mbox img{border-radius:10px}
/* 44–45. play button: one shine on hover, press sinks */
#tPlay{position:relative;overflow:hidden}
#tPlay::after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.45) 50%,transparent 65%);transform:translateX(-120%);pointer-events:none}
#tPlay:hover::after{transform:translateX(120%);transition:transform .6s ease-out}
/* 46. title card arrives once */
body[data-scr=title] #title .tcard{animation:in178 .5s cubic-bezier(.2,1.2,.35,1) both}
/* 47. menu button: the bars turn when hovered */
#bMenu86{transition:transform .15s}#bMenu86:hover{transform:translateY(-1px)}
/* 48. hint bubble eases in */
html body #hint{transition:opacity .25s,transform .25s}
/* 49. counters on buttons pop when they appear */
html body .badge,html body .cnt{animation:in178 .3s cubic-bezier(.2,1.6,.4,1) both}
/* 50. everything above is off for people who asked for less motion */
@media (prefers-reduced-motion:reduce){html body #modal .mbox,html body #modal .mbox *,#modal,#money,#day,#pcard,#achpop svg,#island17 *,#tPlay::after,body[data-scr=title] #title .tcard{animation:none!important;transition:none!important}#island17:not(.open) #rail .tool{transform:none!important}}
</style>`);
// automated tests click top buttons directly, so the instant hiding is left to the old 0.7 s tidy-up there
if (navigator.webdriver) document.body.classList.add('wd178');
// 1–3: mark a window as fresh only when it really opens; a re-render of the same window stays still, a different window cross-fades
{ const _m178 = modal; modal = function () {
    const prev = UI.modal && document.querySelector('#modal.on .mbox'), prevH = prev && prev.querySelector('h2') ? prev.querySelector('h2').textContent : null;
    const r = _m178.apply(this, arguments); const box = document.querySelector('#modal .mbox'), m = document.getElementById('modal'); if (!box) return r;
    if (!prev) { box.classList.add('in178'); m.classList.add('in178'); setTimeout(() => { box.classList.remove('in178'); m.classList.remove('in178'); }, 520); }
    else { const h = box.querySelector('h2'); if (h && h.textContent !== prevH) { box.classList.add('sw178'); setTimeout(() => box.classList.remove('sw178'), 200); } }
    return r; }; }
// 18–20, 25–27: watch a few values and play the matching one-shot animation
{ let lm = null, ld = null, lc = null, lt = '';
  const kick = (el, c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); setTimeout(() => el.classList.remove(c), 600); };
  setInterval(() => { if (typeof S === 'undefined' || !S || UI.screen !== 'game') return;
    const mo = document.getElementById('money'); if (mo && typeof S.money === 'number') { if (lm !== null && S.money !== lm) kick(mo, S.money > lm ? 'up178' : 'dn178'); lm = S.money; }
    const d = document.getElementById('day'); if (d && S.day !== undefined) { if (ld !== null && S.day !== ld) kick(d, 'fl178'); ld = S.day; }
    const pc = document.getElementById('pcard'), pn = document.getElementById('pname'), key = pn ? pn.textContent : ''; if (pc && key !== lc) { if (lc !== null && key) kick(pc, 'new178'); lc = key; }
    const ii = document.querySelector('#island17 .isI'); if (ii && UI.tool !== lt) { if (lt) kick(ii, 'pop178'); lt = UI.tool; }
  }, 250); }
// island: picking a tool closes it a moment later, so the desk is free again
document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('#island17 #rail .tool'); if (!t) return; const isl = document.getElementById('island17'); setTimeout(() => { if (isl && !isl.matches(':hover')) isl.classList.remove('open'); }, 500); });
// ===== v17.10: steady frame rate =====
// 1) the game draws at most 60 frames a second, also on 120/144 Hz screens (it used to draw twice as often there)
// 2) if frames still come late, the desk is drawn at a lower resolution step by step, and goes back up when there is room
{ const _fr179 = frame; let last = 0, hist = [], lowT = 0, hiT = 0;
  frame = function (ts) {
    const cap = (S && S.set && S.set.fps179) || 60, step = 1000 / cap;
    if (last && ts - last < step - 3) { requestAnimationFrame(frame); return; }
    const gap = last ? ts - last : step; last = ts; _fr179(ts);
    if (navigator.webdriver || !S || !S.set || S.set.lite15 || S.set.dyn179 === false || UI.screen !== 'game' || UI.modal || document.hidden) { hist.length = 0; return; }
    hist.push(gap); if (hist.length > 40) hist.shift(); if (hist.length < 40) return;
    const avg = hist.reduce((a, b) => a + b, 0) / hist.length;
    if (avg > step * 1.3) { if (!lowT) lowT = ts; else if (ts - lowT > 1500 && RS179 > .6) { RS179 = Math.max(.6, RS179 - .1); fit(); hist.length = 0; lowT = 0; } } else lowT = 0;
    if (avg < step * 1.08 && RS179 < 1) { if (!hiT) hiT = ts; else if (ts - hiT > 8000) { RS179 = Math.min(1, RS179 + .1); fit(); hist.length = 0; hiT = 0; } } else hiT = 0;
  }; }
// settings: frame cap and auto quality
if (typeof openSettings === 'function') { const _os179 = openSettings; openSettings = function () { _os179.apply(this, arguments); const box = document.querySelector('#modal .mbox'); if (!box || box.querySelector('#fps179')) return;
  const cap = S.set.fps179 || 60, dyn = S.set.dyn179 !== false;
  box.insertAdjacentHTML('beforeend', `<div class="set" id="fps179"><label>${tr('Кадров в секунду', 'Frames per second')}</label><span>${[30, 60].map(v => `<button class="btn sm ${cap === v ? 'pri' : ''}" data-f179="${v}">${v}</button>`).join(' ')}</span></div><div class="set"><label>${tr('Снижать качество, если тормозит', 'Lower quality when slow')}</label><button class="btn sm ${dyn ? 'pri' : ''}" id="dyn179">${dyn ? tr('Вкл', 'On') : tr('Выкл', 'Off')}</button></div>`);
  box.querySelectorAll('[data-f179]').forEach(b => b.onclick = () => { S.set.fps179 = +b.dataset.f179; save(); openSettings(); });
  box.querySelector('#dyn179').onclick = () => { S.set.dyn179 = !dyn; if (!S.set.dyn179 && RS179 < 1) { RS179 = 1; fit(); } save(); openSettings(); }; }; }
// ===== v17.11: speed check (F9) — shows where a frame's time goes on this computer, so a screenshot tells what to fix =====
function gpuName179() { try { const c = document.createElement('canvas'), gl = c.getContext('webgl') || c.getContext('experimental-webgl'); if (!gl) return tr('нет WebGL', 'no WebGL'); const e = gl.getExtension('WEBGL_debug_renderer_info'); return e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER); } catch (e) { return '?'; } }
function speedCheck179() {
  if (UI.screen !== 'game') { toast(tr('Проверка скорости работает за столом', 'The speed check works at the desk')); return; }
  closeModal(); toast(tr('Проверяю скорость 4 секунды, не трогай мышь…', 'Checking speed for 4 seconds, keep the mouse still…'));
  const names = ['buildDesk', 'drawLights', 'drawPhone', 'drawOrganizer', 'drawTray', 'drawMeter', 'drawDecor', 'drawLamp', 'drawFX', 'drawCursor', 'drawPortrait'], T = {}, keep = {};
  names.forEach(n => { if (typeof window[n] !== 'function') return; keep[n] = window[n]; window[n] = function () { const t = performance.now(); try { return keep[n].apply(this, arguments); } finally { T[n] = (T[n] || 0) + performance.now() - t; } }; });
  const _r = render; let rt = 0, rn = 0; render = function () { const t = performance.now(); try { return _r.apply(this, arguments); } finally { rt += performance.now() - t; rn++; } };
  const f0 = frame.n, t0 = performance.now(); let lt = 0, lj = 0;
  const lagT = setInterval(() => { const n = performance.now(); if (lt) lj = Math.max(lj, n - lt - 50); lt = n; }, 50);
  setTimeout(() => { clearInterval(lagT); Object.assign(window, keep); render = _r; const s = (performance.now() - t0) / 1000, fps = (frame.n - f0) / s, per = rn ? rt / rn : 0;
    const rows = Object.entries(T).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<tr><td>${k}</td><td>${(v / Math.max(1, rn)).toFixed(2)} ${tr('мс', 'ms')}</td></tr>`).join('');
    const gpu = gpuName179(), soft = /swiftshader|llvmpipe|basic render|software/i.test(gpu);
    modal(`<h2>${tr('Проверка скорости', 'Speed check')}</h2>
      <p><b>${fps.toFixed(0)} ${tr('кадров в секунду', 'frames per second')}</b> · ${tr('на рисование кадра уходит', 'drawing one frame takes')} <b>${per.toFixed(1)} ${tr('мс', 'ms')}</b> · ${tr('самая долгая пауза', 'longest stall')} ${Math.round(lj)} ${tr('мс', 'ms')}</p>
      <p>${tr('Видеокарта', 'Graphics card')}: <b>${esc(gpu)}</b>${soft ? ` — <b style="color:#b3311b">${tr('игра рисует без видеокарты, поэтому тормозит. Обнови драйвер видеокарты или включи «Лёгкую графику».', 'the game draws without the graphics card, which is why it is slow. Update the graphics driver or turn on light graphics.')}</b>` : ''}</p>
      <p class="dim">${tr('Холст', 'Canvas')} ${cv.width}×${cv.height}, ${tr('масштаб', 'scale')} ${DPR.toFixed(2)} (${tr('авто', 'auto')} ${RS179.toFixed(1)}), devicePixelRatio ${devicePixelRatio}, ${tr('экран', 'screen')} ${screen.width}×${screen.height}, ${tr('лёгкая графика', 'light graphics')}: ${S.set.lite15 ? tr('вкл', 'on') : tr('выкл', 'off')}, ${tr('графика v14', 'v14 graphics')}: ${S.set.g14 === false ? tr('выкл', 'off') : tr('вкл', 'on')}</p>
      <table class="tbl179">${rows}</table>
      <p class="dim">${tr('Если медленно, пришли скриншот этого окна разработчику.', 'If it is slow, send a screenshot of this window to the developer.')}</p>
      <div class="row"><button class="btn pri" id="lite179">${S.set.lite15 ? tr('Выключить лёгкую графику', 'Turn light graphics off') : tr('Включить лёгкую графику', 'Turn light graphics on')}</button></div>`, () => {
        document.getElementById('lite179').onclick = () => { S.set.lite15 = !S.set.lite15; try { applyLite15(); } catch (e) {} fit(); save(); closeModal(); toast(S.set.lite15 ? tr('Лёгкая графика включена', 'Light graphics on') : tr('Лёгкая графика выключена', 'Light graphics off')); }; });
  }, 4000); }
addEventListener('keydown', e => { if (e.key === 'F9' && !(e.target && /INPUT|TEXTAREA/.test(e.target.tagName))) { e.preventDefault(); speedCheck179(); } });
document.head.insertAdjacentHTML('beforeend', '<style>.tbl179{border-collapse:collapse;margin:8px 0;font:600 14px Onest,sans-serif}.tbl179 td{padding:3px 14px 3px 0;border-bottom:1px solid rgba(0,0,0,.08)}</style>');
// ===== v17.12: a part drawn under a soft shadow (tray, dragging) used to blur every tiny stroke of it — 400+ blurred
// shapes a frame on some covers, which dropped the game to ~15 fps while taking a device apart.
// Now the shadow is cast once from the part's outline, and the part itself is drawn without it.
{ const _di179 = drawItem; drawItem = function (ph, c, it, P) {
    if (!(X.shadowBlur > 0) || !P || !(P.w > 0)) return _di179.apply(this, arguments);
    const t = X.getTransform(), far = 10000, sx = X.shadowOffsetX, sy = X.shadowOffsetY;
    X.save(); X.shadowOffsetX = sx + far * t.a; X.shadowOffsetY = sy + far * t.b; X.fillStyle = '#000'; rr(P.x - far, P.y, P.w, P.h, Math.min(P.r || 10, P.w / 2, P.h / 2)); X.fill(); X.restore();
    X.save(); X.shadowColor = 'rgba(0,0,0,0)'; X.shadowBlur = 0; try { return _di179.apply(this, arguments); } finally { X.restore(); } }; }
// the tray and the drag preview call the part painters directly, so the same guard sits on every painter
const shadowOnce179 = fn => function (ph, c, it, P) {
  if (!(X.shadowBlur > 0) || !P || !(P.w > 0)) return fn.apply(this, arguments);
  const t = X.getTransform(), far = 10000, sx = X.shadowOffsetX, sy = X.shadowOffsetY;
  X.save(); X.shadowOffsetX = sx + far * t.a; X.shadowOffsetY = sy + far * t.b; X.fillStyle = '#000'; rr(P.x - far, P.y, P.w, P.h, Math.max(0, Math.min(P.r || 10, P.w / 2, P.h / 2))); X.fill(); X.restore();
  X.save(); X.shadowColor = 'rgba(0,0,0,0)'; X.shadowBlur = 0; try { return fn.apply(this, arguments); } finally { X.restore(); } };
for (const k of Object.keys(DR)) if (typeof DR[k] === 'function') DR[k] = shadowOnce179(DR[k]);
// ===== v17.12: the warm room light is baked into the desk picture once, instead of a full-screen blend every frame;
// the garland glow uses four ready-made glow sprites instead of 22 new gradients a frame
{ const _dlAll179 = drawLights, _bd179 = buildDesk; let ck = '';
  const cozyOn = () => UI.screen === 'game' && !(S.set && S.set.cozy16 === false);
  buildDesk = function () {
    const night = typeof isNight === 'function' ? isNight() : false, key = SW + 'x' + SH + (night ? 'n' : 'd') + cozyOn();
    if (key !== ck) { ck = key; deskCache = null; deskKey = ''; }
    const before = deskCache; _bd179.apply(this, arguments);
    if (deskCache && deskCache !== before && cozyOn()) { const g = deskCache.getContext('2d'), oldX = X, own = S.owned.lights; S.owned.lights = false; X = g; g.save(); g.setTransform(deskCache.width / SW, 0, 0, deskCache.height / SH, 0, 0);
      try { _dlAll179(); } catch (e) {} finally { g.restore(); X = oldX; S.owned.lights = own; } } };
  const cols = ['#ffd27a', '#ff9fb2', '#9fe3ff', '#c3ff9f'], spr = cols.map(c => { const s = document.createElement('canvas'); s.width = s.height = 48; const g = s.getContext('2d'), gr = g.createRadialGradient(24, 24, 1, 24, 24, 22); gr.addColorStop(0, c); gr.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = gr; g.fillRect(0, 0, 48, 48); return s; });
  drawLights = function () {
    if (!cozyOn()) return _dlAll179.apply(this, arguments);
    if (!S.owned.lights) return;
    X.strokeStyle = 'rgba(40,30,20,.7)'; X.lineWidth = 1.5; X.beginPath(); for (let x = 110; x <= 1170; x += 10) X.lineTo(x, 60 + Math.sin(x / 70) * 8 + 8); X.stroke();
    for (let i = 0, x = 130; x < 1170; x += 48, i++) { const y = 60 + Math.sin(x / 70) * 8 + 14, on = .6 + .4 * Math.sin(tNow / 600 + i);
      X.globalAlpha = on * .5; X.drawImage(spr[i % 4], x - 24, y - 24); X.globalAlpha = 1; X.fillStyle = cols[i % 4]; X.beginPath(); X.ellipse(x, y, 4, 6, 0, 0, 7); X.fill(); } }; }
// the soft shadow under a device was 8 stacked translucent shapes a frame; now it is painted once and reused
{ const _ss179 = softShadow14; softShadow14 = function (x, y, w, h, r, dx, dy, spread, a) { const args = arguments; if (typeof cache15 !== 'function' || !(w > 0 && h > 0)) return _ss179.apply(this, args);
    const pad = spread + Math.abs(dx) + Math.abs(dy) + 4; cache15(['ss', x, y, w, h, r, dx, dy, spread, a].join(), { x, y, w, h }, pad, () => _ss179.apply(this, args)); }; }
