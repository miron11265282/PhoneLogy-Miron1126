// ===== CUSTOMER PORTRAITS (procedural, flat & cozy) =====
function drawPortrait(g, ch, mood, talking, t) {
  const W = 760, H = 500; g.clearRect(0, 0, W, H);
  // background: shop entrance with warm window light
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#f3d9b5'); bg.addColorStop(1, '#d9a77a'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.fillStyle = '#c98d5e'; g.fillRect(0, H * .72, W, H * .28);
  drawWindowSky(g, 40, 40, 220, 260, t); drawWindowSky(g, 500, 40, 220, 260, t + 333);
  g.strokeStyle = '#8a5a36'; g.lineWidth = 10; g.strokeRect(40, 40, 220, 260); g.strokeRect(500, 40, 220, 260); g.beginPath(); g.moveTo(150, 40); g.lineTo(150, 300); g.moveTo(40, 170); g.lineTo(260, 170); g.moveTo(610, 40); g.lineTo(610, 300); g.moveTo(500, 170); g.lineTo(720, 170); g.stroke();
  for (let i = 0; i < 7; i++) { g.fillStyle = `rgba(255,236,190,${.15 + .1 * Math.sin(t / 900 + i)})`; g.beginPath(); g.arc(90 + i * 100, 70 + (i % 3) * 30, 18 + i % 3 * 6, 0, 7); g.fill(); }
  if (!ch) return;
  const L0 = ch.look, kid = L0.kid ? .82 : 1;
  const cx = W / 2, by = H + 10;
  const bob = Math.sin(t / 600) * 3;
  g.save(); g.translate(cx, by + bob); g.scale(kid, kid); g.translate(-cx, -by);
  // body
  g.fillStyle = L0.top; g.beginPath(); g.moveTo(cx - 190, H + 20); g.quadraticCurveTo(cx - 180, 330, cx - 80, 315); g.lineTo(cx + 80, 315); g.quadraticCurveTo(cx + 180, 330, cx + 190, H + 20); g.fill();
  g.fillStyle = 'rgba(0,0,0,.12)'; g.beginPath(); g.moveTo(cx - 60, 318); g.quadraticCurveTo(cx, 360, cx + 60, 318); g.fill();
  if (L0.tie) { g.fillStyle = '#f4f4f4'; g.beginPath(); g.moveTo(cx - 38, 316); g.lineTo(cx, 370); g.lineTo(cx + 38, 316); g.fill(); g.fillStyle = L0.tie; g.beginPath(); g.moveTo(cx - 10, 330); g.lineTo(cx + 10, 330); g.lineTo(cx + 16, 430); g.lineTo(cx, 450); g.lineTo(cx - 16, 430); g.fill(); }
  if (L0.scarf) { g.fillStyle = L0.scarf; g.beginPath(); g.ellipse(cx, 322, 92, 26, 0, 0, 7); g.fill(); }
  if (L0.bow) { g.fillStyle = '#c0392b'; g.beginPath(); g.moveTo(cx, 326); g.lineTo(cx - 26, 312); g.lineTo(cx - 26, 340); g.closePath(); g.moveTo(cx, 326); g.lineTo(cx + 26, 312); g.lineTo(cx + 26, 340); g.fill(); }
  // neck
  g.fillStyle = shadeC(L0.skin, -.08); g.fillRect(cx - 28, 260, 56, 62);
  g.save(); g.translate(cx, 190); g.scale(L0.fw || 1, L0.fh || 1); g.translate(-cx, -190);
  // hair back
  const hc = L0.hc;
  g.fillStyle = hc;
  if (L0.hair === 'long') { g.beginPath(); g.ellipse(cx, 230, 120, 150, 0, 0, 7); g.fill(); }
  if (L0.hair === 'twin') { g.beginPath(); g.ellipse(cx - 118, 230, 34, 70, .2, 0, 7); g.ellipse(cx + 118, 230, 34, 70, -.2, 0, 7); g.fill(); }
  if (L0.hair === 'bob') { g.beginPath(); g.ellipse(cx, 190, 118, 120, 0, 0, 7); g.fill(); }
  if (L0.hair === 'curly') for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(cx + Math.cos(i / 12 * 6.28) * 100, 180 + Math.sin(i / 12 * 6.28) * 105, 40, 0, 7); g.fill(); }
  if (L0.hair === 'hood') { g.fillStyle = '#26262e'; g.beginPath(); g.ellipse(cx, 180, 135, 150, 0, 0, 7); g.fill(); g.fillStyle = '#121216'; g.beginPath(); g.ellipse(cx, 190, 108, 122, 0, 0, 7); g.fill(); }
  if (L0.hair === 'dread') for (let i = 0; i < 9; i++) { g.save(); g.translate(cx - 100 + i * 25, 140); g.rotate((i - 4) * .08); g.fillStyle = hc; g.fillRect(-9, 0, 18, 170 - Math.abs(i - 4) * 10); g.restore(); }
  // head
  g.fillStyle = L0.skin; g.beginPath(); g.ellipse(cx, 180, 96, 112, 0, 0, 7); g.fill();
  g.beginPath(); g.ellipse(cx - 96, 190, 16, 24, 0, 0, 7); g.ellipse(cx + 96, 190, 16, 24, 0, 0, 7); g.fill();
  if (L0.ear) { g.fillStyle = '#f2c94c'; g.beginPath(); g.arc(cx - 98, 220, 6, 0, 7); g.arc(cx + 98, 220, 6, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(0,0,0,.06)'; g.beginPath(); g.ellipse(cx + 30, 200, 70, 90, 0, -1.2, 1.6); g.fill();
  // hair front
  g.fillStyle = hc;
  const hs = L0.hair;
  if (hs === 'short' || hs === 'slick') { g.beginPath(); g.ellipse(cx, 110, 98, 56, 0, Math.PI, 0); g.fill(); if (hs === 'slick') { g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 4; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(cx + 20, 140, 70 + i * 8, 3.6, 4.6); g.stroke(); } } }
  if (hs === 'messy') for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(cx - 100 + i * 25, 120); g.lineTo(cx - 90 + i * 25, 52 + (i % 2) * 18); g.lineTo(cx - 70 + i * 25, 120); g.fill(); g.beginPath(); g.ellipse(cx, 105, 98, 46, 0, Math.PI, 0); g.fill(); }
  if (hs === 'long' || hs === 'bob' || hs === 'twin' || hs === 'pony') { g.beginPath(); g.ellipse(cx, 100, 100, 54, 0, Math.PI, 0); g.fill(); g.beginPath(); g.moveTo(cx - 98, 110); g.quadraticCurveTo(cx - 40, 150, cx + 10, 92); g.quadraticCurveTo(cx + 60, 140, cx + 98, 110); g.lineTo(cx + 98, 92); g.lineTo(cx - 98, 92); g.fill(); }
  if (hs === 'pony') { g.beginPath(); g.ellipse(cx + 110, 120, 30, 60, .6, 0, 7); g.fill(); }
  if (hs === 'bun') { g.beginPath(); g.arc(cx, 58, 40, 0, 7); g.fill(); g.beginPath(); g.ellipse(cx, 104, 96, 48, 0, Math.PI, 0); g.fill(); }
  if (hs === 'curly') { for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(cx - 80 + i * 27, 92 + (i % 2) * 8, 30, 0, 7); g.fill(); } }
  if (hs === 'wild') { for (let i = 0; i < 10; i++) { g.beginPath(); g.arc(cx + Math.cos(i / 10 * 3.14 + 3.14) * 104, 120 + Math.sin(i / 10 * 3.14 + 3.14) * 80, 30, 0, 7); g.fill(); } g.beginPath(); g.arc(cx - 108, 170, 28, 0, 7); g.arc(cx + 108, 170, 28, 0, 7); g.fill(); }
  if (hs === 'bald') { g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.ellipse(cx - 30, 100, 30, 14, -.3, 0, 7); g.fill(); g.fillStyle = hc; g.beginPath(); g.ellipse(cx - 92, 160, 14, 30, 0, 0, 7); g.ellipse(cx + 92, 160, 14, 30, 0, 0, 7); g.fill(); }
  if (hs === 'dread') { g.beginPath(); g.ellipse(cx, 100, 100, 50, 0, Math.PI, 0); g.fill(); }
  if (L0.cap) { g.fillStyle = L0.cap === 1 ? '#555' : L0.cap; g.beginPath(); g.ellipse(cx, 98, 102, 50, 0, Math.PI, 0); g.fill(); g.fillRect(cx - 102, 92, 204, 14); g.beginPath(); g.ellipse(cx + 60, 104, 80, 14, 0, 0, 7); g.fill(); }
  // eyes
  const blink = (t % 4200) < 140;
  const ey = 186, ex = 38;
  for (const s of [-1, 1]) {
    if (blink) { g.strokeStyle = '#2b2018'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx + s * ex - 12, ey); g.lineTo(cx + s * ex + 12, ey); g.stroke(); }
    else if (L0.eye === 'happy' && !talking) { g.strokeStyle = '#2b2018'; g.lineWidth = 4; g.beginPath(); g.arc(cx + s * ex, ey + 6, 12, 3.5, 5.9); g.stroke(); }
    else { const ew = L0.eye === 'big' ? 17 : L0.eye === 'narrow' ? 15 : 14, eh = L0.eye === 'big' ? 19 : L0.eye === 'narrow' ? 9 : 16, pr = L0.eye === 'big' ? 11 : L0.eye === 'narrow' ? 7 : 9;
      g.fillStyle = '#fff'; g.beginPath(); g.ellipse(cx + s * ex, ey, ew, eh, 0, 0, 7); g.fill(); g.fillStyle = L0.eyeC || '#3b2a1e'; g.beginPath(); g.arc(cx + s * ex + 2, ey + 2, pr, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(cx + s * ex + 5, ey - 2, 3, 0, 7); g.fill();
      if (L0.eye === 'sleepy') { g.fillStyle = L0.skin; g.fillRect(cx + s * ex - 18, ey - 20, 36, 18); g.strokeStyle = '#2b2018'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx + s * ex - 15, ey - 2); g.lineTo(cx + s * ex + 15, ey - 2); g.stroke(); } }
    if (L0.wrink) { g.strokeStyle = shadeC(L0.skin, -.22); g.lineWidth = 2; for (let k = 0; k < 2; k++) { g.beginPath(); g.moveTo(cx + s * (ex + 24), ey - 4 + k * 8); g.lineTo(cx + s * (ex + 34), ey - 8 + k * 10); g.stroke(); } }
    g.strokeStyle = shadeC(hc === '#d9d9d9' ? '#888' : hc, -.2); g.lineWidth = L0.brow || 6; g.lineCap = 'round'; g.beginPath();
    const tilt = mood === 'sad' ? s * -6 : mood === 'angry' ? s * 8 : 0;
    g.moveTo(cx + s * ex - 16, ey - 28 + tilt); g.lineTo(cx + s * ex + 16, ey - 28 - tilt); g.stroke();
  }
  if (L0.mask) { g.fillStyle = '#1c1c22'; g.beginPath(); g.moveTo(cx - 92, 210); g.quadraticCurveTo(cx, 200, cx + 92, 210); g.lineTo(cx + 80, 270); g.quadraticCurveTo(cx, 300, cx - 80, 270); g.fill(); }
  // nose & mouth
  if (!L0.mask) {
    g.strokeStyle = shadeC(L0.skin, -.25); g.lineWidth = 4; g.beginPath();
    if (L0.nose === 'button') { g.fillStyle = shadeC(L0.skin, -.12); g.beginPath(); g.ellipse(cx, 222, 11, 8, 0, 0, 7); g.fill(); }
    else if (L0.nose === 'big') { g.moveTo(cx + 2, 196); g.quadraticCurveTo(cx + 22, 230, cx - 10, 234); g.stroke(); }
    else if (L0.nose === 'small') { g.moveTo(cx - 4, 222); g.quadraticCurveTo(cx, 228, cx + 4, 222); g.stroke(); }
    else { g.moveTo(cx + 2, 200); g.quadraticCurveTo(cx + 12, 224, cx - 4, 228); g.stroke(); }
    if (L0.blush !== 0) { g.fillStyle = 'rgba(230,120,120,.25)'; g.beginPath(); g.arc(cx - 58, 224, 16, 0, 7); g.arc(cx + 58, 224, 16, 0, 7); g.fill(); }
    if (L0.freck) { g.fillStyle = shadeC(L0.skin, -.3); for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(cx - 64 + (k % 4) * 9 + (k > 3 ? 70 : 0), 212 + (k % 2) * 7, 2, 0, 7); g.fill(); } }
    if (L0.wrink) { g.strokeStyle = shadeC(L0.skin, -.18); g.lineWidth = 2; for (let k = 0; k < 2; k++) { g.beginPath(); g.moveTo(cx - 40, 128 + k * 10); g.quadraticCurveTo(cx, 122 + k * 10, cx + 40, 128 + k * 10); g.stroke(); } }
    if (L0.mus) { g.fillStyle = L0.mus; g.beginPath(); g.ellipse(cx, 240, 34, 9, 0, 0, 7); g.fill(); }
    const open = talking ? Math.abs(Math.sin(t / 90)) * 14 + 2 : 0;
    g.fillStyle = '#7a3030'; g.strokeStyle = L0.lip || '#5a2020'; g.lineWidth = L0.lip ? 6 : 4; const mw = L0.mouthW || 1;
    if (open > 2) { g.beginPath(); g.ellipse(cx, 252, 18, open / 1.4, 0, 0, 7); g.fill(); }
    else { g.beginPath(); if (mood === 'sad') g.arc(cx, 270, 20, 3.6, 5.8); else if (mood === 'angry') { g.moveTo(cx - 16, 256); g.lineTo(cx + 16, 256); } else g.ellipse(cx, 240, 22 * mw, 22, 0, .45, 2.7); g.stroke(); }
    if (L0.beard) { g.fillStyle = L0.beard; g.beginPath(); g.moveTo(cx - 90, 200); g.quadraticCurveTo(cx - 80, 300, cx, 306); g.quadraticCurveTo(cx + 80, 300, cx + 90, 200); g.quadraticCurveTo(cx + 60, 262, cx + 26, 262); g.quadraticCurveTo(cx, 248, cx - 26, 262); g.quadraticCurveTo(cx - 60, 262, cx - 90, 200); g.fill(); }
  }
  if (L0.glasses) { g.strokeStyle = '#3b2a1e'; g.lineWidth = 5; g.beginPath(); g.arc(cx - ex, ey, 24, 0, 7); g.moveTo(cx + ex + 24, ey); g.arc(cx + ex, ey, 24, 0, 7); g.moveTo(cx - 14, ey); g.lineTo(cx + 14, ey); g.stroke(); g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.arc(cx - ex, ey, 22, 0, 7); g.arc(cx + ex, ey, 22, 0, 7); g.fill(); }
  if (L0.phones) { g.strokeStyle = '#2b2b30'; g.lineWidth = 14; g.beginPath(); g.ellipse(cx, 290, 110, 40, 0, .2, 2.94); g.stroke(); }
  g.restore();
  g.restore();
}
function shadeC(hex, f) { return shade(hex, f); }
