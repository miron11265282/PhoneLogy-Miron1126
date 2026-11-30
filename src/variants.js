// ===== VARIANTS: every device type and model gets its own internals =====
Object.assign(KINDS, {
  keypad: { ru: 'Плёнка клавиатуры', en: 'Keypad membrane', price: 9 },
  antenna: { ru: 'Антенна', en: 'Antenna', price: 7 },
  hinge: { ru: 'Петля со шлейфом', en: 'Hinge with flex', price: 26 },
  wheel: { ru: 'Колесо управления', en: 'Click wheel', price: 22 },
  hdd: { ru: 'Жёсткий диск 1.8"', en: '1.8" hard drive', price: 40 },
  cart: { ru: 'Слот картриджа', en: 'Cartridge slot', price: 12 },
  crown: { ru: 'Колёсико (корона)', en: 'Digital crown', price: 18 },
  motor: { ru: 'Мотор привода', en: 'Spindle motor', price: 16 },
  wifi: { ru: 'Wi-Fi модуль', en: 'Wi-Fi card', price: 22 },
  pipe: { ru: 'Тепловая трубка', en: 'Heat pipe', price: 19 },
});
Object.assign(FAULTS, {
  keypad_dirty: { part: 'keypad', fix: 'clean', vis: 'open', labor: 15, sym: { ru: 'Кнопки западают', en: 'Sticky keys' }, say: [{ ru: 'Кнопки залипают, пролил(а) сладкую газировку.', en: 'The keys stick, I spilled sweet soda.' }, { ru: 'Половина кнопок не нажимается.', en: 'Half of the keys do not press.' }] },
  no_signal: { part: 'antenna', fix: 'replace', vis: 'power', labor: 20, sym: { ru: 'Нет сети', en: 'No signal' }, say: [{ ru: 'Палочки сети пропали совсем.', en: 'The signal bars are gone.' }] },
  hinge_flex: { part: 'hinge', fix: 'replace', vis: 'power', labor: 40, sym: { ru: 'Гаснет экран при открытии', en: 'Screen dies when opened' }, say: [{ ru: 'Открываю — экран мигает и гаснет.', en: 'When I open it, the screen flickers and dies.' }] },
  wheel_dead: { part: 'wheel', fix: 'replace', vis: 'power', labor: 25, sym: { ru: 'Колесо не крутится', en: 'Wheel does not respond' }, say: [{ ru: 'Кручу колесо — а песни не листаются.', en: 'I spin the wheel and the songs do not scroll.' }] },
  hdd_click: { part: 'hdd', fix: 'replace', vis: 'power', labor: 35, data: 1, sym: { ru: 'Щёлкает диск', en: 'Clicking drive' }, say: [{ ru: 'Внутри что-то щёлкает, музыка пропала.', en: 'Something clicks inside and my music is gone.' }] },
  cart_dirty: { part: 'cart', fix: 'clean', vis: 'open', labor: 15, sym: { ru: 'Не читает картриджи', en: 'Cartridges do not load' }, say: [{ ru: 'Дую в картридж — не помогает!', en: 'I blow into the cartridge and it does not help!' }] },
  motor_dead: { part: 'motor', fix: 'replace', vis: 'power', labor: 25, sym: { ru: 'Диск не крутится', en: 'Disc will not spin' }, say: [{ ru: 'Диск не крутится, только жужжит.', en: 'The disc will not spin, it only buzzes.' }] },
});
const NEWK_FAULTS = ['keypad_dirty', 'no_signal', 'hinge_flex', 'wheel_dead', 'hdd_click', 'cart_dirty', 'motor_dead'];

const C = (id, kind, r, z, cov, base, x) => Object.assign({ id, kind, side: 'back', r, z, cov, base }, x || {});
const scr = (r, n, inset = .06) => { const [x1, y1, x2, y2] = r, w = x2 - x1, h = y2 - y1, ix = Math.min(inset, w * .2), iy = Math.min(inset, h * .2);
  const pts = [[x1 + ix, y1 + iy], [x2 - ix, y1 + iy], [x1 + ix, y2 - iy], [x2 - ix, y2 - iy], [x1 + ix, (y1 + y2) / 2], [x2 - ix, (y1 + y2) / 2], [(x1 + x2) / 2, y1 + iy], [(x1 + x2) / 2, y2 - iy]]; return pts.slice(0, n); };

function buildCl(m, r) {
  const f = m.front, T = { view: 'back', comps: [], conns: [], edge: { port: 'barrel', screws: [] } }, c = T.comps;
  if (f === 'game') {
    const bit = r() < .6 ? 'tri' : 'ph';
    c.push(C('cover', 'cover', [.18, .62, .82, .93], 100, [], ['battery'], { glue: 'snap', look: 'door' }));
    c.push(C('battery', 'battery', [.22, .645, .78, .905], 80, ['cover'], ['housing'], { look: 'aa' }));
    c.push(C('housing', 'housing', [.03, .03, .97, .97], 60, ['cover', 'battery'], ['board'], { screws: scr([.03, .03, .97, .97], 6), bit }));
    c.push(C('cart', 'cart', [.14, .025, .86, .13], 50, ['housing'], ['board'], { screws: [[.2, .078], [.8, .078]], bit: 'ph' }));
    c.push(C('board', 'board', [.05, .04, .95, .96], 40, ['housing', 'cart'], ['display'], { screws: [[.1, .55], [.9, .55], [.1, .92], [.9, .92]], bit: 'ph' }));
    c.push(C('display', 'display', [.14, .16, .86, .52], 20, ['board'], []));
    T.conns.push({ id: 'c_disp', host: 'board', link: 'display', p: [.5, .56], w: .2, h: .03 }, { id: 'c_cart', host: 'board', link: 'cart', p: [.5, .15], w: .3, h: .025 });
    T.edge.port = 'barrel';
  } else if (f === 'wheel') {
    const big = m.id === 'ipc';
    c.push(C('cover', 'cover', [0, 0, 1, 1], 100, [], big ? ['hdd', 'battery'] : ['battery'], { glue: 'pry', look: 'metal' }));
    if (big) c.push(C('hdd', 'hdd', [.1, .05, .9, .38], 70, ['cover'], ['board']));
    c.push(C('battery', 'battery', big ? [.14, .41, .86, .64] : [.16, .08, .84, .5], 70, ['cover'], [], { glue: 'tabs', look: 'pouch' }));
    c.push(C('board', 'board', [.06, .04, .94, .96], 40, big ? ['hdd', 'battery'] : ['battery'], ['display', 'wheel'], { screws: [[.1, .74], [.9, .74], [.1, .94], [.9, .94]], bit: 'ph' }));
    c.push(C('display', 'display', [.12, .07, .88, .47], 20, ['board'], []));
    c.push(C('wheel', 'wheel', [.2, .56, .8, .92], 20, ['board'], []));
    T.conns.push({ id: 'c_bat', host: 'board', link: 'battery', p: [.72, big ? .68 : .54], w: .14, h: .03 }, { id: 'c_disp', host: 'board', link: 'display', p: [.28, big ? .68 : .54], w: .14, h: .03 }, { id: 'c_wheel', host: 'board', link: 'wheel', p: [.5, .955], w: .16, h: .025 });
    if (big) T.conns.push({ id: 'c_hdd', host: 'board', link: 'hdd', p: [.5, .395], w: .2, h: .025 });
    T.edge.port = 'light';
  } else if (f === 'pager') {
    c.push(C('cover', 'cover', [0, 0, 1, 1], 100, [], ['battery', 'antenna', 'taptic'], { glue: 'snap' }));
    c.push(C('battery', 'battery', [.56, .2, .93, .82], 80, ['cover'], ['housing'], { look: 'aa1' }));
    c.push(C('antenna', 'antenna', [.06, .08, .5, .2], 80, ['cover'], ['housing']));
    c.push(C('taptic', 'taptic', [.08, .62, .3, .86], 80, ['cover'], ['housing'], { screws: [[.19, .74]], bit: 'ph' }));
    c.push(C('housing', 'housing', [.03, .04, .97, .96], 60, ['cover', 'battery', 'antenna', 'taptic'], ['board'], { screws: scr([.03, .04, .97, .96], 4, .05), bit: 'ph' }));
    c.push(C('board', 'board', [.05, .06, .95, .94], 40, ['housing'], ['display']));
    c.push(C('display', 'display', [.08, .26, .52, .58], 20, ['board'], []));
    T.conns.push({ id: 'c_disp', host: 'board', link: 'display', p: [.3, .62], w: .2, h: .04 });
  } else if (f === 'egg') {
    c.push(C('cover', 'cover', [.3, .56, .7, .86], 100, [], ['battery'], { glue: 'snap', look: 'door', screws: [[.5, .6]], bit: 'ph' }));
    c.push(C('battery', 'battery', [.36, .62, .64, .82], 80, ['cover'], ['housing'], { look: 'coin' }));
    c.push(C('housing', 'housing', [.12, .1, .88, .9], 60, ['cover', 'battery'], ['board'], { screws: [[.25, .22], [.75, .22], [.2, .7], [.8, .7]], bit: 'ph' }));
    c.push(C('board', 'board', [.14, .12, .86, .88], 40, ['housing'], ['display', 'keypad']));
    c.push(C('display', 'display', [.28, .2, .72, .52], 20, ['board'], []));
    c.push(C('keypad', 'keypad', [.24, .6, .76, .76], 20, ['board'], [], { look: 'egg' }));
    T.conns.push({ id: 'c_disp', host: 'board', link: 'display', p: [.5, .55], w: .16, h: .03 });
    T.edge.port = 'none';
  } else if (f === 'player') {
    c.push(C('cover', 'cover', [0, 0, 1, 1], 100, [], ['battery', 'motor'], { glue: 'snap', look: 'lid' }));
    c.push(C('battery', 'battery', [.26, .7, .74, .9], 80, ['cover'], ['housing'], { look: 'aa' }));
    c.push(C('motor', 'motor', [.38, .36, .62, .6], 80, ['cover'], ['housing'], { screws: [[.42, .4], [.58, .56]], bit: 'ph' }));
    c.push(C('housing', 'housing', [.06, .06, .94, .94], 60, ['cover', 'battery', 'motor'], ['board'], { screws: [[.2, .2], [.8, .2], [.12, .5], [.88, .5], [.2, .8], [.8, .8]], bit: 'ph' }));
    c.push(C('board', 'board', [.1, .1, .9, .9], 40, ['housing'], ['display']));
    c.push(C('display', 'display', [.3, .14, .7, .28], 20, ['board'], []));
    T.conns.push({ id: 'c_disp', host: 'board', link: 'display', p: [.5, .31], w: .14, h: .03 });
  } else if (f === 'pda') {
    c.push(C('cover', 'cover', [0, 0, 1, 1], 100, [], ['battery'], { glue: 'snap' }));
    c.push(C('battery', 'battery', [.12, .52, .88, .84], 80, ['cover'], ['housing']));
    c.push(C('housing', 'housing', [.03, .03, .97, .97], 60, ['cover', 'battery'], ['board'], { screws: scr([.03, .03, .97, .97], 6), bit: 'ph' }));
    c.push(C('board', 'board', [.06, .045, .94, .955], 40, ['housing'], ['display', 'keypad']));
    c.push(C('display', 'display', [.1, .06, .9, .64], 20, ['board'], []));
    c.push(C('keypad', 'keypad', [.1, .72, .9, .93], 20, ['board'], [], { look: 'pda' }));
    T.conns.push({ id: 'c_disp', host: 'board', link: 'display', p: [.5, .67], w: .2, h: .03 });
  } else { // classic & flip phones
    const flip = m.type === 'flip', v = Math.floor(r() * 3), ant = !flip && r() < .6;
    const bat = flip ? [.15, .58, .85, .9] : v === 0 ? [.15, .3, .85, .665] : v === 1 ? [.14, .5, .86, .86] : [.15, .14, .85, .48];
    c.push(C('cover', 'cover', [0, 0, 1, 1], 100, [], ['battery'].concat(ant ? ['antenna'] : [], flip ? ['hinge'] : []), { glue: 'snap' }));
    c.push(C('battery', 'battery', bat, 80, ['cover'], ['housing']));
    if (ant) c.push(C('antenna', 'antenna', [.12, .025, .88, .1], 75, ['cover'], ['housing'], { screws: [[.2, .062], [.8, .062]], bit: 'ph' }));
    if (flip) c.push(C('hinge', 'hinge', [.05, .47, .95, .54], 75, ['cover'], ['housing'], { screws: [[.1, .505], [.9, .505]], bit: 'ph' }));
    const hc = ['cover', 'battery'].concat(ant ? ['antenna'] : [], flip ? ['hinge'] : []);
    const n = [4, 6, 8][Math.floor(r() * 3)], bit = r() < .7 ? 'tx' : 'ph';
    c.push(C('housing', 'housing', [.035, .03, .965, .97], 60, hc, ['board'], { screws: scr([.035, .03, .965, .97], n, .05), bit }));
    c.push(C('board', 'board', [.06, .045, .94, .955], 40, ['housing'], ['display', 'keypad']));
    c.push(C('display', 'display', flip ? [.12, .06, .88, .42] : [.12, .07, .88, .43], 20, ['board'], []));
    c.push(C('keypad', 'keypad', flip ? [.1, .58, .9, .95] : [.1, .49, .9, .95], 20, ['board'], []));
    T.conns.push({ id: 'c_disp', host: 'board', link: 'display', p: [.5, .46], w: .2, h: .03 }, { id: 'c_key', host: 'board', link: 'keypad', p: [.5, .965], w: .22, h: .02 });
  }
  return T;
}
function buildWatch(m, r) {
  const T = { view: 'front', comps: [], conns: [], edge: { port: 'none', screws: false } }, c = T.comps, bit = r() < .5 ? 'tri' : 'ph';
  c.push(Object.assign(C('display', 'display', [0, 0, 1, 1], 100, [], ['battery', 'board', 'taptic', 'speaker', 'crown'], { glue: 'pry', hinge: true }), { side: 'front' }));
  c.push(Object.assign(C('battery', 'battery', [.12, .18, .58, .74], 50, ['display'], [], { glue: 'tabs', look: 'pouch' }), { side: 'front' }));
  c.push(Object.assign(C('taptic', 'taptic', [.12, .77, .58, .9], 60, ['display'], [], { screws: [[.35, .835]], bit }), { side: 'front' }));
  c.push(Object.assign(C('speaker', 'speaker', [.64, .62, .88, .86], 60, ['display'], ['board'], { screws: [[.76, .74]], bit }), { side: 'front' }));
  c.push(Object.assign(C('crown', 'crown', [.88, .38, .99, .58], 60, ['display'], ['board'], { screws: [[.935, .48]], bit }), { side: 'front' }));
  c.push(Object.assign(C('board', 'board', [.62, .1, .9, .9], 40, ['speaker', 'crown'], ['port'], { screws: [[.76, .16], [.76, .56]], bit }), { side: 'front' }));
  c.push(Object.assign(C('port', 'port', [.2, .26, .5, .66], 30, ['battery'], [], { look: 'coil' }), { side: 'front' }));
  T.conns.push({ id: 'c_bat', host: 'board', link: 'battery', p: [.655, .3], w: .05, h: .08 }, { id: 'c_dsp1', host: 'board', link: 'display', p: [.76, .36], w: .14, h: .03 },
    { id: 'c_tap', host: 'board', link: 'taptic', p: [.655, .8], w: .05, h: .06 }, { id: 'c_port', host: 'board', link: 'port', p: [.655, .48], w: .05, h: .07 });
  return T;
}
function buildTablet(m, r) {
  const T = { view: 'back', comps: [], conns: [], edge: { port: 'usbc', screws: [] } }, c = T.comps;
  c.push(C('backglass', 'backglass', [0, 0, 1, 1], 100, [], ['battery', 'battery2', 'speaker', 'speaker2', 'flex', 'camera'], { glue: 'pry' }));
  c.push(C('battery', 'battery', [.06, .25, .47, .8], 50, ['backglass'], [], { glue: 'tabs' }));
  c.push(C('battery2', 'battery', [.53, .25, .94, .8], 50, ['backglass'], [], { glue: 'tabs' }));
  c.push(C('camera', 'camera', [.08, .05, .24, .18], 60, ['backglass'], ['board']));
  c.push(C('board', 'board', [.06, .035, .94, .22], 40, ['backglass', 'camera'], [], { screws: [[.3, .07], [.6, .07], [.9, .07], [.9, .19]], bit: 'ph' }));
  c.push(C('flex', 'flex', [.485, .23, .515, .82], 45, ['backglass'], []));
  c.push(C('speaker', 'speaker', [.06, .84, .45, .965], 60, ['backglass'], ['subboard'], { screws: [[.1, .9], [.41, .9]], bit: 'ph' }));
  c.push(C('speaker2', 'speaker', [.55, .84, .94, .965], 60, ['backglass'], ['subboard'], { screws: [[.59, .9], [.9, .9]], bit: 'ph' }));
  c.push(C('subboard', 'subboard', [.3, .83, .7, .98], 40, ['speaker', 'speaker2'], [], { screws: [[.5, .9]], bit: 'ph' }));
  c.push(C('display', 'display', [0, 0, 1, 1], 100, [], [], { glue: 'pry', side: 'front' }));
  T.conns.push({ id: 'c_bat', host: 'board', link: 'battery', p: [.26, .2], w: .12, h: .025 }, { id: 'c_bat2', host: 'board', link: 'battery2', p: [.74, .2], w: .12, h: .025 },
    { id: 'c_disp', host: 'board', link: 'display', p: [.45, .12], w: .12, h: .025 }, { id: 'c_flexA', host: 'board', link: 'flex', p: [.5, .205], w: .05, h: .02 },
    { id: 'c_flexB', host: 'subboard', link: 'flex', p: [.5, .845], w: .05, h: .02 }, { id: 'c_cam', host: 'board', link: 'camera', p: [.3, .15], w: .07, h: .025 });
  return T;
}
function buildFold(m, r) {
  const T = { view: 'back', comps: [], conns: [], edge: { port: 'usbc', screws: [] } }, c = T.comps;
  c.push(C('backglass', 'backglass', [0, 0, 1, 1], 100, [], ['battery', 'battery2', 'hinge', 'speaker', 'camera'], { glue: 'pry' }));
  c.push(C('hinge', 'hinge', [.465, .03, .535, .97], 70, ['backglass'], ['flex'], { screws: [[.5, .1], [.5, .5], [.5, .9]], bit: 'ph', look: 'spine' }));
  c.push(C('battery', 'battery', [.06, .42, .44, .92], 50, ['backglass'], [], { glue: 'tabs' }));
  c.push(C('battery2', 'battery', [.56, .42, .94, .92], 50, ['backglass'], [], { glue: 'tabs' }));
  c.push(C('camera', 'camera', [.6, .06, .8, .22], 60, ['backglass'], ['board']));
  c.push(C('board', 'board', [.56, .04, .94, .38], 40, ['backglass', 'camera'], [], { screws: [[.9, .08], [.9, .34], [.6, .34]], bit: 'ph' }));
  c.push(C('speaker', 'speaker', [.08, .05, .3, .17], 60, ['backglass'], ['subboard'], { screws: [[.12, .11], [.26, .11]], bit: 'ph' }));
  c.push(C('subboard', 'subboard', [.06, .04, .44, .38], 40, ['speaker'], [], { screws: [[.1, .34], [.4, .34]], bit: 'ph' }));
  c.push(C('flex', 'flex', [.4, .2, .6, .25], 45, ['hinge'], []));
  c.push(C('display', 'display', [0, 0, 1, 1], 100, [], [], { glue: 'pry', side: 'front' }));
  T.conns.push({ id: 'c_bat', host: 'subboard', link: 'battery', p: [.25, .395], w: .1, h: .02 }, { id: 'c_bat2', host: 'board', link: 'battery2', p: [.75, .395], w: .1, h: .02 },
    { id: 'c_flexA', host: 'board', link: 'flex', p: [.62, .275], w: .05, h: .02 }, { id: 'c_flexB', host: 'subboard', link: 'flex', p: [.38, .275], w: .05, h: .02 },
    { id: 'c_cam', host: 'board', link: 'camera', p: [.86, .16], w: .06, h: .025 }, { id: 'c_disp', host: 'board', link: 'display', p: [.75, .3], w: .1, h: .02 });
  return T;
}
function mirrorT(T) {
  for (const c of T.comps) { if (c.r[0] === 0 && c.r[2] === 1) { if (c.screws) c.screws = c.screws.map(([x, y]) => [1 - x, y]); continue; } c.r = [1 - c.r[2], c.r[1], 1 - c.r[0], c.r[3]]; if (c.screws) c.screws = c.screws.map(([x, y]) => [1 - x, y]); }
  for (const k of T.conns) k.p = [1 - k.p[0], k.p[1]];
}
function jitterT(T, r) {
  for (const c of T.comps) {
    if (!c.screws || c.edgeScrews) continue;
    if (c.screws.length >= 6 && r() < .4) c.screws = c.screws.filter((_, i) => i % 4 !== 3);
    c.screws = c.screws.map(([x, y]) => [clamp(x + (r() - .5) * .024, c.r[0] + .02, c.r[2] - .02), clamp(y + (r() - .5) * .016, c.r[1] + .01, c.r[3] - .01)]);
  }
}
const PCB = { aiFone: '#1c4a2c', Samsong: '#1b3d6b', Pixl: '#2a2a2e', Xiaomy: '#123a2a', Huawai: '#3a1d1d', OnePlas: '#202020', Motorolla: '#2b3d24', Sonik: '#14325a', Nokla: '#245a2e', MakBuk: '#1d2a22', ThinkPed: '#1d3a1d' };
function tplBuild(m) {
  const r = srng([...m.id].reduce((a, ch) => a * 31 + ch.charCodeAt(0) | 0, 7));
  let T;
  if (m.fam === 'cl') T = buildCl(m, r);
  else if (m.type === 'watch') T = buildWatch(m, r);
  else if (m.type === 'tablet') T = buildTablet(m, r);
  else if (m.type === 'fold') T = buildFold(m, r);
  else {
    T = JSON.parse(JSON.stringify(TPL[m.fam]));
    const C0 = id => T.comps.find(c => c.id === id);
    if (m.fam === 'bk') {
      const b = C0('battery'); b.r[2] = clamp(b.r[2] + (r() - .5) * .1, .7, .86); b.r[3] = clamp(b.r[3] + (r() - .5) * .04, .76, .79);
      if (r() < .5) { const fl = C0('flex'); fl.r = [1 - fl.r[2], fl.r[1], 1 - fl.r[0], fl.r[3]]; b.r = [1 - b.r[2] + .0, b.r[1], 1 - b.r[0], b.r[3]]; for (const k of T.conns) if (k.id === 'c_flexA' || k.id === 'c_flexB') k.p = [1 - k.p[0], k.p[1]]; }
      if (/triple|square3|dotted|square4/.test(m.cam)) C0('camera').r[3] = .32;
      if (r() < .35) { const a = C0('speaker'); a.screws = a.screws.slice(0, 2).concat([[.5, .94]]); }
    }
    if (m.fam === 'fr') { // v14: the rear camera sits under its bump (top-right seen from the front); display/battery sockets under the bracket below it
      const cam = C0('camera'), br = C0('bracket'), big = /square3|tripleV|dotted|square4/.test(m.cam);
      cam.r = [.60, .05, .92, big ? .24 : .22]; cam.screws = [[.63, .07]];
      const y0 = cam.r[3] + .02; br.r = [.58, y0, .93, y0 + .14]; br.screws = [[.61, y0 + .015], [.90, y0 + .015], [.61, y0 + .125], [.90, y0 + .125]];
      const P0 = { c_cam: [.86, y0 + .02], c_dsp1: [.70, y0 + .03], c_dsp2: [.80, y0 + .095], c_bat: [.635, y0 + .1] };
      for (const k of T.conns) if (P0[k.id]) k.p = P0[k.id];
    }
    if (m.fam === 'lp') {
      C0('battery').r = [.17, .55, .83, .91]; C0('battery').screws = [[.2, .6], [.5, .585], [.8, .6]];
      if (/MakBuk/.test(m.name)) C0('battery').look = 'cells';
      T.comps.push(C('speaker', 'speaker', [.03, .58, .14, .9], 60, ['panel'], [], { screws: [[.085, .62]], bit: 'ph' }), C('speaker2', 'speaker', [.86, .58, .97, .9], 60, ['panel'], [], { screws: [[.915, .62]], bit: 'ph' }));
      T.comps.push(C('wifi', 'wifi', [.08, .27, .3, .4], 60, ['panel'], ['board'], { screws: [[.28, .335]], bit: 'ph' }));
      T.comps.push(C('pipe', 'pipe', [.38, .36, .66, .46], 65, ['panel'], ['board'], { screws: [[.42, .41], [.62, .41]], bit: 'ph' }));
      const bd = C0('board'); bd.cov = bd.cov.concat(['wifi', 'pipe']); bd.screws = [[.1, .47], [.37, .5], [.69, .5]];
      C0('panel').base = C0('panel').base.concat(['speaker', 'speaker2', 'wifi', 'pipe']);
      if (r() < .5) mirrorT(T);
    }
    if (m.fam === 'cn') {
      T.comps.push(C('cart', 'cart', [.32, .03, .66, .11], 60, ['shell'], ['board'], { screws: [[.36, .07], [.62, .07]], bit: 'ph' }));
      T.comps.push(C('speaker', 'speaker', [.07, .66, .25, .86], 60, ['shell'], [], { screws: [[.16, .76]], bit: 'ph' }));
      const bd = C0('board'); bd.cov = bd.cov.concat(['cart']); C0('shell').base = C0('shell').base.concat(['cart', 'speaker']);
    }
  }
  if (m.fam !== 'cl' || m.type === 'classic' || m.type === 'flip') jitterT(T, r);
  const brand = m.name.split(' ')[0];
  T.look = { pcb: PCB[brand] || ['#1c4a2c', '#1b3d6b', '#3a1d1d', '#2a2a2e', '#4a3a12', '#123a3a'][Math.floor(r() * 6)], chips: Math.floor(r() * 1e6) };
  return T;
}
const TPLV = {};
function tplV(id) { return TPLV[id] || (TPLV[id] = tplBuild(MODEL(id))); }
function faultsFor(m) {
  const T = tplV(m.id), kinds = new Set(T.comps.map(c => c.kind)), base = new Set(FAM_FAULTS[m.fam]);
  return Object.keys(FAULTS).filter(f => {
    const pk = FAULTS[f].part, k = (m.fam === 'cl' && pk === 'port') ? 'board' : faultPartKind(f, m.fam);
    const ok = kinds.has(k) || (pk === 'port' && kinds.has('board'));
    if (!ok) return false;
    if (m.type === 'watch' && f === 'port_lint') return false;
    if (m.fam === 'cl' && pk === 'port' && (m.front === 'egg')) return false;
    return base.has(f) || NEWK_FAULTS.includes(f) || (f === 'taptic_dead' && kinds.has('taptic'));
  });
}
// ---- drawing of new parts & looks ----
const lookOf = (ph, c, it) => { const id = (c && c.id) || (it && it.comp); const d = T_(ph).comps.find(k => k.id === id); return d && d.look; };
const _drBattery = DR.battery;
DR.battery = (ph, c, it, P, m) => {
  const lk = lookOf(ph, c, it);
  if (lk === 'aa' || lk === 'aa1') { const n = lk === 'aa' ? 2 : 1, land = P.w > P.h * 1.2 || lk === 'aa1' && P.h > P.w;
    for (let i = 0; i < n; i++) { const vert = lk === 'aa1' ? P.h > P.w : !land; const w = vert ? P.w / n - 6 : P.w - 8, h = vert ? P.h - 8 : P.h / n - 6, x = vert ? P.x + 3 + i * (P.w / n) : P.x + 4, y = vert ? P.y + 4 : P.y + 3 + i * (P.h / n);
      const g = vert ? X.createLinearGradient(x, 0, x + w, 0) : X.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#7a1f1f'); g.addColorStop(.45, '#d9534f'); g.addColorStop(1, '#5a1515');
      X.fillStyle = g; rr(x, y, w, h, Math.min(w, h) / 2.4); X.fill(); X.fillStyle = '#c9c9c9'; if (vert) X.fillRect(x + w * .3, y - 3, w * .4, 4); else X.fillRect(x + w - 1, y + h * .3, 4, h * .4);
      X.fillStyle = 'rgba(255,255,255,.85)'; X.font = '900 11px Nunito'; X.textAlign = 'center'; X.fillText('AA 1.5V', x + w / 2, y + h / 2 + 4); }
    return; }
  if (lk === 'coin') { const cx = P.x + P.w / 2, cy = P.y + P.h / 2, R0 = Math.min(P.w, P.h) / 2 - 2, g = X.createRadialGradient(cx - R0 * .3, cy - R0 * .3, 2, cx, cy, R0); g.addColorStop(0, '#f2f2f2'); g.addColorStop(1, '#8d9096');
    X.fillStyle = g; X.beginPath(); X.arc(cx, cy, R0, 0, 7); X.fill(); X.fillStyle = '#4a4d52'; X.font = '800 11px Nunito'; X.textAlign = 'center'; X.fillText('CR2032', cx, cy + 4); return; }
  if (lk === 'cells') { _drBattery(ph, c, it, P, m); X.strokeStyle = 'rgba(0,0,0,.35)'; X.lineWidth = 2; for (let i = 1; i < 6; i++) { X.beginPath(); X.moveTo(P.x + P.w * i / 6, P.y + 6); X.lineTo(P.x + P.w * i / 6, P.y + P.h - 6); X.stroke(); } return; }
  _drBattery(ph, c, it, P, m);
  if (lk === 'pouch') { X.fillStyle = 'rgba(255,255,255,.12)'; rr(P.x + 4, P.y + 4, P.w - 8, P.h * .3, 6); X.fill(); }
};
const _drBoard = DR.board;
DR.board = (ph, c, it, P, m) => {
  _drBoard(ph, c, it, P, m);
  const L1 = T_(ph).look; if (!L1) return;
  X.save(); rr(P.x, P.y, P.w, P.h, 6); X.clip(); X.globalCompositeOperation = 'color'; X.globalAlpha = .55; X.fillStyle = L1.pcb; X.fillRect(P.x, P.y, P.w, P.h); X.restore();
  const rd = rng(L1.chips + (it ? it.comp.length : 0)); X.save(); rr(P.x, P.y, P.w, P.h, 6); X.clip();
  for (let i = 0; i < 6; i++) { const w = 8 + rd() * 22, h = 6 + rd() * 14, x = P.x + 6 + rd() * (P.w - w - 12), y = P.y + 6 + rd() * (P.h - h - 12); X.fillStyle = rd() < .5 ? '#1a1a1d' : '#b9a26a'; rr(x, y, w, h, 2); X.fill(); X.fillStyle = 'rgba(255,255,255,.1)'; X.fillRect(x + 1, y + 1, w - 2, 2); }
  X.restore();
};
const _drCover = DR.cover;
DR.cover = (ph, c, it, P, m) => {
  const lk = lookOf(ph, c, it);
  if (lk === 'metal') { const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, '#f4f5f7'); g.addColorStop(.35, '#b9bcc2'); g.addColorStop(.6, '#e6e8ec'); g.addColorStop(1, '#8e9298'); X.fillStyle = g; rr(P.x, P.y, P.w, P.h, P.r || 24); X.fill(); X.fillStyle = 'rgba(0,0,0,.25)'; X.font = '700 12px Nunito'; X.textAlign = 'center'; X.fillText('Designed for music', P.x + P.w / 2, P.y + P.h * .72); return; }
  _drCover(ph, c, it, P, m);
  if (lk === 'door') { X.strokeStyle = 'rgba(0,0,0,.35)'; X.lineWidth = 2; rr(P.x + 3, P.y + 3, P.w - 6, P.h - 6, 6); X.stroke(); for (let i = 0; i < 3; i++) { X.beginPath(); X.moveTo(P.x + P.w * .4, P.y + 10 + i * 6); X.lineTo(P.x + P.w * .6, P.y + 10 + i * 6); X.stroke(); } }
  if (lk === 'lid') { X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = 3; X.beginPath(); X.arc(P.x + P.w / 2, P.y + P.h / 2, Math.min(P.w, P.h) * .3, 0, 7); X.stroke(); X.beginPath(); X.arc(P.x + P.w / 2, P.y + P.h / 2, 10, 0, 7); X.stroke(); }
};
const _drPort = DR.port;
DR.port = (ph, c, it, P, m) => {
  if (lookOf(ph, c, it) === 'coil') { const cx = P.x + P.w / 2, cy = P.y + P.h / 2; X.strokeStyle = '#c87533'; for (let i = 0; i < 9; i++) { X.lineWidth = 2.2; X.beginPath(); X.arc(cx, cy, 6 + i * Math.min(P.w, P.h) / 22, 0, 7); X.stroke(); } return; }
  _drPort(ph, c, it, P, m);
};
DR.keypad = (ph, c, it, P) => {
  const lk = lookOf(ph, c, it); X.fillStyle = 'rgba(210,225,235,.85)'; rr(P.x, P.y, P.w, P.h, 8); X.fill();
  const cols = lk === 'egg' ? 3 : lk === 'pda' ? 4 : 3, rows = lk === 'egg' ? 1 : lk === 'pda' ? 1 : 5;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const x = P.x + P.w * (i + .5) / cols, y = P.y + P.h * (j + .5) / rows, rr0 = Math.min(P.w / cols, P.h / rows) * .3; const g = X.createRadialGradient(x - 2, y - 2, 1, x, y, rr0); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#8fa3b0'); X.fillStyle = g; X.beginPath(); X.arc(x, y, rr0, 0, 7); X.fill(); X.strokeStyle = '#c9a24a'; X.lineWidth = 1; X.beginPath(); X.arc(x, y, rr0 + 3, 0, 7); X.stroke(); }
  X.strokeStyle = 'rgba(80,100,120,.5)'; X.lineWidth = 2; X.beginPath(); X.moveTo(P.x + P.w / 2, P.y + P.h); X.lineTo(P.x + P.w / 2, P.y + P.h + 6); X.stroke();
};
DR.antenna = (ph, c, it, P) => { X.fillStyle = '#2b2d31'; rr(P.x, P.y, P.w, P.h, 4); X.fill(); X.strokeStyle = '#d29a4a'; X.lineWidth = 2.5; X.beginPath(); const n = 9; for (let i = 0; i <= n; i++) { const x = P.x + 6 + (P.w - 12) * i / n, y = i % 2 ? P.y + P.h * .25 : P.y + P.h * .75; i ? X.lineTo(x, y) : X.moveTo(x, y); } X.stroke(); };
DR.hinge = (ph, c, it, P) => {
  const vert = P.h > P.w, g = vert ? X.createLinearGradient(P.x, 0, P.x + P.w, 0) : X.createLinearGradient(0, P.y, 0, P.y + P.h); g.addColorStop(0, '#6a6e75'); g.addColorStop(.5, '#e3e5e8'); g.addColorStop(1, '#5a5e64');
  X.fillStyle = g; rr(P.x, P.y, P.w, P.h, Math.min(P.w, P.h) / 2); X.fill(); X.fillStyle = '#c87533'; if (vert) X.fillRect(P.x + P.w * .35, P.y + 10, P.w * .3, P.h - 20); else X.fillRect(P.x + 20, P.y + P.h * .35, P.w - 40, P.h * .3);
  X.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 1; i < 6; i++) { if (vert) X.fillRect(P.x, P.y + P.h * i / 6, P.w, 2); else X.fillRect(P.x + P.w * i / 6, P.y, 2, P.h); }
};
DR.wheel = (ph, c, it, P) => { const cx = P.x + P.w / 2, cy = P.y + P.h / 2, R0 = Math.min(P.w, P.h) / 2 - 2; X.fillStyle = '#e9e9ec'; X.beginPath(); X.arc(cx, cy, R0, 0, 7); X.fill(); X.strokeStyle = '#b5b8bd'; X.lineWidth = 2; X.stroke(); X.strokeStyle = '#c9a24a'; X.lineWidth = 3; for (let i = 0; i < 4; i++) { X.beginPath(); X.arc(cx, cy, R0 * .7, i * 1.57 + .3, i * 1.57 + 1.2); X.stroke(); } X.fillStyle = '#d4d6da'; X.beginPath(); X.arc(cx, cy, R0 * .35, 0, 7); X.fill(); };
DR.hdd = (ph, c, it, P) => { const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, '#d9dce0'); g.addColorStop(1, '#8e9298'); X.fillStyle = g; rr(P.x, P.y, P.w, P.h, 6); X.fill(); X.fillStyle = '#f4f1ea'; rr(P.x + P.w * .1, P.y + P.h * .15, P.w * .55, P.h * .5, 3); X.fill(); X.fillStyle = '#3b2a20'; X.font = '800 10px Nunito'; X.textAlign = 'left'; X.fillText('1.8" HDD 80GB', P.x + P.w * .13, P.y + P.h * .35); X.fillText('4200 RPM', P.x + P.w * .13, P.y + P.h * .5); X.fillStyle = '#c87533'; X.fillRect(P.x + P.w * .3, P.y + P.h - 6, P.w * .4, 8); X.fillStyle = '#6a6e75'; X.beginPath(); X.arc(P.x + P.w * .82, P.y + P.h * .5, P.h * .2, 0, 7); X.fill(); };
DR.cart = (ph, c, it, P) => { X.fillStyle = '#26282c'; rr(P.x, P.y, P.w, P.h, 4); X.fill(); X.fillStyle = '#d4af37'; for (let i = 0; i < 24; i++) X.fillRect(P.x + 8 + i * (P.w - 16) / 24, P.y + P.h * .3, (P.w - 16) / 24 - 2, P.h * .45); };
DR.crown = (ph, c, it, P) => { const g = X.createLinearGradient(P.x, 0, P.x + P.w, 0); g.addColorStop(0, '#7d8288'); g.addColorStop(.5, '#eef0f2'); g.addColorStop(1, '#6a6e75'); X.fillStyle = g; rr(P.x, P.y, P.w, P.h, 4); X.fill(); X.fillStyle = 'rgba(0,0,0,.3)'; for (let i = 0; i < 8; i++) X.fillRect(P.x, P.y + 3 + i * (P.h - 6) / 8, P.w, 1.5); X.fillStyle = '#c0392b'; X.beginPath(); X.arc(P.x + P.w / 2, P.y + P.h / 2, 3, 0, 7); X.fill(); };
DR.motor = (ph, c, it, P) => { const cx = P.x + P.w / 2, cy = P.y + P.h / 2, R0 = Math.min(P.w, P.h) / 2 - 2, on = ph.powered && !(it.faults || []).includes('motor_dead'), a = on ? tNow / 60 : 0; const g = X.createRadialGradient(cx, cy, 2, cx, cy, R0); g.addColorStop(0, '#e6e8ec'); g.addColorStop(1, '#6a6e75'); X.fillStyle = g; X.beginPath(); X.arc(cx, cy, R0, 0, 7); X.fill(); X.strokeStyle = '#3b3e44'; X.lineWidth = 3; for (let i = 0; i < 3; i++) { X.beginPath(); X.moveTo(cx, cy); X.lineTo(cx + Math.cos(a + i * 2.09) * R0 * .8, cy + Math.sin(a + i * 2.09) * R0 * .8); X.stroke(); } X.fillStyle = '#222'; X.beginPath(); X.arc(cx, cy, 5, 0, 7); X.fill(); };
DR.wifi = (ph, c, it, P) => { X.fillStyle = '#1d4a2c'; rr(P.x, P.y, P.w, P.h, 3); X.fill(); X.fillStyle = '#c9ccd1'; rr(P.x + P.w * .12, P.y + P.h * .15, P.w * .5, P.h * .7, 2); X.fill(); X.fillStyle = '#d4af37'; for (let i = 0; i < 10; i++) X.fillRect(P.x + 2, P.y + 4 + i * (P.h - 8) / 10, 4, (P.h - 8) / 10 - 1); for (const yy of [.3, .7]) { X.fillStyle = '#e8e8e8'; X.beginPath(); X.arc(P.x + P.w * .8, P.y + P.h * yy, 5, 0, 7); X.fill(); } };
DR.pipe = (ph, c, it, P) => { const g = X.createLinearGradient(0, P.y, 0, P.y + P.h); g.addColorStop(0, '#e2a066'); g.addColorStop(.5, '#b8692e'); g.addColorStop(1, '#8a4a1c'); X.fillStyle = g; rr(P.x, P.y + P.h * .3, P.w, P.h * .4, P.h * .2); X.fill(); X.fillStyle = '#c9ccd1'; rr(P.x + 6, P.y + 2, P.w * .25, P.h - 4, 3); X.fill(); };
