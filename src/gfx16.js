// ===== v16.3: 3D-вращение, уютный свет и мягкие тени, физика разборки (падение деталей, защёлки, тянущиеся шлейфы) =====
VIEW.rot = 0; VIEW.rotT = 0;
const TILT16 = { ax: 0, ay: 0, tx: 0, ty: 0, drag: null };
const FALL16 = [], LATCH16 = [], RIB16 = { t: 0 };
const thick16 = m => ({ tablet: 7, laptop: 16, console: 14, watch: 12, buds: 18, speaker: 26, smartspk: 30, drone: 20 })[m.type] || (m.fam === 'cl' ? 14 : 9);
// outline of the device body (16.4 gives gadgets their own silhouettes)
function bodyPath16(ph, P) { const m = MODEL(ph.model); if (typeof shapePath16 === 'function') { const p = shapePath16(ph, P, m); if (p) return p; } const p = new Path2D(); const r = Math.min(P.r, P.w / 2, P.h / 2); p.roundRect ? p.roundRect(P.x, P.y, P.w, P.h, r) : p.rect(P.x, P.y, P.w, P.h); return p; }
function wall16(ph, P, dx, dy) {
  const m = MODEL(ph.model), n = 8, path = bodyPath16(ph, P); if (!dx && !dy) return;
  X.save(); X.fillStyle = shade(m.frame && m.frame[0] === '#' ? m.frame : '#8c8fa0', -.45);
  for (let i = n; i >= 1; i--) { X.save(); X.translate(dx * i / n, dy * i / n); X.fill(path); X.restore(); }
  X.restore();
}
function shadow16(ph, P) {
  if (S.set && S.set.lite15) return;
  const cx = P.x + P.w / 2 + 14, cy = P.y + P.h / 2 + 22, rx = P.w * .62, ry = P.h * .58;
  X.save(); X.translate(cx, cy); X.scale(1, ry / rx); const g = X.createRadialGradient(0, 0, rx * .55, 0, 0, rx * 1.05);
  g.addColorStop(0, 'rgba(40,20,5,.32)'); g.addColorStop(1, 'rgba(40,20,5,0)'); X.fillStyle = g; X.beginPath(); X.arc(0, 0, rx * 1.05, 0, 7); X.fill(); X.restore();
}
function pre16(ph, dt) {
  const P = phoneRect(ph), m = MODEL(ph.model), T = thick16(m), c = { x: P.x + P.w / 2, y: P.y + P.h / 2 };
  // smooth rotation
  const dr = VIEW.rotT - VIEW.rot; VIEW.rot = Math.abs(dr) < .002 ? VIEW.rotT : VIEW.rot + dr * Math.min(1, dt * 12);
  shadow16(ph, P);
  // 3D flip around the vertical axis, with the side wall showing
  if (UI.flipAnim > 0) {
    UI.flipAnim -= dt * 3.2; const f = 1 - Math.max(0, UI.flipAnim), a = f * Math.PI, sx = Math.max(.04, Math.abs(Math.cos(a)));
    X.translate(c.x, 0); X.scale(sx, 1); X.translate(-c.x, 0);
    wall16(ph, P, (f < .5 ? 1 : -1) * Math.sin(a) * T / sx, 0);
  }
  // Ctrl + drag: free 3D tilt, springs back on release
  const k = Math.min(1, dt * 9); TILT16.ax += (TILT16.tx - TILT16.ax) * k; TILT16.ay += (TILT16.ty - TILT16.ay) * k;
  if (Math.abs(TILT16.ax) > .004 || Math.abs(TILT16.ay) > .004) {
    const sx = Math.cos(TILT16.ay), sy = Math.cos(TILT16.ax);
    X.translate(c.x, c.y); X.transform(sx, Math.sin(TILT16.ay) * Math.sin(TILT16.ax) * .35, 0, sy, 0, 0); X.translate(-c.x, -c.y);
    wall16(ph, P, -Math.sin(TILT16.ay) * T * 2.2 / sx, Math.sin(TILT16.ax) * T * 2.2 / sy);
  }
}
function post16(ph, dt) {
  const P = phoneRect(ph);
  // latches popping along the edge of a snap cover
  for (let i = LATCH16.length - 1; i >= 0; i--) { const L0 = LATCH16[i]; L0.t += dt; const k = Math.floor(L0.t / .07); if (L0.t > 1) { LATCH16.splice(i, 1); continue; }
    L0.pts.forEach((q, j) => { if (j > k) return; if (!q.s) { q.s = 1; if (Audio0 && SFX.tick) SFX.tick(); }
      const a = clamp(1 - (L0.t - j * .07) * 1.6, 0, 1); X.fillStyle = `rgba(255,236,170,${a})`; X.strokeStyle = `rgba(120,80,20,${a})`; X.lineWidth = 1.5; rr(q.x - 7, q.y - 4 - (1 - a) * 8, 14, 8, 3); X.fill(); X.stroke(); }); }
  // a cable that is still plugged in stretches when you try to lift the part
  if (RIB16.t > 0 && RIB16.ph === ph) { RIB16.t -= dt; const cn = T_(ph).conns.find(c => c.id === RIB16.cn); const q = UI.pm || UI.mouse; if (cn && q) {
    const r = connRect(ph, cn, P), x0 = r.x + r.w / 2, y0 = r.y + r.h / 2, wob = Math.sin(tNow / 40) * 6 * RIB16.t;
    X.save(); X.strokeStyle = '#d98a2b'; X.lineWidth = 9; X.lineCap = 'round'; X.globalAlpha = Math.min(1, RIB16.t * 2); X.beginPath(); X.moveTo(x0, y0); X.quadraticCurveTo((x0 + q.x) / 2 + wob, (y0 + q.y) / 2 - 20, q.x, q.y); X.stroke();
    X.strokeStyle = 'rgba(255,220,150,.7)'; X.lineWidth = 2; X.stroke(); X.restore(); } }
}
// ---- cozy light: warm pool on the desk + soft warm vignette, cached ----
let cozy16 = null, cozyKey16 = '';
{ const _dl16 = drawLights; drawLights = function () {
  _dl16.apply(this, arguments);
  if (UI.screen !== 'game' || (S.set && S.set.cozy16 === false)) return;
  const night = typeof isNight === 'function' ? isNight() : false, key = SW + 'x' + SH + (night ? 'n' : 'd');
  if (cozyKey16 !== key) { cozyKey16 = key; const c = document.createElement('canvas'); c.width = Math.round(SW / 2); c.height = Math.round(SH / 2); const g = c.getContext('2d'); g.scale(.5, .5);
    const px = PHC.x, py = PHC.y; let gr = g.createRadialGradient(px - 80, py - 160, 40, px, py, Math.max(SW, SH) * .62);
    gr.addColorStop(0, night ? 'rgba(255,196,120,.22)' : 'rgba(255,214,150,.16)'); gr.addColorStop(.45, 'rgba(255,190,120,.05)'); gr.addColorStop(1, night ? 'rgba(30,12,0,.38)' : 'rgba(40,18,0,.22)');
    g.fillStyle = gr; g.fillRect(0, 0, SW, SH); cozy16 = c; }
  X.drawImage(cozy16, 0, 0, SW, SH);
}; }
// ---- falling parts: a removed part drops into the tray with a little arc and bounce ----
{ const _dd16 = dropDrag; dropDrag = function (ph, p0, p) {
  const n0 = ph ? ph.tray.length : 0, d = UI.drag; const r = _dd16.apply(this, arguments);
  if (ph && d && d.from === 'phone' && ph.tray.length > n0 && ph.tray.length <= 14) { const u = ph.tray[ph.tray.length - 1], cell = trayCell(ph.tray.length - 1); FALL16.push({ ph, u, x0: UI.mouse.x, y0: UI.mouse.y, x1: cell.x + cell.w / 2, y1: cell.y + cell.h / 2, t: 0, rot: (R() - .5) * 2 }); }
  return r; }; }
function fallOne16(ph, u, x0, y0) { const i = ph.tray.indexOf(u); if (i < 0 || i >= 14) return; const cell = trayCell(i); FALL16.push({ ph, u, x0, y0, x1: cell.x + cell.w / 2, y1: cell.y + cell.h / 2, t: 0, rot: (R() - .5) * 3 }); }
{ const _dt16 = drawTray; drawTray = function (ph) {
  if (!ph || !FALL16.length) return _dt16.apply(this, arguments);
  const hid = FALL16.filter(f => f.ph === ph && f.t < 1).map(f => [f.u, ph.items[f.u]]); hid.forEach(([u]) => { ph.items[u] = undefined; });
  try { return _dt16.apply(this, arguments); } finally { hid.forEach(([u, it]) => { ph.items[u] = it; }); } }; }
{ const _fx16 = drawFX; drawFX = function (dt) {
  _fx16.apply(this, arguments);
  for (let i = FALL16.length - 1; i >= 0; i--) { const f = FALL16[i]; f.t += dt / .55; if (f.t >= 1) { FALL16.splice(i, 1); if (SFX.place) SFX.place(); continue; }
    const it = f.ph.items[f.u]; if (!it) { FALL16.splice(i, 1); continue; } const c = compDef(f.ph, it.comp), r = compRect(f.ph, c), m = MODEL(f.ph.model);
    const t = f.t, e = t * t, x = f.x0 + (f.x1 - f.x0) * t, y = f.y0 + (f.y1 - f.y0) * e - Math.sin(t * Math.PI) * 60, sc = Math.min(1, 90 / Math.max(r.w, r.h)) * (1 - .15 * t);
    X.save(); X.translate(x, y); X.rotate(f.rot * t); X.scale(sc, sc); X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 14; X.shadowOffsetY = 10 * (1 - t);
    const R0 = { x: -r.w / 2, y: -r.h / 2, w: r.w, h: r.h, r: m.r }; try { if (it.kind === 'display' && f.ph.fam !== 'cl') drawScreenFront(f.ph, it, R0, m, false); else (DR[it.kind] || DR._)(f.ph, c, it, R0, m, {}); } catch (er) {}
    X.restore(); }
}; }
// ---- latches: a snap cover pops its clips one by one ----
{ const _pc16 = pickComp; pickComp = function (ph, id) {
  const sl = ph && ph.slots[id], was = sl && sl.free; const r = _pc16.apply(this, arguments);
  try { const c = compDef(ph, id); if (c && c.glue === 'snap' && !was && sl.free) { const q = compRect(ph, c), pts = []; for (let i = 0; i < 3; i++) { pts.push({ x: q.x + q.w * (.2 + i * .3), y: q.y + 3 }); pts.push({ x: q.x + q.w * (.2 + i * .3), y: q.y + q.h - 3 }); } pts.push({ x: q.x + 3, y: q.y + q.h / 2 }, { x: q.x + q.w - 3, y: q.y + q.h / 2 }); LATCH16.push({ t: 0, pts }); } } catch (e) {}
  return r; }; }
// ---- fragile cables: lifting a part that is still plugged in stretches its cable (no damage) ----
{ const _sp16 = startPendDrag; startPendDrag = function () {
  const pd = UI.pend, ph = PH(); if (pd && ph) { const id = pd.kind === 'hinge' ? 'display' : pd.id; const cn = connsOf(ph, id).find(k => ph.conns[k.id]) || T_(ph).conns.find(k => k.host === id && ph.conns[k.id] && installed(ph, k.link));
    if (cn && removeBlockers(ph, id).length) { RIB16.t = 1; RIB16.cn = cn.id; RIB16.ph = ph; hint16('rib', tr('Шлейф ещё подключён — он тянется. Отключи его медиатором (5), потом снимай.', 'The cable is still plugged in and stretches. Unplug it with the pick (5) first.')); if (SFX.peel) SFX.peel(); } }
  return _sp16.apply(this, arguments); }; }
// ---- flipping an open device: loose parts on the side facing down fall onto the mat ----
{ const _fp16 = flipPhone; flipPhone = function () {
  const ph = PH(), side = ph && ph.side; const r = _fp16.apply(this, arguments);
  if (ph && UI.flipAnim > 0 && !ph.tut) { const loose = T_(ph).comps.filter(c => c.side === side && c.glue && c.glue !== 'tabs' && installed(ph, c.id) && ph.slots[c.id].free && !ph.slots[c.id].hinged && !removeBlockers(ph, c.id).length);
    if (loose.length && ph.tray.length + loose.length <= 14) { setTimeout(() => { for (const c of loose) { if (!installed(ph, c.id)) continue; const sl = ph.slots[c.id], q = fromPh({ x: compRect(ph, c).x + compRect(ph, c).w / 2, y: compRect(ph, c).y + compRect(ph, c).h / 2 }); const u = sl.item; sl.item = null; sl.free = false; sl.sealed = false; sl.gap = false; ph.tray.push(u); ph.powered = false; fallOne16(ph, u, q.x, q.y); }
      toast('🫳 ' + tr('Перевернул открытое устройство — незакреплённые детали выпали на коврик. Ничего не сломалось.', 'You flipped an open device: loose parts fell onto the mat. Nothing broke.')); save(); }, 140); } }
  return r; }; }
// ---- rotation controls: Shift + wheel, [ and ], buttons by the Flip button; Ctrl + drag = 3D tilt ----
function rot16(d) { if (UI.screen !== 'game' || !PH()) return; VIEW.rotT = Math.round((VIEW.rotT + d) / (Math.PI / 12)) * (Math.PI / 12); if (Math.abs(VIEW.rotT) < .01) VIEW.rotT = 0; SFX.click && SFX.click(); if (!S.ach || !S.ach.rot16) unlock16('rot16'); }
addEventListener('wheel', e => { if (!e.shiftKey || UI.screen !== 'game' || UI.modal) return; const st = document.getElementById('stage'); if (!st || !st.contains(e.target)) return; e.preventDefault(); e.stopImmediatePropagation(); rot16((e.deltaY || e.deltaX) > 0 ? Math.PI / 12 : -Math.PI / 12); }, { capture: true, passive: false });
addEventListener('keydown', e => { if (UI.screen !== 'game' || UI.modal || (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) || e.ctrlKey || e.altKey) return; if (e.key === '[' || e.key === 'х' || e.key === 'Х') rot16(-Math.PI / 2); if (e.key === ']' || e.key === 'ъ' || e.key === 'Ъ') rot16(Math.PI / 2); if (e.key === '\\') { VIEW.rotT = 0; } });
addEventListener('mousedown', e => { if (!e.ctrlKey || e.button !== 0 || UI.screen !== 'game' || UI.modal) return; const st = document.getElementById('stage'); if (!st || !st.contains(e.target) || e.target.closest('#top,#side,#rail,#modal')) return; if (!PH()) return; e.preventDefault(); e.stopImmediatePropagation(); TILT16.drag = { x: e.clientX, y: e.clientY }; if (!S.ach || !S.ach.tilt16) unlock16('tilt16'); }, true);
addEventListener('mousemove', e => { if (!TILT16.drag) return; TILT16.ty = clamp((e.clientX - TILT16.drag.x) / 260, -.75, .75); TILT16.tx = clamp((e.clientY - TILT16.drag.y) / 260, -.75, .75); }, true);
addEventListener('mouseup', () => { if (TILT16.drag) { TILT16.drag = null; TILT16.tx = 0; TILT16.ty = 0; } }, true);
document.head.insertAdjacentHTML('beforeend', '<style>#bFlip{width:128px!important}.rot16{position:absolute;top:592px;width:30px;height:40px;padding:0;justify-content:center;font-size:17px}#bRotL16{left:258px}#bRotR16{left:290px}body[data-scr=title] .rot16{visibility:hidden}</style>');
setTimeout(() => { const f = document.getElementById('bFlip'); if (!f || document.getElementById('bRotL16')) return; f.insertAdjacentHTML('afterend', `<button class="pbtn rot16" id="bRotL16" title="${tr('Повернуть влево ( [ или Shift+колесо )', 'Rotate left ( [ or Shift+wheel )')}">⟲</button><button class="pbtn rot16" id="bRotR16" title="${tr('Повернуть вправо ( ] ). Ctrl + тяни — наклон в 3D', 'Rotate right ( ] ). Ctrl + drag tilts in 3D')}">⟳</button>`); $('#bRotL16').onclick = () => rot16(-Math.PI / 2); $('#bRotR16').onclick = () => rot16(Math.PI / 2); }, 500);
// new device on the desk: straighten it
{ let last16 = null; setInterval(() => { const ph = UI.screen === 'game' ? PH() : null, id = ph && ph.uid; if (id !== last16) { last16 = id; VIEW.rot = VIEW.rotT = 0; } }, 300); }
ACH.push(['rot16', 'Под другим углом', 'Another angle', 'Поверни устройство на столе', 'Rotate a device on the desk'], ['tilt16', 'Объём', 'Depth', 'Наклони устройство в 3D (Ctrl + тяни)', 'Tilt a device in 3D (Ctrl + drag)']);
