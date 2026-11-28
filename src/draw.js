// ===== DRAWING =====
const SW = 1600, SH = 900;
const MAT = { x: 110, y: 64, w: 1062, h: 822 };
const PHC = { x: 480, y: 452 };
const ORG = { x: 124, y: 120, w: 194, h: 330 };
const METER = { x: 124, y: 466, w: 194, h: 112 };
const TRAY = { x: 950, y: 84, w: 212, h: 786, cols: 2, rows: 7 };
let cv, X, DPR = 1, SCALE = 1;
let tNow = 0;

function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function rr(x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
function shade(hex, f) { // f -1..1
  if (hex.startsWith('grad')) hex = hex.slice(5).split(',')[0];
  let c = parseInt(hex.slice(1), 16), r = c >> 16, g = c >> 8 & 255, b = c & 255;
  const t = f < 0 ? 0 : 255, p = Math.abs(f);
  r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
  return `rgb(${r},${g},${b})`;
}
function lum(hex) { if (hex.startsWith('grad')) hex = hex.slice(5).split(',')[0]; const c = parseInt(hex.slice(1), 16); return ((c >> 16) * .3 + (c >> 8 & 255) * .59 + (c & 255) * .11) / 255; }

// phone geometry on stage
function devCX(m) { return m.w > 320 ? Math.max(PHC.x, 336 + m.w / 2) : PHC.x; }
function phoneRect(ph) { const m = MODEL(ph.model); return { x: devCX(m) - m.w / 2, y: PHC.y - m.h / 2, w: m.w, h: m.h, r: m.r }; }
function compRect(ph, c, P) { P = P || phoneRect(ph); const r = c.r; return { x: P.x + r[0] * P.w, y: P.y + r[1] * P.h, w: (r[2] - r[0]) * P.w, h: (r[3] - r[1]) * P.h }; }
function hingeRect(ph) { const P = phoneRect(ph); return { x: P.x + P.w + 18, y: P.y, w: P.w, h: P.h, r: P.r }; }
function edgeRect(ph) { const P = phoneRect(ph); return { x: P.x, y: P.y + P.h + 16, w: P.w, h: 30 }; }

// ---------- desk background (cached) ----------
let deskCache = null, deskKey = '';
function buildDesk() {
  const key = (S.decor.desk || 'oak') + (S.decor.mat || '');
  if (deskCache && deskKey === key) return;
  deskKey = key;
  const c = document.createElement('canvas'); c.width = SW; c.height = SH; const g = c.getContext('2d');
  const base = { oak: ['#7b4f2e', '#6a4226', '#8a5b37'], birch: ['#caa673', '#b8935f', '#d8b887'], walnut: ['#4c2f1f', '#3e2518', '#5a3a27'], cherry: ['#7a3a2a', '#6a3022', '#8a4632'], pine: ['#d9b07a', '#c99f68', '#e6c08a'], slate: ['#4a4f55', '#3f444a', '#555b62'] }[S.decor.desk || 'oak'];
  g.fillStyle = base[0]; g.fillRect(0, 0, SW, SH);
  const rnd = rng(7);
  for (let p = 0; p < 6; p++) {
    const y0 = p * 160 - 20;
    g.fillStyle = p % 2 ? base[1] : base[2]; g.globalAlpha = .35; g.fillRect(0, y0, SW, 160); g.globalAlpha = 1;
    for (let i = 0; i < 46; i++) {
      g.strokeStyle = `rgba(${rnd() < .5 ? '30,15,5' : '255,230,190'},${.04 + rnd() * .07})`; g.lineWidth = .6 + rnd() * 1.6;
      g.beginPath(); const yy = y0 + rnd() * 160, a = 2 + rnd() * 6, f = .002 + rnd() * .006, ph = rnd() * 9;
      for (let x = 0; x <= SW; x += 20) g.lineTo(x, yy + Math.sin(x * f + ph) * a + Math.sin(x * f * 3.1) * a * .3);
      g.stroke();
    }
    for (let k = 0; k < 3; k++) { // knots
      const kx = rnd() * SW, ky = y0 + 30 + rnd() * 100;
      for (let r = 3; r < 16; r += 3) { g.strokeStyle = 'rgba(40,20,8,.12)'; g.beginPath(); g.ellipse(kx, ky, r * 2.4, r, 0, 0, 7); g.stroke(); }
    }
    g.fillStyle = 'rgba(20,10,4,.35)'; g.fillRect(0, y0 + 158, SW, 2);
  }
  // mat
  const mc = S.decor.mat || '#c0663f'; const light = lum(mc) > .45;
  g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 22; g.shadowOffsetY = 8;
  g.fillStyle = mc; g.beginPath(); g.roundRect(MAT.x, MAT.y, MAT.w, MAT.h, 22); g.fill(); g.restore();
  const mg = g.createLinearGradient(0, MAT.y, 0, MAT.y + MAT.h); mg.addColorStop(0, 'rgba(255,255,255,.06)'); mg.addColorStop(1, 'rgba(0,0,0,.12)');
  g.fillStyle = mg; g.beginPath(); g.roundRect(MAT.x, MAT.y, MAT.w, MAT.h, 22); g.fill();
  g.save(); g.beginPath(); g.roundRect(MAT.x + 10, MAT.y + 10, MAT.w - 20, MAT.h - 20, 14); g.clip();
  const gc = light ? '0,0,0' : '255,255,255';
  for (let x = MAT.x + 10; x < MAT.x + MAT.w; x += 20) { g.strokeStyle = `rgba(${gc},${(x - MAT.x - 10) % 100 ? .05 : .1})`; g.beginPath(); g.moveTo(x, MAT.y); g.lineTo(x, MAT.y + MAT.h); g.stroke(); }
  for (let y = MAT.y + 10; y < MAT.y + MAT.h; y += 20) { g.strokeStyle = `rgba(${gc},${(y - MAT.y - 10) % 100 ? .05 : .1})`; g.beginPath(); g.moveTo(MAT.x, y); g.lineTo(MAT.x + MAT.w, y); g.stroke(); }
  // printed screw pockets + silhouettes
  for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(0,0,0,.12)'; g.beginPath(); g.arc(MAT.x + 360 + i * 46, MAT.y + MAT.h - 56, 15, 0, 7); g.fill(); g.strokeStyle = `rgba(${gc},.12)`; g.lineWidth = 1.5; g.stroke(); }
  g.strokeStyle = `rgba(${gc},.08)`; g.lineWidth = 2; g.setLineDash([6, 6]); g.beginPath(); g.roundRect(MAT.x + 700, MAT.y + 120, 120, 250, 20); g.stroke(); g.beginPath(); g.roundRect(MAT.x + 700, MAT.y + 420, 160, 100, 12); g.stroke(); g.setLineDash([]);
  g.restore();
  g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 1.5; g.beginPath(); g.roundRect(MAT.x + 6, MAT.y + 6, MAT.w - 12, MAT.h - 12, 18); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.22)'; g.font = '600 11px Nunito, sans-serif'; g.textAlign = 'right';
  g.fillText('ESD SAFE  ·  PHONELOGY  ·  1 □ = 5 mm', MAT.x + MAT.w - 24, MAT.y + MAT.h - 14);
  // ruler marks
  for (let x = MAT.x + 30; x < MAT.x + MAT.w - 30; x += 10) { g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(x, MAT.y + MAT.h - 30, 1, (x - MAT.x) % 50 ? 4 : 8); }
  deskCache = c;
}

// ---------- screws ----------
function drawScrew(x, y, bit, inState, hl, rot = 0, lift = 0) {
  const k = 1.32 + lift * .35; X.save(); X.translate(x, y); X.scale(k, k);
  if (lift > 0) { X.fillStyle = 'rgba(0,0,0,' + (.25 * lift) + ')'; X.beginPath(); X.arc(3 * lift, 4 * lift, 7, 0, 7); X.fill(); }
  _drawScrew(0, 0, bit, inState, hl, rot); X.restore();
}
function _drawScrew(x, y, bit, inState, hl, rot = 0) {
  if (!inState) {
    X.fillStyle = 'rgba(0,0,0,.55)'; X.beginPath(); X.arc(x, y, 4.2, 0, 7); X.fill();
    X.strokeStyle = 'rgba(200,200,200,.35)'; X.lineWidth = 1.2; X.beginPath(); X.arc(x, y, 6, 0, 7); X.stroke();
    if (hl) { X.strokeStyle = '#ffd98a'; X.lineWidth = 2; X.beginPath(); X.arc(x, y, 9, 0, 7); X.stroke(); }
    return;
  }
  const g = X.createRadialGradient(x - 2, y - 2, 1, x, y, 7);
  const dark = bit === 'pl' || bit === 'tri';
  g.addColorStop(0, dark ? '#9aa0a8' : '#f4f5f7'); g.addColorStop(.6, dark ? '#50555c' : '#a9aeb5'); g.addColorStop(1, dark ? '#2b2e33' : '#6c7078');
  X.fillStyle = 'rgba(0,0,0,.35)'; X.beginPath(); X.arc(x + 1, y + 1.5, 6.8, 0, 7); X.fill();
  X.fillStyle = g; X.beginPath(); X.arc(x, y, 6.2, 0, 7); X.fill();
  X.save(); X.translate(x, y); X.rotate(rot); X.strokeStyle = 'rgba(20,20,24,.85)'; X.fillStyle = 'rgba(20,20,24,.85)'; X.lineWidth = 1.5; X.lineCap = 'round';
  if (bit === 'ph') { X.beginPath(); X.moveTo(-3.5, 0); X.lineTo(3.5, 0); X.moveTo(0, -3.5); X.lineTo(0, 3.5); X.stroke(); }
  else if (bit === 'tri') { X.beginPath(); for (let i = 0; i < 3; i++) { const a = i * 2.094 - 1.57; X.moveTo(0, 0); X.lineTo(Math.cos(a) * 3.6, Math.sin(a) * 3.6); } X.stroke(); }
  else { const n = bit === 'pl' ? 5 : 6; X.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - 1.57, r = i % 2 ? 1.5 : 3.4; X.lineTo(Math.cos(a) * r, Math.sin(a) * r); } X.closePath(); X.fill(); }
  X.restore();
  if (hl) { X.strokeStyle = '#ffd98a'; X.lineWidth = 2; X.beginPath(); X.arc(x, y, 9.5, 0, 7); X.stroke(); }
}

// ---------- cracks ----------
function drawCracks(x, y, w, h, seed, strength = 1) {
  const rnd = rng(seed); const cx = x + w * (.25 + rnd() * .5), cy = y + h * (.2 + rnd() * .55);
  X.save(); X.lineCap = 'round';
  const rays = 11 + Math.floor(rnd() * 6);
  for (let pass = 0; pass < 2; pass++) {
    const r2 = rng(seed + 1);
    X.strokeStyle = pass ? 'rgba(255,255,255,.78)' : 'rgba(0,0,0,.45)'; X.lineWidth = pass ? .9 : 1.8;
    for (let i = 0; i < rays; i++) {
      let a = i / rays * 6.283 + r2() * .4, px = cx, py = cy, len = (.25 + r2() * .8) * Math.max(w, h) * .55 * strength;
      X.beginPath(); X.moveTo(px, py);
      for (let s = 0; s < 7; s++) { a += (r2() - .5) * .5; px += Math.cos(a) * len / 7; py += Math.sin(a) * len / 7; X.lineTo(px, py); }
      X.stroke();
    }
    for (let k = 1; k < 4; k++) { X.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283, rr2 = k * 16 + r2() * 8; if (r2() < .35) { X.moveTo(cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2); X.lineTo(cx + Math.cos(a + .3) * rr2, cy + Math.sin(a + .3) * rr2); } } X.stroke(); }
  }
  X.fillStyle = 'rgba(255,255,255,.5)'; X.beginPath(); X.arc(cx, cy, 3, 0, 7); X.fill();
  X.restore();
}

// ---------- wraps / customization ----------
function wrapFill(x, y, w, h, wrap) {
  if (wrap.startsWith('grad:')) { const cs = wrap.slice(5).split(','); const g = X.createLinearGradient(x, y, x + w, y + h); cs.forEach((c, i) => g.addColorStop(i / (cs.length - 1), c)); return g; }
  return wrap;
}
function drawFinish(x, y, w, h, finish, seed) {
  if (finish === 'glitter') { const r = rng(seed); for (let i = 0; i < 260; i++) { X.fillStyle = `rgba(255,255,255,${.25 + r() * .6})`; X.fillRect(x + r() * w, y + r() * h, 1.4, 1.4); } }
  if (finish === 'carbon') { X.save(); X.globalAlpha = .18; for (let yy = y; yy < y + h; yy += 6) for (let xx = x; xx < x + w; xx += 6) { X.fillStyle = ((xx + yy) / 6) % 2 ? '#000' : '#fff'; X.fillRect(xx, yy, 6, 3); } X.restore(); }
  if (finish === 'matte') { X.fillStyle = 'rgba(255,255,255,.04)'; X.fillRect(x, y, w, h); }
}
function drawSticker(id, x, y, s, rot) {
  X.save(); X.translate(x, y); X.rotate(rot || 0); X.scale(s, s);
  X.lineJoin = 'round'; X.lineCap = 'round';
  const outline = () => { X.lineWidth = 3; X.strokeStyle = '#fff'; X.stroke(); X.lineWidth = 1; X.strokeStyle = 'rgba(0,0,0,.25)'; };
  X.beginPath();
  const P = {
    star: () => { for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - 1.57, r = i % 2 ? 6 : 14; X.lineTo(Math.cos(a) * r, Math.sin(a) * r); } X.closePath(); return '#f2c94c'; },
    heart: () => { X.moveTo(0, 12); X.bezierCurveTo(-18, 0, -10, -16, 0, -6); X.bezierCurveTo(10, -16, 18, 0, 0, 12); return '#ef6f8f'; },
    cat: () => { X.moveTo(-12, -4); X.lineTo(-12, -16); X.lineTo(-4, -9); X.lineTo(4, -9); X.lineTo(12, -16); X.lineTo(12, -4); X.arc(0, 2, 12.6, -.3, Math.PI + .3); X.closePath(); return '#f0a35e'; },
    flower: () => { for (let i = 0; i < 5; i++) { const a = i * 1.2566; X.moveTo(Math.cos(a) * 7 + 6, Math.sin(a) * 7); X.arc(Math.cos(a) * 7, Math.sin(a) * 7, 6, 0, 7); } return '#f7a8c8'; },
    bolt: () => { X.moveTo(3, -15); X.lineTo(-8, 2); X.lineTo(0, 2); X.lineTo(-3, 15); X.lineTo(9, -3); X.lineTo(1, -3); X.closePath(); return '#ffd34d'; },
    smile: () => { X.arc(0, 0, 13, 0, 7); return '#ffd84d'; },
    moon: () => { X.arc(0, 0, 13, .9, 5.4); X.arc(6, -3, 10, 4.9, 1.2, true); X.closePath(); return '#f4e7b0'; },
    note: () => { X.ellipse(-5, 8, 6, 4.5, -.4, 0, 7); X.moveTo(0, 8); X.rect(0, -12, 3, 20); X.moveTo(3, -12); X.lineTo(11, -8); X.lineTo(11, -4); X.lineTo(3, -8); return '#7ec8e3'; },
    cloud: () => { X.arc(-7, 2, 7, 1.57, 4.7); X.arc(0, -4, 9, 3.4, 6.1); X.arc(8, 1, 7, 4.5, 1.57); X.closePath(); return '#e8f1ff'; },
    leaf: () => { X.moveTo(-12, 10); X.quadraticCurveTo(-12, -12, 12, -12); X.quadraticCurveTo(12, 10, -12, 10); return '#7cc47f'; },
    sun: () => { for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = i % 2 ? 9 : 14; X.lineTo(Math.cos(a) * r, Math.sin(a) * r); } X.closePath(); return '#ffb84d'; },
    crown: () => { X.moveTo(-13, 9); X.lineTo(-13, -8); X.lineTo(-6, 0); X.lineTo(0, -12); X.lineTo(6, 0); X.lineTo(13, -8); X.lineTo(13, 9); X.closePath(); return '#f2c94c'; },
    paw: () => { X.ellipse(0, 5, 8, 7, 0, 0, 7); [[-9, -5], [-3, -10], [3, -10], [9, -5]].forEach(([a, b]) => { X.moveTo(a + 3.5, b); X.arc(a, b, 3.5, 0, 7); }); return '#c98bd9'; },
    cherry: () => { X.arc(-6, 6, 6, 0, 7); X.moveTo(12, 6); X.arc(6, 6, 6, 0, 7); return '#e2445c'; },
    ghost: () => { X.moveTo(-10, 12); X.lineTo(-10, -2); X.arc(0, -2, 10, Math.PI, 0); X.lineTo(10, 12); X.lineTo(5, 8); X.lineTo(0, 12); X.lineTo(-5, 8); X.closePath(); return '#f4f4f8'; },
    planet: () => { X.arc(0, 0, 9, 0, 7); return '#9b8cf2'; },
  };
  const col = (P[id] || P.star)();
  outline(); X.fillStyle = col; X.fill();
  X.fillStyle = 'rgba(0,0,0,.6)';
  if (id === 'smile') { X.beginPath(); X.arc(-4, -3, 1.6, 0, 7); X.arc(4, -3, 1.6, 0, 7); X.fill(); X.beginPath(); X.lineWidth = 1.6; X.strokeStyle = 'rgba(0,0,0,.6)'; X.arc(0, 1, 6, .3, 2.8); X.stroke(); }
  if (id === 'cat') { X.beginPath(); X.arc(-4.5, 0, 1.6, 0, 7); X.arc(4.5, 0, 1.6, 0, 7); X.fill(); }
  if (id === 'ghost') { X.beginPath(); X.arc(-3.5, -2, 1.8, 0, 7); X.arc(3.5, -2, 1.8, 0, 7); X.fill(); }
  if (id === 'planet') { X.strokeStyle = '#f2c94c'; X.lineWidth = 2.4; X.beginPath(); X.ellipse(0, 0, 15, 4.5, -.4, 0, 7); X.stroke(); }
  if (id === 'flower') { X.fillStyle = '#ffd84d'; X.beginPath(); X.arc(0, 0, 4, 0, 7); X.fill(); }
  X.restore();
}

// ---------- camera islands (back view coordinates) ----------
function lens(x, y, r) {
  X.fillStyle = '#16181c'; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill();
  const g = X.createRadialGradient(x - r * .3, y - r * .3, 1, x, y, r * .75);
  g.addColorStop(0, '#5a6a8a'); g.addColorStop(.4, '#1c2436'); g.addColorStop(1, '#05070b');
  X.fillStyle = g; X.beginPath(); X.arc(x, y, r * .72, 0, 7); X.fill();
  X.strokeStyle = 'rgba(200,205,215,.55)'; X.lineWidth = 1.2; X.beginPath(); X.arc(x, y, r * .95, 0, 7); X.stroke();
  X.fillStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.arc(x - r * .25, y - r * .28, r * .12, 0, 7); X.fill();
}
function flash(x, y) { X.fillStyle = '#f5ecd2'; X.beginPath(); X.arc(x, y, 4, 0, 7); X.fill(); X.strokeStyle = 'rgba(0,0,0,.3)'; X.stroke(); }
function island(x, y, w, h, r, col) {
  X.save(); X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 6; X.shadowOffsetY = 2;
  X.fillStyle = shade(col, lum(col) > .5 ? -.08 : .08); rr(x, y, w, h, r); X.fill(); X.restore();
  X.strokeStyle = 'rgba(255,255,255,.25)'; X.lineWidth = 1; rr(x + .5, y + .5, w - 1, h - 1, r); X.stroke();
}
function drawCams(m, x, y, w, h, col) {
  const u = w / 300;
  switch (m.cam) {
    case 'single': lens(x + w * .16, y + h * .065, 15 * u); flash(x + w * .28, y + h * .055); break;
    case 'dualH': island(x + w * .1, y + h * .04, w * .42, 46 * u, 23 * u, col); lens(x + w * .17, y + h * .04 + 23 * u, 16 * u); lens(x + w * .3, y + h * .04 + 23 * u, 16 * u); flash(x + w * .44, y + h * .04 + 23 * u); break;
    case 'dualV': island(x + w * .08, y + h * .03, 50 * u, w * .4, 25 * u, col); lens(x + w * .08 + 25 * u, y + h * .03 + 26 * u, 17 * u); lens(x + w * .08 + 25 * u, y + h * .03 + w * .4 - 26 * u, 17 * u); flash(x + w * .08 + 62 * u, y + h * .03 + w * .2); break;
    case 'tripleV': island(x + w * .08, y + h * .03, 50 * u, w * .55, 25 * u, '#15171b'); for (let i = 0; i < 3; i++) lens(x + w * .08 + 25 * u, y + h * .03 + 26 * u + i * 40 * u, 16 * u); flash(x + w * .08 + 64 * u, y + h * .06); break;
    case 'square2': island(x + w * .06, y + h * .03, w * .4, w * .4, 26 * u, col); lens(x + w * .06 + 36 * u, y + h * .03 + 36 * u, 22 * u); lens(x + w * .06 + 36 * u, y + h * .03 + w * .4 - 36 * u, 22 * u); flash(x + w * .06 + w * .4 - 28 * u, y + h * .03 + 30 * u); break;
    case 'diag2': island(x + w * .06, y + h * .03, w * .42, w * .42, 28 * u, col); lens(x + w * .06 + 38 * u, y + h * .03 + 38 * u, 23 * u); lens(x + w * .06 + w * .42 - 38 * u, y + h * .03 + w * .42 - 38 * u, 23 * u); flash(x + w * .06 + w * .42 - 28 * u, y + h * .03 + 28 * u); break;
    case 'square3': island(x + w * .05, y + h * .025, w * .46, w * .46, 30 * u, col); lens(x + w * .05 + 38 * u, y + h * .025 + 38 * u, 23 * u); lens(x + w * .05 + 38 * u, y + h * .025 + w * .46 - 38 * u, 23 * u); lens(x + w * .05 + w * .46 - 36 * u, y + h * .025 + w * .23, 23 * u); flash(x + w * .05 + w * .46 - 26 * u, y + h * .025 + 24 * u); break;
    case 'square4': island(x + w * .07, y + h * .03, w * .38, w * .38, 18 * u, '#17191d'); lens(x + w * .07 + 28 * u, y + h * .03 + 28 * u, 19 * u); lens(x + w * .07 + 28 * u, y + h * .03 + w * .38 - 28 * u, 19 * u); lens(x + w * .07 + w * .38 - 28 * u, y + h * .03 + 28 * u, 13 * u); lens(x + w * .07 + w * .38 - 28 * u, y + h * .03 + w * .38 - 28 * u, 13 * u); break;
    case 'bar': X.fillStyle = '#15161a'; X.fillRect(x, y + h * .12, w, 44 * u); X.fillStyle = 'rgba(255,255,255,.12)'; X.fillRect(x, y + h * .12, w, 2); lens(x + w * .2, y + h * .12 + 22 * u, 15 * u); lens(x + w * .36, y + h * .12 + 22 * u, 15 * u); flash(x + w * .5, y + h * .12 + 22 * u); break;
    case 'dotted': for (let i = 0; i < 3; i++) lens(x + w * .16, y + h * .05 + i * 46 * u, 19 * u); lens(x + w * .3, y + h * .07, 12 * u); lens(x + w * .3, y + h * .14, 12 * u); flash(x + w * .3, y + h * .2); break;
  }
}

// ---------- item renderers: (ph, c, it, rect, opt) ----------
const DR = {};
DR.backglass = (ph, c, it, R0, m) => {
  const P = R0, inset = 3;
  const col = ph.custom && ph.custom.wrap ? null : m.col;
  X.save(); rr(P.x + inset, P.y + inset, P.w - 2 * inset, P.h - 2 * inset, m.r - inset); X.clip();
  X.fillStyle = col || wrapFill(P.x, P.y, P.w, P.h, ph.custom.wrap); X.fillRect(P.x, P.y, P.w, P.h);
  if (ph.custom) drawFinish(P.x, P.y, P.w, P.h, ph.custom.finish, ph.seed);
  const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h);
  g.addColorStop(0, 'rgba(255,255,255,.22)'); g.addColorStop(.35, 'rgba(255,255,255,.03)'); g.addColorStop(1, 'rgba(0,0,0,.18)');
  X.fillStyle = g; X.fillRect(P.x, P.y, P.w, P.h);
  X.fillStyle = 'rgba(255,255,255,.07)'; X.beginPath(); X.moveTo(P.x + P.w * .55, P.y); X.lineTo(P.x + P.w * .8, P.y); X.lineTo(P.x + P.w * .25, P.y + P.h); X.lineTo(P.x, P.y + P.h); X.closePath(); X.fill();
  drawCams(m, P.x, P.y, P.w, P.h, col || '#555');
  if (ph.custom) for (const s of ph.custom.stickers) drawSticker(s.s, P.x + s.x * P.w, P.y + s.y * P.h, s.sc, s.rot);
  X.fillStyle = lum(col || '#888') > .55 ? 'rgba(0,0,0,.22)' : 'rgba(255,255,255,.22)'; X.font = `600 ${9 * P.w / 300}px Nunito, sans-serif`; X.textAlign = 'center';
  X.fillText('Designed for repair', P.x + P.w / 2, P.y + P.h * .9);
  if (it.faults.includes('back_crack')) drawCracks(P.x, P.y, P.w, P.h, ph.seed + 3);
  X.restore();
  X.strokeStyle = 'rgba(0,0,0,.35)'; X.lineWidth = 1; rr(P.x + inset, P.y + inset, P.w - 2 * inset, P.h - 2 * inset, m.r - inset); X.stroke();
};
DR.cover = (ph, c, it, P, m) => {
  const col = ph.custom && ph.custom.wrap ? wrapFill(P.x, P.y, P.w, P.h, ph.custom.wrap) : m.col;
  X.save(); rr(P.x + 2, P.y + 2, P.w - 4, P.h - 4, m.r - 2); X.clip();
  X.fillStyle = col; X.fillRect(P.x, P.y, P.w, P.h);
  if (ph.custom) drawFinish(P.x, P.y, P.w, P.h, ph.custom.finish, ph.seed);
  const r = rng(ph.seed); for (let i = 0; i < 400; i++) { X.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,255,255'},.05)`; X.fillRect(P.x + r() * P.w, P.y + r() * P.h, 1.5, 1.5); }
  const g = X.createLinearGradient(P.x, 0, P.x + P.w, 0); g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.2)');
  X.fillStyle = g; X.fillRect(P.x, P.y, P.w, P.h);
  if (m.cam === 'single') lens(P.x + P.w * .5, P.y + P.h * .1, 13 * P.w / 240);
  X.fillStyle = 'rgba(0,0,0,.45)'; for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { X.beginPath(); X.arc(P.x + P.w * .42 + i * 8 * P.w / 240, P.y + P.h * .2 + j * 8, 1.6, 0, 7); X.fill(); }
  if (ph.custom) for (const s of ph.custom.stickers) drawSticker(s.s, P.x + s.x * P.w, P.y + s.y * P.h, s.sc, s.rot);
  X.restore();
  X.fillStyle = 'rgba(0,0,0,.5)'; rr(P.x + P.w / 2 - 14, P.y + P.h - 9, 28, 6, 3); X.fill(); // notch
  X.strokeStyle = 'rgba(0,0,0,.4)'; rr(P.x + 2, P.y + 2, P.w - 4, P.h - 4, m.r - 2); X.stroke();
};
DR.plate = (ph, c, it, P, m) => {
  const cam = TPL.bk.comps.find(k => k.id === 'camera'), ph0 = phoneRect(ph);
  X.save();
  X.beginPath(); X.roundRect(P.x, P.y, P.w, P.h, 10);
  if (P.inPhone) { const cr = compRect(ph, cam); X.roundRect(cr.x - 3, cr.y - 3, cr.w + 6, cr.h + 6, 10); }
  X.fillStyle = '#1d1f24'; X.fill('evenodd'); X.clip('evenodd');
  const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.08)'); g.addColorStop(1, 'rgba(0,0,0,.2)'); X.fillStyle = g; X.fillRect(P.x, P.y, P.w, P.h);
  const cx = P.x + P.w * .6, cy = P.y + P.h * .58, R0 = Math.min(P.w, P.h) * .36;
  for (let i = 0; i < 12; i++) { X.strokeStyle = i % 2 ? '#a8632a' : '#d68d45'; X.lineWidth = 2.2; X.beginPath(); X.arc(cx, cy, R0 - i * 2.6, 0, 7); X.stroke(); }
  X.fillStyle = '#121316'; X.beginPath(); X.arc(cx, cy, R0 - 32, 0, 7); X.fill();
  X.fillStyle = 'rgba(255,255,255,.5)'; X.font = `700 ${8 * P.w / 260}px Nunito`; X.textAlign = 'center'; X.fillText('Qi · NFC', cx, cy + 3);
  X.strokeStyle = '#c9a24a'; X.lineWidth = 1.2; X.strokeRect(P.x + P.w * .06, P.y + P.h * .72, P.w * .22, P.h * .2);
  X.restore();
};
function pcb(P, col, seed, dense = 1) {
  X.save(); rr(P.x, P.y, P.w, P.h, 6); X.fillStyle = col; X.fill(); X.clip();
  const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.08)'); g.addColorStop(1, 'rgba(0,0,0,.25)'); X.fillStyle = g; X.fillRect(P.x, P.y, P.w, P.h);
  const r = rng(seed);
  X.strokeStyle = 'rgba(180,220,190,.10)'; X.lineWidth = 1;
  for (let i = 0; i < 26 * dense; i++) { X.beginPath(); let x = P.x + r() * P.w, y = P.y + r() * P.h; X.moveTo(x, y); for (let k = 0; k < 3; k++) { if (r() < .5) x += (r() - .5) * 60; else y += (r() - .5) * 60; X.lineTo(x, y); } X.stroke(); }
  for (let i = 0; i < 90 * dense; i++) { X.fillStyle = pick2(r, ['#c8b48a', '#3c3c3c', '#8a8f96', '#a88b5a', '#252525']); const w = 2 + r() * 4, h = 1.5 + r() * 2.5; X.fillRect(P.x + r() * P.w, P.y + r() * P.h, r() < .5 ? w : h, r() < .5 ? h : w); }
  for (let i = 0; i < 14 * dense; i++) { X.fillStyle = '#d8b25a'; X.beginPath(); X.arc(P.x + r() * P.w, P.y + r() * P.h, 1.6, 0, 7); X.fill(); }
  X.restore();
  return r;
}
function pick2(r, a) { return a[Math.floor(r() * a.length)]; }
function shield(x, y, w, h) {
  const g = X.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#dfe3e8'); g.addColorStop(.5, '#aab0b8'); g.addColorStop(1, '#8a9098');
  X.fillStyle = g; rr(x, y, w, h, 3); X.fill(); X.strokeStyle = 'rgba(0,0,0,.35)'; X.stroke();
  X.fillStyle = 'rgba(0,0,0,.18)'; for (let yy = y + 5; yy < y + h - 3; yy += 6) for (let xx = x + 5; xx < x + w - 3; xx += 6) X.fillRect(xx, yy, 1.4, 1.4);
}
function chip(x, y, w, h, label) {
  X.fillStyle = '#1a1b1e'; rr(x, y, w, h, 2); X.fill(); X.fillStyle = 'rgba(255,255,255,.06)'; X.fillRect(x + 1, y + 1, w - 2, h / 3);
  X.fillStyle = '#c9a85a'; for (let i = 3; i < w - 2; i += 4) { X.fillRect(x + i, y - 1.5, 1.5, 1.5); X.fillRect(x + i, y + h, 1.5, 1.5); }
  if (label) { X.fillStyle = 'rgba(255,255,255,.4)'; X.font = '600 7px monospace'; X.textAlign = 'left'; X.fillText(label, x + 3, y + h / 2 + 2.5); }
}
DR.board = (ph, c, it, P, m) => {
  const col = ph.fam === 'fr' ? '#16243a' : ph.fam === 'cl' ? '#1d4a2c' : '#17332a';
  pcb(P, col, ph.seed + 11, P.w * P.h / 40000);
  if (ph.fam === 'cl') {
    shield(P.x + P.w * .12, P.y + P.h * .52, P.w * .5, P.h * .2); chip(P.x + P.w * .66, P.y + P.h * .55, P.w * .22, P.h * .08, 'RF');
    // battery spring contacts
    for (let i = 0; i < 3; i++) { X.fillStyle = '#e0bd62'; rr(P.x + P.w * (.42 + i * .07), P.y + P.h * .29, P.w * .045, P.h * .035, 2); X.fill(); }
    X.fillStyle = '#b9bec4'; rr(P.x + P.w * .58, P.y + P.h * .74, P.w * .32, P.h * .11, 3); X.fill(); X.fillStyle = 'rgba(0,0,0,.5)'; X.font = '600 8px Nunito'; X.textAlign = 'center'; X.fillText('SIM', P.x + P.w * .74, P.y + P.h * .805);
  } else if (ph.fam === 'bk') {
    shield(P.x + P.w * .48, P.y + P.h * .12, P.w * .36, P.h * .34); shield(P.x + P.w * .48, P.y + P.h * .55, P.w * .24, P.h * .26);
    chip(P.x + P.w * .78, P.y + P.h * .56, P.w * .1, P.h * .14, ''); chip(P.x + P.w * .06, P.y + P.h * .78, P.w * .14, P.h * .12, 'PMU');
    X.fillStyle = '#b9bec4'; rr(P.x + P.w * .02, P.y + P.h * .58, P.w * .1, P.h * .3, 3); X.fill();
  } else {
    shield(P.x + P.w * .1, P.y + P.h * .42, P.w * .8, P.h * .2); shield(P.x + P.w * .1, P.y + P.h * .7, P.w * .5, P.h * .12);
    chip(P.x + P.w * .66, P.y + P.h * .72, P.w * .22, P.h * .06, 'A15');
  }
  X.fillStyle = 'rgba(255,255,255,.35)'; X.font = '600 7px monospace'; X.textAlign = 'left'; X.fillText('PL-MB ' + ph.model.toUpperCase() + ' REV.B', P.x + 6, P.y + P.h - 6);
};
DR.subboard = (ph, c, it, P, m) => {
  pcb(P, '#17332a', ph.seed + 21, .5);
  X.fillStyle = '#9da3ab'; rr(P.x + P.w / 2 - 22, P.y + P.h - 14, 44, 13, 6); X.fill(); X.fillStyle = '#2a2c30'; rr(P.x + P.w / 2 - 17, P.y + P.h - 11, 34, 7, 3.5); X.fill();
  X.fillStyle = '#1b1c1f'; X.beginPath(); X.arc(P.x + P.w * .22, P.y + P.h * .62, 4, 0, 7); X.fill();
  chip(P.x + P.w * .58, P.y + P.h * .3, P.w * .1, P.h * .2);
  X.fillStyle = 'rgba(255,255,255,.35)'; X.font = '600 7px monospace'; X.fillText('USB-C SUB', P.x + 8, P.y + 12);
};
DR.speaker = (ph, c, it, P, m) => {
  X.fillStyle = '#3b3f45'; rr(P.x, P.y, P.w, P.h, 7); X.fill();
  const g = X.createLinearGradient(P.x, P.y, P.x, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(0,0,0,.25)'); X.fillStyle = g; rr(P.x, P.y, P.w, P.h, 7); X.fill();
  const mx = P.x + P.w * .25, my = P.y + P.h * .22, mw = P.w * .5, mh = P.h * .56;
  X.fillStyle = '#222428'; rr(mx, my, mw, mh, 5); X.fill();
  X.fillStyle = 'rgba(160,165,175,.55)'; for (let y = my + 4; y < my + mh - 2; y += 4) for (let x = mx + 4; x < mx + mw - 2; x += 4) X.fillRect(x, y, 1.6, 1.6);
  X.fillStyle = '#e0bd62'; rr(P.x + P.w * .08, P.y + P.h * .35, 10, 6, 2); X.fill(); rr(P.x + P.w * .08, P.y + P.h * .55, 10, 6, 2); X.fill();
  X.fillStyle = 'rgba(255,255,255,.4)'; X.font = '700 7px monospace'; X.textAlign = 'left'; X.fillText('SPK 8Ω', P.x + P.w * .78, P.y + P.h * .55);
};
DR.camera = (ph, c, it, P, m) => {
  X.fillStyle = '#26282d'; rr(P.x, P.y, P.w, P.h, 6); X.fill(); X.strokeStyle = 'rgba(255,255,255,.15)'; rr(P.x + .5, P.y + .5, P.w - 1, P.h - 1, 6); X.stroke();
  const n = ['square3', 'tripleV', 'dotted', 'square4'].includes(m.cam) ? 3 : ['single', 'none'].includes(m.cam) ? 1 : 2;
  const r = Math.min(P.w, P.h) * (n === 1 ? .28 : .22);
  for (let i = 0; i < n; i++) { const vx = P.w > P.h * 1.3; lens(P.x + (vx ? P.w * (i + .5) / n : P.w * .4), P.y + (vx ? P.h * .45 : P.h * (i + .5) / n), r); }
  X.fillStyle = '#d98c2b'; X.fillRect(P.x + P.w - 6, P.y + P.h * .35, 10, 10);
  if (it.faults.includes('cam_dead') && it.known) { X.fillStyle = 'rgba(255,80,80,.0)'; }
};
DR.battery = (ph, c, it, P, m) => {
  const sw = it.faults.includes('bat_swollen');
  X.save();
  X.fillStyle = ph.fam === 'cl' ? '#2d3a4a' : '#202329'; rr(P.x, P.y, P.w, P.h, 7); X.fill();
  const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(0,0,0,.25)'); X.fillStyle = g; rr(P.x, P.y, P.w, P.h, 7); X.fill();
  if (sw) { const rg = X.createRadialGradient(P.x + P.w * .45, P.y + P.h * .45, 4, P.x + P.w / 2, P.y + P.h / 2, Math.max(P.w, P.h) * .55); rg.addColorStop(0, 'rgba(255,255,255,.35)'); rg.addColorStop(.5, 'rgba(255,255,255,.08)'); rg.addColorStop(1, 'rgba(0,0,0,.35)'); X.fillStyle = rg; rr(P.x, P.y, P.w, P.h, 7); X.fill(); X.strokeStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(P.x + 10, P.y + P.h * (.25 + i * .15)); X.quadraticCurveTo(P.x + P.w / 2, P.y + P.h * (.2 + i * .15), P.x + P.w - 10, P.y + P.h * (.28 + i * .15)); X.stroke(); } }
  const lx = P.x + P.w * .1, ly = P.y + P.h * .12, lw = P.w * .8;
  X.fillStyle = ph.fam === 'cl' ? '#c9d3dc' : '#e9e6dc'; rr(lx, ly, lw, P.h * .34, 4); X.fill();
  X.fillStyle = '#2b2b2b'; X.textAlign = 'left'; const fs = Math.max(6, P.w / 22);
  X.font = `800 ${fs * 1.15}px Nunito`; X.fillText(ph.fam === 'cl' ? 'BL-K33 Li-ion' : 'Li-ion Polymer', lx + 6, ly + fs * 1.6);
  X.font = `600 ${fs * .85}px Nunito`; X.fillText(ph.fam === 'cl' ? '3.7V  1020mAh  3.8Wh' : '3.85V ⎓ ' + (3000 + MODEL(ph.model).tier * 400) + 'mAh', lx + 6, ly + fs * 2.9);
  X.fillStyle = it.isNew ? '#3fa66b' : '#d97a2b'; X.fillRect(lx, ly + P.h * .34 - 5, lw, 5);
  X.fillStyle = 'rgba(255,255,255,.35)'; X.font = `600 ${fs * .7}px Nunito`; X.fillText('⚠ Do not puncture · Recycle', lx, P.y + P.h * .62);
  X.restore();
  if (c.glue === 'tabs' && P.inPhone) {
    const sl = ph.slots[c.id];
    if (!sl.free && sl.sealed) for (let i = 0; i < 2; i++) { if (sl.tabs[i] === 2 || (UI.tabPull && UI.tabPull.i === i)) continue; const tx = P.x + P.w * (.3 + i * .4) - 9; X.fillStyle = '#111'; rr(tx, P.y + P.h - 4, 18, 22, 3); X.fill(); X.fillStyle = '#eee'; X.font = '700 7px Nunito'; X.textAlign = 'center'; X.fillText('PULL', tx + 9, P.y + P.h + 12); }
  }
  if (ph.fam === 'cl') for (let i = 0; i < 3; i++) { X.fillStyle = '#e0bd62'; X.fillRect(P.x + P.w * (.38 + i * .1), P.y - 2, P.w * .06, 5); }
};
DR.flex = (ph, c, it, P, m) => {
  const g = X.createLinearGradient(P.x, 0, P.x + P.w, 0); g.addColorStop(0, '#c97a1e'); g.addColorStop(.5, '#e7a043'); g.addColorStop(1, '#b86c18');
  X.fillStyle = g; rr(P.x, P.y, P.w, P.h, 3); X.fill();
  X.strokeStyle = 'rgba(120,60,10,.6)'; X.lineWidth = 1; for (let i = 1; i < 4; i++) { X.beginPath(); X.moveTo(P.x + P.w * i / 4, P.y + 6); X.lineTo(P.x + P.w * i / 4, P.y + P.h - 6); X.stroke(); }
  if (it.faults.includes('flex_torn')) { const y = P.y + P.h * .55; X.fillStyle = '#2b2e33'; X.beginPath(); X.moveTo(P.x - 1, y - 3); for (let i = 0; i <= 6; i++) X.lineTo(P.x + P.w * i / 6, y + (i % 2 ? 6 : -2)); X.lineTo(P.x + P.w + 1, y + 10); for (let i = 6; i >= 0; i--) X.lineTo(P.x + P.w * i / 6, y + 9 + (i % 2 ? 4 : -1)); X.closePath(); X.fill(); }
};
DR.display = (ph, c, it, P, m, opt = {}) => {
  if (ph.fam === 'cl') { // small LCD module (back side = metal frame)
    if (opt.face) return drawLCD(ph, it, P, opt.on);
    X.fillStyle = '#9aa1a8'; rr(P.x, P.y, P.w, P.h, 4); X.fill(); X.strokeStyle = 'rgba(0,0,0,.3)'; X.stroke();
    X.fillStyle = '#cfd3d8'; rr(P.x + 6, P.y + 6, P.w - 12, P.h - 12, 3); X.fill();
    X.fillStyle = '#d98c2b'; X.fillRect(P.x + P.w * .4, P.y + P.h - 4, P.w * .2, 14);
    X.fillStyle = 'rgba(0,0,0,.4)'; X.font = '700 8px monospace'; X.textAlign = 'center'; X.fillText('LCD 128x160', P.x + P.w / 2, P.y + P.h / 2);
    if (it.faults.includes('screen_crack')) drawCracks(P.x, P.y, P.w, P.h, ph.seed + 5, .6);
    return;
  }
  if (opt.rear) { // rear of display panel (hinged)
    const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, '#cfd3d8'); g.addColorStop(1, '#8b9198');
    X.fillStyle = '#111'; rr(P.x, P.y, P.w, P.h, P.r); X.fill();
    X.fillStyle = g; rr(P.x + 8, P.y + 8, P.w - 16, P.h - 16, P.r - 8); X.fill();
    X.fillStyle = 'rgba(0,0,0,.25)'; X.font = '700 10px monospace'; X.textAlign = 'center'; X.fillText('OLED PANEL · DO NOT BEND', P.x + P.w / 2, P.y + P.h / 2);
    return;
  }
  drawScreenFront(ph, it, P, m, opt.on);
};
function drawLCD(ph, it, P, on) {
  X.fillStyle = '#111'; rr(P.x - 4, P.y - 4, P.w + 8, P.h + 8, 6); X.fill();
  X.fillStyle = on ? '#b9d5a6' : '#6f7d68'; rr(P.x, P.y, P.w, P.h, 3); X.fill();
  if (on) {
    X.fillStyle = '#20301c'; X.textAlign = 'center'; const d = new Date();
    X.font = `800 ${P.h * .32}px monospace`; X.fillText(String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'), P.x + P.w / 2, P.y + P.h * .62);
    X.font = `700 ${P.h * .1}px monospace`; X.fillText('PHONELOGY', P.x + P.w / 2, P.y + P.h * .86);
    for (let i = 0; i < 4; i++) X.fillRect(P.x + 8 + i * 6, P.y + 8 + (3 - i) * 3, 4, 4 + i * 3);
  }
  const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.2)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); X.fillStyle = g; X.fillRect(P.x, P.y, P.w, P.h);
  if (it.faults.includes('screen_crack')) drawCracks(P.x, P.y, P.w, P.h, ph.seed + 5, .6);
}
function drawScreenFront(ph, it, P, m, on) {
  X.save(); rr(P.x + 2, P.y + 2, P.w - 4, P.h - 4, m.r - 2); X.fillStyle = '#08090b'; X.fill(); X.clip();
  const home = m.front === 'home';
  const sx = P.x + (home ? 14 : 9), sy = P.y + (home ? P.h * .12 : 9), sw = P.w - (home ? 28 : 18), sh = P.h - (home ? P.h * .24 : 18);
  X.save(); rr(sx, sy, sw, sh, home ? 2 : m.r - 9); X.clip();
  if (on) {
    const t = tNow / 1000;
    const g = X.createLinearGradient(sx, sy, sx + sw, sy + sh); const hue = (ph.seed % 360);
    g.addColorStop(0, `hsl(${hue},55%,62%)`); g.addColorStop(1, `hsl(${(hue + 60) % 360},50%,30%)`); X.fillStyle = g; X.fillRect(sx, sy, sw, sh);
    for (let i = 0; i < 5; i++) { X.fillStyle = `hsla(${(hue + i * 30) % 360},70%,80%,.18)`; X.beginPath(); X.arc(sx + sw * (.2 + .15 * i) + Math.sin(t * .5 + i) * 10, sy + sh * (.3 + .1 * i), 40 + i * 12, 0, 7); X.fill(); }
    const d = new Date(); X.fillStyle = '#fff'; X.textAlign = 'center';
    X.font = `300 ${sw * .26}px Nunito`; X.fillText(String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'), sx + sw / 2, sy + sh * .26);
    X.font = `600 ${sw * .05}px Nunito`; X.fillText(d.toLocaleDateString(S.lang === 'en' ? 'en-US' : 'ru-RU', { weekday: 'long', day: 'numeric', month: 'long' }), sx + sw / 2, sy + sh * .31);
    if (ph.locked) { X.font = `700 ${sw * .05}px Nunito`; X.fillText(tr('🔒 Введите код-пароль', '🔒 Enter passcode'), sx + sw / 2, sy + sh * .75); }
    else { X.fillStyle = 'rgba(255,255,255,.85)'; rr(sx + sw * .3, sy + sh - 14, sw * .4, 5, 3); X.fill(); }
    if (it.faults.includes('screen_lines')) { const r = rng(ph.seed + Math.floor(t * 4)); for (let i = 0; i < 9; i++) { X.fillStyle = pick2(r, ['#0f0', '#f0f', '#0ff', '#fff', '#f00']); X.globalAlpha = .7; X.fillRect(sx + r() * sw, sy, 1 + r() * 3, sh); } X.globalAlpha = 1; }
  } else {
    X.fillStyle = '#0d0f13'; X.fillRect(sx, sy, sw, sh);
  }
  X.restore();
  // furniture
  X.fillStyle = '#000';
  if (m.front === 'notch') { rr(P.x + P.w * .27, P.y + 5, P.w * .46, 24, 12); X.fill(); X.fillRect(P.x + P.w * .27, P.y, P.w * .46, 16); }
  if (m.front === 'island') { rr(P.x + P.w * .35, P.y + 16, P.w * .3, 22, 11); X.fill(); }
  if (m.front === 'punch') { X.beginPath(); X.arc(P.x + P.w / 2, P.y + 24, 7, 0, 7); X.fill(); }
  if (m.front === 'fold') { X.fillStyle = 'rgba(255,255,255,.06)'; X.fillRect(P.x + P.w / 2 - 2, P.y + 6, 4, P.h - 12); X.beginPath(); X.arc(P.x + P.w * .75, P.y + 22, 6, 0, 7); X.fillStyle = '#000'; X.fill(); }
  if (m.front === 'tab') { X.beginPath(); X.arc(P.x + P.w / 2, P.y + 6, 3, 0, 7); X.fill(); }
  if (m.front === 'drop') { X.beginPath(); X.arc(P.x + P.w / 2, P.y + 14, 9, 0, 3.14); X.fill(); }
  if (home) { X.strokeStyle = '#3a3c40'; X.lineWidth = 2; X.beginPath(); X.arc(P.x + P.w / 2, P.y + P.h * .94, 18, 0, 7); X.stroke(); X.fillStyle = '#2a2b2e'; rr(P.x + P.w / 2 - 26, P.y + P.h * .05, 52, 6, 3); X.fill(); }
  else if (!['watch', 'console', 'tab', 'fold'].includes(m.front)) { X.fillStyle = '#1d1f23'; rr(P.x + P.w / 2 - 22, P.y + 4, 44, 3, 2); X.fill(); }
  if (ph.custom && ph.custom.glassTint) { }
  const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.14)'); g.addColorStop(.4, 'rgba(255,255,255,.02)'); g.addColorStop(.41, 'rgba(255,255,255,0)'); X.fillStyle = g; X.fillRect(P.x, P.y, P.w, P.h);
  if (it.faults.includes('screen_crack')) drawCracks(P.x, P.y, P.w, P.h, ph.seed + 5);
  X.restore();
}
DR.bracket = (ph, c, it, P) => {
  const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, '#eef0f3'); g.addColorStop(.6, '#b2b8c0'); g.addColorStop(1, '#8d939b');
  X.fillStyle = g; rr(P.x, P.y, P.w, P.h, 5); X.fill(); X.strokeStyle = 'rgba(0,0,0,.35)'; X.stroke();
  X.strokeStyle = 'rgba(0,0,0,.12)'; X.beginPath(); X.moveTo(P.x + 14, P.y + P.h / 2); X.lineTo(P.x + P.w - 14, P.y + P.h / 2); X.stroke();
};
DR.taptic = (ph, c, it, P) => {
  X.fillStyle = '#1f2024'; rr(P.x, P.y, P.w, P.h, 6); X.fill(); X.fillStyle = 'rgba(255,255,255,.07)'; X.fillRect(P.x + 4, P.y + 3, P.w - 8, P.h * .35);
  X.fillStyle = 'rgba(255,255,255,.5)'; X.font = '700 8px monospace'; X.textAlign = 'center'; X.fillText('HAPTIC', P.x + P.w / 2, P.y + P.h / 2 + 3);
  X.fillStyle = '#e0bd62'; rr(P.x + P.w - 12, P.y + P.h / 2 - 4, 8, 8, 2); X.fill();
};
DR.port = (ph, c, it, P, m) => {
  const g = X.createLinearGradient(P.x, 0, P.x + P.w, 0); g.addColorStop(0, '#c97a1e'); g.addColorStop(1, '#e09a3e');
  X.fillStyle = g; rr(P.x, P.y, P.w, P.h, 4); X.fill();
  if (P.inPhone) { const ph0 = phoneRect(ph); X.fillRect(ph0.x + ph0.w * .74, ph0.y + ph0.h * .625, ph0.w * .05, P.y - (ph0.y + ph0.h * .625) + 4); }
  X.fillStyle = '#a8adb4'; rr(P.x + P.w / 2 - 20, P.y + P.h - 12, 40, 11, 5); X.fill(); X.fillStyle = '#2a2c30'; rr(P.x + P.w / 2 - 15, P.y + P.h - 9, 30, 5, 2.5); X.fill();
  X.fillStyle = '#1a1b1e'; X.beginPath(); X.arc(P.x + P.w * .18, P.y + P.h * .5, 4, 0, 7); X.fill();
};
DR.housing = (ph, c, it, P, m) => {
  const bat = TPL.cl.comps.find(k => k.id === 'battery');
  X.save(); X.beginPath(); X.roundRect(P.x, P.y, P.w, P.h, m.r - 6);
  if (P.inPhone) { const br = compRect(ph, bat); X.roundRect(br.x - 4, br.y - 4, br.w + 8, br.h + 8, 6); }
  X.fillStyle = '#2a2d32'; X.fill('evenodd'); X.clip('evenodd');
  const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.08)'); g.addColorStop(1, 'rgba(0,0,0,.25)'); X.fillStyle = g; X.fillRect(P.x, P.y, P.w, P.h);
  X.strokeStyle = 'rgba(255,255,255,.06)'; for (let i = 0; i < 8; i++) { X.beginPath(); X.moveTo(P.x + 10, P.y + P.h * (.72 + i * .025)); X.lineTo(P.x + P.w - 10, P.y + P.h * (.72 + i * .025)); X.stroke(); }
  X.fillStyle = '#c9a24a'; X.fillRect(P.x + P.w * .2, P.y + P.h * .07, P.w * .6, 4);
  X.restore();
};
// default fallback
DR._ = (ph, c, it, P) => { X.fillStyle = '#555'; rr(P.x, P.y, P.w, P.h, 4); X.fill(); };

function drawItem(ph, c, it, P, m, opt) { (DR[c.kind] || DR._)(ph, c, it, P, m, opt || {}); drawDirt(it, P, false); }
function drawDirt(it, P, edgeMode) {
  for (const d of it.dirt) {
    if (d.hp <= 0 || !!d.edge !== edgeMode) continue;
    const x = P.x + d.x * P.w, y = edgeMode ? P.y + P.h / 2 : P.y + d.y * P.h, a = clamp(d.hp, 0, 1);
    const r = edgeMode ? d.r : d.r * Math.min(1, P.w / 200 + .3);
    if (d.t === 'grime') { const g = X.createRadialGradient(x, y, 1, x, y, r); g.addColorStop(0, `rgba(92,70,48,${.42 * a})`); g.addColorStop(1, 'rgba(92,70,48,0)'); X.fillStyle = g; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); const rd = rng(Math.floor(d.x * 1e4)); for (let i = 0; i < 6; i++) { X.fillStyle = `rgba(255,255,255,${.12 * a})`; X.beginPath(); X.arc(x + (rd() - .5) * r, y + (rd() - .5) * r, 2 + rd() * 3, 0, 7); X.fill(); } }
    if (d.t === 'dust') { const rd = rng(Math.floor(d.x * 1e4 + d.y * 99)); for (let i = 0; i < 14; i++) { X.fillStyle = `rgba(225,220,210,${.65 * a})`; X.beginPath(); X.arc(x + (rd() - .5) * r * 1.6, y + (rd() - .5) * r * (edgeMode ? .5 : 1.6), .8 + rd() * 1.6, 0, 7); X.fill(); } }
    if (d.t === 'lint') { const rd = rng(Math.floor(d.x * 1e5)); X.strokeStyle = `rgba(200,195,185,${.9 * a})`; X.lineWidth = 1.1; for (let i = 0; i < 7; i++) { X.beginPath(); X.moveTo(x + (rd() - .5) * r * 2, y + (rd() - .5) * 8); X.quadraticCurveTo(x + (rd() - .5) * r * 3, y + (rd() - .5) * 10, x + (rd() - .5) * r * 2, y + (rd() - .5) * 8); X.stroke(); } }
    if (d.t === 'corr') { const rd = rng(Math.floor(d.x * 1e4 + d.y * 77)); for (let i = 0; i < 10; i++) { X.fillStyle = i % 3 ? `rgba(110,170,120,${.75 * a})` : `rgba(235,240,220,${.8 * a})`; X.beginPath(); X.arc(x + (rd() - .5) * r * 1.4, y + (rd() - .5) * r * 1.4, 1.5 + rd() * r * .35, 0, 7); X.fill(); } }
  }
}

// ---------- phone ----------
function drawFrame(ph, P, m, side) {
  X.save(); X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 24; X.shadowOffsetY = 12; X.shadowOffsetX = 4;
  X.fillStyle = m.frame; rr(P.x, P.y, P.w, P.h, P.r); X.fill(); X.restore();
  const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.45)'); g.addColorStop(.5, 'rgba(255,255,255,.05)'); g.addColorStop(1, 'rgba(0,0,0,.35)');
  X.fillStyle = g; rr(P.x, P.y, P.w, P.h, P.r); X.fill();
  // interior base
  X.fillStyle = side === 'back' ? (ph.fam === 'cl' ? '#1b1d20' : '#5a6068') : '#3e434a';
  rr(P.x + 5, P.y + 5, P.w - 10, P.h - 10, P.r - 5); X.fill();
  const g2 = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g2.addColorStop(0, 'rgba(255,255,255,.1)'); g2.addColorStop(1, 'rgba(0,0,0,.3)'); X.fillStyle = g2; rr(P.x + 5, P.y + 5, P.w - 10, P.h - 10, P.r - 5); X.fill();
  // battery recess
  const bat = T_(ph).comps.find(c => c.id === 'battery');
  if (bat && bat.side === side) { const b = compRect(ph, bat); X.fillStyle = 'rgba(0,0,0,.28)'; rr(b.x - 3, b.y - 3, b.w + 6, b.h + 6, 8); X.fill(); X.fillStyle = 'rgba(255,255,255,.04)'; X.font = '700 10px Nunito'; X.textAlign = 'center'; X.fillText('BATTERY', b.x + b.w / 2, b.y + b.h / 2); }
  if (ph.fam === 'bk' && side === 'front') { X.fillStyle = 'rgba(0,0,0,.4)'; rr(P.x + P.w * .2, P.y + P.h * .3, P.w * .12, P.h * .03, 3); X.fill(); }
  // side buttons
  if (!T_(ph).land && m.type !== 'watch') X.fillStyle = shade(m.frame, -.15), X.fillRect(P.x + P.w - 1, P.y + P.h * .22, 3, 46), X.fillRect(P.x - 2, P.y + P.h * .18, 3, 30), X.fillRect(P.x - 2, P.y + P.h * .26, 3, 30);
  if (m.type === 'watch') { X.fillStyle = shade(m.frame, -.2); rr(P.x + P.w - 2, P.y + P.h * .3, 10, 34, 4); X.fill(); }
}
// grime on non-removable shells
function drawShellDirt(ph, P, side) { drawDirt({ dirt: ph.shell[side] }, P, false); }

function drawPhone(ph) {
  const m = MODEL(ph.model), P = phoneRect(ph), side = ph.side, T = T_(ph);
  drawFrame(ph, P, m, side);
  const comps = T.comps.filter(c => c.side === side).sort((a, b) => a.z - b.z);
  // front-open phones: static back; classic phones: static front shell
  if (ph.fam === 'fr' && side === 'back') drawFrBack(ph, P, m);
  for (const c of comps) {
    const sl = ph.slots[c.id], it = itemOf(ph, c.id);
    if (!it || sl.hinged) continue;
    if (UI.drag && UI.drag.lifting === c.id) continue;
    const r = compRect(ph, c, P); r.inPhone = 1; r.r = m.r;
    const lift = (sl.gap && !sl.free) ? 2 : 0;
    if (lift) { X.save(); X.translate(0, -lift); }
    if (c.kind === 'display' && ph.fam !== 'cl') drawItem(ph, c, it, Object.assign(r, { r: m.r }), m, { on: ph.powered });
    else drawItem(ph, c, it, r, m);
    if (lift) X.restore();
  }
  if (ph.fam === 'cl' && side === 'front') { if (m.front === 'keys' || m.front === 'flip') drawClFront(ph, P, m); else drawRetroFront(ph, P, m); }
  if (ph.fam === 'lp' && side === 'front') drawLpFront(ph, P, m);
  if (ph.fam === 'cn' && side === 'front') drawCnFront(ph, P, m);
  if (ph.fam === 'bk' && side === 'front' && !installed(ph, 'display')) { X.fillStyle = 'rgba(255,255,255,.25)'; X.font = '700 11px Nunito'; X.textAlign = 'center'; X.fillText(tr('Рамка дисплея', 'Display frame'), P.x + P.w / 2, P.y + P.h / 2); }
  if (ph.fam === 'fr' && side === 'back') drawShellDirt(ph, P, 'back');
  // connectors and screws
  drawConns(ph, P, side);
  drawScrews(ph, P, side);
  drawGlueFx(ph, P, side);
  drawAssist(ph, P, side);
  // hinged display
  if (ph.fam === 'fr' && side === 'front' && ph.slots.display.hinged && ph.slots.display.item) drawHinged(ph);
  drawEdge(ph);
}
function drawFrBack(ph, P, m) {
  const col = ph.custom && ph.custom.wrap ? wrapFill(P.x, P.y, P.w, P.h, ph.custom.wrap) : m.col;
  X.save(); rr(P.x + 3, P.y + 3, P.w - 6, P.h - 6, m.r - 3); X.clip();
  X.fillStyle = col; X.fillRect(P.x, P.y, P.w, P.h);
  if (ph.custom) drawFinish(P.x, P.y, P.w, P.h, ph.custom.finish, ph.seed);
  const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.25)'); g.addColorStop(.4, 'rgba(255,255,255,.04)'); g.addColorStop(1, 'rgba(0,0,0,.2)'); X.fillStyle = g; X.fillRect(P.x, P.y, P.w, P.h);
  drawCams(m, P.x, P.y, P.w, P.h, typeof col === 'string' ? col : '#888');
  if (ph.custom) for (const s of ph.custom.stickers) drawSticker(s.s, P.x + s.x * P.w, P.y + s.y * P.h, s.sc, s.rot);
  X.restore();
}
function drawClFront(ph, P, m) {
  // front shell with window + keypad, drawn over interior
  X.save(); rr(P.x + 2, P.y + 2, P.w - 4, P.h - 4, m.r - 2); X.fillStyle = shade(m.col, -.25); X.fill();
  const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.2)'); g.addColorStop(1, 'rgba(0,0,0,.25)'); X.fillStyle = g; X.fill(); X.restore();
  // earpiece
  X.fillStyle = '#111'; rr(P.x + P.w / 2 - 20, P.y + 16, 40, 5, 3); X.fill();
  // display window (mirror x: front view)
  const d = T_(ph).comps.find(c => c.id === 'display'); const r = compRect(ph, d, P);
  const it = itemOf(ph, 'display');
  if (it) drawLCD(ph, it, { x: r.x + 6, y: r.y + 14, w: r.w - 12, h: r.h - 28 }, ph.powered); else { X.fillStyle = '#0a0a0a'; rr(r.x, r.y + 10, r.w, r.h - 20, 4); X.fill(); }
  // keypad
  const ky = P.y + P.h * .5, kh = P.h * .44;
  X.fillStyle = '#d8dce0'; rr(P.x + P.w * .3, ky, P.w * .4, kh * .16, 10); X.fill(); X.fillStyle = '#9aa0a6'; X.beginPath(); X.arc(P.x + P.w / 2, ky + kh * .08, 8, 0, 7); X.fill();
  for (let r0 = 0; r0 < 4; r0++) for (let c0 = 0; c0 < 3; c0++) {
    const kx = P.x + P.w * (.14 + c0 * .26), yy = ky + kh * (.22 + r0 * .195);
    X.fillStyle = '#e9ecef'; rr(kx, yy, P.w * .2, kh * .15, 8); X.fill(); X.fillStyle = 'rgba(0,0,0,.08)'; rr(kx, yy + kh * .1, P.w * .2, kh * .05, 6); X.fill();
    X.fillStyle = '#2b2f33'; X.font = '800 14px Nunito'; X.textAlign = 'center'; X.fillText('123456789*0#'[r0 * 3 + c0], kx + P.w * .1, yy + kh * .1);
  }
  if (m.front === 'flip') { X.fillStyle = shade(m.col, -.4); X.fillRect(P.x + 4, P.y + P.h * .465, P.w - 8, 12); X.fillStyle = 'rgba(255,255,255,.15)'; X.fillRect(P.x + 4, P.y + P.h * .465, P.w - 8, 3); }
  drawShellDirt(ph, P, 'front');
}
function connRect(ph, cn, P) { P = P || phoneRect(ph); return { x: P.x + cn.p[0] * P.w - cn.w * P.w / 2, y: P.y + cn.p[1] * P.h - cn.h * P.h / 2, w: cn.w * P.w, h: cn.h * P.h }; }
function connAccessible(ph, cn) {
  const host = compDef(ph, cn.host);
  return installed(ph, cn.host) && !pointCovered(ph, host.side, cn.p[0], cn.p[1], host.z + 5);
}
function drawConns(ph, P, side) {
  for (const cn of T_(ph).conns) {
    const host = compDef(ph, cn.host);
    if (host.side !== side || !installed(ph, cn.host)) continue;
    if (pointCovered(ph, side, cn.p[0], cn.p[1], host.z + 5)) continue;
    const r = connRect(ph, cn, P), on = ph.conns[cn.id], linked = installed(ph, cn.link);
    X.fillStyle = '#d8d2c0'; rr(r.x - 2, r.y - 2, r.w + 4, r.h + 4, 2); X.fill(); X.fillStyle = '#26272b'; rr(r.x, r.y, r.w, r.h, 2); X.fill();
    if (linked) {
      const lx = on ? 0 : 5, ly = on ? 0 : -7;
      X.save(); X.translate(lx, ly); if (!on) { X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 6; X.shadowOffsetY = 4; }
      X.fillStyle = '#d98c2b'; X.fillRect(r.x + r.w * .25, r.y + r.h * .5, r.w * .5, cn.link === 'battery' ? -r.h * 1.2 : r.h * 1.4);
      X.fillStyle = on ? '#121316' : '#2a2c31'; rr(r.x + 1, r.y + 1, r.w - 2, r.h - 2, 2); X.fill();
      X.fillStyle = 'rgba(255,255,255,.18)'; X.fillRect(r.x + 3, r.y + 2, r.w - 6, 2);
      X.restore();
    }
    if (UI.hover && UI.hover.type === 'conn' && UI.hover.id === cn.id) { X.strokeStyle = '#ffd98a'; X.lineWidth = 2; rr(r.x - 5, r.y - 5, r.w + 10, r.h + 10, 4); X.stroke(); }
  }
}
function screwPos(ph, c, i, P) {
  P = P || phoneRect(ph); const s = c.screws[i];
  if (c.edgeScrews) { const E = edgeRect(ph); return { x: E.x + s[0] * E.w, y: E.y + E.h / 2, edge: 1 }; }
  return { x: P.x + s[0] * P.w, y: P.y + s[1] * P.h };
}
function screwAccessible(ph, c, i) {
  if (!installed(ph, c.id) || ph.slots[c.id].hinged) return false;
  if (c.edgeScrews) return true;
  return !pointCovered(ph, c.side, c.screws[i][0], c.screws[i][1], c.z);
}
function drawScrews(ph, P, side) {
  for (const c of T_(ph).comps) {
    if (!c.screws || c.edgeScrews || c.side !== side || !installed(ph, c.id) || ph.slots[c.id].hinged) continue;
    if (UI.drag && UI.drag.lifting === c.id) continue;
    c.screws.forEach((s, i) => {
      if (!screwAccessible(ph, c, i)) return;
      const p = screwPos(ph, c, i, P), hv = UI.hover && UI.hover.type === 'screw' && UI.hover.c === c.id && UI.hover.i === i;
      const sp = UI.spin && UI.spin.c === c.id && UI.spin.i === i ? UI.spin : null;
      drawScrew(p.x, p.y, panelBit(ph, c), sp ? 1 : ph.slots[c.id].screws[i], hv && UI.tool === 'driver', sp ? sp.p * 14 : 0, sp ? (sp.dir === 'out' ? sp.p : 1 - sp.p) : 0);
    });
  }
}
function drawGlueFx(ph, P, side) {
  for (const c of T_(ph).comps) {
    if (c.side !== side || !c.glue || !installed(ph, c.id)) continue;
    const sl = ph.slots[c.id], r = compRect(ph, c, P);
    if (c.glue === 'pry' && !sl.free && !sl.hinged) {
      if (sl.heat.some(h => h > .02)) for (let i = 0; i < 18; i++) { const h = sl.heat[i]; if (h < .02) continue; const cx = r.x + (i % 3 + .5) * r.w / 3, cy = r.y + (Math.floor(i / 3) + .5) * r.h / 6; const g = X.createRadialGradient(cx, cy, 2, cx, cy, r.w / 3); g.addColorStop(0, `rgba(255,140,60,${.32 * h})`); g.addColorStop(1, 'rgba(255,140,60,0)'); X.fillStyle = g; X.fillRect(cx - r.w / 3, cy - r.w / 3, r.w / 1.5, r.w / 1.5); }
      if (sl.gap) {
        X.strokeStyle = 'rgba(0,0,0,.6)'; X.lineWidth = 2; X.beginPath(); X.moveTo(r.x + r.w * .3, r.y + r.h - 2); X.lineTo(r.x + r.w * .7, r.y + r.h - 2); X.stroke();
        for (let i = 0; i < 12; i++) { const s = segPoint(r, i); if (sl.pry[i] >= 1) { X.fillStyle = ['#5bc0be', '#f2a65a', '#e56b6f', '#9b8cf2'][i % 4]; X.save(); X.translate(s.x, s.y); X.rotate(s.a); X.beginPath(); X.moveTo(0, -2); X.lineTo(16, -9); X.lineTo(16, 9); X.closePath(); X.fill(); X.restore(); } else { X.fillStyle = 'rgba(255,217,138,.8)'; X.beginPath(); X.arc(s.x, s.y, 3, 0, 7); X.fill(); } }
      }
    }
    if (sl.adhesive && !sl.sealed) { }
  }
  // adhesive applied on empty glued slots
  for (const c of T_(ph).comps) {
    if (c.side !== side || !c.glue || c.glue === 'snap' || installed(ph, c.id) || !ph.slots[c.id].adhesive) continue;
    const r = compRect(ph, c, P); X.strokeStyle = 'rgba(255,255,255,.75)'; X.lineWidth = 5; X.setLineDash([14, 6]); rr(r.x + 8, r.y + 8, r.w - 16, r.h - 16, 10); X.stroke(); X.setLineDash([]);
  }
}
// perimeter segment i (0..11) point for rect r: top 0-2, right 3-5, bottom 6-8, left 9-11
function segPoint(r, i) {
  const k = i % 3, f = (k + .5) / 3;
  if (i < 3) return { x: r.x + r.w * f, y: r.y, a: -1.57 };
  if (i < 6) return { x: r.x + r.w, y: r.y + r.h * f, a: 0 };
  if (i < 9) return { x: r.x + r.w * (1 - f), y: r.y + r.h, a: 1.57 };
  return { x: r.x, y: r.y + r.h * (1 - f), a: 3.14 };
}
function drawHinged(ph) {
  const H = hingeRect(ph), m = MODEL(ph.model), it = itemOf(ph, 'display');
  X.save(); X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 18; X.shadowOffsetY = 8;
  X.fillStyle = '#111'; rr(H.x, H.y, H.w, H.h, H.r); X.fill(); X.restore();
  DR.display(ph, compDef(ph, 'display'), it, H, m, { rear: 1 });
  drawDirt(it, H, false);
  // flex cables to connectors
  const P = phoneRect(ph);
  for (const id of ['c_dsp1', 'c_dsp2']) {
    const cn = T_(ph).conns.find(c => c.id === id), r = connRect(ph, cn, P), on = ph.conns[id];
    const sx = H.x + 14, sy = H.y + H.h * (id === 'c_dsp1' ? .1 : .16);
    X.strokeStyle = '#d98c2b'; X.lineWidth = 9; X.lineCap = 'butt'; X.beginPath(); X.moveTo(sx, sy);
    const ex = on ? r.x + r.w / 2 : P.x + P.w + 8, ey = on ? r.y + r.h / 2 : sy;
    if (connAccessible(ph, cn) || !on) X.bezierCurveTo(sx - 30, sy, ex + 30, ey, ex, ey); else X.lineTo(P.x + P.w - 4, sy);
    X.stroke();
  }
}
function drawEdge(ph) {
  const E = edgeRect(ph), m = MODEL(ph.model), T = T_(ph);
  X.save(); X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 8; X.shadowOffsetY = 3;
  const g = X.createLinearGradient(0, E.y, 0, E.y + E.h); g.addColorStop(0, shade(m.frame, .35)); g.addColorStop(.5, m.frame); g.addColorStop(1, shade(m.frame, -.3));
  X.fillStyle = g; rr(E.x, E.y, E.w, E.h, E.h / 2); X.fill(); X.restore();
  const cx = E.x + E.w / 2, cy = E.y + E.h / 2;
  const port = T.edge.port;
  X.fillStyle = '#111215';
  if (port === 'usbc') { rr(cx - 22, cy - 7, 44, 14, 7); X.fill(); X.fillStyle = '#3b3e44'; rr(cx - 14, cy - 2, 28, 4, 2); X.fill(); }
  else if (port === 'light') { rr(cx - 19, cy - 5.5, 38, 11, 5.5); X.fill(); }
  else { X.beginPath(); X.arc(cx, cy, 7, 0, 7); X.fill(); X.fillStyle = '#c9a24a'; X.beginPath(); X.arc(cx, cy, 2, 0, 7); X.fill(); }
  X.fillStyle = '#16171a';
  for (let i = 0; i < 6; i++) { X.beginPath(); X.arc(E.x + E.w * (ph.fam === 'fr' ? .66 : .72) + i * 9, cy, 2.6, 0, 7); X.fill(); }
  for (let i = 0; i < 3; i++) { X.beginPath(); X.arc(E.x + E.w * .26 + i * 9, cy, 2.2, 0, 7); X.fill(); }
  // edge dirt: from installed items
  for (const c of T.comps) { const it = itemOf(ph, c.id); if (it && it.dirt.some(d => d.edge && d.hp > 0)) drawDirt(it, E, true); }
  const disp = T.comps.find(c => c.edgeScrews);
  if (disp && installed(ph, disp.id) && !ph.slots[disp.id].hinged) disp.screws.forEach((s, i) => { const p = screwPos(ph, disp, i); const hv = UI.hover && UI.hover.type === 'screw' && UI.hover.c === disp.id && UI.hover.i === i; const sp = UI.spin && UI.spin.c === disp.id && UI.spin.i === i ? UI.spin : null; drawScrew(p.x, p.y, disp.bit, sp ? 1 : ph.slots[disp.id].screws[i], hv && UI.tool === 'driver', sp ? sp.p * 14 : 0, sp ? (sp.dir === 'out' ? sp.p : 1 - sp.p) : 0); });
  X.fillStyle = 'rgba(255,255,255,.45)'; X.font = '700 10px Nunito'; X.textAlign = 'center'; X.fillText(tr('нижний торец', 'bottom edge'), cx, E.y + E.h + 13);
}

// ---------- organizer, tray, meter ----------
function drawOrganizer(ph) {
  const O = ORG;
  X.save(); X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 10; X.shadowOffsetY = 4;
  X.fillStyle = '#c9ccd1'; rr(O.x, O.y - 28, O.w, O.h + 28, 12); X.fill(); X.restore();
  X.fillStyle = '#2b2d31'; X.font = '800 12px Nunito'; X.textAlign = 'left'; X.fillText(tr('Магнитный коврик', 'Magnetic mat'), O.x + 12, O.y - 9);
  const list = ph ? T_(ph).comps.filter(c => c.screws) : [];
  const cw = (O.w - 24) / 2, chh = (O.h - 20) / 4;
  for (let i = 0; i < 8; i++) {
    const cx = O.x + 8 + (i % 2) * (cw + 8), cy = O.y + 4 + Math.floor(i / 2) * (chh + 4);
    X.fillStyle = '#e8eaed'; rr(cx, cy, cw, chh, 8); X.fill(); X.strokeStyle = 'rgba(0,0,0,.12)'; X.stroke();
    const c = list[i]; if (!c) continue;
    X.fillStyle = '#5a5f66'; X.font = '700 9.5px Nunito'; X.textAlign = 'left';
    const nm = L(KINDS[c.kind]); X.fillText(nm.length > 16 ? nm.slice(0, 15) + '…' : nm, cx + 6, cy + 13);
    X.fillStyle = '#8a9097'; X.font = '600 8.5px Nunito'; X.fillText(L(BITS[c.bit]), cx + 6, cy + chh - 6);
    const sl = ph.slots[c.id]; let k = 0;
    sl.screws.forEach((v, j) => { if (!v) { drawScrew(cx + 14 + (k % 4) * 15, cy + 28 + Math.floor(k / 4) * 15, c.bit, 1, false, j); k++; } });
  }
}
function trayCell(i) { const cw = TRAY.w / 2 - 6, ch = (TRAY.h - 40) / TRAY.rows - 6; return { x: TRAY.x + 4 + (i % 2) * (cw + 4), y: TRAY.y + 34 + Math.floor(i / 2) * (ch + 6), w: cw, h: ch }; }
function drawTray(ph) {
  X.save(); X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 12; X.shadowOffsetY = 5;
  X.fillStyle = '#e9dfcd'; rr(TRAY.x - 4, TRAY.y, TRAY.w + 4, TRAY.h, 14); X.fill(); X.restore();
  X.fillStyle = '#4a3a2a'; X.font = '800 13px Nunito'; X.textAlign = 'left'; X.fillText(tr('Лоток деталей', 'Parts tray'), TRAY.x + 10, TRAY.y + 22);
  for (let i = 0; i < 14; i++) { const c = trayCell(i); X.fillStyle = '#d8cbb4'; rr(c.x, c.y, c.w, c.h, 9); X.fill(); X.fillStyle = 'rgba(0,0,0,.06)'; rr(c.x + 2, c.y + 2, c.w - 4, 8, 6); X.fill(); }
  if (!ph) return;
  ph.tray.forEach((u, i) => {
    if (i >= 14) return; const it = ph.items[u]; if (!it) return;
    if (UI.drag && UI.drag.item === u) return;
    const cell = trayCell(i); drawTrayItem(ph, it, cell);
  });
}
function drawTrayItem(ph, it, cell, alpha) {
  const c = compDef(ph, it.comp), P = phoneRect(ph), r = compRect(ph, c, P);
  const m = MODEL(ph.model);
  const sc = Math.min((cell.w - 14) / r.w, (cell.h - 26) / r.h, 1);
  const w = r.w * sc, h = r.h * sc;
  X.save(); if (alpha) X.globalAlpha = alpha;
  X.translate(cell.x + (cell.w - w) / 2, cell.y + 6 + (cell.h - 26 - h) / 2); X.scale(sc, sc);
  X.shadowColor = 'rgba(0,0,0,.3)'; X.shadowBlur = 6;
  const R0 = { x: 0, y: 0, w: r.w, h: r.h, r: m.r };
  if (it.kind === 'display' && ph.fam !== 'cl') drawScreenFront(ph, it, R0, m, false); else (DR[it.kind] || DR._)(ph, c, it, R0, m, {});
  X.shadowBlur = 0; drawDirt(it, R0, false);
  X.restore();
  X.fillStyle = '#4a3a2a'; X.font = '700 9.5px Nunito'; X.textAlign = 'center';
  const nm = L(KINDS[it.kind]); X.fillText(nm.length > 20 ? nm.slice(0, 19) + '…' : nm, cell.x + cell.w / 2, cell.y + cell.h - 6);
  if (it.isNew) { X.fillStyle = '#3fa66b'; rr(cell.x + 4, cell.y + 4, 34, 14, 7); X.fill(); X.fillStyle = '#fff'; X.font = '800 9px Nunito'; X.fillText(tr('НОВАЯ', 'NEW'), cell.x + 21, cell.y + 14); }
  if (it.known && it.faults.length) { X.fillStyle = '#d9534f'; rr(cell.x + cell.w - 40, cell.y + 4, 36, 14, 7); X.fill(); X.fillStyle = '#fff'; X.font = '800 9px Nunito'; X.fillText(tr('БРАК', 'BAD'), cell.x + cell.w - 22, cell.y + 14); }
}
function drawMeter() {
  const M = METER;
  X.save(); X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 10; X.shadowOffsetY = 4;
  X.fillStyle = '#f0b429'; rr(M.x, M.y, M.w, M.h, 14); X.fill(); X.restore();
  X.fillStyle = '#2b2d31'; rr(M.x + 10, M.y + 10, M.w - 20, 54, 6); X.fill();
  X.fillStyle = '#9fc59a'; rr(M.x + 14, M.y + 14, M.w - 28, 46, 4); X.fill();
  const rd = UI.meter;
  X.fillStyle = '#1f3020'; X.textAlign = 'right'; X.font = '800 22px monospace';
  X.fillText(rd ? rd.val : '-.--', M.x + M.w - 20, M.y + 44);
  X.font = '700 9px Nunito'; X.textAlign = 'left'; X.fillText(rd ? rd.what : tr('Мультиметр', 'Multimeter'), M.x + 18, M.y + 26);
  X.fillStyle = '#2b2d31'; X.font = '700 10px Nunito'; X.textAlign = 'left';
  X.fillText(rd ? rd.norm : tr('Щёлкни щупом по детали', 'Probe a part'), M.x + 12, M.y + 82);
  if (rd) { X.fillStyle = rd.ok ? '#2d7a46' : '#b23b3b'; X.font = '800 11px Nunito'; X.fillText(rd.verdict, M.x + 12, M.y + 99); }
  // dial
  X.fillStyle = '#2b2d31'; X.beginPath(); X.arc(M.x + M.w - 26, M.y + 88, 14, 0, 7); X.fill(); X.strokeStyle = '#f0b429'; X.lineWidth = 2; X.beginPath(); X.moveTo(M.x + M.w - 26, M.y + 88); X.lineTo(M.x + M.w - 34, M.y + 78); X.stroke();
}

// ---------- decor & cat ----------
const CAT = { x: 220, y: 790, state: 'sleep', t: 0, hearts: [] };
function drawDecor() {
  const d = S.owned;
  if (d.catbed) {
    X.save(); X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 12; X.shadowOffsetY = 5;
    X.fillStyle = '#b5838d'; X.beginPath(); X.ellipse(CAT.x, CAT.y, 92, 62, 0, 0, 7); X.fill(); X.restore();
    X.fillStyle = '#e5c6c9'; X.beginPath(); X.ellipse(CAT.x, CAT.y + 4, 74, 46, 0, 0, 7); X.fill();
    drawCat(CAT.x, CAT.y);
  }
  if (d.mug) { const x = 700, y = 836; X.save(); X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 8; X.shadowOffsetY = 4; X.fillStyle = '#e07a5f'; X.beginPath(); X.arc(x, y, 26, 0, 7); X.fill(); X.restore(); X.fillStyle = '#5b3a26'; X.beginPath(); X.arc(x, y, 20, 0, 7); X.fill(); X.fillStyle = 'rgba(255,255,255,.25)'; X.beginPath(); X.arc(x - 6, y - 6, 6, 0, 7); X.fill(); X.strokeStyle = '#e07a5f'; X.lineWidth = 7; X.beginPath(); X.arc(x + 30, y, 10, -1.2, 1.2); X.stroke(); for (let i = 0; i < 3; i++) { X.strokeStyle = 'rgba(255,255,255,.18)'; X.lineWidth = 3; X.beginPath(); const t = tNow / 900 + i; X.moveTo(x - 8 + i * 8, y - 10); X.bezierCurveTo(x - 14 + i * 8 + Math.sin(t) * 6, y - 30, x + i * 8 + Math.cos(t) * 6, y - 40, x - 6 + i * 8, y - 60); X.stroke(); } }
  if (d.duck) { const x = 776, y = 846; X.fillStyle = '#ffd23f'; X.beginPath(); X.ellipse(x, y, 20, 15, 0, 0, 7); X.fill(); X.beginPath(); X.arc(x + 10, y - 12, 10, 0, 7); X.fill(); X.fillStyle = '#f28c28'; X.beginPath(); X.ellipse(x + 21, y - 10, 6, 3, 0, 0, 7); X.fill(); X.fillStyle = '#222'; X.beginPath(); X.arc(x + 13, y - 15, 1.8, 0, 7); X.fill(); }
  if (d.cactus) { const x = 838, y = 840; X.fillStyle = '#c96f4a'; rr(x - 18, y - 4, 36, 30, 5); X.fill(); X.fillStyle = '#5f9e6e'; rr(x - 10, y - 46, 20, 46, 10); X.fill(); rr(x + 8, y - 30, 14, 8, 4); X.fill(); rr(x + 14, y - 40, 8, 18, 4); X.fill(); X.fillStyle = '#f7a8c8'; X.beginPath(); X.arc(x, y - 46, 5, 0, 7); X.fill(); }
  if (d.photo) { const x = 896, y = 832; X.save(); X.translate(x, y); X.rotate(-.12); X.fillStyle = '#7a5230'; X.fillRect(-28, -34, 56, 64); X.fillStyle = '#efe6d6'; X.fillRect(-22, -28, 44, 52); X.fillStyle = '#c9b8a0'; X.fillRect(-22, 6, 44, 18); X.fillStyle = '#e8b996'; X.beginPath(); X.arc(0, -8, 9, 0, 7); X.fill(); X.fillStyle = '#d9d9d9'; X.beginPath(); X.arc(0, -3, 7, 0, 3.14); X.fill(); X.fillStyle = '#5a6e4a'; X.fillRect(-12, 4, 24, 20); X.restore(); }
  if (d.plant) { const x = 60, y = 870; X.fillStyle = '#b5653d'; X.beginPath(); X.arc(x, y, 34, 0, 7); X.fill(); X.fillStyle = '#4b2e1e'; X.beginPath(); X.arc(x, y, 26, 0, 7); X.fill(); for (let i = 0; i < 9; i++) { const a = i * .7 + Math.sin(tNow / 2000 + i) * .03; X.fillStyle = i % 2 ? '#4f8a5b' : '#3c7048'; X.save(); X.translate(x, y); X.rotate(a); X.beginPath(); X.ellipse(30, 0, 34, 12, 0, 0, 7); X.fill(); X.strokeStyle = 'rgba(255,255,255,.15)'; X.beginPath(); X.moveTo(0, 0); X.lineTo(60, 0); X.stroke(); X.restore(); } }
}
function drawCat(x, y) {
  const br = Math.sin(tNow / 700) * 1.5;
  X.save(); X.translate(x, y);
  X.fillStyle = '#e39b4e'; X.beginPath(); X.ellipse(0, 0, 50 + br, 34 + br * .6, 0, 0, 7); X.fill();
  X.strokeStyle = '#c47a33'; X.lineWidth = 4; for (let i = -2; i <= 2; i++) { X.beginPath(); X.arc(0, 0, 32 + br, -1.2 + i * .25, -1.05 + i * .25); X.stroke(); }
  X.fillStyle = '#e39b4e'; X.beginPath(); X.ellipse(36, 18, 34, 10, .5, 0, 7); X.fill(); // tail
  X.beginPath(); X.arc(-34, 4, 22, 0, 7); X.fill(); // head
  X.beginPath(); X.moveTo(-50, -8); X.lineTo(-46, -30); X.lineTo(-34, -16); X.fill(); X.beginPath(); X.moveTo(-28, -16); X.lineTo(-18, -30); X.lineTo(-16, -6); X.fill();
  X.fillStyle = '#f6c9a0'; X.beginPath(); X.moveTo(-46, -12); X.lineTo(-44, -24); X.lineTo(-37, -15); X.fill();
  X.strokeStyle = '#5a3a20'; X.lineWidth = 1.8; X.beginPath(); X.arc(-42, 6, 4, .2, 2.9); X.stroke(); X.beginPath(); X.arc(-28, 6, 4, .2, 2.9); X.stroke();
  X.fillStyle = '#e58fae'; X.beginPath(); X.arc(-35, 12, 2.4, 0, 7); X.fill();
  X.restore();
  for (const h of CAT.hearts) { X.globalAlpha = Math.max(0, h.l); X.fillStyle = '#ef6f8f'; X.font = '20px serif'; X.fillText('♥', h.x, h.y); X.globalAlpha = 1; }
  if (CAT.zz) { X.fillStyle = 'rgba(255,255,255,.6)'; X.font = '700 14px Nunito'; const t = (tNow / 1000) % 3; X.fillText('z', x - 70, y - 36 - t * 8); X.fillText('Z', x - 80, y - 52 - t * 8); }
}
function drawLights() {
  if (!S.owned.lights) return;
  X.strokeStyle = 'rgba(40,30,20,.7)'; X.lineWidth = 1.5; X.beginPath();
  for (let x = 110; x <= 1170; x += 10) X.lineTo(x, 60 + Math.sin(x / 70) * 8 + 8);
  X.stroke();
  const cols = ['#ffd27a', '#ff9fb2', '#9fe3ff', '#c3ff9f'];
  for (let i = 0, x = 130; x < 1170; x += 48, i++) {
    const y = 60 + Math.sin(x / 70) * 8 + 14, on = .6 + .4 * Math.sin(tNow / 600 + i);
    const g = X.createRadialGradient(x, y, 1, x, y, 22); g.addColorStop(0, cols[i % 4]); g.addColorStop(1, 'rgba(255,220,150,0)');
    X.globalAlpha = on * .5; X.fillStyle = g; X.beginPath(); X.arc(x, y, 22, 0, 7); X.fill(); X.globalAlpha = 1;
    X.fillStyle = cols[i % 4]; X.beginPath(); X.ellipse(x, y, 4, 6, 0, 0, 7); X.fill();
  }
}
function drawLamp() {
  const col = S.decor.lamp || '#ffd9a0';
  const g = X.createRadialGradient(560, 280, 40, 560, 380, 900);
  g.addColorStop(0, hexA(col, .16)); g.addColorStop(.5, hexA(col, .05)); g.addColorStop(1, 'rgba(0,0,0,.32)');
  X.fillStyle = g; X.fillRect(0, 0, SW, SH);
}
function hexA(hex, a) { const c = parseInt(hex.slice(1), 16); return `rgba(${c >> 16},${c >> 8 & 255},${c & 255},${a})`; }

// ---------- particles ----------
const FX = [];
function fxText(x, y, txt, col) { FX.push({ k: 'txt', x, y, txt, col: col || '#fff', l: 1.4 }); }
function fxSpark(x, y, col, n = 8) { for (let i = 0; i < n; i++) FX.push({ k: 'p', x, y, vx: (R() - .5) * 160, vy: (R() - .8) * 160, col: col || '#ffe8a0', l: .5 + R() * .4 }); }
function fxFly(x, y, tx, ty, draw) { FX.push({ k: 'fly', x, y, sx: x, sy: y, tx, ty, t: 0, draw }); }
function drawFX(dt) {
  for (let i = FX.length - 1; i >= 0; i--) {
    const f = FX[i];
    if (f.k === 'txt') { f.y -= 30 * dt; f.l -= dt; X.globalAlpha = clamp(f.l, 0, 1); X.font = '800 18px Nunito'; X.textAlign = 'center'; X.lineWidth = 4; X.strokeStyle = 'rgba(0,0,0,.5)'; X.strokeText(f.txt, f.x, f.y); X.fillStyle = f.col; X.fillText(f.txt, f.x, f.y); X.globalAlpha = 1; }
    if (f.k === 'p') { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 300 * dt; f.l -= dt; X.globalAlpha = clamp(f.l * 2, 0, 1); X.fillStyle = f.col; X.beginPath(); X.arc(f.x, f.y, 2.2, 0, 7); X.fill(); X.globalAlpha = 1; }
    if (f.k === 'fly') { f.t += dt * 2.2; const e = 1 - Math.pow(1 - Math.min(1, f.t), 3); const x = f.sx + (f.tx - f.sx) * e, y = f.sy + (f.ty - f.sy) * e - Math.sin(e * 3.14) * 60; f.draw(x, y); if (f.t >= 1) f.l = 0; else f.l = 1; }
    if (f.l <= 0) FX.splice(i, 1);
  }
  for (const h of CAT.hearts) { h.y -= 40 * dt; h.l -= dt; }
  for (let i = CAT.hearts.length - 1; i >= 0; i--) if (CAT.hearts[i].l <= 0) CAT.hearts.splice(i, 1);
}

// ---------- tool cursor ----------
const TOOL_IMG = {};
function drawCursor() {
  if (!UI.mouse.in || UI.screen !== 'game' || UI.modal) return;
  const img = TOOL_IMG[UI.tool]; const { x, y } = UI.mouse;
  if (UI.tool === 'heat' && UI.mouse.down) { for (let i = 0; i < 3; i++) { X.strokeStyle = `rgba(255,170,90,${.25 - i * .07})`; X.lineWidth = 2; X.beginPath(); X.arc(x, y, 18 + i * 10 + (tNow / 40 % 10), 0, 7); X.stroke(); } }
  if (UI.tool === 'suction' && UI.pull) { const p = UI.pull; X.strokeStyle = 'rgba(120,180,220,.8)'; X.lineWidth = 3; X.beginPath(); X.moveTo(p.x, p.y); X.lineTo(x, y); X.stroke(); X.fillStyle = 'rgba(140,200,240,.55)'; X.beginPath(); X.arc(p.x, p.y, 26, 0, 7); X.fill(); X.strokeStyle = 'rgba(60,120,170,.8)'; X.stroke(); }
  if (img && img.complete) { X.save(); X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 8; X.shadowOffsetY = 4; X.drawImage(img, x - 6, y - 6, 52, 52); X.restore(); }
  X.fillStyle = '#fff'; X.beginPath(); X.arc(x, y, 2.5, 0, 7); X.fill(); X.strokeStyle = 'rgba(0,0,0,.6)'; X.lineWidth = 1; X.stroke();
}
