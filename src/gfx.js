// ===== v7.0 GRAPHICS: materials, light, soft shadows, reflections, smoke & dust =====
const GFX = { smoke: [], motes: [], noise: null };
function noiseCanvas(n, a) { const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), d = g.createImageData(n, n), r = rng(42); for (let i = 0; i < d.data.length; i += 4) { const v = r() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = a; } g.putImageData(d, 0, 0); return c; }
// ---- desk & mat ----
buildDesk = function () {
  const key = 'v7' + (S.decor.desk || 'oak') + (S.decor.mat || '');
  if (deskCache && deskKey === key) return; deskKey = key;
  const c = document.createElement('canvas'); c.width = SW * 2; c.height = SH * 2; const g = c.getContext('2d'); g.scale(2, 2);
  const base = { oak: ['#6e4428', '#5b371f', '#82552f'], birch: ['#c9a36d', '#b48e5a', '#d9b984'], walnut: ['#47291a', '#371f13', '#583524'], cherry: ['#76372a', '#632c21', '#894533'], pine: ['#d6ab72', '#c39a62', '#e4bf88'], slate: ['#454a50', '#3a3e44', '#535960'] }[S.decor.desk || 'oak'];
  // planks with grain, pores and bevels
  const rnd = rng(11);
  for (let p = 0; p < 7; p++) {
    const y0 = p * 136 - 10, lg = g.createLinearGradient(0, y0, 0, y0 + 136); const tint = rnd() * .5;
    lg.addColorStop(0, shade(base[0], .06 - tint * .1)); lg.addColorStop(.5, shade(base[2], -tint * .12)); lg.addColorStop(1, shade(base[1], -.04));
    g.fillStyle = lg; g.fillRect(0, y0, SW, 136);
    for (let i = 0; i < 90; i++) {
      g.strokeStyle = `rgba(${rnd() < .6 ? '25,12,4' : '255,228,190'},${.03 + rnd() * .08})`; g.lineWidth = .4 + rnd() * 1.8;
      g.beginPath(); const yy = y0 + rnd() * 136, a = 1.5 + rnd() * 5, f = .0015 + rnd() * .005, ph = rnd() * 9;
      for (let x = -10; x <= SW + 10; x += 14) g.lineTo(x, yy + Math.sin(x * f + ph) * a + Math.sin(x * f * 3.3 + ph) * a * .35);
      g.stroke();
    }
    for (let k = 0; k < 2; k++) { const kx = rnd() * SW, ky = y0 + 25 + rnd() * 86; const kg = g.createRadialGradient(kx, ky, 1, kx, ky, 26); kg.addColorStop(0, 'rgba(30,14,5,.45)'); kg.addColorStop(1, 'rgba(30,14,5,0)'); g.fillStyle = kg; g.beginPath(); g.ellipse(kx, ky, 40, 14, 0, 0, 7); g.fill(); for (let r = 4; r < 24; r += 3.5) { g.strokeStyle = 'rgba(35,16,6,.14)'; g.beginPath(); g.ellipse(kx, ky, r * 2.6, r * .8, 0, 0, 7); g.stroke(); } }
    g.fillStyle = 'rgba(15,7,2,.55)'; g.fillRect(0, y0 + 134, SW, 2); g.fillStyle = 'rgba(255,235,200,.08)'; g.fillRect(0, y0 + 136, SW, 1.5);
  }
  g.globalAlpha = .5; g.drawImage(noiseCanvas(256, 22), 0, 0, SW, SH); g.globalAlpha = 1;
  // mat: soft silicone repair mat
  const mc = S.decor.mat || '#2f6157', light = lum(mc) > .45, M = MAT;
  g.save(); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 34; g.shadowOffsetY = 14; g.fillStyle = shade(mc, -.25); g.beginPath(); g.roundRect(M.x, M.y, M.w, M.h, 24); g.fill(); g.restore();
  g.fillStyle = shade(mc, -.12); g.beginPath(); g.roundRect(M.x, M.y, M.w, M.h, 24); g.fill();
  const mg = g.createRadialGradient(M.x + M.w * .38, M.y + M.h * .35, 60, M.x + M.w * .5, M.y + M.h * .5, M.w * .8); mg.addColorStop(0, shade(mc, .12)); mg.addColorStop(.6, mc); mg.addColorStop(1, shade(mc, -.18));
  g.fillStyle = mg; g.beginPath(); g.roundRect(M.x + 4, M.y + 4, M.w - 8, M.h - 8, 21); g.fill();
  g.save(); g.beginPath(); g.roundRect(M.x + 4, M.y + 4, M.w - 8, M.h - 8, 21); g.clip();
  g.globalAlpha = .55; g.drawImage(noiseCanvas(128, 18), M.x, M.y, M.w, M.h); g.globalAlpha = 1;
  const gc = light ? '0,0,0' : '255,255,255';
  for (let x = M.x + 14; x < M.x + M.w; x += 20) { const major = !((x - M.x - 14) % 100); g.strokeStyle = `rgba(${gc},${major ? .09 : .035})`; g.lineWidth = major ? 1.2 : .8; g.beginPath(); g.moveTo(x, M.y); g.lineTo(x, M.y + M.h); g.stroke(); }
  for (let y = M.y + 14; y < M.y + M.h; y += 20) { const major = !((y - M.y - 14) % 100); g.strokeStyle = `rgba(${gc},${major ? .09 : .035})`; g.lineWidth = major ? 1.2 : .8; g.beginPath(); g.moveTo(M.x, y); g.lineTo(M.x + M.w, y); g.stroke(); }
  // screw pockets (embossed)
  for (let i = 0; i < 8; i++) { const x = M.x + 360 + i * 46, y = M.y + M.h - 56; const pg = g.createRadialGradient(x - 3, y - 3, 2, x, y, 16); pg.addColorStop(0, 'rgba(0,0,0,.32)'); pg.addColorStop(1, 'rgba(0,0,0,.08)'); g.fillStyle = pg; g.beginPath(); g.arc(x, y, 15, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = 1.2; g.beginPath(); g.arc(x, y, 15, .2, 2.9); g.stroke(); }
  g.strokeStyle = `rgba(${gc},.1)`; g.lineWidth = 1.5; g.setLineDash([5, 7]); g.beginPath(); g.roundRect(M.x + 700, M.y + 120, 120, 250, 20); g.stroke(); g.beginPath(); g.roundRect(M.x + 700, M.y + 420, 160, 100, 12); g.stroke(); g.setLineDash([]);
  g.restore();
  // raised rim
  g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 2; g.beginPath(); g.roundRect(M.x + 6, M.y + 6, M.w - 12, M.h - 12, 19); g.stroke();
  g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 2; g.beginPath(); g.roundRect(M.x + 9, M.y + 9, M.w - 18, M.h - 18, 17); g.stroke();
  g.fillStyle = `rgba(${gc},.28)`; g.font = '800 11px Nunito, sans-serif'; g.textAlign = 'right'; g.fillText('ESD SAFE  ·  PHONELOGY  ·  1 □ = 5 mm', M.x + M.w - 26, M.y + M.h - 15);
  for (let x = M.x + 30; x < M.x + M.w - 30; x += 10) { g.fillStyle = `rgba(${gc},.2)`; g.fillRect(x, M.y + M.h - 32, 1, (x - M.x) % 50 ? 4 : 9); }
  deskCache = c;
};
// ---- soft ambient shadow + glass reflection around the device ----
const _drawPhoneG = drawPhone;
drawPhone = function (ph) {
  const P = phoneRect(ph);
  X.save(); const sg = X.createRadialGradient(P.x + P.w / 2 + 14, P.y + P.h / 2 + 22, Math.min(P.w, P.h) * .3, P.x + P.w / 2 + 14, P.y + P.h / 2 + 22, Math.max(P.w, P.h) * .75);
  sg.addColorStop(0, 'rgba(0,0,0,.32)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = sg; X.fillRect(P.x - 160, P.y - 160, P.w + 340, P.h + 360); X.restore();
  _drawPhoneG.apply(this, arguments);
  // rim light
  X.save(); X.strokeStyle = 'rgba(255,255,255,.22)'; X.lineWidth = 1.2; rr(P.x + 1, P.y + 1, P.w - 2, P.h - 2, P.r); X.stroke();
  const showGlass = ph.side === 'front' ? (ph.slots.display && installed(ph, 'display')) : (T_(ph).comps.some(c => c.side === 'back' && c.kind === 'backglass' && installed(ph, c.id)) || ph.fam === 'fr');
  if (showGlass && !(ph.slots.display && ph.slots.display.hinged && ph.side === 'front')) {
    rr(P.x + 3, P.y + 3, P.w - 6, P.h - 6, P.r - 2); X.clip();
    const t = (tNow / 9000) % 1, gx = P.x - P.w + t * P.w * 3;
    const lg = X.createLinearGradient(gx, P.y, gx + P.w * .7, P.y + P.h * .45); lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(.5, 'rgba(255,255,255,.07)'); lg.addColorStop(1, 'rgba(255,255,255,0)');
    X.fillStyle = lg; X.fillRect(P.x, P.y, P.w, P.h);
    const tg = X.createLinearGradient(P.x, P.y, P.x + P.w * .6, P.y + P.h * .35); tg.addColorStop(0, 'rgba(255,255,255,.12)'); tg.addColorStop(.35, 'rgba(255,255,255,.03)'); tg.addColorStop(.36, 'rgba(255,255,255,0)'); X.fillStyle = tg; X.fillRect(P.x, P.y, P.w, P.h);
  }
  X.restore();
};
// ---- parts: contact shadow + sheen ----
const _drawItemG = drawItem;
drawItem = function (ph, c, it, P, m, opt) {
  const big = P && P.inPhone && P.w > phoneRect(ph).w * .82, rad = big ? (P.r || 10) : 6;
  if (P && P.inPhone && !big) { X.save(); X.shadowColor = 'rgba(0,0,0,.38)'; X.shadowBlur = 7; X.shadowOffsetY = 2.5; X.fillStyle = 'rgba(0,0,0,.4)'; rr(P.x + 1, P.y + 1, P.w - 2, P.h - 2, rad); X.fill(); X.restore(); }
  _drawItemG.apply(this, arguments);
  if (P && P.w > 20 && P.h > 20) { X.save(); rr(P.x, P.y, P.w, P.h, P.inPhone ? rad : Math.min(10, P.r || 10)); X.clip(); const g = X.createLinearGradient(P.x, P.y, P.x + P.w * .5, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.1)'); g.addColorStop(.4, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.08)'); X.fillStyle = g; X.fillRect(P.x, P.y, P.w, P.h); X.restore(); }
};
// ---- organizer and tray: real materials ----
drawOrganizer = function (ph) {
  const O = ORG;
  X.save(); X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 16; X.shadowOffsetY = 6;
  const og = X.createLinearGradient(O.x, O.y - 28, O.x, O.y + O.h); og.addColorStop(0, '#4a4f57'); og.addColorStop(1, '#33373d');
  X.fillStyle = og; rr(O.x, O.y - 28, O.w, O.h + 28, 14); X.fill(); X.restore();
  X.strokeStyle = 'rgba(255,255,255,.12)'; X.lineWidth = 1; rr(O.x + .5, O.y - 27.5, O.w - 1, O.h + 27, 14); X.stroke();
  X.fillStyle = '#e9edf2'; X.font = '800 12px Nunito'; X.textAlign = 'left'; X.fillText(tr('Магнитный коврик', 'Magnetic mat'), O.x + 12, O.y - 9);
  const list = ph ? T_(ph).comps.filter(c => c.screws) : [];
  const cw = (O.w - 24) / 2, chh = (O.h - 20) / 4;
  for (let i = 0; i < 8; i++) {
    const cx = O.x + 8 + (i % 2) * (cw + 8), cy = O.y + 4 + Math.floor(i / 2) * (chh + 4);
    const cg = X.createLinearGradient(cx, cy, cx, cy + chh); cg.addColorStop(0, '#22252a'); cg.addColorStop(1, '#2c3036'); X.fillStyle = cg; rr(cx, cy, cw, chh, 9); X.fill();
    X.strokeStyle = 'rgba(0,0,0,.5)'; X.lineWidth = 1.5; rr(cx + .5, cy + .5, cw - 1, chh - 1, 9); X.stroke(); X.strokeStyle = 'rgba(255,255,255,.06)'; X.beginPath(); X.moveTo(cx + 8, cy + chh - .5); X.lineTo(cx + cw - 8, cy + chh - .5); X.stroke();
    const c = list[i]; if (!c) continue;
    X.fillStyle = '#c9d0d8'; X.font = '700 9.5px Nunito'; X.textAlign = 'left';
    const nm = L(KINDS[c.kind]); X.fillText(nm.length > 16 ? nm.slice(0, 15) + '…' : nm, cx + 6, cy + 13);
    X.fillStyle = '#7f8892'; X.font = '600 8.5px Nunito'; X.fillText(L(BITS[c.bit]), cx + 6, cy + chh - 6);
    const sl = ph.slots[c.id]; let k = 0;
    sl.screws.forEach((v, j) => { if (!v) { drawScrew(cx + 14 + (k % 4) * 15, cy + 28 + Math.floor(k / 4) * 15, c.bit, 1, false, j); k++; } });
  }
};
drawTray = function (ph) {
  X.save(); X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 18; X.shadowOffsetY = 7;
  const tg = X.createLinearGradient(TRAY.x, TRAY.y, TRAY.x + TRAY.w, TRAY.y); tg.addColorStop(0, '#f1e7d6'); tg.addColorStop(1, '#e2d5be');
  X.fillStyle = tg; rr(TRAY.x - 4, TRAY.y, TRAY.w + 4, TRAY.h, 16); X.fill(); X.restore();
  X.strokeStyle = 'rgba(255,255,255,.6)'; X.lineWidth = 1.2; rr(TRAY.x - 3.5, TRAY.y + .5, TRAY.w + 3, TRAY.h - 1, 16); X.stroke();
  X.fillStyle = '#4a3a2a'; X.font = '800 13px Nunito'; X.textAlign = 'left'; X.fillText(tr('Лоток деталей', 'Parts tray'), TRAY.x + 10, TRAY.y + 22);
  for (let i = 0; i < 14; i++) {
    const c = trayCell(i); const cg = X.createLinearGradient(c.x, c.y, c.x, c.y + c.h); cg.addColorStop(0, '#cbbb9f'); cg.addColorStop(.18, '#dccdb3'); cg.addColorStop(1, '#e6d9c2');
    X.fillStyle = cg; rr(c.x, c.y, c.w, c.h, 10); X.fill(); X.strokeStyle = 'rgba(90,65,35,.25)'; X.lineWidth = 1; rr(c.x + .5, c.y + .5, c.w - 1, c.h - 1, 10); X.stroke();
  }
  if (!ph) return;
  ph.tray.forEach((u, i) => { if (i >= 14) return; const it = ph.items[u]; if (!it || (UI.drag && UI.drag.item === u)) return; drawTrayItem(ph, it, trayCell(i)); });
};
// ---- light, smoke, dust, grain ----
drawLamp = function () {
  const col = S.decor.lamp || '#ffd9a0';
  // smoke from heat gun / soldering
  if (UI.screen === 'game' && UI.tool === 'heat' && UI.mouse.down && R() < .6) GFX.smoke.push({ x: UI.mouse.x + (R() - .5) * 10, y: UI.mouse.y - 6, vx: (R() - .5) * 14, vy: -26 - R() * 20, r: 6 + R() * 6, l: 1 });
  if ((UI.tool === 'brush' || UI.tool === 'ipa') && UI.mouse.down && R() < .35) GFX.smoke.push({ x: UI.mouse.x, y: UI.mouse.y, vx: (R() - .5) * 60, vy: -20 - R() * 30, r: 2 + R() * 2, l: .7, dust: 1 });
  const dt = 1 / 60;
  for (const s of GFX.smoke) { s.x += s.vx * dt; s.y += s.vy * dt; s.r += (s.dust ? 0 : 10) * dt; s.l -= dt * (s.dust ? 1.2 : .45); s.vx += Math.sin(tNow / 300 + s.y * .05) * .4; }
  GFX.smoke = GFX.smoke.filter(s => s.l > 0).slice(-160);
  for (const s of GFX.smoke) { if (s.dust) { X.fillStyle = `rgba(230,220,200,${s.l * .7})`; X.beginPath(); X.arc(s.x, s.y, s.r, 0, 7); X.fill(); continue; } const g = X.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r); g.addColorStop(0, `rgba(235,235,240,${s.l * .22})`); g.addColorStop(1, 'rgba(235,235,240,0)'); X.fillStyle = g; X.beginPath(); X.arc(s.x, s.y, s.r, 0, 7); X.fill(); }
  // dust motes in the lamp beam
  if (!GFX.motes.length) for (let i = 0; i < 40; i++) GFX.motes.push({ x: 200 + R() * 800, y: 100 + R() * 700, s: .5 + R() * 1.5, p: R() * 9 });
  for (const m of GFX.motes) { m.y -= .08 * m.s; m.x += Math.sin(tNow / 2000 + m.p) * .12; if (m.y < 80) m.y = 860; const a = .12 + .12 * Math.sin(tNow / 900 + m.p); X.fillStyle = `rgba(255,240,210,${a})`; X.beginPath(); X.arc(m.x, m.y, m.s, 0, 7); X.fill(); }
  // key light pool + warm grade + vignette
  const g = X.createRadialGradient(520, 330, 60, 560, 420, 980);
  g.addColorStop(0, hexA(col, .2)); g.addColorStop(.45, hexA(col, .06)); g.addColorStop(.8, 'rgba(10,5,2,.22)'); g.addColorStop(1, 'rgba(0,0,0,.5)');
  X.fillStyle = g; X.fillRect(0, 0, SW, SH);
  const night = typeof S !== 'undefined' && S.wx && (new Date().getHours() < 7 || new Date().getHours() > 20);
  if (night) { X.fillStyle = 'rgba(20,30,70,.12)'; X.fillRect(0, 0, SW, SH); }
  if (!GFX.noise) GFX.noise = X.createPattern(noiseCanvas(160, 14), 'repeat');
  X.save(); X.globalAlpha = .5; X.translate((frame.n % 7) * 13, (frame.n % 5) * 17); X.fillStyle = GFX.noise; X.fillRect(-100, -100, SW + 200, SH + 200); X.restore();
};
