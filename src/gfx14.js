// ===== v14.0 LIGHT & MATERIALS: device thickness, metal frames, real lenses, frosted glass, new cutting mat =====
const drawFrame0_14 = drawFrame, lens0_14 = lens, flash0_14 = flash, island0_14 = island, DRbg0_14 = DR.backglass, drawFrBack0_14 = drawFrBack, drawScreenFront0_14 = drawScreenFront;
const G14 = { grain: null, brushed: null };
const G14on = () => !(S && S.set && S.set.g14 === false);
function g14grain() { if (!G14.grain) G14.grain = X.createPattern(noiseCanvas(96, 20), 'repeat'); return G14.grain; }
function g14brushed() {
  if (G14.brushed) return G14.brushed;
  const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d'), r = rng(77);
  for (let y = 0; y < 64; y += .7) { g.strokeStyle = `rgba(${r() < .5 ? '255,255,255' : '0,0,0'},${.025 + r() * .05})`; g.lineWidth = .6; g.beginPath(); g.moveTo(0, y); g.lineTo(256, y + (r() - .5)); g.stroke(); }
  return (G14.brushed = X.createPattern(c, 'repeat'));
}
// ---- the cutting mat (called from gfx.js buildDesk) ----
function drawMat14(g, M, mc) {
  const light = lum(mc) > .45, ink = light ? '30,30,30' : '255,255,255';
  g.save(); g.shadowColor = 'rgba(20,8,0,.5)'; g.shadowBlur = 30; g.shadowOffsetX = 6; g.shadowOffsetY = 14; g.fillStyle = shade(mc, -.3); g.beginPath(); g.roundRect(M.x, M.y, M.w, M.h, 22); g.fill(); g.restore();
  // edge band (slightly darker, printed ruler)
  const bg = g.createLinearGradient(M.x, M.y, M.x, M.y + M.h); bg.addColorStop(0, shade(mc, -.05)); bg.addColorStop(1, shade(mc, -.2));
  g.fillStyle = bg; g.beginPath(); g.roundRect(M.x, M.y, M.w, M.h, 22); g.fill();
  const I = { x: M.x + 22, y: M.y + 22, w: M.w - 44, h: M.h - 44 };
  const mg = g.createRadialGradient(M.x + M.w * .36, M.y + M.h * .34, 40, M.x + M.w * .5, M.y + M.h * .55, M.w * .78);
  mg.addColorStop(0, shade(mc, .1)); mg.addColorStop(.55, mc); mg.addColorStop(1, shade(mc, -.12));
  g.fillStyle = mg; g.beginPath(); g.roundRect(I.x, I.y, I.w, I.h, 12); g.fill();
  g.save(); g.beginPath(); g.roundRect(I.x, I.y, I.w, I.h, 12); g.clip();
  g.globalAlpha = .6; g.drawImage(noiseCanvas(128, 16), I.x, I.y, I.w, I.h); g.globalAlpha = 1;
  // fine grid, major every 5 cells
  for (let i = 0, x = I.x + 10; x < I.x + I.w; x += 20, i++) { const mj = i % 5 === 0; g.strokeStyle = `rgba(${ink},${mj ? .085 : .032})`; g.lineWidth = mj ? 1.1 : .7; g.beginPath(); g.moveTo(x, I.y); g.lineTo(x, I.y + I.h); g.stroke(); }
  for (let i = 0, y = I.y + 10; y < I.y + I.h; y += 20, i++) { const mj = i % 5 === 0; g.strokeStyle = `rgba(${ink},${mj ? .085 : .032})`; g.lineWidth = mj ? 1.1 : .7; g.beginPath(); g.moveTo(I.x, y); g.lineTo(I.x + I.w, y); g.stroke(); }
  // work-zone circles and 45° guides around the device spot
  const cx = PHC.x, cy = PHC.y;
  g.strokeStyle = `rgba(${ink},.05)`; g.lineWidth = 1.2; for (const r of [150, 250, 350]) { g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke(); }
  g.setLineDash([3, 6]); g.beginPath(); g.moveTo(cx - 420, cy - 420); g.lineTo(cx + 420, cy + 420); g.moveTo(cx + 420, cy - 420); g.lineTo(cx - 420, cy + 420); g.stroke(); g.setLineDash([]);
  // a few old knife marks: the mat has been used
  const r = rng(314); g.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const x = I.x + 60 + r() * (I.w - 120), y = I.y + 60 + r() * (I.h - 120), a = r() * 3.14, l = 18 + r() * 60; g.strokeStyle = `rgba(${light ? '0,0,0' : '255,255,255'},${.04 + r() * .04})`; g.lineWidth = .8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  g.restore();
  // inner bevel
  g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 1.5; g.beginPath(); g.roundRect(I.x + .5, I.y + .5, I.w - 1, I.h - 1, 12); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 1; g.beginPath(); g.roundRect(I.x + 2, I.y + 2, I.w - 4, I.h - 4, 11); g.stroke();
  // ruler on the band: top and left, numbered every 5 cells
  g.fillStyle = `rgba(${ink},.32)`; g.font = '800 8px Nunito, sans-serif'; g.textAlign = 'center';
  for (let i = 0, x = I.x + 10; x < I.x + I.w - 4; x += 10, i++) { const big = i % 10 === 0; g.fillRect(x - .5, M.y + 22 - (big ? 9 : i % 5 ? 3 : 6), 1, big ? 9 : i % 5 ? 3 : 6); if (big && i) g.fillText(String(i / 2), x, M.y + 11); }
  g.textAlign = 'right';
  for (let i = 0, y = I.y + 10; y < I.y + I.h - 4; y += 10, i++) { const big = i % 10 === 0; g.fillRect(M.x + 22 - (big ? 9 : i % 5 ? 3 : 6), y - .5, big ? 9 : i % 5 ? 3 : 6, 1); if (big && i) g.fillText(String(i / 2), M.x + 11, y + 3); }
  // raised rim highlight
  g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = 1.5; g.beginPath(); g.roundRect(M.x + 1.5, M.y + 1.5, M.w - 3, M.h - 3, 21); g.stroke();
  g.fillStyle = `rgba(${ink},.3)`; g.font = '800 10px Nunito, sans-serif'; g.textAlign = 'right'; g.fillText('PHONELOGY  ·  SELF-HEALING  ·  ESD SAFE', M.x + M.w - 30, M.y + M.h - 8);
}
function softShadow14(x, y, w, h, r, dx, dy, spread, a) {
  X.save(); const n = 8; X.fillStyle = `rgba(20,10,2,${a / n * 1.6})`;
  for (let i = n; i >= 1; i--) { const e = spread * i / n; rr(x + dx * (.4 + .6 * i / n) - e / 2, y + dy * (.4 + .6 * i / n) - e / 2, w + e, h + e, r + e / 2); X.fill(); }
  X.restore();
}
// ---- frame: thickness, metal band, buttons, midframe ----
drawFrame = function (ph, P, m, side) {
  if (!G14on()) return drawFrame0_14(ph, P, m, side);
  const u = Math.min(1.4, P.w / 300), T = Math.max(4, 7 * u), fc = m.frame || '#888', dark = lum(fc) < .3;
  // long soft lamp shadow (light from the upper left) and a tight contact shadow
  softShadow14(P.x, P.y, P.w, P.h, P.r, 18, 26, 34, .3);
  softShadow14(P.x, P.y, P.w, P.h, P.r, 2, T + 2, 6, .45);
  // side wall (what you see of the thickness)
  const sg = X.createLinearGradient(0, P.y + P.h - P.r, 0, P.y + P.h + T); sg.addColorStop(0, shade(fc, -.12)); sg.addColorStop(.7, shade(fc, -.42)); sg.addColorStop(1, shade(fc, -.6));
  X.fillStyle = sg; rr(P.x, P.y + T, P.w, P.h, P.r); X.fill();
  X.strokeStyle = `rgba(255,255,255,${dark ? .1 : .22})`; X.lineWidth = 1; X.beginPath(); X.moveTo(P.x + P.r, P.y + P.h + T * .45); X.lineTo(P.x + P.w - P.r, P.y + P.h + T * .45); X.stroke();
  // top of the metal band
  const mg = X.createLinearGradient(P.x, P.y, P.x + P.w * .9, P.y + P.h);
  mg.addColorStop(0, shade(fc, .38)); mg.addColorStop(.18, shade(fc, .05)); mg.addColorStop(.42, shade(fc, .22)); mg.addColorStop(.7, shade(fc, -.12)); mg.addColorStop(1, shade(fc, -.3));
  X.fillStyle = mg; rr(P.x, P.y, P.w, P.h, P.r); X.fill();
  X.save(); rr(P.x, P.y, P.w, P.h, P.r); X.clip(); X.globalAlpha = .7; X.fillStyle = g14brushed(); X.fillRect(P.x, P.y, P.w, P.h); X.restore();
  const cg = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); cg.addColorStop(0, 'rgba(255,255,255,.75)'); cg.addColorStop(.5, 'rgba(255,255,255,.12)'); cg.addColorStop(1, 'rgba(255,255,255,0)');
  X.strokeStyle = cg; X.lineWidth = 1.2; rr(P.x + 1, P.y + 1, P.w - 2, P.h - 2, P.r - 1); X.stroke();
  // midframe / interior base: magnesium alloy, darker inside, soft inner shadow
  const base = side === 'back' ? (ph.fam === 'cl' ? '#1c1e22' : '#5b6169') : '#40454c';
  X.save(); rr(P.x + 5, P.y + 5, P.w - 10, P.h - 10, P.r - 5); X.clip();
  X.fillStyle = base; X.fillRect(P.x, P.y, P.w, P.h);
  const ig = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); ig.addColorStop(0, 'rgba(255,255,255,.12)'); ig.addColorStop(.5, 'rgba(255,255,255,0)'); ig.addColorStop(1, 'rgba(0,0,0,.28)'); X.fillStyle = ig; X.fillRect(P.x, P.y, P.w, P.h);
  X.globalAlpha = .55; X.fillStyle = g14grain(); X.fillRect(P.x, P.y, P.w, P.h); X.globalAlpha = 1;
  X.shadowColor = 'rgba(0,0,0,.55)'; X.shadowBlur = 10; X.shadowOffsetX = 2; X.shadowOffsetY = 3; X.strokeStyle = 'rgba(0,0,0,.6)'; X.lineWidth = 6; rr(P.x + 2, P.y + 2, P.w - 4, P.h - 4, P.r - 2); X.stroke();
  X.restore();
  const bat = T_(ph).comps.find(c => c.id === 'battery');
  if (bat && bat.side === side) { const b = compRect(ph, bat); X.fillStyle = 'rgba(0,0,0,.3)'; rr(b.x - 3, b.y - 3, b.w + 6, b.h + 6, 8); X.fill(); X.strokeStyle = 'rgba(255,255,255,.06)'; X.lineWidth = 1; rr(b.x - 2.5, b.y - 2.5, b.w + 5, b.h + 5, 8); X.stroke(); }
  if (ph.fam === 'bk' && side === 'front') { X.fillStyle = 'rgba(0,0,0,.4)'; rr(P.x + P.w * .2, P.y + P.h * .3, P.w * .12, P.h * .03, 3); X.fill(); }
  // side buttons: little metal keys that stick out
  const btn = (x, y, w, h) => { const bg2 = X.createLinearGradient(x, y, x + w, y); bg2.addColorStop(0, shade(fc, .3)); bg2.addColorStop(1, shade(fc, -.35)); X.save(); X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 3; X.shadowOffsetY = 2; X.fillStyle = bg2; rr(x, y, w, h, Math.min(w, h) / 2); X.fill(); X.restore(); };
  if (!T_(ph).land && m.type !== 'watch') { btn(P.x + P.w - 1, P.y + P.h * .22, 4, 46 * u); btn(P.x - 3, P.y + P.h * .18, 4, 30 * u); btn(P.x - 3, P.y + P.h * .26, 4, 30 * u); }
  if (m.type === 'watch') btn(P.x + P.w - 2, P.y + P.h * .3, 10, 34);
};
// ---- camera lenses: metal ring, coated glass, barrel, glints ----
lens = function (x, y, r) {
  if (!G14on()) return lens0_14(x, y, r);
  X.save();
  X.fillStyle = 'rgba(0,0,0,.4)'; X.beginPath(); X.arc(x + r * .08, y + r * .14, r * 1.04, 0, 7); X.fill();
  const rg = X.createLinearGradient(x - r, y - r, x + r, y + r); rg.addColorStop(0, '#f4f5f7'); rg.addColorStop(.35, '#8c929b'); rg.addColorStop(.6, '#e3e6ea'); rg.addColorStop(1, '#4f545c');
  X.fillStyle = rg; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill();
  X.fillStyle = '#07080a'; X.beginPath(); X.arc(x, y, r * .84, 0, 7); X.fill();
  X.strokeStyle = 'rgba(255,255,255,.09)'; X.lineWidth = Math.max(.6, r * .05); for (const k of [.76, .62]) { X.beginPath(); X.arc(x, y, r * k, 0, 7); X.stroke(); }
  const gg = X.createRadialGradient(x - r * .18, y - r * .2, r * .05, x, y, r * .68); gg.addColorStop(0, '#34405e'); gg.addColorStop(.45, '#121a2b'); gg.addColorStop(1, '#030407');
  X.fillStyle = gg; X.beginPath(); X.arc(x, y, r * .68, 0, 7); X.fill();
  X.lineWidth = Math.max(.8, r * .09); X.lineCap = 'round';
  X.strokeStyle = 'rgba(170,120,255,.42)'; X.beginPath(); X.arc(x, y, r * .5, -2.6, -1.5); X.stroke();
  X.strokeStyle = 'rgba(90,225,170,.3)'; X.beginPath(); X.arc(x, y, r * .42, .5, 1.3); X.stroke();
  X.fillStyle = '#010102'; X.beginPath(); X.arc(x, y, r * .2, 0, 7); X.fill(); X.strokeStyle = 'rgba(110,125,170,.55)'; X.lineWidth = Math.max(.5, r * .04); X.beginPath(); X.arc(x, y, r * .2, 0, 7); X.stroke();
  X.fillStyle = 'rgba(255,255,255,.85)'; X.beginPath(); X.ellipse(x - r * .3, y - r * .32, r * .16, r * .09, -.7, 0, 7); X.fill();
  X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.arc(x + r * .26, y + r * .22, r * .06, 0, 7); X.fill();
  X.restore();
};
flash = function (x, y) {
  if (!G14on()) return flash0_14(x, y);
  const r = 4.6; X.save();
  const rg = X.createLinearGradient(x - r, y - r, x + r, y + r); rg.addColorStop(0, '#f2f3f5'); rg.addColorStop(1, '#6a7078'); X.fillStyle = rg; X.beginPath(); X.arc(x, y, r + 1.4, 0, 7); X.fill();
  const fg = X.createRadialGradient(x - 1, y - 1, .5, x, y, r); fg.addColorStop(0, '#fffaf0'); fg.addColorStop(.6, '#f1e2b4'); fg.addColorStop(1, '#cdb57a'); X.fillStyle = fg; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill();
  X.fillStyle = 'rgba(150,120,60,.35)'; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if (i || j) X.fillRect(x + i * 2.2 - .5, y + j * 2.2 - .5, 1, 1);
  X.fillStyle = 'rgba(255,255,255,.9)'; X.beginPath(); X.arc(x - 1.6, y - 1.6, .9, 0, 7); X.fill(); X.restore();
};
island = function (x, y, w, h, r, col) {
  if (!G14on()) return island0_14(x, y, w, h, r, col);
  X.save(); X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 10; X.shadowOffsetX = 2; X.shadowOffsetY = 4;
  X.fillStyle = shade(col, lum(col) > .5 ? -.08 : .1); rr(x, y, w, h, r); X.fill(); X.restore();
  X.save(); rr(x, y, w, h, r); X.clip();
  const g = X.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, 'rgba(255,255,255,.22)'); g.addColorStop(.5, 'rgba(255,255,255,.02)'); g.addColorStop(1, 'rgba(0,0,0,.2)'); X.fillStyle = g; X.fillRect(x, y, w, h);
  X.globalAlpha = .5; X.fillStyle = g14grain(); X.fillRect(x, y, w, h); X.restore();
  const sg = X.createLinearGradient(x, y, x + w, y + h); sg.addColorStop(0, 'rgba(255,255,255,.55)'); sg.addColorStop(.6, 'rgba(255,255,255,.05)'); sg.addColorStop(1, 'rgba(0,0,0,.35)');
  X.strokeStyle = sg; X.lineWidth = 1.3; rr(x + .7, y + .7, w - 1.4, h - 1.4, r); X.stroke();
};
// ---- frosted glass over any back panel ----
function glass14(P, r, col) {
  X.save(); rr(P.x, P.y, P.w, P.h, r); X.clip();
  const lg = X.createLinearGradient(P.x, P.y, P.x + P.w * .8, P.y + P.h); lg.addColorStop(0, 'rgba(255,250,240,.2)'); lg.addColorStop(.45, 'rgba(255,255,255,0)'); lg.addColorStop(1, 'rgba(0,0,0,.2)');
  X.fillStyle = lg; X.fillRect(P.x, P.y, P.w, P.h);
  const hg = X.createRadialGradient(P.x + P.w * .22, P.y + P.h * .14, 4, P.x + P.w * .3, P.y + P.h * .25, P.h * .75); hg.addColorStop(0, 'rgba(255,248,235,.2)'); hg.addColorStop(.5, 'rgba(255,248,235,.03)'); hg.addColorStop(1, 'rgba(0,0,0,.18)'); X.fillStyle = hg; X.fillRect(P.x, P.y, P.w, P.h);
  X.globalAlpha = .45; X.fillStyle = g14grain(); X.fillRect(P.x, P.y, P.w, P.h); X.globalAlpha = 1;
  // window reflection: two soft slanted bands
  X.globalCompositeOperation = 'screen';
  const band = (x0, w0, a) => { const bg = X.createLinearGradient(x0, 0, x0 + w0, 0); bg.addColorStop(0, 'rgba(255,255,255,0)'); bg.addColorStop(.5, `rgba(255,248,235,${a})`); bg.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = bg; X.beginPath(); X.moveTo(x0 + P.h * .35, P.y); X.lineTo(x0 + w0 + P.h * .35, P.y); X.lineTo(x0 + w0 - P.h * .1, P.y + P.h); X.lineTo(x0 - P.h * .1, P.y + P.h); X.closePath(); X.fill(); };
  band(P.x - P.w * .25, P.w * .3, .1); band(P.x + P.w * .12, P.w * .1, .07);
  X.globalCompositeOperation = 'source-over';
  X.restore();
  // edge refraction: bright inner rim on the lit side, dark on the far side
  const eg = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); eg.addColorStop(0, 'rgba(255,255,255,.4)'); eg.addColorStop(.5, 'rgba(255,255,255,.08)'); eg.addColorStop(1, 'rgba(0,0,0,.3)');
  X.strokeStyle = eg; X.lineWidth = 2; rr(P.x + 1.5, P.y + 1.5, P.w - 3, P.h - 3, Math.max(0, r - 1.5)); X.stroke();
}
// back glass: base color, frosted grain, reflections, then cameras on top
DR.backglass = function (ph, c, it, R0, m) {
  if (!G14on()) return DRbg0_14.apply(this, arguments);
  const P = R0, ins = 4.5, wrap = ph.custom && ph.custom.wrap, col = wrap ? null : m.col, G = { x: P.x + ins, y: P.y + ins, w: P.w - 2 * ins, h: P.h - 2 * ins };
  X.save(); rr(G.x, G.y, G.w, G.h, m.r - ins); X.clip();
  X.fillStyle = col || wrapFill(P.x, P.y, P.w, P.h, wrap); X.fillRect(P.x, P.y, P.w, P.h);
  if (ph.custom) drawFinish(P.x, P.y, P.w, P.h, ph.custom.finish, ph.seed);
  X.restore();
  glass14(G, m.r - ins, col);
  X.save(); rr(G.x, G.y, G.w, G.h, m.r - ins); X.clip();
  drawCams(m, P.x, P.y, P.w, P.h, col || '#555');
  if (ph.custom) for (const s of ph.custom.stickers) drawSticker(s.s, P.x + s.x * P.w, P.y + s.y * P.h, s.sc, s.rot);
  X.fillStyle = lum(col || '#888') > .55 ? 'rgba(0,0,0,.16)' : 'rgba(255,255,255,.16)'; X.font = `700 ${8.5 * P.w / 300}px Nunito, sans-serif`; X.textAlign = 'center';
  X.fillText('Designed for repair', P.x + P.w / 2, P.y + P.h * .9);
  if (it.faults.includes('back_crack')) drawCracks(P.x, P.y, P.w, P.h, ph.seed + 3);
  X.restore();
};
// static backs (front-opening phones)
drawFrBack = function (ph, P, m) {
  if (!G14on()) return drawFrBack0_14(ph, P, m);
  const wrap = ph.custom && ph.custom.wrap, col = wrap ? wrapFill(P.x, P.y, P.w, P.h, wrap) : m.col, G = { x: P.x + 3, y: P.y + 3, w: P.w - 6, h: P.h - 6 };
  X.save(); rr(G.x, G.y, G.w, G.h, m.r - 3); X.clip(); X.fillStyle = col; X.fillRect(P.x, P.y, P.w, P.h);
  if (ph.custom) drawFinish(P.x, P.y, P.w, P.h, ph.custom.finish, ph.seed); X.restore();
  glass14(G, m.r - 3, col);
  X.save(); rr(G.x, G.y, G.w, G.h, m.r - 3); X.clip();
  drawCams(m, P.x, P.y, P.w, P.h, typeof col === 'string' ? col : '#888');
  if (ph.custom) for (const s of ph.custom.stickers) drawSticker(s.s, P.x + s.x * P.w, P.y + s.y * P.h, s.sc, s.rot);
  X.restore();
};
// screen glass: deep black with a window reflection and a lit rim
drawScreenFront = function (ph, it, P, m, on) {
  drawScreenFront0_14.apply(this, arguments); if (!G14on()) return;
  const G = { x: P.x + 2, y: P.y + 2, w: P.w - 4, h: P.h - 4 };
  X.save(); rr(G.x, G.y, G.w, G.h, m.r - 2); X.clip();
  if (!on) { const dg = X.createRadialGradient(G.x + G.w * .3, G.y + G.h * .25, 10, G.x + G.w * .5, G.y + G.h * .5, G.h * .8); dg.addColorStop(0, 'rgba(60,70,90,.18)'); dg.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = dg; X.fillRect(G.x, G.y, G.w, G.h); }
  X.globalCompositeOperation = 'screen';
  const a = on ? .05 : .09, bx = G.x - G.w * .2; const bg = X.createLinearGradient(bx, 0, bx + G.w * .5, 0); bg.addColorStop(0, 'rgba(255,255,255,0)'); bg.addColorStop(.5, `rgba(235,240,255,${a})`); bg.addColorStop(1, 'rgba(255,255,255,0)');
  X.fillStyle = bg; X.beginPath(); X.moveTo(bx + G.h * .3, G.y); X.lineTo(bx + G.w * .5 + G.h * .3, G.y); X.lineTo(bx + G.w * .5 - G.h * .15, G.y + G.h); X.lineTo(bx - G.h * .15, G.y + G.h); X.closePath(); X.fill();
  X.globalCompositeOperation = 'source-over'; X.restore();
  const eg = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); eg.addColorStop(0, 'rgba(255,255,255,.3)'); eg.addColorStop(.4, 'rgba(255,255,255,.04)'); eg.addColorStop(1, 'rgba(255,255,255,0)');
  X.strokeStyle = eg; X.lineWidth = 1.5; rr(G.x + .5, G.y + .5, G.w - 1, G.h - 1, Math.max(0, m.r - 2.5)); X.stroke();
};
// plastic battery covers (classic phones): soft-touch plastic, seam, grip ridges
const DRcover0_14 = DR.cover;
DR.cover = function (ph, c, it, P, m) {
  DRcover0_14.apply(this, arguments); if (!G14on()) return;
  const G = { x: P.x + 2, y: P.y + 2, w: P.w - 4, h: P.h - 4 }, rad = Math.max(0, m.r - 2);
  X.save(); rr(G.x, G.y, G.w, G.h, rad); X.clip();
  const hg = X.createRadialGradient(G.x + G.w * .25, G.y + G.h * .15, 4, G.x + G.w * .35, G.y + G.h * .3, G.h * .8); hg.addColorStop(0, 'rgba(255,250,240,.16)'); hg.addColorStop(.6, 'rgba(0,0,0,0)'); hg.addColorStop(1, 'rgba(0,0,0,.22)'); X.fillStyle = hg; X.fillRect(G.x, G.y, G.w, G.h);
  X.globalAlpha = .6; X.fillStyle = g14grain(); X.fillRect(G.x, G.y, G.w, G.h); X.globalAlpha = 1;
  // battery door seam
  const sy = G.y + G.h * .36; X.strokeStyle = 'rgba(0,0,0,.35)'; X.lineWidth = 1.4; rr(G.x + G.w * .07, sy, G.w * .86, G.h * .58, 14); X.stroke();
  X.strokeStyle = 'rgba(255,255,255,.12)'; X.lineWidth = 1; rr(G.x + G.w * .07 + 1, sy + 1.2, G.w * .86, G.h * .58, 14); X.stroke();
  // grip ridges near the bottom
  for (let i = 0; i < 5; i++) { const y = G.y + G.h * .82 + i * 6; X.strokeStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.moveTo(G.x + G.w * .36, y); X.lineTo(G.x + G.w * .64, y); X.stroke(); X.strokeStyle = 'rgba(255,255,255,.1)'; X.beginPath(); X.moveTo(G.x + G.w * .36, y + 1); X.lineTo(G.x + G.w * .64, y + 1); X.stroke(); }
  X.restore();
  const eg = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); eg.addColorStop(0, 'rgba(255,255,255,.28)'); eg.addColorStop(.5, 'rgba(255,255,255,.04)'); eg.addColorStop(1, 'rgba(0,0,0,.3)');
  X.strokeStyle = eg; X.lineWidth = 1.5; rr(G.x + .75, G.y + .75, G.w - 1.5, G.h - 1.5, rad); X.stroke();
};
// ===== v14 LIVING INSIDES: boards, shields, chips, batteries, ribbons, connectors =====
const pcb0_14 = pcb, shield0_14 = shield, chip0_14 = chip, drawConns0_14 = drawConns;
const PCB14 = {};
// board: solder mask with copper traces under it, vias, SMD parts with metal ends, silkscreen
pcb = function (P, col, seed, dense = 1) {
  if (!G14on()) return pcb0_14(P, col, seed, dense);
  X.save(); rr(P.x, P.y, P.w, P.h, 6); X.fillStyle = col; X.fill(); X.clip();
  const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.13)'); g.addColorStop(.45, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.3)'); X.fillStyle = g; X.fillRect(P.x, P.y, P.w, P.h);
  const r = rng(seed), tc = shade(col, .22), n = Math.max(6, Math.round(30 * dense));
  // traces: 45° routed copper under the mask
  X.lineCap = 'round'; X.lineJoin = 'round';
  for (let i = 0; i < n; i++) {
    X.strokeStyle = hexA(tc, .55); X.lineWidth = r() < .2 ? 2.2 : 1;
    let x = P.x + r() * P.w, y = P.y + r() * P.h; X.beginPath(); X.moveTo(x, y);
    for (let k = 0; k < 3; k++) { const d = 8 + r() * 40, dir = Math.floor(r() * 8); const a = dir * Math.PI / 4; x += Math.cos(a) * d; y += Math.sin(a) * d; X.lineTo(x, y); }
    X.stroke(); X.fillStyle = '#d9b45e'; X.beginPath(); X.arc(x, y, 1.6, 0, 7); X.fill(); X.fillStyle = 'rgba(0,0,0,.6)'; X.beginPath(); X.arc(x, y, .6, 0, 7); X.fill();
  }
  // SMD parts: capacitors (tan, silver caps), resistors (black, silver caps), tiny ICs
  const m = Math.round(70 * dense);
  for (let i = 0; i < m; i++) {
    const x = P.x + r() * P.w, y = P.y + r() * P.h, t = r(), w = 3 + r() * 3.5, h = 1.6 + r() * 1.4, v = r() < .5;
    const W = v ? h : w, H = v ? w : h;
    X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(x + .6, y + .8, W, H);
    X.fillStyle = t < .55 ? '#b89a6a' : t < .85 ? '#1d1d1f' : '#3c3f45'; X.fillRect(x, y, W, H);
    X.fillStyle = '#d6d9de'; if (v) { X.fillRect(x, y, W, H * .22); X.fillRect(x, y + H * .78, W, H * .22); } else { X.fillRect(x, y, W * .22, H); X.fillRect(x + W * .78, y, W * .22, H); }
  }
  // gold test pads
  for (let i = 0; i < Math.round(10 * dense); i++) { const x = P.x + r() * P.w, y = P.y + r() * P.h; const pg = X.createRadialGradient(x - .6, y - .6, .2, x, y, 2.4); pg.addColorStop(0, '#fff1b8'); pg.addColorStop(1, '#b8902f'); X.fillStyle = pg; X.beginPath(); X.arc(x, y, 2.2, 0, 7); X.fill(); }
  // silkscreen marks
  X.fillStyle = 'rgba(240,240,230,.4)'; X.font = '600 5.5px monospace'; X.textAlign = 'left';
  for (let i = 0; i < Math.round(6 * dense); i++) X.fillText(pick2(r, ['C', 'R', 'L', 'U', 'Q', 'D', 'J', 'TP']) + Math.floor(r() * 900 + 10), P.x + r() * (P.w - 16), P.y + 6 + r() * (P.h - 8));
  // mask sheen from the lamp
  const sh = X.createLinearGradient(P.x, P.y, P.x + P.w * .7, P.y + P.h * .6); sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(.45, 'rgba(255,255,255,.06)'); sh.addColorStop(.55, 'rgba(255,255,255,0)'); X.fillStyle = sh; X.fillRect(P.x, P.y, P.w, P.h);
  X.restore();
  X.strokeStyle = 'rgba(0,0,0,.45)'; X.lineWidth = 1; rr(P.x + .5, P.y + .5, P.w - 1, P.h - 1, 6); X.stroke();
  return rng(seed + 1);
};
// RF shield: stamped tin can with a folded rim, brushed top and a cut-out grid
shield = function (x, y, w, h) {
  if (!G14on()) return shield0_14(x, y, w, h);
  X.save(); X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 4; X.shadowOffsetX = 1; X.shadowOffsetY = 2;
  X.fillStyle = '#8f959d'; rr(x, y, w, h, 3); X.fill(); X.restore();
  const g = X.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#dfe2e6'); g.addColorStop(.45, '#a9afb6'); g.addColorStop(.55, '#c3c8cd'); g.addColorStop(1, '#7b8189');
  X.fillStyle = g; rr(x + 1.5, y + 1.5, w - 3, h - 3, 2.5); X.fill();
  X.save(); rr(x + 1.5, y + 1.5, w - 3, h - 3, 2.5); X.clip(); X.globalAlpha = .8; X.fillStyle = g14brushed(); X.fillRect(x, y, w, h); X.globalAlpha = 1; X.restore();
  X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 1; X.beginPath(); X.moveTo(x + 2, y + h - 2); X.lineTo(x + 2, y + 2); X.lineTo(x + w - 2, y + 2); X.stroke();
  X.strokeStyle = 'rgba(0,0,0,.35)'; X.beginPath(); X.moveTo(x + w - 1.5, y + 2); X.lineTo(x + w - 1.5, y + h - 1.5); X.lineTo(x + 2, y + h - 1.5); X.stroke();
  if (w > 50 && h > 30) { X.fillStyle = 'rgba(40,44,50,.4)'; X.font = '700 6px monospace'; X.textAlign = 'left'; X.fillText('RF-' + (Math.abs(Math.round(x * 3 + y * 5)) % 900 + 100) + '  ⏚', x + 5, y + h - 5); }
  if (w > 26 && h > 18) { X.fillStyle = 'rgba(40,44,50,.35)'; for (let yy = y + 6; yy < y + h - 5; yy += 7) for (let xx = x + 6; xx < x + w - 5; xx += 7) { X.beginPath(); X.arc(xx, yy, .9, 0, 7); X.fill(); } }
};
// chip: epoxy body, pin-1 dot, laser text, gold leads
chip = function (x, y, w, h, label) {
  if (!G14on()) return chip0_14(x, y, w, h, label);
  X.fillStyle = 'rgba(0,0,0,.4)'; rr(x + 1, y + 1.5, w, h, 2); X.fill();
  X.fillStyle = '#c9a85a'; for (let i = 3; i < w - 2; i += 3.5) { X.fillRect(x + i, y - 1.6, 1.3, 1.8); X.fillRect(x + i, y + h - .2, 1.3, 1.8); }
  const g = X.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#34363b'); g.addColorStop(.5, '#1b1c20'); g.addColorStop(1, '#101114'); X.fillStyle = g; rr(x, y, w, h, 2); X.fill();
  X.strokeStyle = 'rgba(255,255,255,.12)'; X.lineWidth = .8; rr(x + .5, y + .5, w - 1, h - 1, 2); X.stroke();
  X.fillStyle = 'rgba(255,255,255,.22)'; X.beginPath(); X.arc(x + 3, y + 3, Math.min(1.2, h / 6), 0, 7); X.fill();
  if (!label && w > 14 && h > 9) { const k = Math.abs(Math.round(x * 7 + y * 13)); label = ['APL1W07', '338S00', 'SDR865', 'K4UBE3', 'TPS6519', 'CS42L83', 'BCM4387', 'SN2600'][k % 8]; }
  if (label && h > 7) { X.fillStyle = 'rgba(220,225,230,.5)'; X.font = `700 ${Math.min(7, h * .45)}px monospace`; X.textAlign = 'left'; X.fillText(label, x + 3, y + h / 2 + 2.5); }
};
// connectors: board socket with metal frame, ribbon with a stiffener that lifts when undone
drawConns = function (ph, P, side) {
  if (!G14on()) return drawConns0_14(ph, P, side);
  for (const cn of T_(ph).conns) {
    const host = compDef(ph, cn.host);
    if (host.side !== side || !installed(ph, cn.host)) continue;
    if (pointCovered(ph, side, cn.p[0], cn.p[1], host.z + 5)) continue;
    const r = connRect(ph, cn, P), on = ph.conns[cn.id], linked = installed(ph, cn.link);
    // socket
    const sg = X.createLinearGradient(r.x, r.y, r.x + r.w, r.y + r.h); sg.addColorStop(0, '#eef0f2'); sg.addColorStop(1, '#8e949b');
    X.fillStyle = sg; rr(r.x - 2.5, r.y - 2.5, r.w + 5, r.h + 5, 2.5); X.fill();
    X.fillStyle = '#1b1c20'; rr(r.x - .5, r.y - .5, r.w + 1, r.h + 1, 2); X.fill();
    X.fillStyle = '#c9a85a'; for (let i = 2; i < r.w - 1; i += 2.4) X.fillRect(r.x + i, r.y + r.h * .35, 1, r.h * .3);
    if (linked) {
      const lx = on ? 0 : 5, ly = on ? 0 : -8, bat = cn.link === 'battery';
      X.save(); X.translate(lx, ly);
      if (!on) softShadow14(r.x + 1, r.y + 1, r.w - 2, r.h - 2, 2, 2, 6, 6, .35);
      // ribbon tail
      const fx = r.x + r.w * .22, fw = r.w * .56, fy = r.y + r.h * .5, fh = bat ? -r.h * 1.3 : r.h * 1.5;
      const fg = X.createLinearGradient(fx, 0, fx + fw, 0); fg.addColorStop(0, '#b8691a'); fg.addColorStop(.5, '#e9a34a'); fg.addColorStop(1, '#a95f16');
      X.fillStyle = fg; X.fillRect(fx, Math.min(fy, fy + fh), fw, Math.abs(fh));
      X.strokeStyle = 'rgba(255,215,140,.55)'; X.lineWidth = .7; for (let i = 1; i < 4; i++) { X.beginPath(); X.moveTo(fx + fw * i / 4, fy); X.lineTo(fx + fw * i / 4, fy + fh); X.stroke(); }
      // stiffener plate
      const pg = X.createLinearGradient(r.x, r.y, r.x, r.y + r.h); pg.addColorStop(0, on ? '#3a3d43' : '#4a4d54'); pg.addColorStop(1, on ? '#141518' : '#202227');
      X.fillStyle = pg; rr(r.x + 1, r.y + 1, r.w - 2, r.h - 2, 2); X.fill();
      X.fillStyle = 'rgba(255,255,255,.28)'; X.fillRect(r.x + 3, r.y + 2, r.w - 6, 1.2);
      X.restore();
    }
    const lft = r.x + r.w > P.x + P.w * .78; X.fillStyle = 'rgba(240,240,230,.55)'; X.font = '700 6px monospace'; X.textAlign = lft ? 'right' : 'left';
    X.fillText(({ battery: 'J-BATT', display: 'J-LCM', camera: 'J-CAM', flex: 'J-FPC', port: 'J-USB', speaker: 'J-SPK', taptic: 'J-HAP' })[cn.link] || ('J' + (cn.id.length * 317 % 9000)), lft ? r.x - 5 : r.x + r.w + 4, r.y + r.h / 2 + 2);
    if (UI.hover && UI.hover.type === 'conn' && UI.hover.id === cn.id) { X.strokeStyle = '#ffd98a'; X.lineWidth = 2; rr(r.x - 5, r.y - 5, r.w + 10, r.h + 10, 4); X.stroke(); }
  }
};
// battery: foil pouch with wrinkles, glossy printed label with barcode
const DRbat0_14 = DR.battery;
DR.battery = function (ph, c, it, P, m) {
  if (!G14on() || ph.fam === 'cl') return DRbat0_14.apply(this, arguments);
  const sw = it.faults.includes('bat_swollen');
  X.save(); rr(P.x, P.y, P.w, P.h, 7); X.clip();
  const fg = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); fg.addColorStop(0, '#4a4e56'); fg.addColorStop(.35, '#24272c'); fg.addColorStop(.6, '#3a3e45'); fg.addColorStop(1, '#16181b');
  X.fillStyle = fg; X.fillRect(P.x, P.y, P.w, P.h);
  const r = rng(ph.seed + 9); X.lineWidth = .8;
  for (let i = 0; i < 26; i++) { const ex = r() < .5, x = ex ? P.x + (r() < .5 ? 2 + r() * 10 : P.w - 2 - r() * 10) : P.x + r() * P.w, y = ex ? P.y + r() * P.h : P.y + (r() < .5 ? 2 + r() * 10 : P.h - 2 - r() * 10), a = r() * 3.14, l = 4 + r() * 12;
    X.strokeStyle = `rgba(255,255,255,${.05 + r() * .08})`; X.beginPath(); X.moveTo(x, y); X.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); X.stroke(); }
  if (sw) { const rg = X.createRadialGradient(P.x + P.w * .42, P.y + P.h * .4, 4, P.x + P.w / 2, P.y + P.h / 2, Math.max(P.w, P.h) * .55); rg.addColorStop(0, 'rgba(255,255,255,.42)'); rg.addColorStop(.45, 'rgba(255,255,255,.1)'); rg.addColorStop(1, 'rgba(0,0,0,.4)'); X.fillStyle = rg; X.fillRect(P.x, P.y, P.w, P.h); }
  // label
  const lx = P.x + P.w * .1, ly = P.y + P.h * .1, lw = P.w * .8, lh = P.h * .36, fs = Math.max(6, P.w / 22);
  X.save(); X.shadowColor = 'rgba(0,0,0,.3)'; X.shadowBlur = 3; X.shadowOffsetY = 1; X.fillStyle = '#f2efe6'; rr(lx, ly, lw, lh, 4); X.fill(); X.restore();
  X.fillStyle = it.isNew ? '#3fa66b' : '#d97a2b'; X.fillRect(lx, ly, lw, fs * .55);
  X.fillStyle = '#26282c'; X.textAlign = 'left'; X.font = `800 ${fs * 1.1}px Nunito`; X.fillText('Li-ion Polymer', lx + 6, ly + fs * 2.1);
  X.font = `600 ${fs * .8}px Nunito`; X.fillText('3.85V ⎓ ' + (3000 + MODEL(ph.model).tier * 400) + 'mAh  ·  ' + (it.isNew ? 'NEW' : 'USED'), lx + 6, ly + fs * 3.3);
  const bx = lx + 6, by = ly + lh - fs * 1.8; X.fillStyle = '#26282c'; for (let i = 0; i < 34; i++) { const bw = r() < .3 ? 1.6 : .8; if (bx + i * 2.2 > lx + lw * .6) break; X.fillRect(bx + i * 2.2, by, bw, fs * 1.2); }
  X.strokeStyle = 'rgba(0,0,0,.25)'; X.lineWidth = 1; X.beginPath(); X.arc(lx + lw - fs * 1.6, ly + lh - fs * 1.3, fs * .8, 0, 7); X.stroke();
  const lg = X.createLinearGradient(lx, ly, lx + lw, ly + lh); lg.addColorStop(0, 'rgba(255,255,255,.35)'); lg.addColorStop(.3, 'rgba(255,255,255,0)'); X.fillStyle = lg; rr(lx, ly, lw, lh, 4); X.fill();
  X.fillStyle = 'rgba(255,255,255,.3)'; X.font = `600 ${fs * .68}px Nunito`; X.fillText('⚠ Do not puncture · Recycle', lx, P.y + P.h * .6);
  X.restore();
  X.strokeStyle = 'rgba(255,255,255,.14)'; X.lineWidth = 1; rr(P.x + .5, P.y + .5, P.w - 1, P.h - 1, 7); X.stroke();
  if (c.glue === 'tabs' && P.inPhone) {
    const sl = ph.slots[c.id];
    if (!sl.free && sl.sealed) for (let i = 0; i < 2; i++) { if (sl.tabs[i] === 2 || (UI.tabPull && UI.tabPull.i === i)) continue; const tx = P.x + P.w * (.3 + i * .4) - 9; X.fillStyle = '#111'; rr(tx, P.y + P.h - 4, 18, 22, 3); X.fill(); X.fillStyle = '#eee'; X.font = '700 7px Nunito'; X.textAlign = 'center'; X.fillText('PULL', tx + 9, P.y + P.h + 11); }
  }
};
// ribbon cable: translucent amber polyimide with copper traces and gold fingers
const DRflex0_14 = DR.flex;
DR.flex = function (ph, c, it, P, m) {
  if (!G14on()) return DRflex0_14.apply(this, arguments);
  X.save(); X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 3; X.shadowOffsetY = 1.5;
  const g = X.createLinearGradient(P.x, 0, P.x + P.w, 0); g.addColorStop(0, 'rgba(186,104,24,.92)'); g.addColorStop(.5, 'rgba(236,165,74,.92)'); g.addColorStop(1, 'rgba(176,98,20,.92)');
  X.fillStyle = g; rr(P.x, P.y, P.w, P.h, 3); X.fill(); X.restore();
  const vert = P.h >= P.w, n = Math.max(3, Math.floor((vert ? P.w : P.h) / 3));
  X.strokeStyle = 'rgba(255,205,120,.6)'; X.lineWidth = .7;
  for (let i = 1; i < n; i++) { X.beginPath(); if (vert) { X.moveTo(P.x + P.w * i / n, P.y + 4); X.lineTo(P.x + P.w * i / n, P.y + P.h - 4); } else { X.moveTo(P.x + 4, P.y + P.h * i / n); X.lineTo(P.x + P.w - 4, P.y + P.h * i / n); } X.stroke(); }
  X.fillStyle = 'rgba(255,255,255,.22)'; if (vert) X.fillRect(P.x + 1.5, P.y + 3, 1.2, P.h - 6); else X.fillRect(P.x + 3, P.y + 1.5, P.w - 6, 1.2);
  X.save(); X.fillStyle = 'rgba(60,30,5,.55)'; X.font = '700 6px monospace'; X.textAlign = 'center'; X.translate(P.x + P.w / 2, P.y + P.h / 2); if (vert) X.rotate(-Math.PI / 2); X.fillText('FPC-' + (ph.seed % 90 + 10) + ' REV.A', 0, 2); X.restore();
  if (it.faults.includes('flex_torn')) { const y = P.y + P.h * .55; X.fillStyle = '#2b2e33'; X.beginPath(); X.moveTo(P.x - 1, y - 3); for (let i = 0; i <= 6; i++) X.lineTo(P.x + P.w * i / 6, y + (i % 2 ? 6 : -2)); X.lineTo(P.x + P.w + 1, y + 10); for (let i = 6; i >= 0; i--) X.lineTo(P.x + P.w * i / 6, y + 9 + (i % 2 ? 4 : -1)); X.closePath(); X.fill(); }
};
// small modules: plastic/metal housings with depth
function module14(P, base, rad) {
  X.save(); X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 5; X.shadowOffsetX = 1; X.shadowOffsetY = 2.5; X.fillStyle = base; rr(P.x, P.y, P.w, P.h, rad); X.fill(); X.restore();
  X.save(); rr(P.x, P.y, P.w, P.h, rad); X.clip();
  const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.28)'); X.fillStyle = g; X.fillRect(P.x, P.y, P.w, P.h);
  X.globalAlpha = .5; X.fillStyle = g14grain(); X.fillRect(P.x, P.y, P.w, P.h); X.globalAlpha = 1; X.restore();
  const e = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); e.addColorStop(0, 'rgba(255,255,255,.3)'); e.addColorStop(1, 'rgba(0,0,0,.4)'); X.strokeStyle = e; X.lineWidth = 1; rr(P.x + .5, P.y + .5, P.w - 1, P.h - 1, rad); X.stroke();
}
const DRspk0_14 = DR.speaker, DRtap0_14 = DR.taptic, DRcam0_14 = DR.camera, DRbr0_14 = DR.bracket;
DR.speaker = function (ph, c, it, P, m) {
  if (!G14on()) return DRspk0_14.apply(this, arguments);
  module14(P, '#34373d', 7);
  const mx = P.x + P.w * .25, my = P.y + P.h * .2, mw = P.w * .5, mh = P.h * .6;
  X.fillStyle = '#17181b'; rr(mx, my, mw, mh, 5); X.fill(); X.strokeStyle = 'rgba(255,255,255,.12)'; rr(mx + .5, my + .5, mw - 1, mh - 1, 5); X.stroke();
  for (let y = my + 4, k = 0; y < my + mh - 2; y += 3.6, k++) for (let x = mx + 4 + (k % 2) * 1.8; x < mx + mw - 2; x += 3.6) { X.fillStyle = 'rgba(0,0,0,.8)'; X.beginPath(); X.arc(x, y, 1.1, 0, 7); X.fill(); X.fillStyle = 'rgba(190,195,205,.25)'; X.beginPath(); X.arc(x - .3, y - .3, .5, 0, 7); X.fill(); }
  for (const yy of [.35, .55]) { const gg = X.createLinearGradient(0, P.y + P.h * yy, 0, P.y + P.h * yy + 6); gg.addColorStop(0, '#f2d58a'); gg.addColorStop(1, '#b8902f'); X.fillStyle = gg; rr(P.x + P.w * .08, P.y + P.h * yy, 10, 6, 2); X.fill(); }
  X.fillStyle = 'rgba(255,255,255,.4)'; X.font = '700 7px monospace'; X.textAlign = 'left'; X.fillText('SPK 8Ω', P.x + P.w * .78, P.y + P.h * .55);
};
DR.taptic = function (ph, c, it, P) {
  if (!G14on()) return DRtap0_14.apply(this, arguments);
  module14(P, '#2a2c31', 6);
  const sg = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); sg.addColorStop(0, '#c9cdd2'); sg.addColorStop(1, '#7d838b'); X.fillStyle = sg; rr(P.x + P.w * .1, P.y + P.h * .22, P.w * .62, P.h * .56, 3); X.fill();
  X.fillStyle = 'rgba(30,32,36,.65)'; X.font = '800 8px monospace'; X.textAlign = 'center'; X.fillText('HAPTIC', P.x + P.w * .41, P.y + P.h / 2 + 3);
  const gg = X.createLinearGradient(0, P.y + P.h / 2 - 4, 0, P.y + P.h / 2 + 4); gg.addColorStop(0, '#f2d58a'); gg.addColorStop(1, '#b8902f'); X.fillStyle = gg; rr(P.x + P.w - 13, P.y + P.h / 2 - 4, 8, 8, 2); X.fill();
};
// lens layout of each camera bump, in module coordinates (x, y, radius share)
const CAMLAY14 = { single: [[.5, .5, .3]], none: [[.5, .5, .26]], dualH: [[.3, .5, .24], [.7, .5, .24]], bar: [[.3, .5, .24], [.7, .5, .24]], dualV: [[.5, .27, .22], [.5, .73, .22]],
  tripleV: [[.42, .18, .17], [.42, .5, .17], [.42, .82, .17], [.84, .2, .06]], square2: [[.3, .3, .22], [.3, .72, .22], [.76, .26, .08]], diag2: [[.3, .3, .22], [.7, .7, .22], [.76, .26, .08]],
  square3: [[.28, .27, .2], [.28, .73, .2], [.74, .5, .2], [.76, .17, .07]], square4: [[.3, .3, .2], [.3, .72, .2], [.72, .3, .14], [.72, .72, .14]],
  dotted: [[.3, .17, .15], [.3, .5, .15], [.3, .83, .15], [.74, .28, .1], [.74, .55, .1]] };
const CAMTXT14 = ['48MP WIDE  f/1.8', '12MP ULTRA  f/2.2', '12MP TELE  3x', '50MP OIS', '8MP  f/2.0'];
DR.camera = function (ph, c, it, P, m) {
  if (!G14on()) return DRcam0_14.apply(this, arguments);
  module14(P, '#24262b', 6);
  const lay = CAMLAY14[m.cam] || CAMLAY14.dualV, mir = c.side === 'front', s = Math.min(P.w, P.h);
  lay.forEach(([fx, fy, fr], i) => {
    const x = P.x + (mir ? 1 - fx : fx) * P.w, y = P.y + fy * P.h, r = fr * s * (lay.length > 2 ? 1.25 : 1);
    if (fr <= .1) { const g = X.createRadialGradient(x - 1, y - 1, .5, x, y, r); g.addColorStop(0, '#5a5f68'); g.addColorStop(1, '#101114'); X.fillStyle = g; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); return; }
    const bg = X.createLinearGradient(x - r * 1.3, y - r * 1.3, x + r * 1.3, y + r * 1.3); bg.addColorStop(0, '#5a5e66'); bg.addColorStop(1, '#16171a'); X.fillStyle = bg; rr(x - r * 1.22, y - r * 1.22, r * 2.44, r * 2.44, 4); X.fill(); lens(x, y, r);
  });
  if (P.w > 50) { X.fillStyle = 'rgba(230,232,236,.45)'; X.font = `700 ${Math.max(5, P.w / 22)}px monospace`; X.textAlign = mir ? 'right' : 'left'; X.fillText(CAMTXT14[ph.seed % CAMTXT14.length], mir ? P.x + P.w - 4 : P.x + 4, P.y + P.h - 3); }
  const fx = mir ? P.x - 4 : P.x + P.w - 7, fy = P.y + P.h * .82; const fg = X.createLinearGradient(fx, 0, fx + 10, 0); fg.addColorStop(0, '#b8691a'); fg.addColorStop(1, '#e9a34a'); X.fillStyle = fg; X.fillRect(fx, fy, 11, 8);
};
DR.bracket = function (ph, c, it, P) {
  if (!G14on()) return DRbr0_14.apply(this, arguments);
  X.save(); X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 4; X.shadowOffsetY = 2; X.fillStyle = '#8d939b'; rr(P.x, P.y, P.w, P.h, 5); X.fill(); X.restore();
  const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, '#eef0f3'); g.addColorStop(.55, '#b0b6be'); g.addColorStop(1, '#868c94'); X.fillStyle = g; rr(P.x + 1, P.y + 1, P.w - 2, P.h - 2, 4.5); X.fill();
  X.save(); rr(P.x, P.y, P.w, P.h, 5); X.clip(); X.globalAlpha = .8; X.fillStyle = g14brushed(); X.fillRect(P.x, P.y, P.w, P.h); X.restore();
  X.strokeStyle = 'rgba(0,0,0,.18)'; X.lineWidth = 1; X.beginPath(); X.moveTo(P.x + 12, P.y + P.h / 2); X.lineTo(P.x + P.w - 12, P.y + P.h / 2); X.stroke(); X.strokeStyle = 'rgba(255,255,255,.4)'; X.beginPath(); X.moveTo(P.x + 12, P.y + P.h / 2 + 1); X.lineTo(P.x + P.w - 12, P.y + P.h / 2 + 1); X.stroke();
};
setTimeout(() => { try { if (S.set.g14 === undefined) S.set.g14 = true; if (S.set.care14 === undefined) S.set.care14 = true; } catch (e) {} }, 900);
