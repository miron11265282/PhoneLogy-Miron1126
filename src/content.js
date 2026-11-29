// ===== CONTENT v5: more device types, 100+ models, 200+ customers =====
const srng = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const spick = (r, a) => a[Math.floor(r() * a.length)];

Object.assign(KINDS, {
  panel: { ru: 'Нижняя крышка', en: 'Bottom panel', price: 20 },
  fan: { ru: 'Кулер', en: 'Cooling fan', price: 24 },
  ssd: { ru: 'SSD-накопитель', en: 'SSD drive', price: 70 },
  ram: { ru: 'Модуль памяти', en: 'RAM module', price: 45 },
  joy: { ru: 'Стик', en: 'Thumbstick', price: 18 },
});

// laptop, bottom view (landscape)
TPL.lp = {
  view: 'back', land: 1,
  comps: [
    { id: 'panel', kind: 'panel', side: 'back', r: [0, 0, 1, 1], z: 100, cov: [], base: ['battery', 'fan', 'ssd', 'ram'], glue: 'snap',
      screws: [[.035, .07], [.35, .05], [.65, .05], [.965, .07], [.035, .5], [.965, .5], [.035, .93], [.35, .95], [.65, .95], [.965, .93]], bit: 'tx' },
    { id: 'battery', kind: 'battery', side: 'back', r: [.07, .55, .93, .91], z: 60, cov: ['panel'], base: [], screws: [[.1, .6], [.5, .585], [.9, .6]], bit: 'ph' },
    { id: 'fan', kind: 'fan', side: 'back', r: [.64, .09, .93, .47], z: 60, cov: ['panel'], base: ['board'], screws: [[.67, .13], [.905, .13], [.905, .43]], bit: 'ph' },
    { id: 'ssd', kind: 'ssd', side: 'back', r: [.08, .1, .35, .22], z: 60, cov: ['panel'], base: ['board'], screws: [[.33, .16]], bit: 'ph' },
    { id: 'ram', kind: 'ram', side: 'back', r: [.39, .1, .6, .33], z: 60, cov: ['panel'], base: ['board'] },
    { id: 'board', kind: 'board', side: 'back', r: [.05, .06, .95, .52], z: 40, cov: ['fan', 'ssd', 'ram'], base: [], screws: [[.1, .44], [.37, .45], [.6, .42]], bit: 'ph' },
  ],
  conns: [
    { id: 'c_bat', host: 'board', link: 'battery', p: [.5, .5], w: .1, h: .035 },
    { id: 'c_fan', host: 'board', link: 'fan', p: [.615, .3], w: .03, h: .07 },
  ],
  edge: { port: 'usbc', screws: [] },
};
// handheld console (landscape): back shell with screws, screen glued on the front
TPL.cn = {
  view: 'back', land: 1,
  comps: [
    { id: 'shell', kind: 'panel', side: 'back', r: [0, 0, 1, 1], z: 100, cov: [], base: ['battery', 'fan', 'joyL', 'joyR'], glue: 'snap',
      screws: [[.05, .12], [.95, .12], [.05, .88], [.95, .88], [.5, .07], [.5, .93]], bit: 'tri' },
    { id: 'battery', kind: 'battery', side: 'back', r: [.3, .24, .68, .78], z: 60, cov: ['shell'], base: [], glue: 'tabs' },
    { id: 'fan', kind: 'fan', side: 'back', r: [.72, .14, .9, .48], z: 60, cov: ['shell'], base: ['board'], screws: [[.745, .18], [.875, .44]], bit: 'ph' },
    { id: 'joyL', kind: 'joy', side: 'back', r: [.07, .26, .25, .62], z: 60, cov: ['shell'], base: ['board'], screws: [[.095, .3], [.225, .58]], bit: 'ph' },
    { id: 'joyR', kind: 'joy', side: 'back', r: [.75, .56, .93, .88], z: 60, cov: ['shell'], base: ['board'], screws: [[.775, .6], [.905, .84]], bit: 'ph' },
    { id: 'board', kind: 'board', side: 'back', r: [.04, .09, .96, .91], z: 40, cov: ['battery', 'fan', 'joyL', 'joyR'], base: [], screws: [[.27, .16], [.27, .85], [.71, .85]], bit: 'ph' },
    { id: 'display', kind: 'display', side: 'front', r: [.21, .08, .79, .92], z: 100, cov: [], base: [], glue: 'pry' },
  ],
  conns: [
    { id: 'c_bat', host: 'board', link: 'battery', p: [.49, .2], w: .1, h: .04 },
    { id: 'c_disp', host: 'board', link: 'display', p: [.49, .85], w: .14, h: .04 },
    { id: 'c_fan', host: 'board', link: 'fan', p: [.7, .3], w: .025, h: .08 },
    { id: 'c_joyL', host: 'board', link: 'joyL', p: [.27, .44], w: .025, h: .08 },
    { id: 'c_joyR', host: 'board', link: 'joyR', p: [.73, .72], w: .025, h: .08 },
  ],
  edge: { port: 'usbc', screws: [] },
};

Object.assign(FAULTS, {
  fan_dust: { part: 'fan', fix: 'clean', vis: 'open', labor: 30, sym: { ru: 'Греется и шумит', en: 'Overheats, loud fan' },
    say: [{ ru: 'Гудит как самолёт и греется так, что можно жарить яичницу.', en: 'It roars like a jet and gets hot enough to fry an egg.' }, { ru: 'Выключается сам, когда играю.', en: 'It shuts down by itself when I play.' }] },
  fan_dead: { part: 'fan', fix: 'replace', vis: 'meter', labor: 35, sym: { ru: 'Кулер не крутится', en: 'Fan does not spin' },
    say: [{ ru: 'Вентилятор молчит, а корпус горячий.', en: 'The fan is silent and the case is hot.' }] },
  ssd_dead: { part: 'ssd', fix: 'replace', vis: 'meter', labor: 60, data: 1, sym: { ru: 'Не загружается система', en: 'Will not boot' },
    say: [{ ru: 'Пишет «нет загрузочного диска». Там все мои фото!', en: 'It says "no boot disk". All my photos are there!' }] },
  ram_bad: { part: 'ram', fix: 'replace', vis: 'power', labor: 40, sym: { ru: 'Синий экран, вылеты', en: 'Crashes, blue screens' },
    say: [{ ru: 'Постоянно синий экран и перезагрузки.', en: 'Constant blue screens and reboots.' }] },
  stick_drift: { part: 'joy', fix: 'replace', vis: 'power', labor: 35, sym: { ru: 'Дрифт стика', en: 'Stick drift' },
    say: [{ ru: 'Персонаж сам уходит влево. Я не трогаю, а он идёт!', en: 'My character walks left on its own. I am not touching it!' }] },
});
FAM_FAULTS.lp = ['bat_worn', 'bat_swollen', 'fan_dust', 'fan_dead', 'ssd_dead', 'ram_bad', 'corrosion', 'port_lint'];
FAM_FAULTS.cn = ['bat_worn', 'fan_dust', 'stick_drift', 'screen_crack', 'screen_lines', 'port_lint', 'corrosion'];

// ---------- 100+ device models ----------
const PAL = ['#1f4f7a', '#2a2a2e', '#e9e4da', '#5b3b8c', '#2d6b5e', '#7fb7d8', '#c9d6c4', '#e7b7c4', '#f1d36c', '#6d6a63', '#b23a48', '#3a3a3d', '#d9b8a4', '#9ea4ab', '#4a6b3a', '#e98a3a', '#f4f1ea', '#203040', '#8f6bb5', '#c0c6cc'];
const TYPES = {
  phone: { ru: 'Смартфон', en: 'Smartphone' }, classic: { ru: 'Кнопочный', en: 'Feature phone' }, flip: { ru: 'Раскладушка', en: 'Flip phone' },
  fold: { ru: 'Складной', en: 'Foldable' }, tablet: { ru: 'Планшет', en: 'Tablet' }, watch: { ru: 'Часы', en: 'Smartwatch' },
  retro: { ru: 'Ретро', en: 'Retro' }, laptop: { ru: 'Ноутбук', en: 'Laptop' }, console: { ru: 'Приставка', en: 'Handheld console' },
};
(function genModels() {
  const r = srng(1126);
  const keep = MODELS.slice(); MODELS.length = 0;
  for (const m of keep) MODELS.push(Object.assign({ type: m.fam === 'cl' ? 'classic' : 'phone' }, m));
  const have = new Set(MODELS.map(m => m.id));
  const add = (o) => { if (have.has(o.id)) return; have.add(o.id); MODELS.push(Object.assign({ col: spick(r, PAL), frame: '#8c8fa0', cam: 'single', front: 'punch', r: 40, val: 200, tier: 2, type: 'phone' }, o)); };
  // aiFone line (front-opening)
  const ai = [['4', 1, 'home', 'single', 254, 560, 34, 70], ['5s', 1, 'home', 'single', 258, 570, 36, 90], ['6', 2, 'home', 'single', 266, 576, 44, 110], ['6s', 2, 'home', 'single', 266, 576, 44, 120], ['8', 2, 'home', 'single', 270, 576, 44, 160], ['SE', 2, 'home', 'single', 270, 576, 44, 170], ['XR', 3, 'notch', 'single', 286, 596, 46, 260], ['XS', 3, 'notch', 'dualV', 278, 584, 46, 300], ['12', 3, 'notch', 'diag2', 282, 590, 40, 360], ['12 mini', 3, 'notch', 'diag2', 262, 552, 38, 330], ['12 Pro', 4, 'notch', 'square3', 282, 590, 40, 450], ['13 mini', 4, 'notch', 'diag2', 262, 552, 40, 380], ['13 Pro', 4, 'notch', 'square3', 282, 590, 46, 520], ['14', 4, 'notch', 'diag2', 282, 590, 46, 480], ['14 Pro', 5, 'island', 'square3', 282, 590, 48, 600], ['15', 5, 'island', 'diag2', 282, 590, 48, 580], ['16', 5, 'island', 'square2', 282, 592, 48, 660], ['16 Pro Max', 5, 'island', 'square3', 296, 616, 50, 780]];
  for (const [n, t, f, c, w, h, rr0, v] of ai) add({ id: 'ai' + n.replace(/\s/g, '').toLowerCase(), name: 'aiFone ' + n, fam: 'fr', tier: t, front: f, cam: c, w, h, r: rr0, val: v, frame: spick(r, ['#c0c6cc', '#d9b8a4', '#3a3a3d', '#f1d36c']) });
  // Galaxi S / A / Note
  for (let i = 5; i <= 24; i++) { if ([11, 12, 13, 14, 15, 16, 17, 18, 19].includes(i)) continue; add({ id: 'gs' + i, name: 'Samsong Galaxi S' + i, fam: 'bk', tier: clamp(1 + Math.floor((i - 5) / 4), 1, 5), front: i >= 10 ? 'punch' : 'plain', cam: i >= 20 ? 'tripleV' : i >= 9 ? 'dualH' : 'single', w: 288 + (i % 3) * 6, h: 604 + (i % 4) * 8, r: i >= 22 ? 26 : 40, val: 120 + i * 16 }); }
  for (const n of [10, 12, 20, 32, 34, 51, 52, 53, 54, 55]) add({ id: 'ga' + n, name: 'Samsong Galaxi A' + n, fam: 'bk', tier: n > 40 ? 2 : 1, front: n > 30 ? 'punch' : 'drop', cam: n > 30 ? 'tripleV' : 'dualV', w: 296, h: 626, r: 38, val: 90 + n * 2 });
  for (const n of [8, 9, 10, 20]) add({ id: 'gn' + n, name: 'Samsong Galaxi Note ' + n, fam: 'bk', tier: n >= 20 ? 4 : 3, front: n >= 10 ? 'punch' : 'plain', cam: 'dualH', w: 300, h: 640, r: 22, val: 260 + n * 6 });
  // Pixl
  for (let i = 2; i <= 9; i++) add({ id: 'px' + i, name: 'Pixl ' + i, fam: 'bk', tier: clamp(Math.floor(i / 2), 1, 5), front: i >= 4 ? 'punch' : 'plain', cam: i >= 6 ? 'bar' : 'single', w: 288, h: 604, r: 40, val: 140 + i * 40 });
  // Xiaomy / Huawai / OnePlas / others
  for (let i = 7; i <= 13; i++) add({ id: 'rn' + i, name: 'Xiaomy Redmy Note ' + i, fam: 'bk', tier: i >= 11 ? 3 : 2, front: i >= 9 ? 'punch' : 'drop', cam: 'square4', w: 300, h: 630, r: 38, val: 110 + i * 10 });
  for (const n of [9, 10, 11, 12, 13, 14]) add({ id: 'mi' + n, name: 'Xiaomy Mi ' + n, fam: 'bk', tier: n >= 12 ? 4 : 3, front: 'punch', cam: 'tripleV', w: 294, h: 620, r: 36, val: 200 + n * 15 });
  for (const n of [20, 40, 50, 60]) add({ id: 'hp' + n, name: 'Huawai P' + n, fam: 'bk', tier: n >= 50 ? 4 : 3, front: n >= 40 ? 'punch' : 'notch', cam: 'tripleV', w: 286, h: 616, r: 36, val: 200 + n * 3 });
  for (const n of [6, 7, 8, 10, 11, 12]) add({ id: 'op' + n, name: 'OnePlas ' + n, fam: 'bk', tier: n >= 10 ? 4 : 3, front: n >= 8 ? 'punch' : 'drop', cam: 'tripleV', w: 298, h: 630, r: 40, val: 180 + n * 20 });
  for (const n of ['G7', 'G9', 'Edge 30', 'Edge 40']) add({ id: 'mo' + n.replace(/\s/g, ''), name: 'Motorolla Moto ' + n, fam: 'bk', tier: 2, front: 'punch', cam: 'dualV', w: 296, h: 628, r: 38, val: 140 });
  for (const n of ['Z3', 'Z5', 'Xperia 1', 'Xperia 5']) add({ id: 'sx' + n.replace(/\s/g, ''), name: 'Sonik ' + n, fam: 'bk', tier: 3, front: 'plain', cam: 'tripleV', w: 278, h: 640, r: 20, val: 230 });
  // classic feature phones & flips
  const cls = [['3310', 'keys', 230, 520], ['1100', 'keys', 226, 500], ['8800', 'keys', 236, 540], ['6230', 'keys', 234, 530], ['5310', 'keys', 220, 560], ['2700', 'keys', 236, 540], ['105', 'keys', 226, 500], ['E52', 'keys', 238, 556]];
  for (const [n, f, w, h] of cls) add({ id: 'nk' + n.toLowerCase(), name: 'Nokla ' + n, fam: 'cl', type: 'classic', tier: 1, front: f, cam: n === '3310' || n === '1100' || n === '105' ? 'none' : 'single', w, h, r: 30, val: 40 + w % 40 });
  for (const n of ['K750', 'W810', 'T610', 'K800']) add({ id: 'se' + n.toLowerCase(), name: 'Sonik Erikson ' + n, fam: 'cl', type: 'classic', tier: 1, front: 'keys', cam: 'single', w: 240, h: 548, r: 30, val: 70 });
  for (const n of ['RAZ V3', 'RAZ V3i', 'StarTek', 'Flip 2', 'Klamshell 7']) add({ id: 'fl' + n.replace(/\s/g, '').toLowerCase(), name: (n.startsWith('RAZ') || n === 'StarTek' ? 'Motorolla ' : 'Nokla ') + n, fam: 'cl', type: 'flip', tier: 1, front: 'flip', cam: 'single', w: 232, h: 560, r: 28, val: 90 });
  // foldables (glass back, wide inner screen)
  for (const n of [3, 4, 5, 6]) { add({ id: 'gfd' + n, name: 'Samsong Galaxi Fold ' + n, fam: 'bk', type: 'fold', tier: 5, front: 'fold', cam: 'tripleV', w: 400, h: 560, r: 30, val: 900 + n * 60 }); add({ id: 'gfl' + n, name: 'Samsong Galaxi Flip ' + n, fam: 'bk', type: 'fold', tier: 4, front: 'fold', cam: 'dualH', w: 280, h: 600, r: 40, val: 600 + n * 40 }); }
  add({ id: 'pxf', name: 'Pixl Fold', fam: 'bk', type: 'fold', tier: 5, front: 'fold', cam: 'bar', w: 410, h: 520, r: 30, val: 1000 });
  // tablets
  for (const n of ['9', '10', 'Air 4', 'Air 5', 'mini 6', 'Pro 11', 'Pro 12.9']) add({ id: 'ipad' + n.replace(/[\s.]/g, '').toLowerCase(), name: 'aiPad ' + n, fam: 'bk', type: 'tablet', tier: n.startsWith('Pro') ? 5 : n.startsWith('Air') ? 4 : 3, front: 'tab', cam: n.startsWith('Pro') ? 'square2' : 'single', w: n.startsWith('mini') ? 360 : 440, h: n.startsWith('mini') ? 540 : 610, r: 30, val: 300 + n.length * 40 });
  for (const n of ['S6', 'S7', 'S8', 'S9', 'A8']) add({ id: 'gtab' + n.toLowerCase(), name: 'Samsong Galaxi Tab ' + n, fam: 'bk', type: 'tablet', tier: n === 'A8' ? 2 : 4, front: 'tab', cam: 'dualH', w: 430, h: 610, r: 26, val: 280 + (+n.slice(1) || 4) * 30 });
  for (const n of ['M10', 'P11', 'Yoga']) add({ id: 'lt' + n.toLowerCase(), name: 'Lenova Tab ' + n, fam: 'bk', type: 'tablet', tier: 2, front: 'tab', cam: 'single', w: 440, h: 600, r: 22, val: 180 });
  // watches (front-opening)
  for (const n of ['S3', 'S5', 'S7', 'S9', 'Ultra', 'SE']) add({ id: 'aw' + n.toLowerCase(), name: 'aiWatch ' + n, fam: 'fr', type: 'watch', tier: n === 'Ultra' ? 5 : 3, front: 'watch', cam: 'none', w: 300, h: 360, r: 84, val: 220 + n.length * 40 });
  for (const n of ['4', '5', '6']) add({ id: 'gw' + n, name: 'Samsong Galaxi Watch ' + n, fam: 'fr', type: 'watch', tier: 3, front: 'watch', cam: 'none', w: 310, h: 330, r: 110, val: 200 });
  // retro (classic family, special front shells)
  add({ id: 'gk', name: 'Game Kid', fam: 'cl', type: 'retro', tier: 1, front: 'game', cam: 'none', w: 250, h: 420, r: 22, val: 120, col: '#c8c4b8' });
  add({ id: 'gkc', name: 'Game Kid Color', fam: 'cl', type: 'retro', tier: 1, front: 'game', cam: 'none', w: 240, h: 400, r: 26, val: 140, col: '#8f6bb5' });
  add({ id: 'gkp', name: 'Game Kid Pocket', fam: 'cl', type: 'retro', tier: 2, front: 'game', cam: 'none', w: 236, h: 390, r: 22, val: 150, col: '#c0c6cc' });
  add({ id: 'ipc', name: 'iPud Classic', fam: 'cl', type: 'retro', tier: 2, front: 'wheel', cam: 'none', w: 250, h: 420, r: 30, val: 160, col: '#f4f1ea' });
  add({ id: 'ipn', name: 'iPud Nano', fam: 'cl', type: 'retro', tier: 1, front: 'wheel', cam: 'none', w: 200, h: 400, r: 24, val: 90, col: '#b23a48' });
  add({ id: 'ipm', name: 'iPud Mini', fam: 'cl', type: 'retro', tier: 1, front: 'wheel', cam: 'none', w: 220, h: 400, r: 26, val: 80, col: '#7fb7d8' });
  add({ id: 'pgr', name: 'Motorolla Pager', fam: 'cl', type: 'retro', tier: 1, front: 'pager', cam: 'none', w: 300, h: 220, r: 30, val: 50, col: '#2a2a2e' });
  add({ id: 'pda', name: 'Palma PDA', fam: 'cl', type: 'retro', tier: 2, front: 'pda', cam: 'none', w: 270, h: 460, r: 20, val: 110, col: '#5a6068' });
  add({ id: 'tmg', name: 'Tamagochka', fam: 'cl', type: 'retro', tier: 1, front: 'egg', cam: 'none', w: 240, h: 280, r: 110, val: 60, col: '#e7b7c4' });
  add({ id: 'wlk', name: 'Sonik Wokman CD', fam: 'cl', type: 'retro', tier: 1, front: 'player', cam: 'none', w: 340, h: 360, r: 160, val: 70, col: '#9ea4ab' });
  // laptops
  const lps = [['MakBuk Air M1', 3, '#c0c6cc', 'pl'], ['MakBuk Air M2', 4, '#203040', 'pl'], ['MakBuk Pro 14', 5, '#6d6a63', 'pl'], ['MakBuk Pro 16', 5, '#3a3a3d', 'pl'], ['ThinkPed T480', 2, '#2a2a2e', 'ph'], ['ThinkPed X1', 4, '#2a2a2e', 'ph'], ['Aser Aspire 5', 2, '#5a6068', 'ph'], ['Dall XPC 13', 4, '#c0c6cc', 'tx'], ['Asos ROG Zeph', 5, '#3a3a3d', 'ph'], ['HB Pavilion', 2, '#9ea4ab', 'ph'], ['Lenova Legio 5', 4, '#203040', 'ph']];
  for (const [n, t, c, bit] of lps) add({ id: 'lp' + n.replace(/\s/g, '').toLowerCase(), name: n, fam: 'lp', type: 'laptop', tier: t, front: 'kb', cam: 'none', w: 600, h: 380, r: 18, col: c, frame: shade(c, -.1), val: 300 + t * 160, bit });
  // handheld consoles
  const cns = [['Swich', 3, '#e4002b'], ['Swich OLED', 4, '#f4f1ea'], ['Swich Lite', 3, '#2d6b5e'], ['Stim Dekk', 4, '#2a2a2e'], ['Stim Dekk OLED', 5, '#3a3a3d'], ['PlayStetion Portable', 2, '#1d1d20'], ['Game Kid Advance', 1, '#5b3b8c'], ['Rog Ally', 4, '#f4f1ea'], ['Leguin Go', 4, '#203040']];
  for (const [n, t, c] of cns) add({ id: 'cn' + n.replace(/\s/g, '').toLowerCase(), name: n, fam: 'cn', type: 'console', tier: t, front: 'console', cam: 'none', w: 580, h: 270, r: 60, col: c, frame: shade(c, -.15), val: 180 + t * 90 });
  for (const m of MODELS) if (!m.type) m.type = 'phone';
})();
// a laptop can use a special bit for its bottom panel
const panelBit = (ph, c) => (c.kind === 'panel' && MODEL(ph.model).bit) || c.bit;

// ---------- 200+ customers ----------
const TRAITS = {
  kind: { ru: 'Добрая душа, всегда благодарит.', en: 'A kind soul, always grateful.', tip: 1.3 },
  haggler: { ru: 'Любит торговаться до последнего рубля.', en: 'Haggles down to the last cent.', tip: .5, haggle: 1 },
  grump: { ru: 'Ворчит, но платит.', en: 'Grumbles, but pays.', tip: .4 },
  funny: { ru: 'Шутит без остановки.', en: 'Jokes non-stop.', tip: 1.1 },
  rich: { ru: 'Денег не считает.', en: 'Does not count money.', tip: 2, pay: 1.5 },
  student: { ru: 'Студент, бюджет ограничен.', en: 'A student on a budget.', tip: .6, pay: .8 },
  old: { ru: 'Помнит времена до смартфонов.', en: 'Remembers life before smartphones.', tip: 1.2, slow: 1 },
  kid: { ru: 'Пришёл с мамой, но говорит сам.', en: 'Came with a parent, but does the talking.', tip: .5, kid: 1 },
  tech: { ru: 'Разбирается и точно описывает поломку.', en: 'Knows tech, describes faults precisely.', tip: 1 },
  tricky: { ru: 'Недоговаривает. Проверяй всё сам.', en: 'Leaves things out. Check everything.', tip: .8, lies: 1 },
  busy: { ru: 'Вечно спешит, говорит быстро.', en: 'Always in a hurry, talks fast.', tip: 1, fast: 1 },
  gamer: { ru: 'Геймер. Без приставки жизни нет.', en: 'A gamer. No life without a console.', tip: 1 },
  artist: { ru: 'Любит, чтобы было красиво.', en: 'Loves things to look pretty.', tip: 1.2, custom: .7 },
  shy: { ru: 'Говорит тихо и стесняется.', en: 'Speaks softly, a bit shy.', tip: 1.1, quiet: 1 },
  loud: { ru: 'Громкий и весёлый.', en: 'Loud and cheerful.', tip: 1, loud: 1 },
};
const JOBS = [['курьер', 'courier'], ['программист', 'programmer'], ['врач', 'doctor'], ['повар', 'cook'], ['таксист', 'taxi driver'], ['учитель', 'teacher'], ['блогер', 'blogger'], ['фотограф', 'photographer'], ['бариста', 'barista'], ['музыкант', 'musician'], ['студент', 'student'], ['пенсионер', 'retiree'], ['школьник', 'schoolkid'], ['дизайнер', 'designer'], ['строитель', 'builder'], ['бухгалтер', 'accountant'], ['пожарный', 'firefighter'], ['садовод', 'gardener'], ['стример', 'streamer'], ['продавец', 'shop clerk'], ['моряк', 'sailor'], ['ветеринар', 'vet'], ['библиотекарь', 'librarian'], ['тренер', 'coach'], ['актёр', 'actor'], ['почтальон', 'postal worker'], ['пекарь', 'baker'], ['инженер', 'engineer'], ['механик', 'mechanic'], ['художник', 'painter']];
const NAMES_M = [['Артём', 'Arthur'], ['Дима', 'Dan'], ['Игорь', 'Ian'], ['Влад', 'Vince'], ['Костя', 'Chris'], ['Максим', 'Max'], ['Никита', 'Nick'], ['Олег', 'Oliver'], ['Паша', 'Paul'], ['Рустам', 'Ray'], ['Серёжа', 'Sam'], ['Тимур', 'Tim'], ['Федя', 'Fred'], ['Юра', 'Eugene'], ['Ярослав', 'Jack'], ['Вова', 'Walter'], ['Гена', 'Gene'], ['Жора', 'George'], ['Лёва', 'Leo'], ['Миша', 'Mike'], ['Боря', 'Bob'], ['Глеб', 'Glen'], ['Егор', 'Ed'], ['Захар', 'Zack'], ['Илья', 'Eli'], ['Кирилл', 'Kyle'], ['Марат', 'Mark'], ['Семён', 'Simon'], ['Тарас', 'Terry'], ['Филипп', 'Phil'], ['Эдик', 'Eddie'], ['Арсений', 'Archie'], ['Платон', 'Pete'], ['Родион', 'Rod'], ['Остап', 'Oscar'], ['Савва', 'Steve'], ['Добрыня', 'Duncan'], ['Нурлан', 'Noah'], ['Ашот', 'Andy'], ['Тихон', 'Tony']];
const NAMES_F = [['Аня', 'Anna'], ['Вера', 'Vera'], ['Галя', 'Gail'], ['Даша', 'Daisy'], ['Женя', 'Jenny'], ['Зина', 'Zoe'], ['Ира', 'Irene'], ['Катя', 'Kate'], ['Лена', 'Lena'], ['Маша', 'Mary'], ['Надя', 'Nadia'], ['Оля', 'Olive'], ['Полина', 'Polly'], ['Рита', 'Rita'], ['Света', 'Stella'], ['Таня', 'Tanya'], ['Уля', 'Ula'], ['Фрося', 'Fran'], ['Юля', 'Julia'], ['Яна', 'Jane'], ['Алиса', 'Alice'], ['Варя', 'Barbara'], ['Ксюша', 'Kay'], ['Лиза', 'Liz'], ['Нелли', 'Nelly'], ['Соня', 'Sophie'], ['Тоня', 'Toni'], ['Эля', 'Ella'], ['Агата', 'Agatha'], ['Злата', 'Goldie'], ['Мила', 'Millie'], ['Ева', 'Eve'], ['Роза', 'Rose'], ['Дина', 'Dina'], ['Айгуль', 'Amy'], ['Кристина', 'Christina'], ['Лада', 'Lara'], ['Марина', 'Marina'], ['Нонна', 'Nora'], ['Ульяна', 'Holly']];
const SKINS = ['#f6d5c0', '#f0c7a8', '#e8b996', '#d9a37c', '#c68a62', '#a86f4c', '#8a5a3c', '#6b4430', '#f3d1b5', '#e0ac85'];
const HAIRC = ['#2b2018', '#4a3020', '#7a4a28', '#b07a3c', '#d8b25a', '#e9d39a', '#c9c9c9', '#f2f2f2', '#9a3a2a', '#d65a8c', '#5aa0d6', '#6b4bd6', '#1d1d20', '#e7834a'];
const TOPS = ['#5a6e4a', '#9b4a5c', '#3d5a80', '#e07a5f', '#81b29a', '#f2cc8f', '#6d597a', '#355070', '#b56576', '#2a9d8f', '#e9c46a', '#264653', '#8d99ae', '#ef476f', '#118ab2', '#073b4c', '#c1666b', '#4f772d'];
const HAIRS_M = ['short', 'slick', 'messy', 'bald', 'curly', 'dread', 'wild', 'short', 'hood'];
const HAIRS_F = ['long', 'bob', 'twin', 'pony', 'bun', 'curly', 'long', 'wild', 'dread'];
const FEM_JOB = { 'учитель': 'учительница', 'программист': 'программистка', 'таксист': 'таксистка', 'студент': 'студентка', 'спортсмен': 'спортсменка', 'художник': 'художница', 'продавец': 'продавщица', 'журналист': 'журналистка', 'пенсионер': 'пенсионерка', 'школьник': 'школьница' };
// Russian lines are written in the masculine; female speakers get the feminine forms
const GEN_RU = [['Студент, бюджет ограничен', 'Студентка, бюджет ограничен'], ['Пришёл с мамой, но говорит сам', 'Пришла с мамой, но говорит сама'], ['Я студент', 'Я студентка'], ['Я сам пришёл! Ну, почти сам', 'Я сама пришла! Ну, почти сама'],
  ['прозвонил что мог', 'прозвонила что могла'], ['Так я и знал', 'Так я и знала'], ['Проверил сам', 'Проверила сама'], ['Это я уронил', 'Это я уронила'], ['я пошёл', 'я пошла'], ['Я не заказывал', 'Я не заказывала']];
function genderRu(t, male) { if (typeof t !== 'string') return t; if (male) return t.replace(/\(а\)/g, ''); for (const [m, f] of GEN_RU) t = t.split(m).join(f); return t.replace(/\(а\)/g, 'а'); }
(function genCustomers() {
  const r = srng(2077);
  const traitIds = Object.keys(TRAITS);
  for (let i = 0; i < 230; i++) {
    const male = r() < .5, nm = spick(r, male ? NAMES_M : NAMES_F), job = spick(r, JOBS);
    let trait = traitIds[i % traitIds.length]; if (r() < .3) trait = spick(r, traitIds);
    // a schoolkid cannot be a pensioner or a student and vice versa
    if ((job[1] === 'schoolkid' && ['old', 'student', 'rich'].includes(trait)) || (job[1] === 'retiree' && ['kid', 'student'].includes(trait))) trait = 'kind';
    const T0 = TRAITS[trait];
    const kid = trait === 'kid' || job[1] === 'schoolkid', old = !kid && (trait === 'old' || job[1] === 'retiree');
    const hc = old ? spick(r, ['#c9c9c9', '#f2f2f2', '#9a9a9a']) : spick(r, HAIRC);
    const look = {
      skin: spick(r, SKINS), hair: old && male && r() < .5 ? 'bald' : ((h) => (old || kid) && ['dread', 'wild'].includes(h) ? (male ? 'short' : 'bob') : h)(spick(r, male ? HAIRS_M : HAIRS_F)), hc, top: spick(r, TOPS),
      glasses: r() < (old || trait === 'tech' ? .7 : .22) ? 1 : 0, cap: !kid && r() < .12 ? spick(r, ['#555', '#c0392b', '#2a9d8f', '#e9c46a']) : 0,
      beard: male && !kid && r() < .3 ? hc : 0, mus: male && !kid && r() < .15 ? hc : 0, scarf: r() < .15 ? spick(r, TOPS) : 0, tie: !kid && r() < .1 ? spick(r, TOPS) : 0,
      ear: !male && r() < .4 ? 1 : 0, kid: kid ? 1 : 0, bow: kid && !male && r() < .5 ? 1 : 0, phones: trait === 'gamer' && r() < .6 ? 1 : 0,
      fw: .86 + r() * .26, fh: .9 + r() * .2, eye: spick(r, ['round', 'round', 'narrow', 'big', 'sleepy', 'happy']), eyeC: spick(r, ['#3b2a1e', '#2c4a6b', '#3f6b3a', '#5a4a2a', '#1d1d1d', '#6b8aa0']),
      nose: spick(r, ['line', 'button', 'big', 'small']), freck: r() < .18 ? 1 : 0, blush: r() < .5 ? 1 : 0, wrink: old ? 1 : 0, brow: 3 + Math.floor(r() * 6), mouthW: .8 + r() * .5, lip: !male && r() < .4 ? spick(r, ['#c0392b', '#d65a8c', '#a8443a']) : 0,
    };
    let pitch = male ? .65 + r() * .4 : 1.05 + r() * .45; if (kid) pitch = 1.4 + r() * .4; if (old) pitch *= .92;
    let rate = .82 + r() * .4; if (T0.fast) rate = 1.25 + r() * .2; if (T0.slow || old) rate = .72 + r() * .12;
    let vol = .7 + r() * .3; if (T0.quiet) vol = .45 + r() * .15; if (T0.loud) vol = 1;
    const fam = trait === 'gamer' ? ['cn', 'cn', 'bk'] : trait === 'tech' ? ['lp', 'lp', 'bk', 'fr'] : old ? ['cl', 'cl', 'bk'] : kid ? ['cl', 'cn', 'bk', 'fr'] : ['bk', 'fr', 'fr', 'bk', 'cl', 'lp', 'cn'];
    const jobRu = male ? (kid ? 'школьник' : old ? 'пенсионер' : job[0]) : (kid ? 'школьница' : old ? 'пенсионерка' : (FEM_JOB[job[0]] || job[0])), jobEn = kid ? 'schoolkid' : old ? 'retiree' : job[1];
    CHARS.push({ id: 'g' + i, ru: nm[0], en: nm[1], male: male ? 1 : 0, pitch, rate, vol, voiceSeed: Math.floor(r() * 1000), look, fam, trait, gen: 1,
      custom: T0.custom || .15, rich: trait === 'rich', water: r() < .15, lint: r() < .15, sound: r() < .1,
      bio: { ru: jobRu[0].toUpperCase() + jobRu.slice(1) + '. ' + (male ? T0.ru : genderRu(T0.ru, 0)), en: jobEn[0].toUpperCase() + jobEn.slice(1) + '. ' + T0.en } });
  }
})();

// lines per trait
const TLINES = {
  greet: {
    kind: [['Здравствуйте! Как у вас тут уютно. Помогите, пожалуйста?', 'Hello! It is so cozy in here. Could you help me, please?'], ['Добрый день! Мне вас очень хвалили.', 'Good afternoon! People speak very highly of you.']],
    haggler: [['Здрасьте. Сразу скажу: денег немного.', 'Hi. Let me say up front: money is tight.'], ['Привет, мастер. Только давай без грабежа, ладно?', 'Hi, master. No robbery, alright?']],
    grump: [['Ну. Опять эта штука сломалась.', 'Well. This thing broke again.'], ['Только не говорите, что это надолго.', 'Do not tell me this will take long.']],
    funny: [['Доктор, у меня пациент! Говорят, вы реаниматолог телефонов.', 'Doctor, I have a patient! I hear you resurrect phones.'], ['Привет! Мой телефон решил стать минималистом и ничего не делать.', 'Hi! My phone decided to become a minimalist and do nothing.']],
    rich: [['Добрый день. Сделайте как следует, цена значения не имеет.', 'Good afternoon. Do it properly, price is no object.'], ['Мне посоветовали лучшего мастера. Это вы?', 'I was told to find the best repairer. Is that you?']],
    student: [['Привет! Я студент, но очень нужен рабочий телефон.', 'Hi! I am a student, but I really need a working phone.'], ['Йоу, у меня сессия, а тут такое.', 'Yo, exams are on and now this.']],
    old: [['Здравствуй, внучок! Эта штуковина опять капризничает.', 'Hello, dear! This gadget is acting up again.'], ['Добрый день, мастер. Раньше вещи были крепче.', 'Good day, master. Things used to be sturdier.']],
    kid: [['Здрасте! Я сам пришёл! Ну, почти сам.', 'Hi! I came by myself! Well, almost.'], ['Привет! А вы правда умеете всё чинить?', 'Hi! Can you really fix everything?']],
    tech: [['Привет. Уже прозвонил что мог, нужна твоя помощь.', 'Hi. I tested what I could, I need your help.'], ['Добрый день. Похоже на аппаратную проблему.', 'Afternoon. Looks like a hardware issue.']],
    tricky: [['Здрасьте. Он сам сломался, честно-честно.', 'Hi. It broke by itself, honest.'], ['Привет. Ничего такого не было, просто перестал работать.', 'Hi. Nothing happened, it just stopped working.']],
    busy: [['Здравствуйте, у меня пять минут — шучу, сколько нужно.', 'Hi, I have five minutes — kidding, as long as it takes.'], ['Привет, быстро объясню и побегу.', 'Hi, quick explanation and I am off.']],
    gamer: [['Йо! Без этой штуки у меня рейд срывается.', 'Yo! My raid is ruined without this thing.'], ['Привет! Спаси мой сейв, умоляю.', 'Hi! Save my save file, please.']],
    artist: [['Привет! Хочу, чтобы было и работало, и красиво.', 'Hi! I want it working and pretty.'], ['Здравствуйте! Какой у вас свет над столом, вдохновляет.', 'Hello! Your desk lamp light is inspiring.']],
    shy: [['Эм… здравствуйте… можно?', 'Um… hello… may I?'], ['Простите, что отвлекаю…', 'Sorry to bother you…']],
    loud: [['ПРИВЕТ, МАСТЕР! Ой, громко? Привычка!', 'HELLO, MASTER! Oops, too loud? Habit!'], ['Здарова! Ну что, починим этого бедолагу?', 'Hey! Shall we fix this poor fella?']],
  },
  thanks: {
    _: [['Спасибо огромное! Как новенький!', 'Thank you so much! Good as new!'], ['Вот это руки! Буду всем советовать.', 'What hands! I will recommend you to everyone.']],
    grump: [['Ну… работает. Ладно, спасибо.', 'Well… it works. Fine, thanks.']], funny: [['Пациент скорее жив, чем мёртв! Браво, доктор!', 'The patient is more alive than dead! Bravo, doctor!']],
    rich: [['Превосходно. Сдачи не нужно.', 'Excellent. Keep the change.']], kid: [['Ура-а-а! Вы волшебник!', 'Yaaay! You are a wizard!']], old: [['Спасибо, родной. Дай бог здоровья.', 'Thank you, dear. Bless you.']],
    gamer: [['GG! Ты топ!', 'GG! You are the best!']], shy: [['Спасибо… правда очень спасибо.', 'Thank you… really, thank you.']], loud: [['ВОТ ЭТО ДА! СПАСИБО!', 'WOW! THANK YOU!']],
  },
  sad: { _: [['Хм… кажется, не всё работает.', 'Hmm… not everything works.']], grump: [['Так я и знал. Отзыв напишу соответствующий.', 'I knew it. My review will reflect this.']], kid: [['Он всё равно не работает… эх.', 'It still does not work… aww.']] },
  haggle: { _: [['А может, подешевле? Скажем, {p}?', 'Maybe cheaper? Say, {p}?']], haggler: [['Слушай, {p} — и по рукам. Больше не дам.', 'Look, {p} and it is a deal. Not a cent more.'], ['Ты же не грабитель? {p}, идёт?', 'You are not a robber, right? {p}, deal?']] },
};
// small talk: question + 3 answers, each with a style
const CHAT = [
  { q: ['Слушай, а ты сам каким телефоном пользуешься?', 'So which phone do you use yourself?'], a: [['Самым убитым — сапожник без сапог!', 'The most battered one, of course!', 'joke'], ['Тем, который сам собрал из трёх.', 'One I built out of three others.', 'warm'], ['Неважно. Вернёмся к вашему.', 'Does not matter. Back to yours.', 'short']] },
  { q: ['А кот у вас тут живёт?', 'Does the cat live here?'], a: [['Он здесь главный, я на подхвате.', 'He is the boss, I just help out.', 'joke'], ['Да, его зовут Винтик. Можно погладить.', 'Yes, his name is Vintik. You can pet him.', 'warm'], ['Живёт.', 'He does.', 'short']] },
  { q: ['Как думаешь, раньше телефоны были лучше?', 'Do you think phones used to be better?'], a: [['Ими можно было забивать гвозди!', 'You could hammer nails with them!', 'joke'], ['Каждый хорош по-своему.', 'Each one is good in its own way.', 'warm'], ['Чинить их было проще.', 'They were easier to fix.', 'short']] },
  { q: ['Тут музыка у вас играет — что это?', 'What is this music playing?'], a: [['Секретный плейлист мастерской.', 'The workshop secret playlist.', 'joke'], ['Радио на столе, можно своё поставить.', 'The desk radio, you can add your own.', 'warm'], ['Радио.', 'Radio.', 'short']] },
  { q: ['А сложно научиться чинить телефоны?', 'Is it hard to learn to fix phones?'], a: [['Главное — не терять винты. Остальное приложится.', 'Just do not lose the screws. The rest follows.', 'joke'], ['Терпение и хороший свет — и всё получится.', 'Patience and good light, and it will work out.', 'warm'], ['Да.', 'Yes.', 'short']] },
  { q: ['Вы тут допоздна работаете?', 'Do you work late here?'], a: [['Пока кот не выгонит спать.', 'Until the cat sends me to bed.', 'joke'], ['Пока есть кому помочь.', 'As long as someone needs help.', 'warm'], ['По-разному.', 'It depends.', 'short']] },
  { q: ['Можно я посмотрю, как вы чините?', 'Can I watch you work?'], a: [['Только не дышите на винты!', 'Just do not breathe on the screws!', 'joke'], ['Конечно, это даже приятно.', 'Of course, I like that.', 'warm'], ['Лучше подождите там.', 'Better wait over there.', 'short']] },
  { q: ['А вы данные с телефона не смотрите?', 'You do not look at my data, do you?'], a: [['Только котиков, и то если они милые.', 'Only cat pictures, and only cute ones.', 'joke'], ['Никогда. Это ваше личное.', 'Never. That is your private stuff.', 'warm'], ['Нет.', 'No.', 'short']] },
];
const LIKES = { kind: 'warm', haggler: 'short', grump: 'short', funny: 'joke', rich: 'warm', student: 'joke', old: 'warm', kid: 'joke', tech: 'short', tricky: 'warm', busy: 'short', gamer: 'joke', artist: 'warm', shy: 'warm', loud: 'joke' };
const REVIEWS = {
  5: [['Лучшая мастерская в городе! {m} работает как новый.', 'Best workshop in town! My {m} works like new.'], ['Уютно, честно, быстро. Котик — отдельный плюс.', 'Cozy, honest, quick. The cat is a bonus.'], ['Золотые руки. Рекомендую всем!', 'Golden hands. Recommend to everyone!']],
  4: [['Хорошо починили, но можно было и почище.', 'Fixed it well, could be cleaner though.'], ['Всё работает, спасибо!', 'Everything works, thanks!']],
  3: [['Нормально, но не идеально.', 'Fine, but not perfect.'], ['Починили не всё, что просил.', 'Did not fix everything I asked.']],
  2: [['Ушёл почти с тем же, с чем пришёл.', 'Left with nearly what I came with.']],
  1: [['Не рекомендую. {m} всё ещё сломан.', 'Do not recommend. My {m} is still broken.']],
};
const TL = (k, ch) => { const t = ch.trait, src = TLINES[k]; const a = (t && src[t]) || src._ || src.kind; const l = a[Math.floor(R() * a.length)]; return tr(l[0], l[1]); };
