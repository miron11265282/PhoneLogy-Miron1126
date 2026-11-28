// ===== v7.2 GADGETS: earbuds, drones, cameras, VR, bands, routers, gamepads, e-readers, speakers, power banks, scooters, convertibles =====
Object.assign(TYPES, {
  buds: { ru: 'Наушники', en: 'Earbuds' }, drone: { ru: 'Дрон', en: 'Drone' }, camera: { ru: 'Фотоаппарат', en: 'Camera' }, vr: { ru: 'VR-шлем', en: 'VR headset' },
  band: { ru: 'Фитнес-браслет', en: 'Fitness band' }, router: { ru: 'Роутер', en: 'Router' }, pad: { ru: 'Геймпад', en: 'Gamepad' }, ereader: { ru: 'Электронная книга', en: 'E-reader' },
  speaker: { ru: 'Колонка', en: 'Speaker' }, powerbank: { ru: 'Пауэрбанк', en: 'Power bank' }, scooter: { ru: 'Электросамокат', en: 'E-scooter' }, convert: { ru: 'Планшет-трансформер', en: 'Convertible tablet' },
});
Object.assign(KINDS, { rotor: { ru: 'Пропеллер с мотором', en: 'Rotor & motor', price: 12 }, lens: { ru: 'Объектив', en: 'Lens', price: 40 } });
Object.assign(FAULTS, {
  rotor_bent: { part: 'rotor', fix: 'replace', vis: 'look', labor: 25, sym: { ru: 'Погнут пропеллер', en: 'Bent rotor' }, say: [{ ru: 'Врезался в дерево, теперь его заносит вбок.', en: 'Hit a tree, now it drifts sideways.' }, { ru: 'Один винт жужжит и не крутится.', en: 'One propeller buzzes and will not spin.' }] },
  lens_scratch: { part: 'lens', fix: 'replace', vis: 'look', labor: 30, sym: { ru: 'Царапина на объективе', en: 'Scratched lens' }, say: [{ ru: 'На всех фото мутное пятно.', en: 'There is a blurry spot on every photo.' }] },
});
NEWK_FAULTS.push('rotor_bent', 'lens_scratch');
// spec: [w,h,r, port, display rect or null, top parts [[id,kind,rect,extra]], cover glue]
const GSPEC = {
  buds: [260, 200, 90, 'usbc', null, [['battery', 'battery', [.3, .3, .7, .55], { look: 'coin' }], ['speaker', 'speaker', [.12, .6, .4, .85]], ['speaker2', 'speaker', [.6, .6, .88, .85]]], 'snap'],
  drone: [360, 360, 60, 'usbc', null, [['battery', 'battery', [.34, .36, .66, .64], { look: 'pouch' }], ['rotor', 'rotor', [.04, .04, .3, .3]], ['rotor2', 'rotor', [.7, .04, .96, .3]], ['rotor3', 'rotor', [.04, .7, .3, .96]], ['rotor4', 'rotor', [.7, .7, .96, .96]], ['camera', 'camera', [.42, .08, .58, .24]]], 'pry'],
  camera: [340, 240, 30, 'usbc', [.1, .14, .62, .78], [['battery', 'battery', [.66, .14, .92, .78], { look: 'pouch' }], ['lens', 'lens', [.12, .2, .56, .8]], ['speaker', 'speaker', [.66, .82, .92, .94]]], 'snap'],
  vr: [380, 240, 70, 'usbc', [.12, .22, .88, .78], [['battery', 'battery', [.36, .1, .64, .3], { look: 'pouch' }], ['lens', 'lens', [.14, .34, .44, .8]], ['lens2', 'lens', [.56, .34, .86, .8]], ['speaker', 'speaker', [.02, .4, .1, .7]], ['speaker2', 'speaker', [.9, .4, .98, .7]]], 'pry'],
  band: [120, 330, 50, 'none', [.18, .2, .82, .62], [['battery', 'battery', [.2, .64, .8, .86], { look: 'coin' }], ['taptic', 'taptic', [.3, .1, .7, .18]]], 'pry'],
  router: [380, 240, 18, 'barrel', null, [['antenna', 'antenna', [.06, .08, .3, .24]], ['antenna2', 'antenna', [.7, .08, .94, .24]], ['wifi', 'wifi', [.36, .3, .64, .56]], ['port', 'port', [.3, .74, .7, .92]]], 'snap'],
  pad: [380, 250, 90, 'usbc', null, [['battery', 'battery', [.36, .5, .64, .8], { look: 'pouch' }], ['joy', 'joy', [.12, .25, .32, .55]], ['joy2', 'joy', [.6, .5, .8, .8]], ['taptic', 'taptic', [.12, .62, .3, .8]]], 'snap'],
  ereader: [280, 400, 26, 'usbc', [.08, .06, .92, .8], [['battery', 'battery', [.14, .2, .86, .6], { look: 'pouch' }], ['wifi', 'wifi', [.2, .66, .5, .76]]], 'pry'],
  speaker: [260, 400, 60, 'usbc', null, [['speaker', 'speaker', [.14, .06, .86, .4]], ['speaker2', 'speaker', [.14, .44, .86, .74]], ['battery', 'battery', [.2, .78, .8, .94], { look: 'cells' }]], 'snap'],
  powerbank: [220, 380, 26, 'usbc', null, [['battery', 'battery', [.1, .06, .9, .8], { look: 'cells' }], ['port', 'port', [.24, .84, .76, .95]]], 'snap'],
  scooter: [300, 560, 40, 'barrel', null, [['battery', 'battery', [.12, .06, .88, .62], { look: 'cells' }], ['motor', 'motor', [.3, .68, .7, .82]], ['antenna', 'antenna', [.14, .86, .5, .95]]], 'snap'],
  convert: [420, 300, 24, 'usbc', [.04, .05, .96, .95], [['battery', 'battery', [.1, .12, .9, .58], { look: 'pouch' }], ['speaker', 'speaker', [.02, .62, .14, .9]], ['speaker2', 'speaker', [.86, .62, .98, .9]], ['camera', 'camera', [.45, .02, .55, .09]], ['taptic', 'taptic', [.4, .66, .6, .8]]], 'pry'],
};
const GMODELS = [
  ['buds', 'Pods Air 2', 1, 90, '#f2f2f2'], ['buds', 'Galaxi Buds Pro', 2, 130, '#2b2d33'], ['buds', 'NothingEar 3', 3, 160, '#e8e8e8'],
  ['drone', 'DJY Mini 3', 2, 420, '#9aa0a8'], ['drone', 'DJY Mavik Air', 3, 780, '#4a4f57'], ['drone', 'Skypup FPV', 4, 950, '#e5533d'],
  ['camera', 'Kanon PowerShot', 1, 160, '#2b2b2e'], ['camera', 'Sonu Alfa 7', 4, 1400, '#1c1c1f'], ['camera', 'Fujifilm X-Retro', 3, 900, '#c9c3b5'],
  ['vr', 'Meta Kvest 2', 3, 300, '#f0f0f0'], ['vr', 'Pico Neo', 3, 360, '#ffffff'], ['vr', 'Vision Pro-ish', 5, 2400, '#c8ccd2'],
  ['band', 'Mi Band 7', 1, 40, '#1f2023'], ['band', 'Fitbitt Charge', 2, 90, '#3a4a5c'], ['band', 'Huawej Band 8', 2, 60, '#e7b7c4'],
  ['router', 'TP-Lenk Archer', 1, 50, '#202226'], ['router', 'Keenetik Giga', 2, 120, '#e9eaec'], ['router', 'Asys ROG Rapture', 4, 380, '#1a1a1d'],
  ['pad', 'DualSens Pad', 2, 70, '#f2f2f2'], ['pad', 'Xbocs Controller', 2, 60, '#2b2d33'], ['pad', 'Swich Pro Pad', 3, 70, '#3a3c42'],
  ['ereader', 'Kindel Paperwhite', 2, 140, '#1c1d20'], ['ereader', 'PocketBuk Era', 2, 160, '#7a6a5a'], ['ereader', 'Onyx Buks Note', 3, 300, '#2a2b2e'],
  ['speaker', 'JBL Flip-ish', 1, 100, '#2a6fc0'], ['speaker', 'Yandex Stancia', 2, 140, '#5a5d63'], ['speaker', 'Marshall Embertown', 3, 170, '#2a2622'],
  ['powerbank', 'Xiaomy 20000', 1, 30, '#e9eaec'], ['powerbank', 'Ankor PowerCore', 1, 45, '#202226'], ['powerbank', 'Baseus Blade', 2, 70, '#3a3c42'],
  ['scooter', 'Ninebat Max G30', 3, 600, '#2b2d33'], ['scooter', 'Xiaomy Scooter 4', 2, 450, '#e9eaec'], ['scooter', 'Kugu Kirin', 4, 750, '#3a5f3a'],
  ['convert', 'Surfase Pro 9', 4, 1100, '#c8ccd2'], ['convert', 'Lenova Yoga Duet', 3, 700, '#5a5d63'], ['convert', 'Galaxi Tab S9 Book', 4, 900, '#2b2d33'],
];
GMODELS.forEach(([t, name, tier, val, col], i) => { const s = GSPEC[t]; MODELS.push({ id: 'gd_' + t + (i % 3), name, fam: 'cl', type: t, front: 'g_' + t, cam: 'none', tier, val, col, frame: shade(col, -.15), w: s[0], h: s[1], r: s[2] }); });
function buildGadget(m) {
  const t = m.type, s = GSPEC[t], [, , , port, disp, parts, glue] = s, T = { view: 'back', comps: [], conns: [], edge: { port, screws: [] } }, c = T.comps;
  const ids = parts.map(p => p[0]);
  c.push(C('cover', 'cover', [0, 0, 1, 1], 100, [], ids, glue === 'snap' ? { glue: 'snap', screws: scr([0, 0, 1, 1], 4, .06), bit: 'ph' } : { glue: 'pry' }));
  for (const [id, kind, r, x] of parts) c.push(C(id, kind, r, 80, ['cover'], ['board'], Object.assign({ screws: kind === 'battery' || kind === 'lens' ? [] : [[(r[0] + r[2]) / 2, r[1] + .015]], bit: 'ph' }, x || {})));
  c.push(C('board', 'board', [.04, .04, .96, .96], 40, ids, disp ? ['display'] : [], { screws: [[.08, .5], [.92, .5]], bit: 'ph' }));
  if (disp) c.push(C('display', 'display', disp, 20, ['board'], []));
  for (const [id, kind, r] of parts) if (kind !== 'lens') T.conns.push({ id: 'c_' + id, host: 'board', link: id, p: [clamp((r[0] + r[2]) / 2, .1, .9), clamp(r[3] + .025, .05, .97)], w: .1, h: .025 });
  if (disp) T.conns.push({ id: 'c_disp', host: 'board', link: 'display', p: [.5, .975], w: .16, h: .02 });
  return T;
}
const _buildClG = buildCl;
buildCl = function (m, r) { return GSPEC[m.type] ? buildGadget(m) : _buildClG.apply(this, arguments); };
// drawers for new kinds
DR.rotor = (ph, c, it, P) => { const cx = P.x + P.w / 2, cy = P.y + P.h / 2, rad = Math.min(P.w, P.h) / 2; X.fillStyle = '#2a2c30'; X.beginPath(); X.arc(cx, cy, rad * .32, 0, 7); X.fill(); X.fillStyle = '#b87333'; X.beginPath(); X.arc(cx, cy, rad * .22, 0, 7); X.fill(); const bent = it.faults.includes('rotor_bent'); X.fillStyle = 'rgba(200,205,212,.85)'; for (let k = 0; k < 2; k++) { X.save(); X.translate(cx, cy); X.rotate(k * Math.PI + (bent && k ? .35 : 0) + .4); X.beginPath(); X.ellipse(rad * .5, 0, rad * .48, rad * .12, 0, 0, 7); X.fill(); X.restore(); } X.fillStyle = '#555'; X.beginPath(); X.arc(cx, cy, 4, 0, 7); X.fill(); };
DR.lens = (ph, c, it, P) => { const cx = P.x + P.w / 2, cy = P.y + P.h / 2, rad = Math.min(P.w, P.h) / 2 - 2; const g = X.createRadialGradient(cx - rad * .3, cy - rad * .3, 2, cx, cy, rad); g.addColorStop(0, '#5a6a8a'); g.addColorStop(.6, '#121826'); g.addColorStop(1, '#05070c'); X.fillStyle = '#2a2c30'; X.beginPath(); X.arc(cx, cy, rad, 0, 7); X.fill(); X.fillStyle = g; X.beginPath(); X.arc(cx, cy, rad * .8, 0, 7); X.fill(); X.strokeStyle = 'rgba(255,255,255,.25)'; X.lineWidth = 1.5; X.beginPath(); X.arc(cx, cy, rad * .9, 0, 7); X.stroke(); X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.ellipse(cx - rad * .3, cy - rad * .35, rad * .18, rad * .1, -.6, 0, 7); X.fill(); if (it.faults.includes('lens_scratch')) { X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 1.2; X.beginPath(); X.moveTo(cx - rad * .5, cy + rad * .1); X.lineTo(cx + rad * .4, cy - rad * .3); X.stroke(); } };
// fronts
const _drawRetroFrontG = drawRetroFront;
drawRetroFront = function (ph, P, m) {
  if (!GSPEC[m.type]) return _drawRetroFrontG.apply(this, arguments);
  const t = m.type, cx = P.x + P.w / 2, cy = P.y + P.h / 2, col = m.col;
  X.save(); rr(P.x + 2, P.y + 2, P.w - 4, P.h - 4, m.r - 2); X.fillStyle = col; X.fill();
  const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.28)'); g.addColorStop(1, 'rgba(0,0,0,.25)'); X.fillStyle = g; X.fill(); X.restore();
  const dark = lum(col) < .4, ink = dark ? 'rgba(255,255,255,.35)' : 'rgba(0,0,0,.3)';
  const disp = GSPEC[t][4], it = disp ? itemOf(ph, 'display') : null;
  if (disp && t !== 'camera') { const w = { x: P.x + disp[0] * P.w, y: P.y + disp[1] * P.h, w: (disp[2] - disp[0]) * P.w, h: (disp[3] - disp[1]) * P.h }; if (t === 'ereader') { X.fillStyle = it ? (ph.powered ? '#e9e6dc' : '#d6d3ca') : '#111'; rr(w.x, w.y, w.w, w.h, 4); X.fill(); if (it && ph.powered) { X.fillStyle = '#333'; for (let i = 0; i < 12; i++) X.fillRect(w.x + 16, w.y + 24 + i * 22, w.w - 32 - (i % 4) * 20, 6); } } else if (t === 'convert') drawScreenFront(ph, it || { faults: [] }, Object.assign({}, w, { r: 14 }), m, ph.powered); else if (it) drawLCD(ph, it, w, ph.powered); else { X.fillStyle = '#0a0a0a'; rr(w.x, w.y, w.w, w.h, 4); X.fill(); } }
  X.fillStyle = ink; X.strokeStyle = ink; X.lineWidth = 3;
  const circ = (x, y, r, f) => { X.beginPath(); X.arc(x, y, r, 0, 7); f ? X.fill() : X.stroke(); };
  if (t === 'buds') { X.fillStyle = dark ? '#ddd' : '#fff'; [[.3, .45], [.7, .45]].forEach(([a, b]) => { X.beginPath(); X.ellipse(P.x + a * P.w, P.y + b * P.h, 34, 26, 0, 0, 7); X.fill(); }); X.fillStyle = '#5dff9a'; circ(cx, P.y + P.h * .82, 4, 1); }
  if (t === 'drone') { X.strokeStyle = shade(col, -.3); X.lineWidth = 16; X.beginPath(); X.moveTo(P.x + 50, P.y + 50); X.lineTo(P.x + P.w - 50, P.y + P.h - 50); X.moveTo(P.x + P.w - 50, P.y + 50); X.lineTo(P.x + 50, P.y + P.h - 50); X.stroke(); X.strokeStyle = 'rgba(200,205,212,.55)'; X.lineWidth = 3; [[50, 50], [P.w - 50, 50], [50, P.h - 50], [P.w - 50, P.h - 50]].forEach(([a, b]) => circ(P.x + a, P.y + b, 44)); X.fillStyle = shade(col, -.1); rr(cx - 50, cy - 60, 100, 120, 24); X.fill(); X.fillStyle = '#111'; circ(cx, P.y + P.h * .35, 12, 1); }
  if (t === 'camera') { X.fillStyle = '#1a1a1c'; circ(P.x + P.w * .72, cy + 8, P.h * .36, 1); X.fillStyle = '#2b3245'; circ(P.x + P.w * .72, cy + 8, P.h * .26, 1); X.fillStyle = 'rgba(255,255,255,.3)'; circ(P.x + P.w * .68, cy - 4, 10, 1); X.fillStyle = shade(col, .2); rr(P.x + 20, P.y - 2, 60, 14, 4); X.fill(); }
  if (t === 'vr') { X.fillStyle = shade(col, -.2); rr(P.x + 20, P.y + 30, P.w - 40, P.h - 60, 50); X.fill(); X.fillStyle = 'rgba(0,0,0,.25)'; circ(P.x + P.w * .32, cy + 20, 18, 1); circ(P.x + P.w * .68, cy + 20, 18, 1); }
  if (t === 'router') { X.fillStyle = '#5dff9a'; for (let i = 0; i < 5; i++) circ(P.x + 60 + i * 26, P.y + P.h * .78, 4, 1); X.fillStyle = shade(col, -.2); [.12, .88].forEach(a => { rr(P.x + a * P.w - 7, P.y - 70, 14, 80, 7); X.fill(); }); X.fillStyle = ink; X.font = '900 18px Nunito'; X.textAlign = 'center'; X.fillText('Wi-Fi 6', cx, cy); }
  if (t === 'pad') { X.fillStyle = shade(col, -.35); circ(P.x + P.w * .27, P.y + P.h * .4, 24, 1); circ(P.x + P.w * .62, P.y + P.h * .64, 24, 1); X.fillStyle = shade(col, -.15); X.fillRect(P.x + P.w * .26, P.y + P.h * .58, 14, 42); X.fillRect(P.x + P.w * .26 - 14, P.y + P.h * .58 + 14, 42, 14); ['#3fa66b', '#d9534f', '#2a6fc0', '#f0b429'].forEach((cc, i) => { X.fillStyle = cc; circ(P.x + P.w * .78 + [0, 22, 0, -22][i], P.y + P.h * .4 + [-22, 0, 22, 0][i], 10, 1); }); }
  if (t === 'speaker') { X.fillStyle = 'rgba(0,0,0,.25)'; for (let y = P.y + 30; y < P.y + P.h - 30; y += 12) for (let x = P.x + 24 + ((y / 12) % 2) * 6; x < P.x + P.w - 20; x += 12) circ(x, y, 3, 1); X.fillStyle = dark ? '#fff' : '#222'; X.font = '900 22px Nunito'; X.textAlign = 'center'; X.fillText('♪', cx, cy); }
  if (t === 'powerbank') { X.fillStyle = '#5dbbff'; for (let i = 0; i < 4; i++) circ(cx - 30 + i * 20, P.y + P.h * .2, 5, 1); X.fillStyle = ink; X.font = '900 26px Nunito'; X.textAlign = 'center'; X.fillText('20000', cx, cy); X.font = '700 13px Nunito'; X.fillText('mAh', cx, cy + 20); }
  if (t === 'scooter') { X.fillStyle = '#1a1a1c'; rr(P.x + 30, P.y + 30, P.w - 60, P.h - 60, 30); X.fill(); X.fillStyle = 'rgba(255,255,255,.07)'; for (let y = P.y + 50; y < P.y + P.h - 50; y += 18) X.fillRect(P.x + 50, y, P.w - 100, 6); X.fillStyle = '#111'; rr(cx - 14, P.y - 40, 28, 60, 8); X.fill(); }
  if (t === 'band') { X.fillStyle = shade(col, -.2); X.fillRect(cx - 30, P.y - 40, 60, 40); X.fillRect(cx - 30, P.y + P.h, 60, 40); }
};
const _unlockedModelsG = unlockedModels;
unlockedModels = function () { const lv = S.level; return _unlockedModelsG.apply(this, arguments).filter(m => !GSPEC[m.type] || lv >= (m.type === 'scooter' || m.type === 'drone' || m.type === 'convert' ? 3 : 2)); };
