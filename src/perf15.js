// ===== v15.6: performance — cached light layers, sane resolution, idle fx canvas, auto light mode =====
// v17.10: dynamic render scale, lowered by ui178.js when frames run late
var RS179 = 1;
const PF15 = { lamp: null, lk: '', glow: null, gk: '', fr: [], t0: 0, warned: false };
const lite15 = () => !!(S && S.set && S.set.lite15);
// resolution: no forced 1.5x supersampling; cap at 2x (1x in light mode)
const _fit15 = fit;
fit = function () { _fit15.apply(this, arguments); const s = typeof S !== 'undefined' && S && S.set; if (s && s.res && s.res !== 'auto' && !s.lite15) return;
  const d = s && s.lite15 ? 1 : Math.max(RS179 < 1 ? .55 : 1, RS179 * Math.min(2, (devicePixelRatio || 1) * SCALE, Math.sqrt(2.6e6 / (SW * SH)))); if (Math.abs(d - DPR) < .01) return;
  DPR = d; cv.width = Math.round(SW * DPR); cv.height = Math.round(SH * DPR); if (typeof deskCache !== 'undefined') deskCache = null; PF15.lk = ''; PF15.gk = ''; };
function layer15(old) { const c = old && old.width === cv.width && old.height === cv.height ? old : document.createElement('canvas'); c.width = cv.width; c.height = cv.height; const g = c.getContext('2d'); g.setTransform(DPR, 0, 0, DPR, 0, 0); return [c, g]; }
// lamp pool + vignette + night tint + film grain: drawn once into a layer, then one drawImage per frame
drawLamp = function () {
  const col = S.decor.lamp || '#ffd9a0';
  if (UI.screen === 'game' && UI.tool === 'heat' && UI.mouse.down && R() < .6) GFX.smoke.push({ x: UI.mouse.x + (R() - .5) * 10, y: UI.mouse.y - 6, vx: (R() - .5) * 14, vy: -26 - R() * 20, r: 6 + R() * 6, l: 1 });
  if ((UI.tool === 'brush' || UI.tool === 'ipa') && UI.mouse.down && R() < .35) GFX.smoke.push({ x: UI.mouse.x, y: UI.mouse.y, vx: (R() - .5) * 60, vy: -20 - R() * 30, r: 2 + R() * 2, l: .7, dust: 1 });
  const dt = 1 / 60;
  for (const s of GFX.smoke) { s.x += s.vx * dt; s.y += s.vy * dt; s.r += (s.dust ? 0 : 10) * dt; s.l -= dt * (s.dust ? 1.2 : .45); s.vx += Math.sin(tNow / 300 + s.y * .05) * .4; }
  GFX.smoke = GFX.smoke.filter(s => s.l > 0).slice(-120);
  for (const s of GFX.smoke) { X.fillStyle = s.dust ? `rgba(230,220,200,${s.l * .7})` : `rgba(235,235,240,${s.l * .12})`; X.beginPath(); X.arc(s.x, s.y, s.r, 0, 7); X.fill(); }
  if (!lite15()) { if (!GFX.motes.length) for (let i = 0; i < 40; i++) GFX.motes.push({ x: 200 + R() * 800, y: 100 + R() * 700, s: .5 + R() * 1.5, p: R() * 9 });
    X.fillStyle = 'rgba(255,240,210,.18)'; X.beginPath(); for (const m of GFX.motes) { m.y -= .08 * m.s; m.x += Math.sin(tNow / 2000 + m.p) * .12; if (m.y < 80) m.y = 860; X.moveTo(m.x + m.s, m.y); X.arc(m.x, m.y, m.s, 0, 7); } X.fill(); }
  const night = !!(S.wx && (new Date().getHours() < 7 || new Date().getHours() > 20)), tOn = UI.screen === 'game' && !(S.set && S.set.tint10 === false), dp = tOn ? dayPhase() : 0, tint = !tOn ? '' : dp > .85 ? 'rgba(40,60,130,.16)' : dp > .6 ? 'rgba(255,140,60,.07)' : 'rgba(255,214,150,.04)', k = [col, night, cv.width, lite15(), tint].join();
  if (k !== PF15.lk) { PF15.lk = k; const [c, g] = layer15(PF15.lamp); PF15.lamp = c;
    const gr = g.createRadialGradient(520, 330, 60, 560, 420, 980); gr.addColorStop(0, hexA(col, .2)); gr.addColorStop(.45, hexA(col, .06)); gr.addColorStop(.8, 'rgba(10,5,2,.22)'); gr.addColorStop(1, 'rgba(0,0,0,.5)');
    g.fillStyle = gr; g.fillRect(0, 0, SW, SH); if (night) { g.fillStyle = 'rgba(20,30,70,.12)'; g.fillRect(0, 0, SW, SH); } if (tint) { g.fillStyle = tint; g.fillRect(0, 0, SW, SH); }
    if (!lite15()) { g.globalAlpha = .5; g.fillStyle = g.createPattern(noiseCanvas(160, 14), 'repeat'); g.fillRect(0, 0, SW, SH); g.globalAlpha = 1; } }
  X.drawImage(PF15.lamp, 0, 0, SW, SH);
};
// warm lamp glow over the mat: baked once into the desk image (it never moves), not blended every frame
if (typeof _drawLights9 !== 'undefined') { const base = _drawLights9; drawLights = function () { base.apply(this, arguments); }; }
{ const _bd15 = buildDesk; buildDesk = function () { const col = (S.decor && S.decor.lamp) || '#ffd9a0', on = !(S.set && S.set.lampGlow === false), k = col + on;
  if (k !== PF15.gk) { PF15.gk = k; deskCache = null; deskKey = ''; } _bd15.apply(this, arguments);
  if (deskCache && deskCache !== PF15.dc) { PF15.dc = deskCache; if (on) { const g = deskCache.getContext('2d'), sc = deskCache.width / SW; g.save(); g.setTransform(sc, 0, 0, sc, 0, 0); const gr = g.createRadialGradient(470, 360, 30, 470, 420, 560); gr.addColorStop(0, hexA(col, .16)); gr.addColorStop(.5, hexA(col, .05)); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.globalCompositeOperation = 'screen'; g.fillStyle = gr; g.fillRect(MAT.x, MAT.y, MAT.w, MAT.h); g.restore(); } } }; }
// light mode: no blur shadows on the main canvas
(function () { if (typeof X === 'undefined' || !X) return; const P = Object.getPrototypeOf(X), d = Object.getOwnPropertyDescriptor(P, 'shadowBlur'); if (!d) return;
  Object.defineProperty(X, 'shadowBlur', { get() { return d.get.call(this); }, set(v) { d.set.call(this, lite15() ? 0 : v); }, configurable: true }); })();
document.head.insertAdjacentHTML('beforeend', `<style>#tint10{display:none!important}
@keyframes pl15{50%{transform:scale(1.18)}}@keyframes sug11{50%{transform:scale(1.04)}}@keyframes stGlow{50%{opacity:.7}}
body.lite15 *{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}body.lite15 #atm13{display:none!important}
body.lite15 *:not(.spin){animation-iteration-count:1!important}</style>`);
function applyLite15() { const on = lite15(); document.body.classList.toggle('lite15', on); if (on) { S.set.anim15 = false; S.set.glare = false; } PF15.lk = PF15.gk = ''; fit(); }
// effects canvas: hidden while nothing flies, so the browser does not blend an empty full-screen layer
setInterval(() => { const c = document.getElementById('fx15'); if (!c) return; const busy = typeof AN15 !== 'undefined' && (AN15.p.length || (AN15.sweep != null && AN15.sweep < 1)); c.style.visibility = busy ? 'visible' : 'hidden'; }, 120);
if (typeof AN15 !== 'undefined') { const _b15 = burst15, _c15 = coins15; burst15 = function () { const c = document.getElementById('fx15'); if (c) c.style.visibility = 'visible'; return _b15.apply(this, arguments); }; coins15 = function () { const c = document.getElementById('fx15'); if (c) c.style.visibility = 'visible'; return _c15.apply(this, arguments); }; }
// auto: if the game runs slowly for a while, switch to light mode once and say how to turn it back
(function watch() { requestAnimationFrame(now => { const f = PF15.fr; f.push(now); while (f.length && now - f[0] > 4000) f.shift();
  if (S && S.started && UI.screen === 'game' && !UI.modal && !document.hidden && !PF15.warned && !navigator.webdriver && S.set && !S.set.lite15 && S.set.lite15auto !== false && f.length > 2 && now - f[0] > 3900 && f.length / 4 < 33) {
    if (!PF15.t0) PF15.t0 = now; else if (now - PF15.t0 > 6000) { PF15.warned = true; S.set.lite15 = true; applyLite15(); save(); toast('⚡ ' + tr('Игра тормозила, включена лёгкая графика. Вернуть: Настройки → Вид', 'The game was slow, light graphics are on. Undo: Settings → Look')); } }
  else PF15.t0 = 0; watch(); }); })();
setTimeout(() => { try { if (lite15()) applyLite15(); else fit(); } catch (e) {} }, 0);
// ---- bitmap cache for the parts that do not change between frames: phone frame and unpowered parts ----
// v17.8: timers like _idle change every frame; they never change the picture, so they stay out of the cache key (they made every part redraw each frame)
const KEY15 = (k, v) => k[0] === '_' ? undefined : typeof v === 'number' && !Number.isInteger(v) ? Math.round(v * 20) / 20 : v;
const IC15 = new Map(); let IC15sig = { n: -1, k: '' };
const ANIM15K = new Set(['display', 'fan', 'holo', 'rollmotor', 'servo', 'lamp', 'ffb', 'sensor', 'capsule', 'driver', 'extruder', 'vibro', 'led']);
function cache15(key, P, pad, fn) {
  const t = X.getTransform(); if (t.b || t.c || UI.flipAnim > 0 || S.set.noCache15) return fn();
  const ox = t.a * (P.x - pad) + t.e, oy = t.d * (P.y - pad) + t.f, ix = Math.floor(ox), iy = Math.floor(oy), fx = ox - ix, fy = oy - iy;
  const k = key + '|' + t.a.toFixed(4) + '|' + t.d.toFixed(4) + '|' + fx.toFixed(1) + fy.toFixed(1); let e = IC15.get(k);
  if (!e) { const w = Math.ceil((P.w + 2 * pad) * t.a) + 2, h = Math.ceil((P.h + 2 * pad) * t.d) + 2; if (w * h > 5e6 || w < 1 || h < 1) return fn();
    e = document.createElement('canvas'); e.width = w; e.height = h; const g = e.getContext('2d'); g.setTransform(t.a, 0, 0, t.d, fx - (P.x - pad) * t.a, fy - (P.y - pad) * t.d);
    const X0 = X; X = g; try { fn(); } finally { X = X0; } IC15.set(k, e); if (IC15.size > 90) IC15.delete(IC15.keys().next().value); }
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.shadowColor = 'rgba(0,0,0,0)'; X.drawImage(e, ix, iy); X.restore(); }
{ const _df15 = drawFrame; drawFrame = function (ph, P, m, side) { const a = arguments; return cache15(['f', ph.uid, ph.model, side, P.x, P.y, P.w, P.h, P.r, m.frame, typeof G14on === 'function' && G14on()].join(), P, 90, () => _df15.apply(this, a)); }; }
{ const _di15 = drawItem; drawItem = function (ph, c, it, P, m, opt) { const a = arguments;
    if (!P || !c || !it || ph.powered || ANIM15K.has(c.kind) || ANIM15K.has(it.kind) || (c.kind === 'cover' && typeof NEWT15 !== 'undefined' && (NEWT15.includes(m && m.type) || (typeof NEW15 !== 'undefined' && NEW15.includes(m && m.type))))) return _di15.apply(this, a);
    if (IC15sig.n !== frame.n || IC15sig.u !== ph.uid) { let k = ''; try { k = JSON.stringify(ph.slots, KEY15) + ph.side + (ph.tray || []).length; } catch (e) { k = Math.random(); } IC15sig = { n: frame.n, u: ph.uid, k }; }
    let ik; try { ik = JSON.stringify(it, KEY15) + JSON.stringify(opt || 0, KEY15); } catch (e) { return _di15.apply(this, a); }
    return cache15(['i', ph.uid, c.id, P.x, P.y, P.w, P.h, P.r, P.inPhone ? 1 : 0, ik, IC15sig.k].join('~'), P, 20, () => _di15.apply(this, a)); }; }
// ---- layout: the multimeter and the desk radio no longer pile up with the left buttons ----
Object.assign(METER, { x: 736, y: 688, w: 194, h: 112 });
if (typeof DR10 !== 'undefined') { DR10.x = 56; DR10.y = 476; }
// ---- glue: works on any glued part that still needs it (iPhone screens too), even if the click lands on its edge or a half-pried gap ----
{ const _ga15 = glueAt; glueAt = function (ph, h) {
  try { const p = UI.pm || UI.mouse, d = ph.slots.display;
    if (d && d.hinged && !d.adhesive && T_(ph).comps.some(c => c.id === 'display' && c.hinge) && ph.side === 'front' && (!h || h.type !== 'slot')) { d.adhesive = true; SFX.glue(); toast(tr('Клей на рамке. Закрой экран рукой.', 'Adhesive on the frame. Close the display by hand.')); save(); return; }
    if (h && h.type === 'comp') { const c = compDef(ph, h.id), sl = ph.slots[h.id]; if (c && sl && (c.glue === 'pry' || c.glue === 'tabs') && sl.sealed && (sl.gap || sl.free)) { sl.gap = false; sl.free = false; SFX.glue(); fxText(UI.mouse.x, UI.mouse.y - 20, tr('Приклеено', 'Glued')); save(); return; } }
    if (!h || h.type !== 'comp' && h.type !== 'slot' && h.type !== 'hinge') { const need = typeof needGlue === 'function' ? needGlue(ph) : []; const c = need.find(c => inR(p, compRect(ph, c), 24)) || (need.length === 1 ? need[0] : null); if (c) { glueNow86(ph, c.id); return; } }
  } catch (e) {}
  return _ga15.apply(this, arguments); }; }
