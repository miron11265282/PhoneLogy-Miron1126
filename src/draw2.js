// ===== DRAW v5: laptops, consoles, retro fronts, new parts =====
DR.panel = (ph, c, it, P, m) => {
  const col = ph.custom && ph.custom.wrap ? wrapFill(P.x, P.y, P.w, P.h, ph.custom.wrap) : m.col;
  X.save(); rr(P.x + 2, P.y + 2, P.w - 4, P.h - 4, (m.r || 12) - 2); X.clip();
  X.fillStyle = col; X.fillRect(P.x, P.y, P.w, P.h);
  if (ph.custom) drawFinish(P.x, P.y, P.w, P.h, ph.custom.finish, ph.seed);
  const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.18)'); g.addColorStop(1, 'rgba(0,0,0,.22)'); X.fillStyle = g; X.fillRect(P.x, P.y, P.w, P.h);
  // vents
  X.fillStyle = 'rgba(0,0,0,.35)';
  const vx = P.x + P.w * (ph.fam === 'lp' ? .66 : .74), vy = P.y + P.h * (ph.fam === 'lp' ? .14 : .2);
  for (let i = 0; i < 9; i++) rr(vx + i * P.w * .028, vy, P.w * .016, P.h * .26, 3), X.fill();
  if (ph.fam === 'lp') { // rubber feet + label
    X.fillStyle = '#1b1c1f'; for (const [fx, fy] of [[.12, .12], [.88, .12], [.12, .88], [.88, .88]]) { rr(P.x + P.w * fx - 22, P.y + P.h * fy - 6, 44, 12, 6); X.fill(); }
    X.fillStyle = 'rgba(255,255,255,.55)'; rr(P.x + P.w * .38, P.y + P.h * .72, P.w * .24, P.h * .12, 4); X.fill();
    X.fillStyle = 'rgba(0,0,0,.5)'; X.font = '700 9px Nunito'; X.textAlign = 'center'; X.fillText(MODEL(ph.model).name.toUpperCase(), P.x + P.w * .5, P.y + P.h * .77); X.font = '600 8px Nunito'; X.fillText('Model A' + (ph.seed % 9000 + 1000) + ' · 20V ⎓ 3.25A', P.x + P.w * .5, P.y + P.h * .815);
  } else { // console back: grips + kickstand
    X.fillStyle = 'rgba(0,0,0,.18)'; rr(P.x + P.w * .02, P.y + P.h * .1, P.w * .16, P.h * .8, 30); X.fill(); rr(P.x + P.w * .82, P.y + P.h * .1, P.w * .16, P.h * .8, 30); X.fill();
    X.strokeStyle = 'rgba(0,0,0,.3)'; X.lineWidth = 2; rr(P.x + P.w * .3, P.y + P.h * .62, P.w * .4, P.h * .22, 6); X.stroke();
  }
  if (ph.custom) for (const s of ph.custom.stickers) drawSticker(s.s, P.x + s.x * P.w, P.y + s.y * P.h, s.sc, s.rot);
  X.restore();
  X.strokeStyle = 'rgba(0,0,0,.4)'; X.lineWidth = 1; rr(P.x + 2, P.y + 2, P.w - 4, P.h - 4, (m.r || 12) - 2); X.stroke();
};
DR.fan = (ph, c, it, P) => {
  X.fillStyle = '#1e2024'; rr(P.x, P.y, P.w, P.h, 8); X.fill();
  const cx = P.x + P.w * .48, cy = P.y + P.h * .5, R0 = Math.min(P.w, P.h) * .42;
  X.fillStyle = '#111214'; X.beginPath(); X.arc(cx, cy, R0, 0, 7); X.fill();
  const spin = ph.powered && !(it.faults || []).includes('fan_dead') ? tNow / 40 : (ph.seed % 7);
  X.fillStyle = '#3a3e45';
  for (let i = 0; i < 9; i++) { const a = spin + i * Math.PI * 2 / 9; X.beginPath(); X.moveTo(cx + Math.cos(a) * R0 * .3, cy + Math.sin(a) * R0 * .3); X.quadraticCurveTo(cx + Math.cos(a + .5) * R0 * .8, cy + Math.sin(a + .5) * R0 * .8, cx + Math.cos(a + .25) * R0 * .95, cy + Math.sin(a + .25) * R0 * .95); X.lineTo(cx + Math.cos(a + .05) * R0 * .32, cy + Math.sin(a + .05) * R0 * .32); X.fill(); }
  X.fillStyle = '#2b2e33'; X.beginPath(); X.arc(cx, cy, R0 * .3, 0, 7); X.fill(); X.fillStyle = 'rgba(255,255,255,.4)'; X.font = '700 7px Nunito'; X.textAlign = 'center'; X.fillText('5V 0.5A', cx, cy + 3);
  // heatpipe
  X.fillStyle = '#c47a3a'; X.fillRect(P.x - P.w * .25, cy - 5, P.w * .25, 10);
};
DR.ssd = (ph, c, it, P) => {
  X.fillStyle = '#1f5a3a'; rr(P.x, P.y, P.w, P.h, 3); X.fill();
  X.fillStyle = '#e0bd62'; for (let i = 0; i < 12; i++) X.fillRect(P.x + 2, P.y + 4 + i * (P.h - 8) / 12, 6, (P.h - 8) / 24);
  X.fillStyle = '#16181b'; rr(P.x + P.w * .2, P.y + P.h * .2, P.w * .3, P.h * .6, 2); X.fill(); rr(P.x + P.w * .56, P.y + P.h * .2, P.w * .22, P.h * .6, 2); X.fill();
  X.fillStyle = '#eee'; X.fillRect(P.x + P.w * .22, P.y + P.h * .3, P.w * .26, P.h * .4); X.fillStyle = '#333'; X.font = '700 7px Nunito'; X.textAlign = 'center'; X.fillText('NVMe 512G', P.x + P.w * .35, P.y + P.h * .56);
};
DR.ram = (ph, c, it, P) => {
  X.fillStyle = '#245c3e'; rr(P.x, P.y, P.w, P.h, 3); X.fill();
  X.fillStyle = '#e0bd62'; for (let i = 0; i < 20; i++) X.fillRect(P.x + 4 + i * (P.w - 8) / 20, P.y + P.h - 8, (P.w - 8) / 30, 7);
  X.fillStyle = '#121316'; for (let i = 0; i < 4; i++) { rr(P.x + 6 + i * (P.w - 12) / 4, P.y + P.h * .2, (P.w - 12) / 4 - 6, P.h * .45, 2); X.fill(); }
  X.fillStyle = 'rgba(255,255,255,.6)'; X.font = '700 7px Nunito'; X.textAlign = 'left'; X.fillText('DDR4 8GB', P.x + 6, P.y + 10);
};
DR.joy = (ph, c, it, P) => {
  X.fillStyle = '#26282d'; rr(P.x, P.y, P.w, P.h, 8); X.fill();
  const cx = P.x + P.w / 2, cy = P.y + P.h / 2, R0 = Math.min(P.w, P.h) * .32;
  X.fillStyle = '#3c4048'; X.beginPath(); X.arc(cx, cy, R0 * 1.2, 0, 7); X.fill();
  X.fillStyle = '#16171a'; X.beginPath(); X.arc(cx + ((it.faults || []).includes('stick_drift') ? -3 : 0), cy, R0, 0, 7); X.fill();
  X.strokeStyle = 'rgba(255,255,255,.12)'; X.lineWidth = 2; X.beginPath(); X.arc(cx, cy, R0 * .7, 0, 7); X.stroke();
  X.fillStyle = '#d98c2b'; X.fillRect(P.x + P.w - 6, cy - 8, 8, 16);
};
// laptop front: keyboard deck (static)
function drawLpFront(ph, P, m) {
  X.save(); rr(P.x + 3, P.y + 3, P.w - 6, P.h - 6, m.r - 3); X.fillStyle = shade(m.col, .06); X.fill(); X.clip();
  const g = X.createLinearGradient(P.x, P.y, P.x, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(0,0,0,.18)'); X.fillStyle = g; X.fillRect(P.x, P.y, P.w, P.h);
  const kx = P.x + P.w * .07, ky = P.y + P.h * .1, kw = P.w * .86, kh = P.h * .5;
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(kx - 6, ky - 6, kw + 12, kh + 12, 8); X.fill();
  const rows = [14, 14, 13, 12, 9];
  rows.forEach((n, r0) => { const w = kw / 14; for (let i = 0; i < n; i++) { const ww = r0 === 4 && i === 4 ? w * 6 : w; const off = (14 - n) * w / 2 + (r0 === 4 && i > 4 ? w * 5 : 0); X.fillStyle = '#1d1e21'; rr(kx + off + i * w + 2, ky + r0 * kh / 5 + 2, ww - 4, kh / 5 - 4, 4); X.fill(); } });
  X.fillStyle = 'rgba(0,0,0,.18)'; rr(P.x + P.w * .33, P.y + P.h * .67, P.w * .34, P.h * .27, 10); X.fill();
  drawShellDirt(ph, P, 'front');
  X.restore();
}
// handheld console front controls around the screen
function drawCnFront(ph, P, m) {
  const L0 = P.x + P.w * .11, R0 = P.x + P.w * .89, cy = P.y + P.h * .5;
  X.fillStyle = '#1b1c1f';
  // left stick + dpad
  X.beginPath(); X.arc(L0, P.y + P.h * .28, 24, 0, 7); X.fill(); X.fillStyle = '#2c2e33'; X.beginPath(); X.arc(L0, P.y + P.h * .28, 17, 0, 7); X.fill();
  X.fillStyle = '#1b1c1f'; X.fillRect(L0 - 9, P.y + P.h * .58, 18, 54); X.fillRect(L0 - 27, P.y + P.h * .58 + 18, 54, 18);
  // buttons
  const bx = R0, by = P.y + P.h * .3;
  [[0, -22, '#e9c46a'], [22, 0, '#e76f51'], [0, 22, '#2a9d8f'], [-22, 0, '#5aa0d6']].forEach(([dx, dy, c0]) => { X.fillStyle = '#1b1c1f'; X.beginPath(); X.arc(bx + dx, by + dy, 11, 0, 7); X.fill(); X.fillStyle = c0; X.globalAlpha = .6; X.beginPath(); X.arc(bx + dx, by + dy, 5, 0, 7); X.fill(); X.globalAlpha = 1; });
  X.fillStyle = '#1b1c1f'; X.beginPath(); X.arc(R0, P.y + P.h * .72, 24, 0, 7); X.fill(); X.fillStyle = '#2c2e33'; X.beginPath(); X.arc(R0, P.y + P.h * .72, 17, 0, 7); X.fill();
  X.fillStyle = 'rgba(0,0,0,.4)'; for (let i = 0; i < 6; i++) { X.beginPath(); X.arc(P.x + P.w * .05, cy - 15 + i * 6, 1.5, 0, 7); X.fill(); X.beginPath(); X.arc(P.x + P.w * .95, cy - 15 + i * 6, 1.5, 0, 7); X.fill(); }
  drawShellDirt(ph, P, 'front');
}
// classic-family front variants (retro devices)
function drawRetroFront(ph, P, m) {
  const f = m.front;
  X.save(); rr(P.x + 2, P.y + 2, P.w - 4, P.h - 4, m.r - 2); X.fillStyle = shade(m.col, -.1); X.fill();
  const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.22)'); g.addColorStop(1, 'rgba(0,0,0,.22)'); X.fillStyle = g; X.fill(); X.restore();
  const d = T_(ph).comps.find(c => c.id === 'display'), r = compRect(ph, d, P), it = itemOf(ph, 'display');
  const win = f === 'pager' ? { x: P.x + P.w * .12, y: P.y + P.h * .14, w: P.w * .76, h: P.h * .34 } : f === 'egg' ? { x: P.x + P.w * .3, y: P.y + P.h * .28, w: P.w * .4, h: P.h * .3 } : f === 'player' ? { x: P.x + P.w * .32, y: P.y + P.h * .1, w: P.w * .36, h: P.h * .16 } : { x: r.x + 10, y: r.y + 14, w: r.w - 20, h: r.h - 26 };
  X.fillStyle = '#2a2c30'; rr(win.x - 8, win.y - 8, win.w + 16, win.h + 16, 8); X.fill();
  if (it) drawLCD(ph, it, win, ph.powered); else { X.fillStyle = '#0a0a0a'; rr(win.x, win.y, win.w, win.h, 4); X.fill(); }
  const cx = P.x + P.w / 2;
  if (f === 'game') {
    const y0 = P.y + P.h * .66;
    X.fillStyle = '#26272b'; X.fillRect(P.x + P.w * .17, y0 - 8, 16 * 3, 16); X.fillRect(P.x + P.w * .17 + 16, y0 - 24, 16, 48);
    X.fillStyle = '#9b2f55'; X.beginPath(); X.arc(P.x + P.w * .7, y0 + 6, 14, 0, 7); X.arc(P.x + P.w * .86, y0 - 10, 14, 0, 7); X.fill();
    X.fillStyle = '#6b6e75'; rr(cx - 40, P.y + P.h * .84, 30, 9, 5); X.fill(); rr(cx + 10, P.y + P.h * .84, 30, 9, 5); X.fill();
    X.fillStyle = 'rgba(0,0,0,.3)'; for (let i = 0; i < 6; i++) { X.save(); X.translate(P.x + P.w * .78 + i * 7, P.y + P.h * .9); X.rotate(-.5); X.fillRect(0, 0, 3, 26); X.restore(); }
  } else if (f === 'wheel') {
    const wy = P.y + P.h * .7, wr = P.w * .32;
    X.fillStyle = shade(m.col, .15); X.beginPath(); X.arc(cx, wy, wr, 0, 7); X.fill(); X.strokeStyle = 'rgba(0,0,0,.12)'; X.lineWidth = 2; X.stroke();
    X.fillStyle = shade(m.col, -.05); X.beginPath(); X.arc(cx, wy, wr * .38, 0, 7); X.fill();
    X.fillStyle = 'rgba(0,0,0,.45)'; X.font = '800 10px Nunito'; X.textAlign = 'center'; X.fillText('MENU', cx, wy - wr * .65); X.fillText('▶❚❚', cx, wy + wr * .78); X.fillText('◀◀', cx - wr * .68, wy + 4); X.fillText('▶▶', cx + wr * .68, wy + 4);
  } else if (f === 'pager' || f === 'egg') {
    const y0 = f === 'egg' ? P.y + P.h * .76 : P.y + P.h * .7;
    for (let i = 0; i < 3; i++) { X.fillStyle = '#d8dce0'; X.beginPath(); X.arc(cx + (i - 1) * P.w * .2, y0, f === 'egg' ? 13 : 16, 0, 7); X.fill(); X.fillStyle = 'rgba(0,0,0,.1)'; X.beginPath(); X.arc(cx + (i - 1) * P.w * .2, y0 + 3, f === 'egg' ? 13 : 16, 0, 3.14); X.fill(); }
  } else if (f === 'pda') {
    const y0 = P.y + P.h * .82;
    for (let i = 0; i < 4; i++) { X.fillStyle = '#3a3e45'; X.beginPath(); X.arc(P.x + P.w * (.15 + i * .233), y0, 14, 0, 7); X.fill(); }
    X.fillStyle = 'rgba(255,255,255,.25)'; rr(P.x + P.w * .12, P.y + P.h * .5, P.w * .76, P.h * .22, 6); X.fill(); X.fillStyle = 'rgba(0,0,0,.35)'; X.font = '700 11px Nunito'; X.textAlign = 'center'; X.fillText('abc        123', cx, P.y + P.h * .62);
  } else if (f === 'player') {
    X.strokeStyle = 'rgba(0,0,0,.2)'; X.lineWidth = 3; X.beginPath(); X.arc(cx, P.y + P.h * .58, P.w * .32, 0, 7); X.stroke();
    X.fillStyle = 'rgba(255,255,255,.25)'; X.beginPath(); X.arc(cx, P.y + P.h * .58, P.w * .06, 0, 7); X.fill();
    X.fillStyle = 'rgba(0,0,0,.4)'; X.font = '800 11px Nunito'; X.textAlign = 'center'; X.fillText('ANTI-SKIP', cx, P.y + P.h * .86);
  }
  drawShellDirt(ph, P, 'front');
}
