// ===== v15.6: performance — cached light layers, sane resolution, idle fx canvas, auto light mode =====
const PF15 = { lamp: null, lk: '', glow: null, gk: '', fr: [], t0: 0, warned: false };
const lite15 = () => !!(S && S.set && S.set.lite15);
// resolution: no forced 1.5x supersampling; cap at 2x (1x in light mode)
const _fit15 = fit;
fit = function () { _fit15.apply(this, arguments); const s = typeof S !== 'undefined' && S && S.set; if (s && s.res && s.res !== 'auto' && !s.lite15) return;
  const d = s && s.lite15 ? 1 : Math.min(2, Math.max(1, (devicePixelRatio || 1) * SCALE)); if (Math.abs(d - DPR) < .01) return;
  DPR = d; cv.width = Math.round(SW * DPR); cv.height = Math.round(SH * DPR); if (typeof deskCache !== 'undefined') deskCache = null; PF15.lk = PF15.gk = ''; };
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
  const night = !!(S.wx && (new Date().getHours() < 7 || new Date().getHours() > 20)), k = [col, night, cv.width, lite15()].join();
  if (k !== PF15.lk) { PF15.lk = k; const [c, g] = layer15(PF15.lamp); PF15.lamp = c;
    const gr = g.createRadialGradient(520, 330, 60, 560, 420, 980); gr.addColorStop(0, hexA(col, .2)); gr.addColorStop(.45, hexA(col, .06)); gr.addColorStop(.8, 'rgba(10,5,2,.22)'); gr.addColorStop(1, 'rgba(0,0,0,.5)');
    g.fillStyle = gr; g.fillRect(0, 0, SW, SH); if (night) { g.fillStyle = 'rgba(20,30,70,.12)'; g.fillRect(0, 0, SW, SH); }
    if (!lite15()) { g.globalAlpha = .5; g.fillStyle = g.createPattern(noiseCanvas(160, 14), 'repeat'); g.fillRect(0, 0, SW, SH); g.globalAlpha = 1; } }
  X.drawImage(PF15.lamp, 0, 0, SW, SH);
};
// warm lamp glow over the mat: cached the same way
if (typeof _drawLights9 !== 'undefined') { const base = _drawLights9;
  drawLights = function () { base.apply(this, arguments); if (S.set && S.set.lampGlow === false) return; const col = (S.decor && S.decor.lamp) || '#ffd9a0', k = [col, cv.width, MAT.x, MAT.y, MAT.w, MAT.h].join();
    if (k !== PF15.gk) { PF15.gk = k; const [c, g] = layer15(PF15.glow); PF15.glow = c; const gr = g.createRadialGradient(470, 360, 30, 470, 420, 560); gr.addColorStop(0, hexA(col, .16)); gr.addColorStop(.5, hexA(col, .05)); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(MAT.x, MAT.y, MAT.w, MAT.h); }
    X.save(); X.globalCompositeOperation = 'screen'; X.drawImage(PF15.glow, 0, 0, SW, SH); X.restore(); }; }
// light mode: no blur shadows on the main canvas
(function () { if (typeof X === 'undefined' || !X) return; const P = Object.getPrototypeOf(X), d = Object.getOwnPropertyDescriptor(P, 'shadowBlur'); if (!d) return;
  Object.defineProperty(X, 'shadowBlur', { get() { return d.get.call(this); }, set(v) { d.set.call(this, lite15() ? 0 : v); }, configurable: true }); })();
document.head.insertAdjacentHTML('beforeend', `<style>#tint10{mix-blend-mode:normal!important;opacity:.55}
body.lite15 *{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}body.lite15 #atm13{display:none!important}
body.lite15 *:not(.spin){animation-iteration-count:1!important}</style>`);
function applyLite15() { const on = lite15(); document.body.classList.toggle('lite15', on); if (on && S.set.anim15 !== false) S.set.anim15 = false; PF15.lk = PF15.gk = ''; fit(); }
// effects canvas: hidden while nothing flies, so the browser does not blend an empty full-screen layer
setInterval(() => { const c = document.getElementById('fx15'); if (!c) return; const busy = typeof AN15 !== 'undefined' && (AN15.p.length || (AN15.sweep != null && AN15.sweep < 1)); c.style.visibility = busy ? 'visible' : 'hidden'; }, 120);
if (typeof AN15 !== 'undefined') { const _b15 = burst15, _c15 = coins15; burst15 = function () { const c = document.getElementById('fx15'); if (c) c.style.visibility = 'visible'; return _b15.apply(this, arguments); }; coins15 = function () { const c = document.getElementById('fx15'); if (c) c.style.visibility = 'visible'; return _c15.apply(this, arguments); }; }
// auto: if the game runs slowly for a while, switch to light mode once and say how to turn it back
(function watch() { requestAnimationFrame(now => { const f = PF15.fr; f.push(now); while (f.length && now - f[0] > 4000) f.shift();
  if (S && S.started && UI.screen === 'game' && !UI.modal && !document.hidden && !PF15.warned && !navigator.webdriver && S.set && !S.set.lite15 && S.set.lite15auto !== false && f.length > 2 && now - f[0] > 3900 && f.length / 4 < 24) {
    if (!PF15.t0) PF15.t0 = now; else if (now - PF15.t0 > 6000) { PF15.warned = true; S.set.lite15 = true; applyLite15(); save(); toast('⚡ ' + tr('Игра тормозила, включена лёгкая графика. Вернуть: Настройки → Вид', 'The game was slow, light graphics are on. Undo: Settings → Look')); } }
  else PF15.t0 = 0; watch(); }); })();
setTimeout(() => { try { if (lite15()) applyLite15(); else fit(); } catch (e) {} }, 0);
