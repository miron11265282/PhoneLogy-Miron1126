// ===== v16.4: дроны, наушники с кейсом, портативные и умные колонки — настоящие силуэты и устройство внутри =====
const G16 = { drone: 1, buds: 1, speaker: 1, smartspk: 1 };
const G16DIM = { drone: [380, 380, 40], buds: [300, 210, 105], speaker: [440, 200, 100], smartspk: [300, 300, 150] };
Object.assign(KINDS, { esc16: { ru: 'Регулятор моторов', en: 'Motor controller', price: 18 } });
// old saves keep the old layout: build it with the old builder
let OLD16 = 0; const TPLO16 = {};
function oldTpl16(id) { const m = MODEL(id); if (!m || !G16[m.type]) return null; if (!TPLO16[id]) { OLD16 = 1; try { TPLO16[id] = tplBuild(m); } finally { OLD16 = 0; } } return TPLO16[id]; }
function build16(m) {
  const t = m.type, T = { view: 'back', comps: [], conns: [], edge: { port: t === 'smartspk' ? 'barrel' : 'usbc', screws: [] } }, c = T.comps;
  const cn = (link, p, w = .08, h = .022) => T.conns.push({ id: 'c_' + link, host: 'board', link, p, w, h });
  if (t === 'drone') {
    const ins = ['battery', 'wifi', 'esc16'];
    c.push(C('cover', 'cover', [.3, .2, .7, .8], 100, [], ins, { glue: 'snap', screws: [[.34, .25], [.66, .25], [.34, .75], [.66, .75]], bit: 'ph' }));
    c.push(C('camera', 'camera', [.4, .05, .6, .19], 90, [], ['board'], { screws: [[.43, .17], [.57, .17]], bit: 'ph' }));
    [[.02, .02], [.68, .02], [.02, .68], [.68, .68]].forEach(([x, y], i) => c.push(C(i ? 'rotor' + (i + 1) : 'rotor', 'rotor', [x, y, x + .3, y + .3], 90, [], ['board'], { screws: [[x + .15, y + .15]], bit: 'ph' })));
    c.push(C('wifi', 'wifi', [.35, .24, .65, .35], 80, ['cover'], ['board'], { screws: [[.5, .255]], bit: 'ph' }));
    c.push(C('esc16', 'esc16', [.35, .37, .47, .42], 80, ['cover'], ['board'], {}));
    c.push(C('battery', 'battery', [.35, .44, .65, .77], 80, ['cover'], ['board'], { look: 'pouch' }));
    c.push(C('board', 'board', [.31, .21, .69, .79], 40, ['cover', 'battery', 'wifi', 'esc16'], [], { screws: [[.33, .5], [.67, .5]], bit: 'ph' }));
    cn('battery', [.58, .405], .07); cn('wifi', [.56, .375], .06); cn('esc16', [.41, .435], .05, .015); cn('camera', [.5, .205], .07, .015);
    cn('rotor', [.335, .235], .035, .025); cn('rotor2', [.665, .235], .035, .025); cn('rotor3', [.335, .765], .035, .025); cn('rotor4', [.665, .765], .035, .025); T.conns.slice(-4).forEach(k => k.wire16 = 1);
  } else if (t === 'buds') {
    c.push(C('speaker', 'speaker', [.12, .14, .44, .66], 110, [], ['cover'], { noBase16: 1 }));
    c.push(C('speaker2', 'speaker', [.56, .14, .88, .66], 110, [], ['cover'], { noBase16: 1 }));
    c.push(C('cover', 'cover', [.04, .06, .96, .94], 100, ['speaker', 'speaker2'], ['battery', 'board'], { glue: 'snap', screws: [[.28, .84], [.72, .84]], bit: 'tri' }));
    c.push(C('battery', 'battery', [.22, .58, .78, .88], 80, ['cover'], ['board'], { look: 'pouch' }));
    c.push(C('board', 'board', [.08, .1, .92, .9], 40, ['cover', 'battery'], [], { screws: [[.14, .5], [.86, .5]], bit: 'ph' }));
    cn('battery', [.5, .55], .09);
  } else if (t === 'speaker') {
    c.push(C('cover', 'cover', [.1, .04, .9, .96], 100, [], ['speaker', 'speaker2', 'battery', 'antenna'], { glue: 'snap', screws: [[.13, .12], [.87, .12], [.13, .88], [.87, .88]], bit: 'ph' }));
    c.push(C('speaker', 'speaker', [.13, .14, .38, .86], 80, ['cover'], ['board'], { screws: [[.255, .17]], bit: 'ph', look: 'driver16', noBase16: 1 }));
    c.push(C('speaker2', 'speaker', [.62, .14, .87, .86], 80, ['cover'], ['board'], { screws: [[.745, .17]], bit: 'ph', look: 'driver16', noBase16: 1 }));
    c.push(C('battery', 'battery', [.41, .26, .59, .7], 80, ['cover'], ['board'], { look: 'cells' }));
    c.push(C('antenna', 'antenna', [.42, .76, .58, .9], 80, ['cover'], ['board'], {}));
    c.push(C('board', 'board', [.11, .07, .89, .93], 40, ['cover', 'speaker', 'speaker2', 'battery', 'antenna'], [], { screws: [[.5, .12], [.5, .95]], bit: 'ph' }));
    cn('speaker', [.395, .5], .02, .07); cn('speaker2', [.605, .5], .02, .07); cn('battery', [.5, .725], .08); cn('antenna', [.5, .915], .06, .015);
  } else if (t === 'smartspk') {
    c.push(C('cover', 'cover', [.04, .04, .96, .96], 100, [], ['mic', 'speaker', 'wifi', 'antenna'], { glue: 'snap', screws: [], bit: 'ph' }));
    c.push(C('mic', 'mic', [.3, .08, .7, .22], 80, ['cover'], ['board'], { screws: [[.5, .1]], bit: 'ph' }));
    c.push(C('speaker', 'speaker', [.25, .28, .75, .8], 80, ['cover'], ['board'], { screws: [[.3, .33], [.7, .75]], bit: 'ph', look: 'driver16', noBase16: 1 }));
    c.push(C('wifi', 'wifi', [.07, .42, .21, .66], 80, ['cover'], ['board'], {}));
    c.push(C('antenna', 'antenna', [.79, .42, .93, .66], 80, ['cover'], ['board'], {}));
    c.push(C('board', 'board', [.12, .12, .88, .88], 40, ['cover', 'mic', 'speaker', 'wifi', 'antenna'], [], { screws: [[.2, .3], [.8, .3]], bit: 'ph' }));
    cn('mic', [.5, .245], .07); cn('speaker', [.5, .83], .08); cn('wifi', [.225, .7], .03, .02); cn('antenna', [.775, .7], .03, .02);
  }
  return T;
}
{ const _bc16 = buildCl; buildCl = function (m) { return G16[m.type] && !OLD16 ? build16(m) : _bc16.apply(this, arguments); }; }
// new and updated models (fictional names, no logos)
[['drone', 'Skylark Mini 4', 2, 460, '#c9ccd1'], ['drone', 'Kestrel Air 2', 3, 820, '#3c4047'], ['drone', 'Hornet FPV', 4, 990, '#f0a020'],
 ['buds', 'Pebble Buds', 1, 70, '#f4f2ee'], ['buds', 'Orbit Pods Pro', 3, 210, '#2b2d33'], ['buds', 'Mint Buds Lite', 1, 60, '#bfe3cf'],
 ['speaker', 'Wave Tube', 1, 90, '#d9483b'], ['speaker', 'Boom Roll 3', 2, 150, '#2f5d8a'], ['speaker', 'Trail Go', 2, 120, '#4a6b3a'],
 ['smartspk', 'Hearth Mini', 1, 55, '#e9e4da'], ['smartspk', 'Echo Puck', 2, 90, '#3a3f4a'], ['smartspk', 'Home Sphere', 3, 260, '#7a8a9a']]
  .forEach(([t, name, tier, val, col], i) => MODELS.push({ id: 'g16_' + t + (i % 3), name, fam: 'cl', type: t, front: 'g_' + t, cam: 'none', tier, val, col, frame: shade(col, -.15) }));
for (const m of MODELS) if (G16[m.type]) { const d = G16DIM[m.type]; m.w = d[0]; m.h = d[1]; m.r = d[2]; if (typeof TPLV !== 'undefined') delete TPLV[m.id]; }
// ---- silhouettes ----
function shapePath16(ph, P, m) {
  if (!G16[m.type]) return null; const p = new Path2D(), W = P.w, H = P.h, x = P.x, y = P.y, rr2 = (a, b, c, d, r) => p.roundRect(x + a * W, y + b * H, (c - a) * W, (d - b) * H, r);
  if (m.type === 'drone') { rr2(.3, .2, .7, .8, 26); rr2(.38, .04, .62, .24, 16); for (const [cx, cy] of [[.17, .17], [.83, .17], [.17, .83], [.83, .83]]) { p.moveTo(x + cx * W + W * .16, y + cy * H); p.arc(x + cx * W, y + cy * H, W * .16, 0, 7); }
    const arm = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), d = W * .035, s = Math.sin(a) * d, c2 = Math.cos(a) * d; let q = [[x + x1 * W - s, y + y1 * H + c2], [x + x2 * W - s, y + y2 * H + c2], [x + x2 * W + s, y + y2 * H - c2], [x + x1 * W + s, y + y1 * H - c2]]; let ar = 0; for (let i = 0; i < 4; i++) { const [ax, ay] = q[i], [bx, by] = q[(i + 1) % 4]; ar += ax * by - bx * ay; } if (ar < 0) q = q.reverse(); p.moveTo(q[0][0], q[0][1]); for (let i = 1; i < 4; i++) p.lineTo(q[i][0], q[i][1]); p.closePath(); };
    arm(.4, .3, .17, .17); arm(.6, .3, .83, .17); arm(.4, .7, .17, .83); arm(.6, .7, .83, .83); return p; }
  if (m.type === 'smartspk') { p.arc(x + W / 2, y + H / 2, W / 2, 0, 7); return p; }
  p.roundRect(x, y, W, H, Math.min(W, H) / 2); return p;
}
{ const _dp16 = drawPhone; drawPhone = function (ph) {
  const m = ph && MODEL(ph.model); if (!m || !G16[m.type]) return _dp16.apply(this, arguments);
  const P = phoneRect(ph), cp = shapePath16(ph, P, m), E = edgeRect(ph); cp.rect(E.x - 20, E.y - 8, E.w + 40, E.h + 40);
  X.save(); X.clip(cp); try { _dp16.apply(this, arguments); } finally { X.restore(); }
}; }
{ const _df16 = drawFrame; drawFrame = function (ph, P, m, side) {
  if (!G16[m.type]) return _df16.apply(this, arguments);
  const path = shapePath16(ph, P, m), col = m.col, W = P.w, H = P.h;
  X.save(); X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 22; X.shadowOffsetY = 10;
  if (m.type === 'drone') { // body + arms only; guards are rings
    const body = new Path2D(); body.roundRect(P.x + .3 * W, P.y + .2 * H, .4 * W, .6 * H, 26); body.roundRect(P.x + .38 * W, P.y + .04 * H, .24 * W, .2 * H, 16);
    X.save(); const out = new Path2D(); out.rect(P.x - 50, P.y - 50, W + 100, H + 100); out.roundRect(P.x + .3 * W, P.y + .2 * H, .4 * W, .6 * H, 26); X.clip(out, 'evenodd');
    X.strokeStyle = shade(col, -.25); X.lineCap = 'round'; X.lineWidth = W * .07;
    for (const [a, b, cx, cy] of [[.33, .27, .17, .17], [.67, .27, .83, .17], [.33, .73, .17, .83], [.67, .73, .83, .83]]) { X.beginPath(); X.moveTo(P.x + a * W, P.y + b * H); X.lineTo(P.x + cx * W, P.y + cy * H); X.stroke(); }
    X.restore(); X.fillStyle = col; X.fill(body);
    X.restore(); X.save();
    for (const [cx, cy] of [[.17, .17], [.83, .17], [.17, .83], [.83, .83]]) { X.strokeStyle = 'rgba(210,214,220,.55)'; X.lineWidth = 4; X.beginPath(); X.arc(P.x + cx * W, P.y + cy * H, W * .155, 0, 7); X.stroke(); X.fillStyle = shade(col, -.35); X.beginPath(); X.arc(P.x + cx * W, P.y + cy * H, W * .05, 0, 7); X.fill(); }
    X.fillStyle = '#1b1d20'; rr(P.x + .32 * W, P.y + .22 * H, .36 * W, .56 * H, 18); X.fill();
    if (side === 'front') { X.fillStyle = col; rr(P.x + .32 * W, P.y + .22 * H, .36 * W, .56 * H, 18); X.fill(); }
    X.restore(); return;
  }
  X.fillStyle = col; X.fill(path); X.restore();
  const g = X.createLinearGradient(P.x, P.y, P.x + W * .6, P.y + H); g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(.5, 'rgba(255,255,255,.04)'); g.addColorStop(1, 'rgba(0,0,0,.3)'); X.fillStyle = g; X.fill(path);
  X.save(); X.clip(path);
  if (m.type === 'speaker') { X.fillStyle = shade(col, -.45); X.fillRect(P.x, P.y, W * .1, H); X.fillRect(P.x + W * .9, P.y, W * .1, H); X.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 4; i++) X.fillRect(P.x + W * (.02 + i * .02), P.y, 2, H); }
  if (side === 'back') { X.fillStyle = '#1d1f22'; if (m.type === 'smartspk') { X.beginPath(); X.arc(P.x + W / 2, P.y + H / 2, W * .46, 0, 7); X.fill(); } else if (m.type === 'buds') { rr(P.x + .04 * W, P.y + .06 * H, .92 * W, .88 * H, H * .4); X.fill(); } else { rr(P.x + .1 * W, P.y + .04 * H, .8 * W, .92 * H, 20); X.fill(); } }
  X.restore();
}; }
// fronts (the other side)
{ const _rf16 = drawRetroFront; drawRetroFront = function (ph, P, m) {
  if (!G16[m.type]) return _rf16.apply(this, arguments);
  const W = P.w, H = P.h, cx = P.x + W / 2, cy = P.y + H / 2, col = m.col, dark = lum(col) < .5;
  if (m.type === 'drone') { X.fillStyle = shade(col, -.15); rr(P.x + .36 * W, P.y + .4 * H, .28 * W, .3 * H, 14); X.fill(); for (const dx of [-.06, .06]) { X.fillStyle = '#0d0f12'; X.beginPath(); X.arc(cx + dx * W, P.y + .3 * H, 7, 0, 7); X.fill(); } X.fillStyle = ph.powered ? '#5dff9a' : '#556'; X.beginPath(); X.arc(cx, P.y + .74 * H, 4, 0, 7); X.fill(); }
  if (m.type === 'buds') { X.strokeStyle = 'rgba(0,0,0,.18)'; X.lineWidth = 2; X.beginPath(); X.moveTo(P.x + 20, P.y + H * .34); X.lineTo(P.x + W - 20, P.y + H * .34); X.stroke(); X.fillStyle = ph.powered ? '#5dff9a' : 'rgba(0,0,0,.25)'; X.beginPath(); X.arc(cx, P.y + H * .62, 5, 0, 7); X.fill(); }
  if (m.type === 'speaker') { X.fillStyle = 'rgba(0,0,0,.22)'; for (let y = P.y + 22; y < P.y + H - 18; y += 11) for (let x = P.x + W * .13 + ((y / 11) % 2) * 5; x < P.x + W * .87; x += 11) { X.beginPath(); X.arc(x, y, 2.6, 0, 7); X.fill(); } X.fillStyle = dark ? '#eee' : '#222'; for (const [dx, s] of [[-.2, '−'], [0, '⏻'], [.2, '+']]) { X.font = '900 16px Nunito'; X.textAlign = 'center'; X.fillText(s, cx + dx * W, P.y + 18); } }
  if (m.type === 'smartspk') { X.fillStyle = shade(col, -.35); X.beginPath(); X.arc(cx, cy, W * .34, 0, 7); X.fill(); X.fillStyle = shade(col, -.5); X.beginPath(); X.arc(cx, cy, W * .28, 0, 7); X.fill(); X.fillStyle = '#111'; rr(cx - 14, P.y + H * .76, 28, 12, 6); X.fill(); }
}; }
// parts drawn in their real look
{ const _cov16 = DR.cover; DR.cover = function (ph, c, it, P, m) {
  if (!G16[m.type] || c.id !== 'cover') return _cov16.apply(this, arguments);
  const cx = P.x + P.w / 2, cy = P.y + P.h / 2, col = m.col;
  if (m.type === 'drone') { X.fillStyle = shade(col, .05); rr(P.x, P.y, P.w, P.h, 26); X.fill(); X.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 5; i++) rr(P.x + P.w * .25, P.y + P.h * (.38 + i * .06), P.w * .5, 4, 2), X.fill(); X.fillStyle = 'rgba(255,255,255,.25)'; rr(P.x + 8, P.y + 8, P.w - 16, 10, 5); X.fill(); X.fillStyle = ph.powered ? '#5dff9a' : '#7a2a2a'; rr(cx - 16, P.y + P.h - 18, 32, 5, 2); X.fill(); return; }
  if (m.type === 'buds') { const g = X.createLinearGradient(P.x, P.y, P.x, P.y + P.h); g.addColorStop(0, shade(col, .1)); g.addColorStop(1, shade(col, -.12)); X.fillStyle = g; rr(P.x, P.y, P.w, P.h, P.h * .45); X.fill(); for (const fx of [.28, .72]) { X.fillStyle = 'rgba(0,0,0,.28)'; X.beginPath(); X.ellipse(P.x + P.w * fx, P.y + P.h * .44, P.w * .17, P.h * .3, 0, 0, 7); X.fill(); X.fillStyle = '#d6b25a'; for (const d of [-6, 6]) { X.beginPath(); X.arc(P.x + P.w * fx + d, P.y + P.h * .68, 2.5, 0, 7); X.fill(); } } X.fillStyle = 'rgba(0,0,0,.35)'; X.beginPath(); X.arc(cx, P.y + P.h * .86, 3, 0, 7); X.fill(); return; }
  if (m.type === 'speaker' || m.type === 'smartspk') { X.save(); const pth = new Path2D(); if (m.type === 'smartspk') pth.arc(cx, cy, P.w / 2, 0, 7); else pth.roundRect(P.x, P.y, P.w, P.h, 16); X.clip(pth); X.fillStyle = shade(col, -.05); X.fillRect(P.x, P.y, P.w, P.h);
    X.fillStyle = 'rgba(0,0,0,.18)'; for (let y = P.y; y < P.y + P.h; y += 4) X.fillRect(P.x, y, P.w, 1.5); X.fillStyle = 'rgba(255,255,255,.06)'; for (let x = P.x; x < P.x + P.w; x += 4) X.fillRect(x, P.y, 1.5, P.h);
    if (m.type === 'smartspk') { X.strokeStyle = ph.powered ? '#5dbbff' : 'rgba(255,255,255,.25)'; X.lineWidth = 4; X.beginPath(); X.arc(cx, cy, P.w * .18, 0, 7); X.stroke(); for (const [dx, s] of [[-.16, '−'], [.16, '+']]) { X.fillStyle = 'rgba(255,255,255,.5)'; X.font = '900 18px Nunito'; X.textAlign = 'center'; X.fillText(s, cx + dx * P.w, cy - P.h * .22); } }
    else { X.fillStyle = 'rgba(0,0,0,.25)'; rr(cx - 26, cy - 10, 52, 20, 10); X.fill(); }
    X.restore(); return; }
  return _cov16.apply(this, arguments);
}; }
{ const _spk16 = DR.speaker; DR.speaker = function (ph, c, it, P, m) {
  const md = MODEL(ph.model);
  if (md && md.type === 'buds' && G16[md.type] && ph.tv === 3) { // an earbud: round head + stem, ear tip
    const cx = P.x + P.w * .45, cy = P.y + P.h * .36, r = Math.min(P.w, P.h) * .3, col = md.col;
    X.fillStyle = shade(col, -.08); rr(cx + r * .2, cy, r * .55, P.h * .58, r * .27); X.fill();
    const g = X.createRadialGradient(cx - r * .3, cy - r * .3, 2, cx, cy, r); g.addColorStop(0, shade(col, .2)); g.addColorStop(1, shade(col, -.15)); X.fillStyle = g; X.beginPath(); X.arc(cx, cy, r, 0, 7); X.fill();
    X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = 2; X.beginPath(); X.arc(cx, cy, r, 0, 7); X.stroke(); X.fillStyle = 'rgba(40,40,44,.75)'; X.beginPath(); X.ellipse(cx - r * .35, cy - r * .05, r * .45, r * .55, -.3, 0, 7); X.fill(); X.fillStyle = 'rgba(0,0,0,.4)'; X.beginPath(); X.arc(cx - r * .35, cy - r * .05, r * .18, 0, 7); X.fill();
    X.fillStyle = '#d6b25a'; X.beginPath(); X.arc(cx + r * .47, cy + P.h * .52, 2.5, 0, 7); X.fill();
    if (it.faults.length && it.known) { X.fillStyle = '#d9534f'; X.beginPath(); X.arc(cx + r, cy - r, 5, 0, 7); X.fill(); } return; }
  if (c && c.look === 'driver16') { // round driver with surround, magnet and terminals
    const cx = P.x + P.w / 2, cy = P.y + P.h / 2, r = Math.min(P.w, P.h) / 2 - 3;
    X.fillStyle = '#26272b'; X.beginPath(); X.arc(cx, cy, r, 0, 7); X.fill(); X.fillStyle = '#3b3d42'; X.beginPath(); X.arc(cx, cy, r * .86, 0, 7); X.fill();
    const g = X.createRadialGradient(cx - r * .2, cy - r * .2, 2, cx, cy, r * .75); g.addColorStop(0, '#5b5e66'); g.addColorStop(1, '#1d1e22'); X.fillStyle = g; X.beginPath(); X.arc(cx, cy, r * .72, 0, 7); X.fill();
    X.fillStyle = '#9aa0a8'; X.beginPath(); X.arc(cx, cy, r * .22, 0, 7); X.fill(); X.fillStyle = '#c33'; X.fillRect(cx + r * .8, cy - 4, 8, 3); X.fillStyle = '#222'; X.fillRect(cx + r * .8, cy + 2, 8, 3);
    if (it.faults.length && it.known) { X.strokeStyle = 'rgba(255,90,80,.8)'; X.lineWidth = 2; X.beginPath(); X.moveTo(cx - r * .4, cy - r * .1); X.lineTo(cx + r * .2, cy + r * .3); X.stroke(); } return; }
  return _spk16.apply(this, arguments);
}; }
DR.esc16 = (ph, c, it, P) => { X.fillStyle = '#1f5b3a'; rr(P.x, P.y, P.w, P.h, 3); X.fill(); X.fillStyle = '#111'; for (let i = 0; i < 4; i++) X.fillRect(P.x + 4 + i * (P.w - 8) / 4, P.y + P.h * .25, (P.w - 8) / 4 - 3, P.h * .5); X.fillStyle = '#d6b25a'; X.fillRect(P.x + 2, P.y + P.h - 3, P.w - 4, 2); };
ACH.push(['dev16', 'Новый парк', 'New fleet', 'Почини дрон, кейс с наушниками или колонку новой модели', 'Repair a new drone, earbud case or speaker']);
{ const _oj16 = onJobReturn; onJobReturn = function (c, ph) { const r = _oj16.apply(this, arguments); try { if (ph && ph.tv === 3) unlock16('dev16'); } catch (e) {} return r; }; }
// drone propellers sit across their arm (never pointing into the body); they spin when powered
{ const _rot16 = DR.rotor; DR.rotor = function (ph, c, it, P, m) {
  if (!ph || ph.tv !== 3 || !P.inPhone) return _rot16.apply(this, arguments);
  const D = phoneRect(ph), cx = P.x + P.w / 2, cy = P.y + P.h / 2, rad = Math.min(P.w, P.h) / 2, bent = it.faults.includes('rotor_bent');
  const a0 = Math.atan2(cy - (D.y + D.h / 2), cx - (D.x + D.w / 2)) + Math.PI / 2 + (ph.powered ? tNow / 40 : 0);
  X.fillStyle = '#2a2c30'; X.beginPath(); X.arc(cx, cy, rad * .3, 0, 7); X.fill(); X.fillStyle = '#b87333'; X.beginPath(); X.arc(cx, cy, rad * .2, 0, 7); X.fill();
  X.fillStyle = ph.powered ? 'rgba(200,205,212,.35)' : 'rgba(225,228,232,.92)';
  for (let k = 0; k < 2; k++) { X.save(); X.translate(cx, cy); X.rotate(a0 + k * Math.PI + (bent && k ? .35 : 0)); X.beginPath(); X.ellipse(rad * .5, 0, rad * .46, rad * .1, .08, 0, 7); X.fill(); X.restore(); }
  X.fillStyle = '#555'; X.beginPath(); X.arc(cx, cy, 4, 0, 7); X.fill(); }; }

// motor plugs: three thin wires run along the arm instead of a wide ribbon
{ const _dc16 = drawConns; drawConns = function (ph, P, side) {
  const T = T_(ph); if (!ph || ph.tv !== 3 || !T.conns.some(k => k.wire16)) return _dc16.apply(this, arguments);
  const all = T.conns, wires = all.filter(k => k.wire16); T.conns = all.filter(k => !k.wire16); try { _dc16.apply(this, arguments); } finally { T.conns = all; }
  for (const cn of wires) { const host = compDef(ph, cn.host); if (host.side !== side || !installed(ph, cn.host) || pointCovered(ph, side, cn.p[0], cn.p[1], host.z + 5)) continue;
    const r = connRect(ph, cn, P), on = ph.conns[cn.id], lc = compRect(ph, compDef(ph, cn.link), P), tx = lc.x + lc.w / 2, ty = lc.y + lc.h / 2, x0 = r.x + r.w / 2, y0 = r.y + r.h / 2 - (on ? 0 : 8);
    if (installed(ph, cn.link)) ['#c0392b', '#222', '#e0b020'].forEach((col, i) => { X.strokeStyle = col; X.lineWidth = 1.6; X.beginPath(); X.moveTo(x0 + (i - 1) * 2.2, y0); X.lineTo(tx + (i - 1) * 2.2, ty); X.stroke(); });
    X.fillStyle = '#f2f2f2'; rr(r.x, r.y - (on ? 0 : 8), r.w, r.h, 2); X.fill(); X.fillStyle = '#333'; X.fillRect(r.x + 2, r.y + r.h * .4 - (on ? 0 : 8), r.w - 4, 2);
    if (UI.hover && UI.hover.type === 'conn' && UI.hover.id === cn.id) { X.strokeStyle = '#ffd98a'; X.lineWidth = 2; rr(r.x - 5, r.y - 5, r.w + 10, r.h + 10, 4); X.stroke(); } }
}; }
