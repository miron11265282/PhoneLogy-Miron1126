// ===== CUSTOMER PORTRAITS v2: shaped heads, almond eyes, shaded hair =====
function shadeC(hex, f) { return shade(hex, f); }
function drawPortrait(g, ch, mood, talking, t) {
  const W = 760, H = 500; g.clearRect(0, 0, W, H);
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#f3d9b5'); bg.addColorStop(1, '#d9a77a'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.fillStyle = '#c98d5e'; g.fillRect(0, H * .72, W, H * .28);
  drawWindowSky(g, 40, 40, 220, 260, t); drawWindowSky(g, 500, 40, 220, 260, t + 333);
  g.strokeStyle = '#8a5a36'; g.lineWidth = 10; g.strokeRect(40, 40, 220, 260); g.strokeRect(500, 40, 220, 260); g.beginPath(); g.moveTo(150, 40); g.lineTo(150, 300); g.moveTo(40, 170); g.lineTo(260, 170); g.moveTo(610, 40); g.lineTo(610, 300); g.moveTo(500, 170); g.lineTo(720, 170); g.stroke();
  for (let i = 0; i < 7; i++) { g.fillStyle = `rgba(255,236,190,${.15 + .1 * Math.sin(t / 900 + i)})`; g.beginPath(); g.arc(90 + i * 100, 70 + (i % 3) * 30, 18 + i % 3 * 6, 0, 7); g.fill(); }
  if (!ch) return;
  const L0 = ch.look, fem = !ch.male, kid = L0.kid ? .82 : 1, cx = W / 2, by = H + 10, bob = Math.sin(t / 600) * 3;
  const hid = [...String(ch.id)].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 3) >>> 0, hv = k => (hid >>> k) % 997;
  const NAT12 = ['#2b2018', '#4a3020', '#7a4a28', '#b07a3c', '#d8b25a', '#3a2418', '#5c3a22', '#1d1d20', '#9a3a2a', '#e7834a'];
  let hc = L0.hc; if (!L0.wrink && ['#d65a8c', '#5aa0d6', '#6b4bd6', '#c9c9c9', '#f2f2f2', '#9a9a9a'].includes(hc) && (hv(3) % 5 || ['curly', 'wild'].includes(L0.hair))) hc = NAT12[hv(5) % NAT12.length];
  let hs = L0.hair; if (L0.hair12) hs = L0.hair12;
  else if ((hs === 'curly' && (L0.wrink ? 1 : hv(7) % 5)) || (hs === 'wild' && hv(7) % 4) || (hs === 'hood' && hv(7) % 3)) hs = L0.wrink ? (fem ? ['perm', 'bun', 'bob', 'perm'][hv(2) % 4] : ['short', 'sidepart', 'buzz'][hv(2) % 3]) : (fem ? ['wavy', 'pixie', 'bangs', 'braid', 'afro', 'topknot'] : ['buzz', 'sidepart', 'quiff', 'undercut', 'afro', 'curly'])[hv(4) % 6];
  else if (!L0.kid && hv(9) % 4 === 0) hs = fem ? ({ long: 'wavy', bob: 'bangs', pony: 'braid', bun: 'topknot', twin: 'pixie' }[hs] || hs) : ({ short: 'sidepart', messy: 'quiff', slick: 'undercut' }[hs] || hs);
  const shape = L0.wrink && !fem ? hv(6) % 3 : hv(6) % 5; // 0 oval 1 round 2 square 3 long 4 heart
  const HS = [[98, 46, 306, 284], [102, 60, 298, 280], [100, 70, 298, 272], [92, 42, 318, 290], [100, 34, 310, 286]][shape], CW = HS[0];
  const skin = L0.skin, dk = shadeC(skin, -.16), dk2 = shadeC(skin, -.3);
  g.save(); g.translate(cx, by + bob); g.scale(kid, kid); g.translate(-cx, -by);
  // ---- body ----
  const top = L0.top, bodyG = g.createLinearGradient(cx - 200, 0, cx + 200, 0); bodyG.addColorStop(0, shadeC(top, -.12)); bodyG.addColorStop(.45, top); bodyG.addColorStop(1, shadeC(top, -.22));
  g.fillStyle = bodyG; g.beginPath(); g.moveTo(cx - 200, H + 20); g.bezierCurveTo(cx - 200, 360, cx - 160, 322, cx - 70, 312); g.lineTo(cx + 70, 312); g.bezierCurveTo(cx + 160, 322, cx + 200, 360, cx + 200, H + 20); g.fill();
  g.strokeStyle = shadeC(top, -.25); g.lineWidth = 3; g.beginPath(); g.moveTo(cx - 130, 420); g.quadraticCurveTo(cx - 120, 380, cx - 100, 350); g.moveTo(cx + 130, 420); g.quadraticCurveTo(cx + 120, 380, cx + 100, 350); g.stroke();
  // neck
  const nG = g.createLinearGradient(0, 250, 0, 330); nG.addColorStop(0, dk2); nG.addColorStop(.35, dk); nG.addColorStop(1, skin);
  g.fillStyle = nG; g.beginPath(); g.moveTo(cx - 30, 250); g.lineTo(cx - 34, 318); g.quadraticCurveTo(cx, 336, cx + 34, 318); g.lineTo(cx + 30, 250); g.fill();
  // neckline
  if (hs === 'hood') { g.fillStyle = shadeC(top, -.1); g.beginPath(); g.ellipse(cx, 322, 70, 20, 0, 0, 7); g.fill(); g.strokeStyle = '#ddd'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx - 20, 330); g.lineTo(cx - 24, 390); g.moveTo(cx + 20, 330); g.lineTo(cx + 24, 390); g.stroke(); }
  else if (fem) { g.fillStyle = skin; g.beginPath(); g.moveTo(cx - 52, 314); g.quadraticCurveTo(cx, 372, cx + 52, 314); g.fill(); }
  else { g.fillStyle = shadeC(top, -.18); g.beginPath(); g.moveTo(cx - 46, 312); g.lineTo(cx, 352); g.lineTo(cx + 46, 312); g.lineTo(cx + 36, 312); g.lineTo(cx, 338); g.lineTo(cx - 36, 312); g.fill(); g.fillStyle = skin; g.beginPath(); g.moveTo(cx - 36, 312); g.lineTo(cx, 338); g.lineTo(cx + 36, 312); g.fill(); }
  if (L0.tie) { g.fillStyle = '#f4f4f4'; g.beginPath(); g.moveTo(cx - 40, 312); g.lineTo(cx, 362); g.lineTo(cx + 40, 312); g.fill(); g.fillStyle = L0.tie; g.beginPath(); g.moveTo(cx - 10, 334); g.lineTo(cx + 10, 334); g.lineTo(cx + 16, 430); g.lineTo(cx, 452); g.lineTo(cx - 16, 430); g.fill(); }
  if (L0.scarf) { const sG = g.createLinearGradient(0, 300, 0, 345); sG.addColorStop(0, shadeC(L0.scarf, .1)); sG.addColorStop(1, shadeC(L0.scarf, -.2)); g.fillStyle = sG; g.beginPath(); g.ellipse(cx, 324, 96, 26, 0, 0, 7); g.fill(); g.fillRect(cx + 30, 330, 30, 80); }
  if (L0.bow) { g.fillStyle = '#c0392b'; g.beginPath(); g.moveTo(cx, 326); g.lineTo(cx - 26, 312); g.lineTo(cx - 26, 340); g.closePath(); g.moveTo(cx, 326); g.lineTo(cx + 26, 312); g.lineTo(cx + 26, 340); g.fill(); }
  // ---- clothes (derived from id, so saves stay the same) ----
  const cloth = ch.cloth || (L0.kid ? ['tee', 'hoodie', 'sweater'][hid % 3] : (fem ? ['tee', 'sweater', 'dress', 'jacket', 'shirt', 'hoodie'] : ['tee', 'shirt', 'jacket', 'sweater', 'hoodie', 'suit'])[hid % 6]);
  const bodyPath = () => { g.beginPath(); g.moveTo(cx - 200, H + 20); g.bezierCurveTo(cx - 200, 360, cx - 160, 322, cx - 70, 312); g.lineTo(cx + 70, 312); g.bezierCurveTo(cx + 160, 322, cx + 200, 360, cx + 200, H + 20); g.closePath(); };
  g.save(); bodyPath(); g.clip();
  if (cloth === 'sweater') { g.fillStyle = shadeC(top, .18); for (let y = 360; y < H + 20; y += 34) g.fillRect(cx - 220, y, 440, 10); g.fillStyle = shadeC(top, -.2); g.fillRect(cx - 220, H - 30, 440, 4); }
  if (cloth === 'shirt') { g.fillStyle = shadeC(top, .25); g.beginPath(); g.moveTo(cx - 44, 310); g.lineTo(cx - 6, 352); g.lineTo(cx - 30, 362); g.closePath(); g.moveTo(cx + 44, 310); g.lineTo(cx + 6, 352); g.lineTo(cx + 30, 362); g.closePath(); g.fill(); g.fillStyle = shadeC(top, -.3); for (let y = 370; y < H; y += 32) { g.beginPath(); g.arc(cx, y, 4, 0, 7); g.fill(); } g.strokeStyle = shadeC(top, -.15); g.lineWidth = 2; g.beginPath(); g.moveTo(cx, 352); g.lineTo(cx, H + 20); g.stroke(); }
  if (cloth === 'jacket' || cloth === 'suit') { g.fillStyle = cloth === 'suit' ? '#f2f2f2' : shadeC(top, .45); g.beginPath(); g.moveTo(cx - 50, 312); g.lineTo(cx, 400); g.lineTo(cx + 50, 312); g.fill(); g.fillStyle = shadeC(top, -.22); g.beginPath(); g.moveTo(cx - 50, 312); g.lineTo(cx - 6, 420); g.lineTo(cx - 40, 440); g.lineTo(cx - 90, 330); g.closePath(); g.moveTo(cx + 50, 312); g.lineTo(cx + 6, 420); g.lineTo(cx + 40, 440); g.lineTo(cx + 90, 330); g.closePath(); g.fill(); g.fillStyle = shadeC(top, -.35); g.beginPath(); g.arc(cx - 8, 460, 5, 0, 7); g.fill(); if (cloth === 'suit') { g.fillStyle = L0.tie || '#8b1e2d'; g.beginPath(); g.moveTo(cx - 9, 330); g.lineTo(cx + 9, 330); g.lineTo(cx + 14, 400); g.lineTo(cx, 414); g.lineTo(cx - 14, 400); g.fill(); } }
  if (cloth === 'hoodie') { g.fillStyle = shadeC(top, -.12); g.beginPath(); g.ellipse(cx, 318, 110, 30, 0, 0, 7); g.fill(); g.strokeStyle = '#eee'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - 22, 336); g.lineTo(cx - 26, 400); g.moveTo(cx + 22, 336); g.lineTo(cx + 26, 400); g.stroke(); g.fillStyle = shadeC(top, -.1); g.fillRect(cx - 70, 440, 140, 60); }
  if (cloth === 'dress') { g.fillStyle = skin; g.beginPath(); g.moveTo(cx - 120, 330); g.quadraticCurveTo(cx, 420, cx + 120, 330); g.lineTo(cx + 70, 312); g.lineTo(cx - 70, 312); g.fill(); g.fillStyle = shadeC(top, -.1); g.fillRect(cx - 108, 312, 16, 40); g.fillRect(cx + 92, 312, 16, 40); }
  if (cloth === 'tee') { g.strokeStyle = shadeC(top, -.2); g.lineWidth = 6; g.beginPath(); g.ellipse(cx, 316, 52, 18, 0, .1, Math.PI - .1); g.stroke(); }
  if (ch.star) { for (let k = 0; k < 40; k++) { const sx = cx - 190 + ((hid * (k + 3)) % 380), sy = 330 + ((hid >> 3) * (k + 7)) % 170, a = .4 + .6 * Math.abs(Math.sin(t / 300 + k)); g.fillStyle = `rgba(255,240,180,${a})`; g.beginPath(); g.arc(sx, sy, 2.2, 0, 7); g.fill(); } }
  g.restore();
  g.save(); g.translate(cx, 290); g.rotate(Math.sin(t / 1900) * .025 + (mood === 'sad' ? .04 : 0)); g.translate(-cx, -290);
  g.save(); g.translate(cx, 190); g.scale(L0.fw || 1, L0.fh || 1); g.translate(-cx, -190);
  // ---- helpers ----
  const hairFill = (y0, y1) => { const G = g.createLinearGradient(0, y0, 0, y1); G.addColorStop(0, shadeC(hc, .16)); G.addColorStop(.5, hc); G.addColorStop(1, shadeC(hc, -.22)); return G; };
  const strands = (pathFn, n, y0, y1) => { g.save(); pathFn(); g.clip(); g.strokeStyle = shadeC(hc, .22); g.globalAlpha = .18; g.lineWidth = 2;
    for (let i = 0; i < n; i++) { const x = cx - 110 + i * (220 / n); g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + 18, (y0 + y1) / 2, x + 6, y1); g.stroke(); }
    g.strokeStyle = shadeC(hc, -.3); g.globalAlpha = .15; for (let i = 0; i < n; i++) { const x = cx - 100 + i * (220 / n); g.beginPath(); g.moveTo(x, y0 + 10); g.quadraticCurveTo(x + 14, (y0 + y1) / 2, x + 2, y1); g.stroke(); } g.restore(); };
  const headPath = () => { const [cw, jw, chin, jy] = HS; g.beginPath(); g.moveTo(cx, 66); g.bezierCurveTo(cx + 62, 66, cx + cw + 2, 108, cx + cw, 172); if (shape === 2) { g.bezierCurveTo(cx + cw - 1, 230, cx + cw - 6, 262, cx + jw, jy); g.quadraticCurveTo(cx + jw - 20, chin, cx, chin); g.quadraticCurveTo(cx - jw + 20, chin, cx - jw, jy); g.bezierCurveTo(cx - cw + 6, 262, cx - cw + 1, 230, cx - cw, 172); } else { g.bezierCurveTo(cx + cw - 2, 228, cx + jw + 34, 262, cx + jw, jy); g.quadraticCurveTo(cx, chin, cx - jw, jy); g.bezierCurveTo(cx - jw - 34, 262, cx - cw + 2, 228, cx - cw, 172); } g.bezierCurveTo(cx - cw - 2, 108, cx - 62, 66, cx, 66); g.closePath(); };
  const curls = (pts, r, col) => { for (const [x, y, k] of pts) { const rr = r * (k || 1); const G = g.createRadialGradient(x - rr * .3, y - rr * .35, rr * .1, x, y, rr); G.addColorStop(0, shadeC(col, .22)); G.addColorStop(1, shadeC(col, -.18)); g.fillStyle = G; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); } };
  // ---- hair back ----
  if (hs === 'long') { const p = () => { g.beginPath(); g.moveTo(cx - 100, 140); g.bezierCurveTo(cx - 140, 230, cx - 120, 330, cx - 150, 420); g.quadraticCurveTo(cx - 70, 440, cx - 50, 400); g.lineTo(cx + 50, 400); g.quadraticCurveTo(cx + 70, 440, cx + 150, 420); g.bezierCurveTo(cx + 120, 330, cx + 140, 230, cx + 100, 140); g.closePath(); }; g.fillStyle = hairFill(120, 430); p(); g.fill(); strands(p, 8, 140, 430); }
  if (hs === 'bob') { const p = () => { g.beginPath(); g.moveTo(cx - 104, 130); g.bezierCurveTo(cx - 128, 200, cx - 122, 260, cx - 108, 290); g.quadraticCurveTo(cx - 80, 300, cx - 60, 286); g.lineTo(cx + 60, 286); g.quadraticCurveTo(cx + 80, 300, cx + 108, 290); g.bezierCurveTo(cx + 122, 260, cx + 128, 200, cx + 104, 130); g.closePath(); }; g.fillStyle = hairFill(110, 300); p(); g.fill(); strands(p, 10, 130, 300); }
  if (hs === 'twin') for (const s of [-1, 1]) { const p = () => { g.beginPath(); g.moveTo(cx + s * 96, 150); g.bezierCurveTo(cx + s * 150, 180, cx + s * 150, 300, cx + s * 120, 350); g.bezierCurveTo(cx + s * 100, 300, cx + s * 110, 220, cx + s * 86, 190); g.closePath(); }; g.fillStyle = hairFill(150, 350); p(); g.fill(); strands(p, 6, 150, 350); g.fillStyle = '#e76f51'; g.beginPath(); g.arc(cx + s * 104, 160, 9, 0, 7); g.fill(); }
  if (hs === 'pony') { const p = () => { g.beginPath(); g.moveTo(cx + 60, 90); g.bezierCurveTo(cx + 170, 80, cx + 170, 220, cx + 140, 300); g.bezierCurveTo(cx + 130, 230, cx + 120, 150, cx + 70, 120); g.closePath(); }; g.fillStyle = hairFill(80, 300); p(); g.fill(); strands(p, 5, 90, 300); }
  if (hs === 'curly') { const pts = []; for (let i = 0; i < 16; i++) { const a = Math.PI * .95 + i / 15 * Math.PI * 1.1; pts.push([cx + Math.cos(a) * 112, 175 + Math.sin(a) * 118, 1 + (i % 3) * .12]); } for (let i = 0; i < 6; i++) pts.push([cx + (i < 3 ? -1 : 1) * (108 + (i % 3) * 6), 200 + (i % 3) * 30, .9]); curls(pts, 34, hc); }
  if (hs === 'wild') { const pts = []; for (let i = 0; i < 18; i++) { const a = Math.PI * .8 + i / 17 * Math.PI * 1.4; pts.push([cx + Math.cos(a) * 124, 165 + Math.sin(a) * 122, 1 + (i % 2) * .2]); } for (const s of [-1, 1]) for (let k = 0; k < 3; k++) pts.push([cx + s * (118 + k * 4), 205 + k * 26, .95 - k * .1]); curls(pts, 38, hc); }
  if (hs === 'dread') for (let i = 0; i < 11; i++) { const x = cx - 112 + i * 22.4, len = 190 - Math.abs(i - 5) * 12; g.save(); g.translate(x, 130); g.rotate((i - 5) * .05); const G = g.createLinearGradient(-8, 0, 8, 0); G.addColorStop(0, shadeC(hc, -.2)); G.addColorStop(.5, shadeC(hc, .12)); G.addColorStop(1, shadeC(hc, -.25)); g.fillStyle = G; g.beginPath(); g.roundRect ? g.roundRect(-9, 0, 18, len, 9) : g.rect(-9, 0, 18, len); g.fill(); g.strokeStyle = shadeC(hc, -.35); g.lineWidth = 1.5; for (let y = 14; y < len; y += 14) { g.beginPath(); g.moveTo(-8, y); g.lineTo(8, y + 4); g.stroke(); } g.restore(); }
  if (hs === 'hood') { const G = g.createRadialGradient(cx, 150, 40, cx, 180, 170); G.addColorStop(0, '#3a3a46'); G.addColorStop(1, '#1d1d24'); g.fillStyle = G; g.beginPath(); g.ellipse(cx, 175, 138, 156, 0, 0, 7); g.fill(); g.fillStyle = '#0f0f14'; g.beginPath(); g.ellipse(cx, 186, 112, 128, 0, 0, 7); g.fill(); }
  if (hs === 'afro') { const G = g.createRadialGradient(cx - 30, 120, 20, cx, 160, 160); G.addColorStop(0, shadeC(hc, .2)); G.addColorStop(1, shadeC(hc, -.2)); g.fillStyle = G; g.beginPath(); g.ellipse(cx, 160, 150, 138, 0, 0, 7); g.fill(); g.fillStyle = shadeC(hc, .28); g.globalAlpha = .35; for (let k = 0; k < 90; k++) { const a = k * 2.39, r = 40 + (k * 37 % 105); g.beginPath(); g.arc(cx + Math.cos(a) * r, 160 + Math.sin(a) * r * .9, 3, 0, 7); g.fill(); } g.globalAlpha = 1; g.fillStyle = G; for (let i = 0; i < 48; i++) { const a = i / 48 * 6.283, rr = 14 + (i * 7 % 5); g.beginPath(); g.arc(cx + Math.cos(a) * 142, 160 + Math.sin(a) * 130, rr, 0, 7); g.fill(); } }
  if (hs === 'wavy') { const p = () => { g.beginPath(); g.moveTo(cx - 100, 130); for (let k = 0; k <= 8; k++) g.quadraticCurveTo(cx - 128 - (k % 2) * 22, 150 + k * 32, cx - 112 - (k % 2 ? 0 : 14), 166 + k * 32); g.lineTo(cx + 112, 422); for (let k = 8; k >= 0; k--) g.quadraticCurveTo(cx + 128 + (k % 2) * 22, 150 + k * 32, cx + 100 + (k % 2 ? 0 : 14), 134 + k * 32); g.closePath(); }; g.fillStyle = hairFill(120, 420); p(); g.fill(); strands(p, 12, 130, 420); }
  if (hs === 'bangs' || hs === 'pixie') { const bl = hs === 'pixie' ? 220 : 286; const p = () => { g.beginPath(); g.moveTo(cx - 106, 130); g.quadraticCurveTo(cx - 122, 220, cx - 104, bl); g.lineTo(cx + 104, bl); g.quadraticCurveTo(cx + 122, 220, cx + 106, 130); g.closePath(); }; g.fillStyle = hairFill(120, bl); p(); g.fill(); }
  if (hs === 'perm') { const pts = []; for (let i = 0; i < 20; i++) { const a = Math.PI * .9 + i / 19 * Math.PI * 1.2; pts.push([cx + Math.cos(a) * 104, 168 + Math.sin(a) * 108, .9 + (i % 3) * .1]); } curls(pts, 17, hc); }
  if (hs === 'braid') { const p = () => { g.beginPath(); g.moveTo(cx - 104, 140); g.quadraticCurveTo(cx - 116, 210, cx - 100, 250); g.lineTo(cx + 100, 250); g.quadraticCurveTo(cx + 116, 210, cx + 104, 140); g.closePath(); }; g.fillStyle = hairFill(120, 250); p(); g.fill(); }
  // ---- ears ----
  for (const s of [-1, 1]) { g.fillStyle = skin; g.beginPath(); g.ellipse(cx + s * (CW - 2), 192, 15, 25, s * .15, 0, 7); g.fill(); g.strokeStyle = dk; g.lineWidth = 3; g.beginPath(); g.arc(cx + s * CW, 192, 9, s > 0 ? -1.2 : 1.9, s > 0 ? 1.2 : 4.3); g.stroke(); }
  if (L0.ear) { g.fillStyle = '#f2c94c'; g.beginPath(); g.arc(cx - 98, 222, 6, 0, 7); g.arc(cx + 98, 222, 6, 0, 7); g.fill(); }
  // ---- head ----
  g.fillStyle = skin; headPath(); g.fill();
  g.save(); headPath(); g.clip();
  const hl = g.createRadialGradient(cx - 30, 140, 10, cx, 180, 150); hl.addColorStop(0, 'rgba(255,240,220,.28)'); hl.addColorStop(.6, 'rgba(255,240,220,0)'); hl.addColorStop(1, 'rgba(60,30,20,.18)'); g.fillStyle = hl; g.fillRect(cx - 120, 50, 240, 270);
  { const SG = g.createLinearGradient(cx + 20, 0, cx + 110, 0); SG.addColorStop(0, 'rgba(70,35,20,0)'); SG.addColorStop(1, 'rgba(70,35,20,.14)'); g.fillStyle = SG; g.fillRect(cx + 20, 60, 100, 260); }
  g.restore();
  // ---- hair front ----
  g.save(); g.shadowColor = 'rgba(40,20,10,.28)'; g.shadowBlur = 14; g.shadowOffsetY = 7;
  const cap = (hairline) => () => { g.beginPath(); g.moveTo(cx - 102, 196); g.bezierCurveTo(cx - 112, 100, cx - 60, 50, cx, 50); g.bezierCurveTo(cx + 60, 50, cx + 112, 100, cx + 102, 196); hairline(); g.closePath(); };
  let P = null;
  if (hs === 'short' || hs === 'dread') P = cap(() => { g.lineTo(cx + 92, 160); g.bezierCurveTo(cx + 86, 120, cx + 50, 108, cx + 10, 108); g.bezierCurveTo(cx - 40, 106, cx - 84, 116, cx - 92, 160); });
  if (hs === 'slick') P = cap(() => { g.lineTo(cx + 92, 150); g.bezierCurveTo(cx + 84, 100, cx + 20, 96, cx - 30, 104); g.bezierCurveTo(cx - 70, 110, cx - 90, 130, cx - 92, 156); });
  if (hs === 'messy') P = cap(() => { g.lineTo(cx + 92, 158); for (let i = 0; i < 7; i++) { const x0 = cx + 80 - i * 27; g.quadraticCurveTo(x0 - 6, 140 + (i % 2) * 6, x0 - 14, 108 + (i % 3) * 8); g.quadraticCurveTo(x0 - 18, 124, x0 - 27, 122 + (i % 2) * 10); } g.lineTo(cx - 92, 160); });
  if (hs === 'long' || hs === 'bob' || hs === 'twin' || hs === 'pony') P = cap(() => { g.lineTo(cx + 100, 232); g.bezierCurveTo(cx + 92, 170, cx + 72, 116, cx + 30, 104); g.bezierCurveTo(cx - 10, 130, cx - 60, 140, cx - 84, 172); g.lineTo(cx - 100, 240); });
  if (hs === 'bun') P = cap(() => { g.lineTo(cx + 94, 168); g.bezierCurveTo(cx + 80, 118, cx + 40, 104, cx, 106); g.bezierCurveTo(cx - 40, 104, cx - 80, 118, cx - 94, 168); });
  if (hs === 'buzz') P = cap(() => { g.lineTo(cx + 94, 150); g.bezierCurveTo(cx + 86, 104, cx + 40, 92, cx, 92); g.bezierCurveTo(cx - 40, 92, cx - 86, 104, cx - 94, 150); });
  if (hs === 'sidepart' || hs === 'quiff') P = cap(() => { g.lineTo(cx + 92, 156); g.bezierCurveTo(cx + 84, 116, cx + 56, 102, cx + 36, 100); g.bezierCurveTo(cx - 10, 122, cx - 70, 118, cx - 92, 160); });
  if (hs === 'undercut' || hs === 'topknot') P = () => { g.beginPath(); g.moveTo(cx - 80, 120); g.bezierCurveTo(cx - 84, 60, cx - 40, 46, cx, 46); g.bezierCurveTo(cx + 40, 46, cx + 84, 60, cx + 80, 120); g.bezierCurveTo(cx + 50, 100, cx - 50, 100, cx - 80, 120); g.closePath(); };
  if (hs === 'afro' || hs === 'perm') P = cap(() => { g.lineTo(cx + 94, 150); g.bezierCurveTo(cx + 80, 112, cx + 40, 104, cx, 104); g.bezierCurveTo(cx - 40, 104, cx - 80, 112, cx - 94, 150); });
  if (hs === 'wavy' || hs === 'braid') P = cap(() => { g.lineTo(cx + 100, 232); g.bezierCurveTo(cx + 92, 170, cx + 72, 116, cx + 4, 104); g.bezierCurveTo(cx - 60, 116, cx - 86, 160, cx - 100, 236); });
  if (hs === 'bangs') P = cap(() => { g.lineTo(cx + 102, 240); g.lineTo(cx + 92, 146); g.quadraticCurveTo(cx, 152, cx - 92, 146); g.lineTo(cx - 102, 240); });
  if (hs === 'pixie') P = cap(() => { g.lineTo(cx + 96, 176); g.bezierCurveTo(cx + 86, 124, cx + 50, 110, cx + 20, 112); g.lineTo(cx - 20, 150); g.lineTo(cx - 34, 122); g.lineTo(cx - 60, 156); g.lineTo(cx - 70, 128); g.quadraticCurveTo(cx - 92, 140, cx - 96, 176); });
  if (hs === 'undercut' || hs === 'topknot') { g.save(); g.shadowColor = 'transparent'; g.fillStyle = shadeC(hc, -.1); g.globalAlpha = .35; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(cx + sd * 86, 150, 16, 46, sd * .2, 0, 7); g.fill(); } g.restore(); }
  if (hs === 'bald') { g.fillStyle = hairFill(140, 220); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 98, 140); g.quadraticCurveTo(cx + s * 108, 180, cx + s * 96, 214); g.quadraticCurveTo(cx + s * 86, 180, cx + s * 88, 140); g.fill(); } g.shadowColor = 'transparent'; g.fillStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.ellipse(cx - 30, 96, 32, 13, -.35, 0, 7); g.fill(); }
  if (hs === 'curly' || hs === 'wild') { g.shadowColor = 'transparent'; const pts = []; const n = hs === 'wild' ? 9 : 8; for (let i = 0; i < n; i++) { const a = Math.PI * 1.06 + i / (n - 1) * Math.PI * .88; pts.push([cx + Math.cos(a) * 92, 150 + Math.sin(a) * 70, 1 + ((i * 7) % 3) * .1]); } curls(pts, hs === 'wild' ? 30 : 26, hc); }
  if (P) { g.fillStyle = hairFill(50, 240); P(); g.fill(); g.shadowColor = 'transparent'; strands(P, 9, 50, 240); if (hs === 'slick') { g.save(); P(); g.clip(); g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 4; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(cx + 40, 160, 80 + i * 10, 3.7, 4.7); g.stroke(); } g.restore(); } }
  if (hs === 'quiff') { const G = hairFill(20, 110); g.fillStyle = G; g.beginPath(); g.moveTo(cx - 70, 104); g.bezierCurveTo(cx - 60, 40, cx - 10, 14, cx + 50, 30); g.bezierCurveTo(cx + 84, 44, cx + 84, 84, cx + 60, 100); g.closePath(); g.fill(); }
  if (hs === 'sidepart') { g.strokeStyle = shadeC(hc, -.35); g.lineWidth = 3; g.beginPath(); g.moveTo(cx + 36, 100); g.quadraticCurveTo(cx + 30, 76, cx + 34, 56); g.stroke(); }
  if (hs === 'topknot') { curls([[cx, 34, 1]], 28, hc); }
  if (hs === 'braid') { g.save(); g.shadowColor = 'rgba(40,20,10,.25)'; g.shadowBlur = 6; for (let k = 0; k < 9; k++) { const x = cx + 92 + k * 5, y = 236 + k * 22; g.fillStyle = hairFill(y - 12, y + 12); g.beginPath(); g.ellipse(x + (k % 2 ? 5 : -5), y, 16 - k * .6, 13, (k % 2 ? .5 : -.5), 0, 7); g.fill(); } g.fillStyle = '#d65a8c'; g.fillRect(cx + 126, 430, 18, 7); g.restore(); }
  if (hs === 'buzz') { g.save(); P(); g.clip(); g.fillStyle = shadeC(hc, .3); g.globalAlpha = .2; for (let k = 0; k < 160; k++) g.fillRect(cx - 100 + (k * 53 % 200), 50 + (k * 29 % 100), 2, 2); g.restore(); }
  if (hs === 'bun') { curls([[cx, 46, 1]], 40, hc); g.strokeStyle = shadeC(hc, -.3); g.lineWidth = 2; g.beginPath(); g.arc(cx, 46, 26, 3.4, 5.8); g.stroke(); }
  if (hs === 'long' || hs === 'bob') { const p = () => { g.beginPath(); g.moveTo(cx - 100, 180); g.quadraticCurveTo(cx - 112, 250, cx - 96, hs === 'bob' ? 286 : 330); g.lineTo(cx - 84, hs === 'bob' ? 270 : 300); g.quadraticCurveTo(cx - 92, 230, cx - 84, 172); g.closePath(); }; g.fillStyle = hairFill(170, 330); p(); g.fill(); }
  g.restore();
  if (L0.cap) { const cc = L0.cap === 1 ? '#555' : L0.cap, G = g.createLinearGradient(0, 40, 0, 120); G.addColorStop(0, shadeC(cc, .2)); G.addColorStop(1, shadeC(cc, -.15)); g.fillStyle = G; g.beginPath(); g.moveTo(cx - 104, 118); g.bezierCurveTo(cx - 104, 50, cx - 50, 40, cx, 40); g.bezierCurveTo(cx + 50, 40, cx + 104, 50, cx + 104, 118); g.closePath(); g.fill(); g.fillStyle = shadeC(cc, -.25); g.beginPath(); g.moveTo(cx - 20, 112); g.quadraticCurveTo(cx + 80, 98, cx + 170, 124); g.quadraticCurveTo(cx + 90, 136, cx - 20, 124); g.fill(); g.strokeStyle = shadeC(cc, -.3); g.lineWidth = 2; g.beginPath(); g.moveTo(cx, 42); g.lineTo(cx, 114); g.stroke(); g.fillStyle = shadeC(cc, -.3); g.beginPath(); g.arc(cx, 42, 5, 0, 7); g.fill(); }
  // ---- eyes ----
  const bt = (t + (hid % 1000)) % 4200, bl = bt < 180 ? 1 - Math.abs(bt - 90) / 90 : 0, blink = bl > .85, ey = 182 + hv(11) % 9, ex = 34 + hv(13) % 9, look = Math.sin(t / 1700) * 2.5;
  const ew = L0.eye === 'big' ? 19 : L0.eye === 'narrow' ? 17 : 16, eh = L0.eye === 'big' ? 15 : L0.eye === 'narrow' ? 8 : 12, pr = L0.eye === 'big' ? 10 : L0.eye === 'narrow' ? 7 : 8.5;
  for (const s of [-1, 1]) {
    const x = cx + s * ex;
    const almond = () => { g.beginPath(); g.moveTo(x - ew, ey + 1); g.quadraticCurveTo(x - ew * .2, ey - eh * 1.45, x + ew, ey - 1); g.quadraticCurveTo(x + ew * .1, ey + eh * 1.15, x - ew, ey + 1); g.closePath(); };
    // socket shade
    g.fillStyle = 'rgba(90,50,40,.08)'; g.beginPath(); g.ellipse(x, ey - 4, ew + 8, eh + 9, 0, 0, 7); g.fill();
    if (blink) { g.strokeStyle = '#2b2018'; g.lineWidth = 3.5; g.beginPath(); g.moveTo(x - ew, ey + 2); g.quadraticCurveTo(x, ey + 7, x + ew, ey + 2); g.stroke(); }
    else if (L0.eye === 'happy' && !talking) { g.strokeStyle = '#2b2018'; g.lineWidth = 4; g.beginPath(); g.moveTo(x - ew, ey + 4); g.quadraticCurveTo(x, ey - 10, x + ew, ey + 4); g.stroke(); }
    else {
      g.fillStyle = '#fbf7f1'; almond(); g.fill();
      g.save(); almond(); g.clip();
      const ix = x + look, iy = ey + 1, IG = g.createRadialGradient(ix, iy, 1, ix, iy, pr); IG.addColorStop(0, shadeC(L0.eyeC || '#3b2a1e', .35)); IG.addColorStop(1, shadeC(L0.eyeC || '#3b2a1e', -.25));
      g.fillStyle = IG; g.beginPath(); g.arc(ix, iy, pr, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = .9; g.beginPath(); for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283; g.moveTo(ix + Math.cos(a) * pr * .5, iy + Math.sin(a) * pr * .5); g.lineTo(ix + Math.cos(a) * pr * .88, iy + Math.sin(a) * pr * .88); } g.stroke();
      g.strokeStyle = 'rgba(15,8,4,.55)'; g.lineWidth = 1.6; g.beginPath(); g.arc(ix, iy, pr - .8, 0, 7); g.stroke();
      g.fillStyle = '#120c08'; g.beginPath(); g.arc(ix, iy, pr * .45, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(ix + pr * .35, iy - pr * .4, pr * .28, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(ix - pr * .38, iy + pr * .36, pr * .13, 0, 7); g.fill();
      g.fillStyle = 'rgba(60,30,20,.18)'; g.fillRect(x - ew, ey - eh * 1.5, ew * 2, eh * .6);
      { const lid = Math.max(bl, L0.eye === 'sleepy' ? .45 : 0), top = ey - eh * 1.6, Hh = eh * 2.8, xin = x - s * ew * 1.2, xout = x + s * ew * 1.2;
        let yin = top + Hh * lid, yout = yin; if (mood === 'angry') { yin = top + Hh * (lid + .42); yout = top + Hh * (lid + .12); } if (mood === 'sad') { yin = top + Hh * (lid + .1); yout = top + Hh * (lid + .38); }
        if (yin > top + 1 || yout > top + 1) { g.fillStyle = shadeC(skin, -.04); g.beginPath(); g.moveTo(xin, top); g.lineTo(xout, top); g.lineTo(xout, yout); g.lineTo(xin, yin); g.closePath(); g.fill(); g.strokeStyle = '#2b2018'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(xin, yin); g.lineTo(xout, yout); g.stroke(); }
        if (mood === 'happy' && !talking) { g.fillStyle = shadeC(skin, -.02); g.beginPath(); g.ellipse(x, ey + eh * 1.25, ew * 1.2, eh * .7, 0, 0, 7); g.fill(); } }
      g.restore();
      g.strokeStyle = '#2b2018'; g.lineWidth = fem ? 3.6 : 2.8; g.lineCap = 'round'; g.beginPath();
      if (L0.eye === 'sleepy') { g.moveTo(x - ew, ey - 1); g.quadraticCurveTo(x, ey - 4, x + ew, ey - 2); } else { g.moveTo(x - ew, ey + 1); g.quadraticCurveTo(x - ew * .2, ey - eh * 1.45, x + ew, ey - 1); }
      g.stroke();
      g.strokeStyle = 'rgba(80,40,30,.26)'; g.lineWidth = 1.7; g.beginPath(); g.moveTo(x - ew * .8, ey - eh * 1.2); g.quadraticCurveTo(x, ey - eh * 2.05, x + ew * .9, ey - eh * 1.05); g.stroke(); g.strokeStyle = '#2b2018'; g.lineWidth = fem ? 3.6 : 2.8;
      if (fem) { const ox = s > 0 ? x + ew : x - ew; g.lineWidth = 2.4; g.beginPath(); for (let k = 0; k < 3; k++) { g.moveTo(ox - s * k * 5, ey - 2 - k * 3); g.lineTo(ox - s * k * 5 + s * 7, ey - 8 - k * 4); } g.stroke(); }
      g.strokeStyle = 'rgba(60,30,20,.25)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - ew * .8, ey + eh * .8); g.quadraticCurveTo(x, ey + eh * 1.2, x + ew * .8, ey + eh * .6); g.stroke();
    }
    if (L0.wrink) { g.strokeStyle = shadeC(skin, -.24); g.lineWidth = 1.8; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x + s * (ew + 4), ey - 2 + k * 6); g.lineTo(x + s * (ew + 14), ey - 6 + k * 9); g.stroke(); } }
    if (mood === 'sad' && s > 0 && !blink) { const ty = ey + eh + 6 + ((t / 30) % 26); g.fillStyle = 'rgba(120,180,240,.8)'; g.beginPath(); g.moveTo(x + ew * .6, ty - 6); g.quadraticCurveTo(x + ew * .6 + 5, ty + 2, x + ew * .6, ty + 4); g.quadraticCurveTo(x + ew * .6 - 5, ty + 2, x + ew * .6, ty - 6); g.fill(); }
    // brows
    const th = (L0.brow || 6) * (fem ? .7 : 1), xin = cx + s * (ex - 18), xout = cx + s * (ex + 21), xm = cx + s * (ex + 2), bb = ey - 26;
    const inY = bb + (mood === 'angry' ? 8 : mood === 'sad' ? -7 : 0) + (talking ? -2 : 0);
    g.fillStyle = shadeC(hc === '#d9d9d9' || hc === '#f2f2f2' ? '#9a9a9a' : hc, -.25); g.beginPath(); g.moveTo(xin, inY + th / 2); g.lineTo(xin, inY - th / 2); g.quadraticCurveTo(xm, bb - 9 - th * .6, xout, bb + 3); g.quadraticCurveTo(xm, bb - 6 + th * .5, xin, inY + th / 2); g.fill();
  }
  if (L0.mask) { g.fillStyle = '#1c1c22'; g.beginPath(); g.moveTo(cx - 94, 206); g.quadraticCurveTo(cx, 198, cx + 94, 206); g.lineTo(cx + 74, 272); g.quadraticCurveTo(cx, 304, cx - 74, 272); g.fill(); }
  if (!L0.mask) {
    // nose
    g.strokeStyle = dk2; g.lineWidth = 2.5; g.lineCap = 'round';
    const nl = L0.nose === 'big' ? 1.3 : L0.nose === 'small' ? .75 : 1;
    g.fillStyle = 'rgba(90,45,30,.12)'; g.beginPath(); g.moveTo(cx + 6, 196); g.quadraticCurveTo(cx + 16, 214 * 1, cx + 14 * nl, 228); g.lineTo(cx + 2, 230); g.quadraticCurveTo(cx + 8, 214, cx + 2, 196); g.fill();
    g.fillStyle = 'rgba(255,248,236,.22)'; g.beginPath(); g.ellipse(cx - 3, 206, 3, 13, 0, 0, 7); g.fill(); g.beginPath(); g.arc(cx - 2, 224, 4, 0, 7); g.fill();
    if (L0.nose === 'button') { g.fillStyle = shadeC(skin, -.08); g.beginPath(); g.ellipse(cx, 224, 12, 9, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.arc(cx - 3, 221, 3.5, 0, 7); g.fill(); }
    else { g.beginPath(); g.moveTo(cx - 12 * nl, 226); g.quadraticCurveTo(cx - 14 * nl, 234, cx - 4, 233); g.moveTo(cx + 12 * nl, 226); g.quadraticCurveTo(cx + 14 * nl, 234, cx + 4, 233); g.stroke(); }
    g.fillStyle = 'rgba(60,25,20,.4)'; g.beginPath(); g.ellipse(cx - 6, 232, 3.5, 2, .3, 0, 7); g.ellipse(cx + 6, 232, 3.5, 2, -.3, 0, 7); g.fill();
    if (L0.blush !== 0) for (const s of [-1, 1]) { const G = g.createRadialGradient(cx + s * 58, 226, 2, cx + s * 58, 226, 24); G.addColorStop(0, 'rgba(235,110,110,.35)'); G.addColorStop(1, 'rgba(235,110,110,0)'); g.fillStyle = G; g.beginPath(); g.arc(cx + s * 58, 226, 24, 0, 7); g.fill(); }
    if (L0.freck) { g.fillStyle = shadeC(skin, -.32); for (let k = 0; k < 12; k++) { const s = k < 6 ? -1 : 1; g.beginPath(); g.arc(cx + s * (40 + (k % 3) * 9), 212 + ((k * 5) % 3) * 6, 1.8, 0, 7); g.fill(); } }
    if (L0.wrink) { g.strokeStyle = shadeC(skin, -.2); g.lineWidth = 2; for (let k = 0; k < 2; k++) { g.beginPath(); g.moveTo(cx - 40, 128 + k * 10); g.quadraticCurveTo(cx, 122 + k * 10, cx + 40, 128 + k * 10); g.stroke(); } for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 22, 236); g.quadraticCurveTo(cx + s * 34, 252, cx + s * 30, 266); g.stroke(); } }
    if (hv(17) % 7 === 0) { g.fillStyle = shadeC(skin, -.45); g.beginPath(); g.arc(cx + (hv(19) % 2 ? 1 : -1) * (30 + hv(19) % 20), 238 + hv(21) % 20, 2.6, 0, 7); g.fill(); }
    // mouth
    const mw = 22 * (L0.mouthW || 1) * (talking ? .85 + .25 * Math.abs(Math.sin(t / 140)) : 1), my = 246 + hv(15) % 11 + (shape === 3 ? 6 : 0), lipC = L0.lip || shadeC(skin, -.22), open = talking ? Math.abs(Math.sin(t / 90) * .7 + Math.sin(t / 37) * .3) * 13 : 0;
    if (open > 2) {
      g.fillStyle = '#4a1c1c'; g.beginPath(); g.moveTo(cx - mw * .8, my); g.quadraticCurveTo(cx, my - 5, cx + mw * .8, my); g.quadraticCurveTo(cx, my + open * 1.6, cx - mw * .8, my); g.fill();
      g.fillStyle = '#fff'; g.fillRect(cx - mw * .55, my - 2, mw * 1.1, Math.min(5, open * .5));
      g.fillStyle = '#c45a5a'; g.beginPath(); g.ellipse(cx, my + open * .9, mw * .4, open * .35, 0, 0, 7); g.fill();
      g.strokeStyle = lipC; g.lineWidth = L0.lip ? 4 : 2.5; g.beginPath(); g.moveTo(cx - mw * .8, my); g.quadraticCurveTo(cx, my + open * 1.6, cx + mw * .8, my); g.stroke();
    } else {
      const curve = mood === 'sad' ? -7 : mood === 'angry' ? 0 : mood === 'happy' ? 9 : 5;
      if (L0.lip) { g.fillStyle = L0.lip; g.beginPath(); g.moveTo(cx - mw, my - curve * .3); g.quadraticCurveTo(cx - mw * .4, my - 6, cx, my - 3); g.quadraticCurveTo(cx + mw * .4, my - 6, cx + mw, my - curve * .3); g.quadraticCurveTo(cx, my + curve + 8, cx - mw, my - curve * .3); g.fill(); }
      else { g.fillStyle = shadeC(skin, -.12); g.beginPath(); g.ellipse(cx, my + 9, mw * .5, 4, 0, 0, 7); g.fill(); }
      { const LG = g.createRadialGradient(cx, my + 6, 1, cx, my + 6, mw * .7); LG.addColorStop(0, L0.lip ? 'rgba(255,255,255,.35)' : 'rgba(200,90,80,.22)'); LG.addColorStop(1, 'rgba(200,90,80,0)'); g.fillStyle = LG; g.beginPath(); g.ellipse(cx, my + 6, mw * .7, 6, 0, 0, 7); g.fill(); }
      g.strokeStyle = '#5a2626'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - mw, my - curve * .3); g.quadraticCurveTo(cx, my + curve, cx + mw, my - curve * .3); g.stroke();
      if (mood === 'happy') { g.lineWidth = 2; g.strokeStyle = dk2; g.beginPath(); g.arc(cx - mw - 3, my - curve * .3 - 3, 4, 1.2, 2.6); g.arc(cx + mw + 3, my - curve * .3 - 3, 4, .5, 1.9); g.stroke(); }
    }
    // chin shade
    { const CG = g.createRadialGradient(cx, 282, 2, cx, 282, 30); CG.addColorStop(0, 'rgba(90,45,30,.1)'); CG.addColorStop(1, 'rgba(90,45,30,0)'); g.fillStyle = CG; g.beginPath(); g.ellipse(cx, 282, 30, 10, 0, 0, 7); g.fill(); }
    if (L0.mus) { const G = hairFill(232, 252); g.fillStyle = L0.mus === hc || L0.mus === L0.hc ? G : L0.mus; g.beginPath(); g.moveTo(cx, 238); g.bezierCurveTo(cx + 20, 232, cx + 38, 238, cx + 42, 252); g.quadraticCurveTo(cx + 22, 244, cx, 248); g.quadraticCurveTo(cx - 22, 244, cx - 42, 252); g.bezierCurveTo(cx - 38, 238, cx - 20, 232, cx, 238); g.fill(); }
    if (L0.beard) { const BC0 = L0.beard === L0.hc ? hc : L0.beard, BC = ['#d65a8c', '#5aa0d6', '#6b4bd6'].includes(BC0) ? '#3a2418' : BC0; const G = g.createLinearGradient(0, 200, 0, 310); G.addColorStop(0, shadeC(BC, .05)); G.addColorStop(1, shadeC(BC, -.18)); g.fillStyle = G; g.beginPath(); g.moveTo(cx - 97, 196); g.bezierCurveTo(cx - 92, 250, cx - 70, 300, cx, 312); g.bezierCurveTo(cx + 70, 300, cx + 92, 250, cx + 97, 196); g.bezierCurveTo(cx + 82, 232, cx + 58, 244, cx + 34, 246); g.quadraticCurveTo(cx + 26, 270, cx, 272); g.quadraticCurveTo(cx - 26, 270, cx - 34, 246); g.bezierCurveTo(cx - 58, 244, cx - 82, 232, cx - 97, 196); g.fill();
      g.strokeStyle = shadeC(BC, .25); g.globalAlpha = .4; g.lineWidth = 1.5; for (let i = 0; i < 14; i++) { const x = cx - 78 + i * 12; g.beginPath(); g.moveTo(x, 246 + Math.abs(i - 6.5) * -2); g.lineTo(x + 2, 262 + (7 - Math.abs(i - 6.5)) * 5); g.stroke(); } g.globalAlpha = 1;
      if (!L0.mus) { g.fillStyle = shadeC(BC, -.05); g.beginPath(); g.moveTo(cx, 239); g.bezierCurveTo(cx + 20, 234, cx + 36, 240, cx + 38, 250); g.quadraticCurveTo(cx + 20, 244, cx, 247); g.quadraticCurveTo(cx - 20, 244, cx - 38, 250); g.bezierCurveTo(cx - 36, 240, cx - 20, 234, cx, 239); g.fill(); } }
  }
  if (L0.glasses) { g.strokeStyle = ['#2f241c', '#7a3a2a', '#1d3a5a', '#8a6a3a', '#2f241c'][hv(23) % 5]; g.lineWidth = 4; for (const s of [-1, 1]) { g.beginPath(); g.roundRect ? g.roundRect(cx + s * ex - 26, ey - 19, 52, 38, 12) : g.rect(cx + s * ex - 26, ey - 19, 52, 38); g.stroke(); g.save(); g.clip(); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(cx + s * ex - 26, ey - 19, 52, 38); g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx + s * ex - 14, ey + 18); g.lineTo(cx + s * ex + 6, ey - 20); g.stroke(); g.restore(); } g.beginPath(); g.moveTo(cx - 12, ey - 4); g.quadraticCurveTo(cx, ey - 10, cx + 12, ey - 4); g.moveTo(cx - ex - 26, ey - 6); g.lineTo(cx - 98, ey - 2); g.moveTo(cx + ex + 26, ey - 6); g.lineTo(cx + 98, ey - 2); g.stroke(); }
  if (L0.phones) { g.strokeStyle = '#2b2b30'; g.lineWidth = 14; g.beginPath(); g.ellipse(cx, 290, 110, 40, 0, .2, 2.94); g.stroke(); }
  g.restore();
  g.restore();
  g.restore();
}
