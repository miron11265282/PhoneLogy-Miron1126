// ===== v8.0 REPAIR LAB: TVs, monitors, printers, smart speakers, shavers, hair dryers, microwaves, robot vacuums, car radios, dashcams, synths, pedals;
// ultrasonic bath, BIOS programmer, NAND, data recovery, USB-C mod, premium screens, lab power supply, video-call help, urgent jobs, defective parts,
// lost screws, magnetic mat, soldering station, flux & solder, tip wear, tool brands, crafting =====
Object.assign(TYPES, {
  tv: { ru: 'Телевизор', en: 'TV' }, monitor: { ru: 'Монитор', en: 'Monitor' }, printer: { ru: 'Принтер', en: 'Printer' }, smartspk: { ru: 'Умная колонка', en: 'Smart speaker' },
  shaver: { ru: 'Электробритва', en: 'Electric shaver' }, dryer: { ru: 'Фен', en: 'Hair dryer' }, microwave: { ru: 'Микроволновка', en: 'Microwave' }, robovac: { ru: 'Робот-пылесос', en: 'Robot vacuum' },
  carradio: { ru: 'Автомагнитола', en: 'Car radio' }, dashcam: { ru: 'Видеорегистратор', en: 'Dashcam' }, synth: { ru: 'Синтезатор', en: 'Synthesizer' }, pedal: { ru: 'Гитарная педаль', en: 'Guitar pedal' },
});
Object.assign(KINDS, {
  backlight: { ru: 'Подсветка (LED-линейки)', en: 'LED backlight strips', price: 28 }, psu: { ru: 'Блок питания', en: 'Power supply board', price: 34 }, roller: { ru: 'Ролик подачи', en: 'Pickup roller', price: 9 },
  phead: { ru: 'Печатающая головка', en: 'Print head', price: 45 }, magnetron: { ru: 'Магнетрон', en: 'Magnetron', price: 48 }, vbrush: { ru: 'Щётка', en: 'Brush roll', price: 12 },
  lidar: { ru: 'Лидар', en: 'Lidar sensor', price: 40 }, blade: { ru: 'Ножевой блок', en: 'Blade block', price: 18 }, heater: { ru: 'Нагреватель', en: 'Heating coil', price: 14 },
  amp: { ru: 'Усилитель', en: 'Amplifier', price: 26 }, keybed: { ru: 'Клавиатура', en: 'Keybed', price: 60 }, jack: { ru: 'Гнездо джек', en: 'Jack socket', price: 6 },
  pot: { ru: 'Потенциометр', en: 'Potentiometer', price: 5 }, mic: { ru: 'Плата микрофонов', en: 'Mic array board', price: 22 },
});
Object.assign(FAULTS, {
  backlight_dead: { part: 'backlight', fix: 'replace', vis: 'power', labor: 45, sym: { ru: 'Звук есть, картинки нет', en: 'Sound but no picture' }, say: [{ ru: 'Включаю, звук идёт, а экран чёрный. Если посветить фонариком, что-то видно.', en: 'Sound plays but the screen is black. With a flashlight I can see something.' }] },
  psu_cap: { part: 'psu', fix: 'replace', vis: 'power', labor: 35, sym: { ru: 'Не включается, щёлкает', en: 'Clicks, will not start' }, say: [{ ru: 'Щёлкает внутри и не включается. Пахло горелым.', en: 'It clicks inside and will not turn on. Smelled burnt.' }] },
  roller_worn: { part: 'roller', fix: 'clean', vis: 'open', labor: 20, sym: { ru: 'Не захватывает бумагу', en: 'Does not pick up paper' }, say: [{ ru: 'Бумагу не берёт, жужжит вхолостую.', en: 'It will not take the paper, just whirs.' }] },
  head_clog: { part: 'phead', fix: 'clean', vis: 'power', labor: 30, sym: { ru: 'Полосы при печати', en: 'Streaky prints' }, say: [{ ru: 'Печатает полосами, синий цвет пропал.', en: 'Prints in stripes, blue is gone.' }] },
  magnetron_dead: { part: 'magnetron', fix: 'replace', vis: 'power', labor: 50, sym: { ru: 'Гудит, но не греет', en: 'Hums but does not heat' }, say: [{ ru: 'Тарелка крутится, лампочка горит, а суп холодный!', en: 'The plate spins, the light is on, but the soup is cold!' }] },
  vbrush_hair: { part: 'vbrush', fix: 'clean', vis: 'look', labor: 15, sym: { ru: 'Щётка замотана волосами', en: 'Brush tangled with hair' }, say: [{ ru: 'Пищит и стоит. У нас кот и длинноволосая дочка…', en: 'It beeps and stops. We have a cat and a long-haired daughter…' }] },
  lidar_dead: { part: 'lidar', fix: 'replace', vis: 'power', labor: 40, sym: { ru: 'Ездит кругами, бьётся', en: 'Drives in circles, bumps' }, say: [{ ru: 'Крутится на месте и бьётся о шкаф.', en: 'Spins in place and bumps into the wardrobe.' }] },
  blade_dull: { part: 'blade', fix: 'replace', vis: 'look', labor: 15, sym: { ru: 'Дёргает волосы', en: 'Pulls hairs' }, say: [{ ru: 'Не бреет, а дёргает. Больно!', en: 'It does not shave, it pulls. Ouch!' }] },
  heater_open: { part: 'heater', fix: 'replace', vis: 'meter', labor: 18, sym: { ru: 'Дует холодным', en: 'Blows cold' }, say: [{ ru: 'Дует, но только холодным.', en: 'It blows, but only cold air.' }] },
  amp_dead: { part: 'amp', fix: 'replace', vis: 'power', labor: 35, sym: { ru: 'Нет звука в колонках', en: 'No sound from speakers' }, say: [{ ru: 'Радио ловит, на экране всё есть, а звука нет.', en: 'The radio tunes and the screen works, but no sound.' }] },
  keybed_dirty: { part: 'keybed', fix: 'clean', vis: 'open', labor: 30, sym: { ru: 'Клавиши срабатывают через раз', en: 'Keys trigger randomly' }, say: [{ ru: 'Пролили колу на клавиши, теперь половина нот пропадает.', en: 'Cola went on the keys, now half the notes drop out.' }] },
  jack_crackle: { part: 'jack', fix: 'replace', vis: 'meter', labor: 12, sym: { ru: 'Трещит гнездо', en: 'Crackling jack' }, say: [{ ru: 'Шевелю кабель, и в комбике треск.', en: 'I wiggle the cable and the amp crackles.' }] },
  pot_crackle: { part: 'pot', fix: 'clean', vis: 'power', labor: 10, sym: { ru: 'Хрипит ручка', en: 'Scratchy knob' }, say: [{ ru: 'Кручу ручку, а оно хрипит.', en: 'I turn the knob and it scratches.' }] },
  mic_deaf: { part: 'mic', fix: 'replace', vis: 'power', labor: 30, sym: { ru: 'Ассистент не слышит', en: 'Assistant cannot hear' }, say: [{ ru: 'Зову её, а она молчит. Только если кричать в упор.', en: 'I call it and it stays silent. Only if I shout right at it.' }] },
  bios_corrupt: { part: 'board', fix: 'bench', vis: 'power', labor: 55, sym: { ru: 'Не стартует, слетела прошивка', en: 'Will not boot, firmware corrupted' }, say: [{ ru: 'Обновлялся, и свет выключили. Теперь только вентилятор крутится.', en: 'It was updating and the power went out. Now only the fan spins.' }] },
  nand_fail: { part: 'board', fix: 'bench', vis: 'power', labor: 80, data: 1, sym: { ru: 'Висит на логотипе (память)', en: 'Stuck on logo (storage)' }, say: [{ ru: 'Висит на логотипе. Там все фото ребёнка, пожалуйста!', en: 'Stuck on the logo. All my baby photos are there, please!' }] },
  cap_short: { part: 'board', fix: 'bench', vis: 'meter', labor: 45, sym: { ru: 'Короткое замыкание на плате', en: 'Short circuit on the board' }, say: [{ ru: 'Поставил на зарядку и всё, мёртвый. Даже не греется.', en: 'Plugged it in and that was it, dead. Not even warm.' }] },
});
NEWK_FAULTS.push('backlight_dead', 'psu_cap', 'roller_worn', 'head_clog', 'magnetron_dead', 'vbrush_hair', 'lidar_dead', 'blade_dull', 'heater_open', 'amp_dead', 'keybed_dirty', 'jack_crackle', 'pot_crackle', 'mic_deaf', 'bios_corrupt', 'nand_fail', 'cap_short');
Object.assign(GSPEC, {
  tv: [520, 320, 10, 'barrel', [.02, .03, .98, .97], [['backlight', 'backlight', [.06, .08, .94, .3]], ['psu', 'psu', [.06, .4, .44, .9]], ['speaker', 'speaker', [.5, .74, .7, .92]], ['speaker2', 'speaker', [.76, .74, .96, .92]]], 'snap'],
  monitor: [480, 300, 12, 'barrel', [.02, .03, .98, .97], [['backlight', 'backlight', [.06, .08, .94, .28]], ['psu', 'psu', [.56, .4, .94, .9]], ['port', 'port', [.08, .78, .4, .92]]], 'snap'],
  printer: [460, 300, 20, 'usbc', null, [['roller', 'roller', [.1, .08, .9, .24]], ['phead', 'phead', [.34, .32, .66, .54]], ['motor', 'motor', [.08, .62, .3, .88]], ['psu', 'psu', [.62, .62, .94, .9]]], 'snap'],
  smartspk: [300, 300, 150, 'barrel', null, [['mic', 'mic', [.3, .08, .7, .26]], ['speaker', 'speaker', [.2, .34, .8, .7]], ['wifi', 'wifi', [.3, .76, .7, .9]]], 'snap'],
  shaver: [220, 420, 60, 'usbc', null, [['blade', 'blade', [.12, .04, .88, .24]], ['motor', 'motor', [.3, .3, .7, .48]], ['battery', 'battery', [.26, .54, .74, .9], { look: 'cells' }]], 'snap'],
  dryer: [440, 300, 120, 'barrel', null, [['fan', 'fan', [.08, .2, .4, .8]], ['heater', 'heater', [.46, .3, .92, .7]]], 'snap'],
  microwave: [500, 320, 18, 'barrel', [.05, .1, .66, .9], [['magnetron', 'magnetron', [.7, .08, .96, .4]], ['psu', 'psu', [.7, .46, .96, .74]], ['fan', 'fan', [.74, .78, .92, .96]], ['motor', 'motor', [.28, .8, .44, .96]]], 'snap'],
  robovac: [400, 400, 200, 'barrel', null, [['lidar', 'lidar', [.38, .06, .62, .26]], ['battery', 'battery', [.26, .32, .74, .52], { look: 'cells' }], ['vbrush', 'vbrush', [.16, .62, .84, .76]], ['motor', 'motor', [.08, .4, .22, .6]], ['motor2', 'motor', [.78, .4, .92, .6]]], 'snap'],
  carradio: [460, 180, 10, 'barrel', [.24, .14, .76, .62], [['amp', 'amp', [.04, .1, .22, .9]], ['antenna', 'antenna', [.78, .1, .96, .44]], ['port', 'port', [.78, .56, .96, .9]]], 'snap'],
  dashcam: [300, 200, 30, 'usbc', [.06, .1, .58, .9], [['camera', 'camera', [.66, .2, .92, .56]], ['battery', 'battery', [.64, .62, .94, .88], { look: 'coin' }]], 'pry'],
  synth: [540, 260, 14, 'barrel', [.06, .08, .3, .32], [['keybed', 'keybed', [.04, .5, .96, .95]], ['jack', 'jack', [.8, .06, .94, .2]], ['psu', 'psu', [.36, .06, .62, .4]], ['pot', 'pot', [.66, .24, .76, .4]]], 'snap'],
  pedal: [240, 340, 20, 'barrel', null, [['pot', 'pot', [.12, .08, .42, .24]], ['pot2', 'pot', [.58, .08, .88, .24]], ['jack', 'jack', [.04, .4, .24, .56]], ['jack2', 'jack', [.76, .4, .96, .56]], ['battery', 'battery', [.3, .62, .7, .92], { look: 'aa1' }]], 'snap'],
});
const GMODELS2 = [
  ['tv', 'Samsong Cristal 43', 2, 380, '#1c1c1f'], ['tv', 'LJ OLEDka 55', 4, 1200, '#2a2a2e'], ['tv', 'Tosiba Smart 32', 1, 220, '#202226'],
  ['monitor', 'Della U27', 3, 420, '#1f2023'], ['monitor', 'ACUS ProArt-ish', 4, 700, '#2b2d33'], ['monitor', 'Filips 24E', 1, 150, '#e9eaec'],
  ['printer', 'Kanon Pixma-ish', 1, 90, '#2a2a2e'], ['printer', 'HP-shka LaserJet', 2, 180, '#e9eaec'], ['printer', 'Epsun EcoTank', 2, 260, '#3a3c42'],
  ['smartspk', 'Stancia Mini', 1, 70, '#5a5d63'], ['smartspk', 'Ehhho Dot', 1, 60, '#2a2e3a'], ['smartspk', 'HomePud', 3, 300, '#f2f2f2'],
  ['shaver', 'Brawn Series 7', 2, 160, '#2b2d33'], ['shaver', 'Filips OneBlade', 1, 50, '#a8e0d0'], ['shaver', 'Panasonik Arc', 3, 220, '#c0c6cc'],
  ['dryer', 'Dysan Supersonik', 4, 450, '#c8508a'], ['dryer', 'Rovento Pro', 1, 40, '#202226'], ['dryer', 'Filips ThermoProtect', 1, 35, '#e9eaec'],
  ['microwave', 'LJ Smart Inverter', 2, 160, '#2a2a2e'], ['microwave', 'Samsong Grill', 2, 140, '#e9eaec'], ['microwave', 'Midea Retro', 1, 110, '#e98a3a'],
  ['robovac', 'Roomba-ish i7', 3, 450, '#2a2a2e'], ['robovac', 'Xiaomy Robot Vac', 2, 280, '#f2f2f2'], ['robovac', 'Roboruck S8', 4, 650, '#1c1c1f'],
  ['carradio', 'Pionir DEH', 1, 90, '#1a1a1d'], ['carradio', 'Kenvud Excelon', 2, 180, '#2a2a2e'], ['carradio', 'Alpin iLX', 3, 320, '#202226'],
  ['dashcam', 'Xiaomy 70mai', 1, 60, '#2b2d33'], ['dashcam', 'Garmen Mini', 2, 120, '#1c1c1f'], ['dashcam', 'Vizant 250', 1, 50, '#3a3c42'],
  ['synth', 'Korgi Minilogue', 3, 500, '#3a3c42'], ['synth', 'Rolend Juno-ish', 4, 900, '#1a1a1d'], ['synth', 'Kasio CT-S', 1, 150, '#e9eaec'],
  ['pedal', 'Boss-ka DS-1', 1, 50, '#e98a3a'], ['pedal', 'Big Mafф', 2, 90, '#c0c6cc'], ['pedal', 'Electro-Garmonix Tube', 2, 120, '#2a6fc0'],
];
GMODELS2.forEach(([t, name, tier, val, col], i) => { const s = GSPEC[t]; MODELS.push({ id: 'g8_' + t + (i % 3), name, fam: 'cl', type: t, front: 'g_' + t, cam: 'none', tier, val, col, frame: shade(col, -.15), w: s[0], h: s[1], r: s[2] }); });
const BIG8 = ['tv', 'microwave', 'robovac', 'synth', 'monitor'];
const _unlockedModels8 = unlockedModels;
unlockedModels = function () { const lv = S.level; return _unlockedModels8.apply(this, arguments).filter(m => !GMODELS2.some(g => g[0] === m.type) || lv >= (BIG8.includes(m.type) ? 3 : 2)); };
// board faults only where they make sense
const BIOS_T = ['laptop', 'tv', 'monitor', 'printer', 'router', 'carradio', 'convert', 'console'], NAND_T = ['phone', 'tablet', 'fold'];
const _faultsFor8 = faultsFor;
faultsFor = function (m) { return _faultsFor8.apply(this, arguments).filter(f => (f !== 'bios_corrupt' || BIOS_T.includes(m.type)) && (f !== 'nand_fail' || (NAND_T.includes(m.type) && m.tier >= 2)) && (f !== 'cap_short' || S.level >= 3)); };
// ---- part drawers ----
const box8 = (P, c1, c2, rad) => { const g = X.createLinearGradient(P.x, P.y, P.x, P.y + P.h); g.addColorStop(0, c1); g.addColorStop(1, c2); X.fillStyle = g; rr(P.x + 2, P.y + 2, P.w - 4, P.h - 4, rad || 6); X.fill(); X.strokeStyle = 'rgba(0,0,0,.35)'; X.lineWidth = 1.5; X.stroke(); X.fillStyle = 'rgba(255,255,255,.12)'; rr(P.x + 4, P.y + 4, P.w - 8, Math.max(3, P.h * .18), rad || 6); X.fill(); };
const circ8 = (x, y, r, f) => { X.beginPath(); X.arc(x, y, r, 0, 7); if (f) X.fill(); else X.stroke(); };
const has8 = (it, f) => it.faults.includes(f);
DR.backlight = (ph, c, it, P) => { box8(P, '#e9ecef', '#c9ced6', 3); const n = Math.max(3, Math.floor(P.w / 26)); for (let i = 0; i < n; i++) { const x = P.x + 12 + i * (P.w - 24) / (n - 1); X.fillStyle = has8(it, 'backlight_dead') && i % 3 === 1 ? '#5a3b1a' : '#fff8d8'; circ8(x, P.y + P.h / 2, 5, 1); X.fillStyle = 'rgba(255,240,180,.25)'; circ8(x, P.y + P.h / 2, 9, 1); } };
DR.psu = (ph, c, it, P) => { box8(P, '#1d5a3a', '#123d27', 4); X.fillStyle = '#26282c'; rr(P.x + P.w * .55, P.y + P.h * .15, P.w * .32, P.h * .3, 4); X.fill(); [[.2, .3, 12], [.35, .3, 9], [.25, .65, 14], [.7, .7, 10]].forEach(([a, b, r], i) => { X.fillStyle = '#2a3e6a'; circ8(P.x + a * P.w, P.y + b * P.h, r, 1); X.fillStyle = '#c0c6cc'; circ8(P.x + a * P.w, P.y + b * P.h, r * .55, 1); if (i === 2 && has8(it, 'psu_cap')) { X.fillStyle = '#8a5a2a'; X.fillRect(P.x + a * P.w - 4, P.y + b * P.h - r - 4, 8, 6); } }); X.fillStyle = '#b87333'; X.fillRect(P.x + P.w * .55, P.y + P.h * .6, P.w * .3, P.h * .25); };
DR.roller = (ph, c, it, P) => { X.fillStyle = '#9aa0a8'; X.fillRect(P.x + 4, P.y + P.h / 2 - 3, P.w - 8, 6); for (let i = 0; i < 3; i++) { const x = P.x + P.w * (.2 + i * .3); X.fillStyle = has8(it, 'roller_worn') ? '#6e6a64' : '#2a2a2e'; rr(x - 20, P.y + 4, 40, P.h - 8, 8); X.fill(); X.fillStyle = 'rgba(255,255,255,.12)'; X.fillRect(x - 16, P.y + 8, 32, 4); } };
DR.phead = (ph, c, it, P) => { box8(P, '#3a3c42', '#26282c', 6); ['#20b2d6', '#d63a9a', '#f0d040', '#111'].forEach((cc, i) => { X.fillStyle = has8(it, 'head_clog') && i === 0 ? '#555' : cc; rr(P.x + 8 + i * (P.w - 16) / 4, P.y + 10, (P.w - 16) / 4 - 6, P.h - 20, 4); X.fill(); }); };
DR.magnetron = (ph, c, it, P) => { box8(P, '#c9ced6', '#8f959e', 4); X.strokeStyle = '#6b7079'; X.lineWidth = 2; for (let y = P.y + 10; y < P.y + P.h - 8; y += 7) { X.beginPath(); X.moveTo(P.x + 10, y); X.lineTo(P.x + P.w - 10, y); X.stroke(); } X.fillStyle = has8(it, 'magnetron_dead') ? '#4a3a2a' : '#b87333'; circ8(P.x + P.w / 2, P.y + P.h / 2, Math.min(P.w, P.h) * .18, 1); };
DR.vbrush = (ph, c, it, P) => { X.fillStyle = '#2a2a2e'; rr(P.x + 4, P.y + 6, P.w - 8, P.h - 12, P.h / 2); X.fill(); X.strokeStyle = '#e98a3a'; X.lineWidth = 3; for (let x = P.x + 14; x < P.x + P.w - 10; x += 12) { X.beginPath(); X.moveTo(x, P.y + 8); X.lineTo(x + 8, P.y + P.h - 8); X.stroke(); } if (has8(it, 'vbrush_hair')) { X.strokeStyle = 'rgba(70,50,30,.85)'; X.lineWidth = 1.2; for (let k = 0; k < 18; k++) { X.beginPath(); X.moveTo(P.x + 10 + k * (P.w - 20) / 18, P.y + 6); X.bezierCurveTo(P.x + P.w * .3, P.y + P.h, P.x + P.w * .7, P.y, P.x + P.w - 10 - k * 3, P.y + P.h - 6); X.stroke(); } } };
DR.lidar = (ph, c, it, P) => { const cx = P.x + P.w / 2, cy = P.y + P.h / 2, r0 = Math.min(P.w, P.h) / 2 - 2; X.fillStyle = '#1c1c1f'; circ8(cx, cy, r0, 1); X.fillStyle = '#3a3c42'; circ8(cx, cy, r0 * .75, 1); X.fillStyle = has8(it, 'lidar_dead') ? '#333' : '#d63a3a'; X.fillRect(cx - 4, cy - r0 * .7, 8, 8); X.fillStyle = 'rgba(255,255,255,.2)'; circ8(cx - r0 * .3, cy - r0 * .3, r0 * .2, 1); };
DR.blade = (ph, c, it, P) => { box8(P, '#d9dde4', '#9aa0a8', 10); X.strokeStyle = has8(it, 'blade_dull') ? '#7a6a5a' : '#5a6270'; X.lineWidth = 1; for (let x = P.x + 8; x < P.x + P.w - 6; x += 4) { X.beginPath(); X.moveTo(x, P.y + 6); X.lineTo(x, P.y + P.h - 6); X.stroke(); } };
DR.heater = (ph, c, it, P) => { X.fillStyle = '#d9cbb0'; rr(P.x + 4, P.y + 4, P.w - 8, P.h - 8, 8); X.fill(); X.strokeStyle = '#8f6b3a'; X.lineWidth = 2.5; X.beginPath(); for (let x = P.x + 10; x < P.x + P.w - 10; x += 3) X.lineTo(x, P.y + P.h / 2 + Math.sin(x * .7) * P.h * .3); X.stroke(); if (has8(it, 'heater_open')) { X.fillStyle = '#d9cbb0'; X.fillRect(P.x + P.w * .55, P.y + 6, 8, P.h - 12); } };
DR.amp = (ph, c, it, P) => { box8(P, '#2a2c30', '#1a1b1e', 3); X.fillStyle = '#5a5d63'; for (let y = P.y + 8; y < P.y + P.h - 6; y += 8) X.fillRect(P.x + 4, y, P.w - 8, 4); X.fillStyle = has8(it, 'amp_dead') ? '#5a3b1a' : '#111'; X.fillRect(P.x + P.w * .3, P.y + P.h * .4, P.w * .4, P.h * .2); };
DR.keybed = (ph, c, it, P) => { X.fillStyle = '#f4f1ea'; X.fillRect(P.x + 2, P.y + 2, P.w - 4, P.h - 4); const n = Math.max(10, Math.floor(P.w / 20)), kw = (P.w - 4) / n; X.strokeStyle = '#9aa0a8'; X.lineWidth = 1; for (let i = 0; i <= n; i++) { X.beginPath(); X.moveTo(P.x + 2 + i * kw, P.y + 2); X.lineTo(P.x + 2 + i * kw, P.y + P.h - 2); X.stroke(); } X.fillStyle = '#1a1a1d'; for (let i = 0; i < n - 1; i++) if ([0, 1, 3, 4, 5].includes(i % 7)) X.fillRect(P.x + 2 + (i + 1) * kw - kw * .3, P.y + 2, kw * .6, P.h * .58); if (has8(it, 'keybed_dirty')) { X.fillStyle = 'rgba(120,60,20,.35)'; X.beginPath(); X.ellipse(P.x + P.w * .4, P.y + P.h * .6, P.w * .15, P.h * .25, .3, 0, 7); X.fill(); } };
DR.jack = (ph, c, it, P) => { const cx = P.x + P.w / 2, cy = P.y + P.h / 2, r0 = Math.min(P.w, P.h) / 2 - 2; X.fillStyle = '#2a2a2e'; rr(P.x + 2, P.y + 2, P.w - 4, P.h - 4, 4); X.fill(); X.fillStyle = has8(it, 'jack_crackle') ? '#7a5a2a' : '#c0c6cc'; circ8(cx, cy, r0 * .6, 1); X.fillStyle = '#111'; circ8(cx, cy, r0 * .3, 1); };
DR.pot = (ph, c, it, P) => { const cx = P.x + P.w / 2, cy = P.y + P.h / 2, r0 = Math.min(P.w, P.h) / 2 - 2; X.fillStyle = '#1a1a1d'; circ8(cx, cy, r0, 1); X.fillStyle = '#3a3c42'; circ8(cx, cy, r0 * .7, 1); X.strokeStyle = '#fff'; X.lineWidth = 2; X.beginPath(); X.moveTo(cx, cy); X.lineTo(cx + r0 * .6, cy - r0 * .4); X.stroke(); if (has8(it, 'pot_crackle')) { X.fillStyle = 'rgba(140,110,60,.5)'; circ8(cx, cy, r0 * .4, 1); } };
DR.mic = (ph, c, it, P) => { box8(P, '#1b3d6b', '#122a4a', 6); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, x = P.x + P.w / 2 + Math.cos(a) * P.w * .32, y = P.y + P.h / 2 + Math.sin(a) * P.h * .3; X.fillStyle = has8(it, 'mic_deaf') && i % 2 ? '#444' : '#c0c6cc'; circ8(x, y, 4, 1); } X.fillStyle = '#111'; X.fillRect(P.x + P.w * .42, P.y + P.h * .38, P.w * .16, P.h * .24); };
// ---- fronts ----
const _drawRetroFront8 = drawRetroFront;
drawRetroFront = function (ph, P, m) {
  if (!GMODELS2.some(g => g[0] === m.type)) return _drawRetroFront8.apply(this, arguments);
  const t = m.type, cx = P.x + P.w / 2, cy = P.y + P.h / 2, col = m.col, dark = lum(col) < .4, ink = dark ? 'rgba(255,255,255,.4)' : 'rgba(0,0,0,.35)';
  X.save(); rr(P.x + 2, P.y + 2, P.w - 4, P.h - 4, m.r - 2); X.fillStyle = col; X.fill(); const g = X.createLinearGradient(P.x, P.y, P.x + P.w * .6, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.3)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.28)'); X.fillStyle = g; X.fill(); X.restore();
  const disp = GSPEC[t][4], it = disp ? itemOf(ph, 'display') : null;
  if (disp) { const w = { x: P.x + disp[0] * P.w, y: P.y + disp[1] * P.h, w: (disp[2] - disp[0]) * P.w, h: (disp[3] - disp[1]) * P.h }; const bl = ph.slots.backlight ? itemOf(ph, 'backlight') : null; if (t === 'microwave') { X.fillStyle = '#0d0f12'; rr(w.x, w.y, w.w, w.h, 6); X.fill(); X.fillStyle = 'rgba(60,70,80,.6)'; for (let y = w.y + 6; y < w.y + w.h; y += 6) for (let x = w.x + 6 + ((y / 6) % 2) * 3; x < w.x + w.w; x += 6) X.fillRect(x, y, 2, 2); if (ph.powered) { X.fillStyle = 'rgba(255,200,90,.18)'; rr(w.x, w.y, w.w, w.h, 6); X.fill(); } } else if (it && (!bl || !has8(bl, 'backlight_dead'))) drawLCD(ph, it, w, ph.powered); else { X.fillStyle = '#07080a'; rr(w.x, w.y, w.w, w.h, 4); X.fill(); X.fillStyle = 'rgba(255,255,255,.06)'; X.beginPath(); X.moveTo(w.x, w.y); X.lineTo(w.x + w.w * .35, w.y); X.lineTo(w.x, w.y + w.h * .6); X.fill(); } }
  X.fillStyle = ink; X.strokeStyle = ink; X.lineWidth = 3; X.textAlign = 'center';
  if (t === 'tv' || t === 'monitor') { X.fillStyle = shade(col, -.25); rr(cx - (t === 'tv' ? 90 : 30), P.y + P.h - 2, t === 'tv' ? 180 : 60, t === 'tv' ? 14 : 40, 4); X.fill(); if (t === 'monitor') { rr(cx - 70, P.y + P.h + 34, 140, 12, 6); X.fill(); } X.fillStyle = ph.powered ? '#5dff9a' : '#d63a3a'; circ8(P.x + P.w - 16, P.y + P.h - 8, 3, 1); }
  if (t === 'printer') { X.fillStyle = shade(col, -.3); rr(P.x + 40, P.y + 20, P.w - 80, 26, 6); X.fill(); X.fillStyle = '#f4f1ea'; X.fillRect(P.x + 80, P.y + 4, P.w - 160, 22); X.fillStyle = shade(col, .15); rr(P.x + 30, P.y + P.h * .62, P.w - 60, 40, 8); X.fill(); X.fillStyle = '#5dbbff'; circ8(P.x + P.w - 40, P.y + 70, 5, 1); }
  if (t === 'smartspk') { X.fillStyle = 'rgba(0,0,0,.25)'; for (let y = P.y + 40; y < P.y + P.h - 30; y += 10) for (let x = P.x + 30 + ((y / 10) % 2) * 5; x < P.x + P.w - 30; x += 10) if (Math.hypot(x - cx, y - cy) < P.w * .42) circ8(x, y, 2.5, 1); const gg = X.createConicGradient ? X.createConicGradient(tNow / 600, cx, P.y + 30) : null; X.strokeStyle = gg ? (gg.addColorStop(0, '#5dbbff'), gg.addColorStop(.5, '#b45dff'), gg.addColorStop(1, '#5dbbff'), gg) : '#5dbbff'; X.lineWidth = ph.powered ? 5 : 2; X.beginPath(); X.ellipse(cx, P.y + 30, P.w * .3, 8, 0, 0, 7); X.stroke(); }
  if (t === 'shaver') { X.fillStyle = '#c0c6cc'; rr(P.x + 20, P.y + 6, P.w - 40, 70, 20); X.fill(); X.strokeStyle = '#8f959e'; X.lineWidth = 1; for (let x = P.x + 26; x < P.x + P.w - 24; x += 4) { X.beginPath(); X.moveTo(x, P.y + 12); X.lineTo(x, P.y + 70); X.stroke(); } X.fillStyle = shade(col, .25); rr(cx - 20, cy, 40, 60, 14); X.fill(); X.fillStyle = '#5dff9a'; for (let i = 0; i < 4; i++) circ8(cx, P.y + P.h * .78 + i * 10, 2.5, 1); }
  if (t === 'dryer') { X.fillStyle = shade(col, -.2); rr(P.x + P.w * .35, P.y + P.h - 10, 70, 140, 20); X.fill(); X.fillStyle = '#1a1a1d'; circ8(P.x + 70, cy, 60, 1); X.strokeStyle = 'rgba(255,255,255,.2)'; X.lineWidth = 2; for (let i = 0; i < 8; i++) { X.beginPath(); X.moveTo(P.x + 70, cy); X.lineTo(P.x + 70 + Math.cos(i * .8) * 54, cy + Math.sin(i * .8) * 54); X.stroke(); } X.fillStyle = 'rgba(0,0,0,.3)'; rr(P.x + P.w - 50, P.y + 60, 40, P.h - 120, 10); X.fill(); }
  if (t === 'microwave') { X.fillStyle = shade(col, -.2); X.fillRect(P.x + P.w * .68, P.y + 10, P.w * .3, P.h - 20); X.fillStyle = '#0f1a14'; rr(P.x + P.w * .71, P.y + 24, P.w * .24, 34, 4); X.fill(); X.fillStyle = ph.powered ? '#5dff9a' : '#1f3a2a'; X.font = '800 20px ui-monospace,monospace'; X.fillText('12:00', P.x + P.w * .83, P.y + 48); X.fillStyle = ink; for (let i = 0; i < 9; i++) { rr(P.x + P.w * .72 + (i % 3) * 40, P.y + 80 + Math.floor(i / 3) * 34, 30, 24, 5); X.fill(); } X.fillStyle = shade(col, .2); circ8(P.x + P.w * .83, P.y + P.h - 50, 22, 1); }
  if (t === 'robovac') { X.strokeStyle = shade(col, -.3); X.lineWidth = 4; circ8(cx, cy, P.w * .44); X.fillStyle = shade(col, -.25); circ8(cx, P.y + 70, 34, 1); X.fillStyle = 'rgba(255,255,255,.12)'; X.beginPath(); X.ellipse(cx - 60, cy - 80, 90, 40, -.5, 0, 7); X.fill(); X.fillStyle = ph.powered ? '#5dbbff' : ink; circ8(cx, cy + 60, 10, 1); X.fillStyle = ink; X.fillRect(cx - 30, cy + 90, 60, 6); }
  if (t === 'carradio') { X.fillStyle = shade(col, .15); circ8(P.x + 50, cy, 34, 1); circ8(P.x + P.w - 50, cy, 26, 1); X.fillStyle = ink; for (let i = 0; i < 6; i++) { rr(P.x + P.w * .26 + i * 40, P.y + P.h - 44, 32, 22, 4); X.fill(); } X.fillStyle = '#e98a3a'; X.font = '800 12px ui-monospace,monospace'; if (ph.powered) X.fillText('FM 101.7', cx, P.y + P.h * .45); }
  if (t === 'dashcam') { X.fillStyle = '#111'; circ8(P.x + P.w * .79, P.y + P.h * .38, 34, 1); X.fillStyle = '#2b3245'; circ8(P.x + P.w * .79, P.y + P.h * .38, 22, 1); X.fillStyle = 'rgba(255,255,255,.35)'; circ8(P.x + P.w * .76, P.y + P.h * .33, 6, 1); X.fillStyle = shade(col, -.3); rr(cx - 30, P.y - 30, 60, 32, 6); X.fill(); if (ph.powered) { X.fillStyle = '#d63a3a'; circ8(P.x + P.w * .7, P.y + P.h * .82, 5, 1); } }
  if (t === 'synth') { X.fillStyle = '#f4f1ea'; const kx = P.x + P.w * .04, ky = P.y + P.h * .5, kw = P.w * .92, kh = P.h * .45, n = 22; X.fillRect(kx, ky, kw, kh); X.strokeStyle = '#9aa0a8'; X.lineWidth = 1; for (let i = 1; i < n; i++) { X.beginPath(); X.moveTo(kx + i * kw / n, ky); X.lineTo(kx + i * kw / n, ky + kh); X.stroke(); } X.fillStyle = '#111'; for (let i = 0; i < n - 1; i++) if ([0, 1, 3, 4, 5].includes(i % 7)) X.fillRect(kx + (i + 1) * kw / n - kw / n * .3, ky, kw / n * .6, kh * .6); X.fillStyle = shade(col, .25); for (let i = 0; i < 8; i++) circ8(P.x + P.w * .38 + i * 36, P.y + P.h * .22, 10, 1); }
  if (t === 'pedal') { X.fillStyle = '#c0c6cc'; circ8(cx, P.y + P.h * .72, 26, 1); X.fillStyle = '#8f959e'; circ8(cx, P.y + P.h * .72, 18, 1); X.fillStyle = '#1a1a1d'; [.25, .5, .75].forEach(a => circ8(P.x + a * P.w, P.y + P.h * .2, 16, 1)); X.fillStyle = ph.powered ? '#ff4d4d' : '#4a1a1a'; circ8(cx, P.y + P.h * .45, 6, 1); X.fillStyle = dark ? '#fff' : '#111'; X.font = '900 22px Nunito'; X.fillText(m.name.split(' ').pop().toUpperCase(), cx, P.y + P.h * .58); }
  X.textAlign = 'left';
};
// ---- lab state ----
ACH.push(['tvfix', 'Телемастер', 'TV doctor', 'Почини телевизор', 'Fix a TV'], ['usonic', 'Пузырьки', 'Bubbles', 'Отмой плату в ультразвуке', 'Clean a board in the ultrasonic bath'],
  ['flash', 'Прошивальщик', 'Flasher', 'Прошей BIOS программатором', 'Flash a BIOS with the programmer'], ['nand', 'Память вернулась', 'Memory back', 'Перепаяй NAND', 'Replace a NAND chip'],
  ['datahero', 'Спаситель фото', 'Photo saver', 'Восстанови 90%+ данных', 'Recover 90%+ of the data'], ['usbc', 'Будущее пришло', 'Future is here', 'Переделай старое устройство на USB-C', 'Convert an old device to USB-C'],
  ['short', 'Нашёл КЗ', 'Short found', 'Найди короткое замыкание блоком питания', 'Find a short with the bench power supply'], ['remote', 'Мастер по видео', 'Video fixer', 'Помоги клиенту по видеосвязи', 'Help a customer over video call'],
  ['urgent', 'Молния', 'Lightning', 'Сделай срочный заказ', 'Complete an urgent job'], ['refund', 'Не на того напали', 'Not today', 'Верни бракованную деталь поставщику', 'Return a defective part to the supplier'],
  ['finder', 'Зоркий глаз', 'Eagle eye', 'Найди упавший винт на полу', 'Find a dropped screw on the floor'], ['crafter', 'Самоделкин', 'Tinkerer', 'Сделай инструмент своими руками', 'Craft a tool yourself'],
  ['brand', 'Профи', 'Pro gear', 'Купи премиум-инструмент', 'Buy a premium tool'], ['gadget8', 'Всё чиню', 'Fix it all', 'Почини 6 разных типов бытовой техники', 'Fix 6 different home appliance types']);
UPG.push(
  { id: 'usonic', cat: 'tool', price: 180, lvl: 2, ru: 'Ультразвуковая ванна', en: 'Ultrasonic bath', d: { ru: 'Отмывает залитые платы целиком (Лаборатория, Y)', en: 'Cleans water-damaged boards (Lab, Y)' } },
  { id: 'prog', cat: 'tool', price: 150, lvl: 3, ru: 'Программатор с прищепкой', en: 'Programmer with clip', d: { ru: 'Прошивка BIOS и памяти NAND', en: 'Flashes BIOS and NAND memory' } },
  { id: 'labpsu', cat: 'tool', price: 120, lvl: 2, ru: 'Лабораторный блок питания', en: 'Bench power supply', d: { ru: 'Подаёт ток на плату и ищет КЗ', en: 'Powers boards and finds shorts' } },
  { id: 'station', cat: 'tool', price: 140, lvl: 2, ru: 'Паяльная станция', en: 'Soldering station', d: { ru: 'Температура, флюсы, припои и сменные жала', en: 'Temperature, fluxes, solders and spare tips' } },
  { id: 'magmat', cat: 'tool', price: 25, lvl: 1, ru: 'Магнитный коврик', en: 'Magnetic mat', d: { ru: 'Винты почти не падают, на коврике схема винтов', en: 'Screws almost never drop, the mat shows a screw map' } });
const LB = () => S.lab || (S.lab = { temp: 330, flux: 'rosin', sol: 'pb', tip: 100, brand: {}, mat: { m: 0, p: 0, c: 0 }, call: 0, lost: 0, types: {}, oled: 'std', crafted: {} });
// urgent, data recovery and USB-C requests on jobs
const _genJob8 = genJob;
genJob = function () {
  const j = _genJob8.apply(this, arguments), m = MODEL(j.model); if (!m || j.tut) return j;
  if (S.level >= 2 && R() < .12) { j.urgent = 1; j.price *= 2; }
  if (j.faults.some(f => FAULTS[f].data) && R() < .7) j.dataReq = 1;
  const old = m.type === 'classic' || m.type === 'flip' || m.type === 'retro' || (m.fam !== 'cl' && m.tier <= 1) || ['pad', 'speaker', 'shaver', 'dashcam', 'pedal'].includes(m.type);
  if (old && S.owned.station && R() < .15) { j.req.usbc = 1; j.price += 40; }
  return j;
};
const _tExtras8 = ticketExtras;
ticketExtras = function (c) { let h = _tExtras8(c); if (c.urgent) h = `<div class="chip offer">⚡ ${tr('Срочно, цена ×2', 'Urgent, price ×2')}</div>` + h; if (c.dataReq) h += `<div class="chip">📂 ${tr('Просит спасти данные (+доплата)', 'Wants the data back (+extra)')}</div>`; if (c.req && c.req.usbc) h += `<div class="chip">🔌 ${tr('Переделать на USB-C', 'Convert to USB-C')}</div>`; return h; };
const _onRet8 = onJobReturn;
onJobReturn = function (c, ph, res) {
  _onRet8.apply(this, arguments); const L8 = LB(), m = MODEL(c.model), its = Object.values(ph.items);
  if (c.urgent) unlock('urgent');
  if (c.dataReq) { const p = ph.dataRec || 0; if (p > 0) { const x = Math.round(90 * p * tierMul(m.tier)); res.extra = (res.extra || 0) + x; res.notes.push(tr('Данные спасены: ', 'Data recovered: ') + Math.round(p * 100) + '% (+' + money(x) + ')'); } else { res.stars = Math.max(1, res.stars - 1); res.notes.push(tr('Клиент расстроен: данные не спасены', 'The customer is upset: no data recovered')); } }
  if (c.req && c.req.usbc) { if (its.some(i => i.usbc) || ph.usbc) unlock('usbc'); else { res.extra = (res.extra || 0) - 40; res.stars = Math.max(1, res.stars - 1); res.notes.push(tr('Не переделано на USB-C (−$40)', 'Not converted to USB-C (−$40)')); } }
  if (its.some(i => i.kind === 'display' && i.orig)) { res.tip = Math.round((res.tip || 0) * 1.15 + 5); res.notes.push(tr('Оригинальный экран: клиент в восторге', 'Original screen: the customer loves it')); }
  if (GMODELS2.some(g => g[0] === m.type) && !activeFaults(ph).some(f => c.faults.includes(f))) { L8.types[m.type] = 1; if (m.type === 'tv') unlock('tvfix'); if (Object.keys(L8.types).length >= 6) unlock('gadget8'); }
  if (res.scrap) { const k = pick(['m', 'p', 'c']); L8.mat[k] += 1 + Math.floor(res.scrap / 4); }
};
// premium screens & defective parts
const _buyPart8 = buyPart;
buyPart = function (ph, kind, mul) {
  const L8 = LB(), prem = kind === 'display' && !mul && L8.oled === 'orig', n0 = ph.tray.length;
  _buyPart8.call(this, ph, kind, prem ? 1.5 : mul); if (ph.tray.length === n0) return;
  const it = ph.items[ph.tray[ph.tray.length - 1]]; if (prem) it.orig = 1;
  if (!mul && R() < (prem ? .01 : (L8.brand.supplier ? .02 : .06))) { const fs = faultsFor(MODEL(ph.model)).filter(f => FAULTS[f].fix === 'replace' && faultPartKind(f, ph.fam) === kind); if (fs.length) { it.faults.push(pick(fs)); it.defect = 1; } }
};
// tool brands change wear
const BRANDS = [['noname', ['Ноунейм', 'No-name'], 1.6, 0], ['std', ['Обычный', 'Standard'], 1, 0], ['pro', ['Про', 'Pro'], .6, 60], ['prem', ['Премиум', 'Premium'], .3, 150], ['craft', ['Самодельный', 'Handmade'], .5, 0]];
const _useTool8 = useTool;
useTool = function (id) { const b = BRANDS.find(x => x[0] === (LB().brand[id] || 'std')) || BRANDS[1], v0 = wearOf(id), r = _useTool8.apply(this, arguments); if (S.wear && S.wear[id] !== undefined) S.wear[id] = Math.max(0, v0 - (v0 - S.wear[id]) * b[2]); return r; };
// lost screws
const _tickSpin8 = tickSpin;
tickSpin = function (dt) { const n0 = S.stats.screws; _tickSpin8.apply(this, arguments); if (S.stats.screws > n0 && !UI.modal && S.tut && R() < (S.owned.magmat ? .005 : .04)) setTimeout(lostScrew, 250); };
function lostScrew() {
  if (UI.modal) return; const L8 = LB(); L8.lost++; SFX.nope();
  modal(`<h2>🔩 ${tr('Винт упал на пол!', 'A screw dropped on the floor!')}</h2><p class="dim">${tr('Посвети фонариком и щёлкни по винту. Магнитный коврик спасает от такого.', 'Use the flashlight and click the screw. A magnetic mat prevents this.')}</p><canvas id="lsCv" width="560" height="300" style="cursor:none;width:100%;border-radius:10px"></canvas><button class="btn" id="lsGive" style="margin-top:8px">${tr('Купить новый винт ($2)', 'Buy a new screw ($2)')}</button>`, () => {
    const cv = $('#lsCv'), x = cv.getContext('2d'), sx = 40 + R() * 480, sy = 40 + R() * 220, junk = Array.from({ length: 40 }, () => [R() * 560, R() * 300, 2 + R() * 6, R() * 3]); let mx = 280, my = 150, done = false; cv._screw = [sx, sy];
    cv.onmousemove = e => { const b = cv.getBoundingClientRect(); mx = (e.clientX - b.left) * 560 / b.width; my = (e.clientY - b.top) * 300 / b.height; };
    cv.onclick = e => { cv.onmousemove(e); if (Math.hypot(mx - sx, my - sy) < 16) { done = true; unlock('finder'); SFX.ding(); toast(tr('Нашёл! Винт на месте.', 'Found it! Screw is back.')); setTimeout(closeModal, 500); } else tone(200, .05, 'sine', .03); };
    $('#lsGive').onclick = () => { S.money -= 2; updTop(); closeModal(); };
    const lp = () => { if (!document.body.contains(cv) || done) return; x.fillStyle = '#3a2a1e'; x.fillRect(0, 0, 560, 300); x.strokeStyle = '#2e2017'; for (let i = 0; i < 560; i += 70) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 300); x.stroke(); } for (const [a, b, r, k] of junk) { x.fillStyle = ['#5a4636', '#6a5a4a', '#4a3a2a', '#777'][Math.floor(k)]; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); } x.fillStyle = '#c0c6cc'; x.beginPath(); x.arc(sx, sy, 4, 0, 7); x.fill(); x.fillStyle = '#7a7f88'; x.fillRect(sx - 3, sy - .7, 6, 1.4);
      const g = x.createRadialGradient(mx, my, 20, mx, my, 90); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.94)'); x.fillStyle = g; x.fillRect(0, 0, 560, 300); requestAnimationFrame(lp); }; lp();
  });
}
// ---- shared minigames ----
function solderGame(g, N, opt, onDone) {
  const L8 = LB(), st = S.owned.station, need = { pb: [300, 360], free: [340, 400], low: [180, 250] }[st ? L8.sol : 'pb'], tOk = !st || (L8.temp >= need[0] && L8.temp <= need[1]);
  const win = (st ? (L8.flux === 'none' ? .7 : L8.flux === 'gel' ? 1.4 : 1.1) : 1.1) * (L8.tip < 30 ? .6 : 1) * (tOk ? 1 : .55), hits = st && L8.flux === 'none' ? 2 : 1;
  g.innerHTML = `<p>${opt.text}${st ? ` <span class="dim">· ${L8.temp}°C · ${tr('жало', 'tip')} ${Math.round(L8.tip)}%${tOk ? '' : ' · <b class="bad">' + tr('температура не подходит к припою!', 'wrong temperature for this solder!') + '</b>'}</span>` : ''}</p><canvas id="sgCv" width="520" height="150" style="cursor:pointer;width:100%"></canvas><p id="sgT" class="dim"></p>`;
  const cv = $('#sgCv'), x = cv.getContext('2d'), dn = new Array(N).fill(0); let lit = 0, t = 0, n = 0, done = false, last = performance.now();
  const next = () => { lit = Math.floor(R() * N); while (dn[lit] >= hits && dn.some(v => v < hits)) lit = (lit + 1) % N; t = win; };
  next(); cv._lit = () => lit; cv._hit = i => hit(i);
  const hit = i => { if (done) return; if (i === lit && t > 0) { dn[i]++; tone(700, .05, 'square', .04); if (st) L8.tip = Math.max(0, L8.tip - (L8.temp > 400 ? .9 : .3)); if (dn[i] >= hits) n++; if (n >= N) { done = true; onDone(); } else next(); } else SFX.nope(); };
  cv.onclick = e => { const b = cv.getBoundingClientRect(), mx = (e.clientX - b.left) * 520 / b.width; hit(Math.floor((mx - (260 - N * 20)) / 40)); };
  const lp = () => { if (!document.getElementById('sgCv')) return; const now = performance.now(); t -= (now - last) / 1000; last = now; if (t <= 0 && !done) next();
    x.fillStyle = '#1d2b3a'; x.fillRect(0, 0, 520, 150); x.fillStyle = '#2a6b3a'; x.fillRect(240 - N * 20, 30, N * 40 + 40, 80);
    for (let i = 0; i < N; i++) { x.fillStyle = dn[i] >= hits ? '#e8eaf0' : dn[i] ? '#d9c08a' : i === lit && !done ? `rgba(255,${150 + 100 * Math.max(0, t)},60,1)` : '#b8862f'; x.fillRect(260 - N * 20 + i * 40 + 8, 50, 24, 40); }
    if (!done) $('#sgT').textContent = n + ' / ' + N; requestAnimationFrame(lp); }; lp();
}
function progGame(g, steps, onDone) { // generic progress bar with log lines
  g.innerHTML = `<div class="calb"><i id="pgB" style="width:0"></i></div><pre id="pgL" class="pglog"></pre>`; let p = 0, i = 0; const iv = setInterval(() => { if (!document.getElementById('pgB')) return clearInterval(iv); p += 2.5; $('#pgB').style.width = p + '%'; const k = Math.floor(p / (100 / steps.length)); while (i < k && i < steps.length) $('#pgL').textContent += steps[i++] + '\n'; if (p >= 100) { clearInterval(iv); onDone(); } }, 40);
}
const fixed8 = (it, f, xp, cost, msg) => { it.faults = it.faults.filter(x => x !== f); it.known = false; if (cost) S.money -= cost; updTop(); addXP(xp); SFX.ding(); save(); return `<b class="good">${msg}</b>`; };
const noDev = el => { el.innerHTML = `<p class="dim">${tr('Положи устройство на стол', 'Put a device on the desk')}</p>`; };
// ---- lab modal (key Y) ----
function openLab(tab) {
  const ph = PH(); tab = tab || UI.labTab || 'usonic'; UI.labTab = tab;
  const T = [['usonic', '🫧', tr('Ультразвук', 'Ultrasonic')], ['prog', '💾', tr('Программатор', 'Programmer')], ['nand', '🧠', 'NAND'], ['data', '📂', tr('Данные', 'Data')], ['usbc', '🔌', 'USB-C'], ['psu', '⚡', tr('Лаб. БП', 'Bench PSU')], ['call', '📹', tr('Видеосвязь', 'Video call')], ['ret', '📦', tr('Возврат брака', 'Returns')], ['sta', '🌡', tr('Паяльная станция', 'Solder station')], ['tools', '🧰', tr('Инструменты', 'Tools')], ['craft', '🪚', tr('Крафт', 'Craft')]];
  modal(`<h2>🧪 ${tr('Лаборатория', 'Lab')}</h2><div class="bnT">${T.map(t => `<button class="btn sm ${t[0] === tab ? 'pri' : ''}" data-lt="${t[0]}">${t[1]} ${t[2]}</button>`).join('')}</div><div id="lbB" class="bnB"></div>`, () => {
    document.querySelectorAll('[data-lt]').forEach(b => b.onclick = () => openLab(b.dataset.lt)); const el = $('#lbB'), f = LAB_T[tab];
    if (f.dev && !ph) return noDev(el); f(el, ph);
  });
}
const LAB_T = {
  usonic(el, ph) {
    if (needOwn(el, 'usonic')) return;
    trayPick(el, ph, ['board', 'subboard', 'psu', 'keybed', 'amp', 'mic'], ['corrosion'], tr('Сними плату в лоток, ванна отмоет её целиком', 'Remove the board to the tray, the bath cleans it whole'), (it, g) => {
      g.innerHTML = `<p>${tr('Выбери раствор и время. Вода только навредит, слишком долго — отвалятся мелкие детали.', 'Pick the liquid and time. Plain water hurts, too long shakes off tiny parts.')}</p><div class="chF"><select id="usL"><option value="water">${tr('Вода', 'Water')}</option><option value="ipa" selected>${tr('Изопропил', 'Isopropyl')}</option><option value="pro">${tr('Спец. раствор', 'Special cleaner')}</option></select> <input id="usM" type="range" min="1" max="20" value="6"> <b id="usV">6 ${tr('мин', 'min')}</b> <button class="btn pri" id="usGo">▶</button></div><canvas id="usCv" width="520" height="120" style="width:100%"></canvas><p id="usR"></p>`;
      $('#usM').oninput = () => $('#usV').textContent = $('#usM').value + tr(' мин', ' min'); const cv = $('#usCv'), x = cv.getContext('2d'); let run = 0, bub = [];
      const draw = () => { if (!document.body.contains(cv)) return; x.fillStyle = '#9fc6d8'; x.fillRect(0, 0, 520, 120); x.fillStyle = '#2a6b3a'; x.fillRect(180, 40, 160, 50); if (run) { if (R() < .8) bub.push([180 + R() * 160, 100, 1 + R() * 3]); } bub = bub.filter(b => (b[1] -= 1.5) > 0); x.fillStyle = 'rgba(255,255,255,.7)'; for (const b of bub) { x.beginPath(); x.arc(b[0], b[1], b[2], 0, 7); x.fill(); } requestAnimationFrame(draw); }; draw();
      $('#usGo').onclick = () => { if (run) return; run = 1; const liq = $('#usL').value, mins = +$('#usM').value; setTimeout(() => { run = 0; let msg;
        if (liq === 'water') { msg = `<b class="bad">${tr('Вода только добавила окислов. Попробуй изопропил.', 'Water only added oxidation. Try isopropyl.')}</b>`; }
        else if (mins > 14) { it.faults = it.faults.filter(f => f !== 'corrosion'); if (!it.faults.includes('flex_torn') && R() < .5) it.faults.push('chip_ball'); msg = `<b class="bad">${tr('Слишком долго: коррозия ушла, но отошёл чип. Нужен реболл.', 'Too long: corrosion is gone, but a chip came loose. Needs reballing.')}</b>`; save(); }
        else if (mins < (liq === 'pro' ? 3 : 5)) msg = `<b class="bad">${tr('Мало времени, грязь осталась.', 'Not long enough, dirt remains.')}</b>`;
        else { it.dirt = []; const had = it.faults.includes('corrosion'); msg = had ? fixed8(it, 'corrosion', 15, liq === 'pro' ? 4 : 1, tr('Плата как новая! Коррозия смыта.', 'The board looks new! Corrosion is gone.')) : `<b class="good">${tr('Чисто. Коррозии и не было.', 'Clean. There was no corrosion.')}</b>`; if (had) unlock('usonic'); }
        $('#usR').innerHTML = msg; }, 1600); };
      g._go = (liq, m) => { $('#usL').value = liq; $('#usM').value = m; $('#usGo').click(); };
    });
  },
  prog(el, ph) {
    if (needOwn(el, 'prog')) return; const m = MODEL(ph.model);
    trayPick(el, ph, ['board'], ['bios_corrupt'], tr('Сними материнскую плату в лоток', 'Remove the logic board to the tray'), (it, g) => {
      if (!it.faults.includes('bios_corrupt')) { g.innerHTML = `<p class="dim">${tr('Прочитал дамп: прошивка целая, контрольная сумма сходится.', 'Dump read: firmware is fine, checksum matches.')}</p>`; return; }
      const dot = Math.floor(R() * 4), rev = 'r' + (1 + Math.floor(R() * 4)) + '.' + Math.floor(R() * 9);
      g.innerHTML = `<p>1) ${tr('Посади прищепку: найди ключ (точку) первой ножки на чипе.', 'Attach the clip: find pin 1 (the dot) on the chip.')}</p><div class="chip4">${[0, 1, 2, 3].map(i => `<button class="btn" data-dot="${i}">${['↖', '↗', '↙', '↘'][i]}</button>`).join('')}</div><canvas id="prCv" width="200" height="120"></canvas><div id="prS"></div>`;
      const x = $('#prCv').getContext('2d'); x.fillStyle = '#1c4a2c'; x.fillRect(0, 0, 200, 120); x.fillStyle = '#222'; x.fillRect(60, 30, 80, 60); x.fillStyle = '#c0c6cc'; for (let i = 0; i < 4; i++) { x.fillRect(50, 36 + i * 14, 10, 4); x.fillRect(140, 36 + i * 14, 10, 4); } x.fillStyle = '#ddd'; x.beginPath(); x.arc([68, 132, 68, 132][dot], [38, 38, 82, 82][dot], 3, 0, 7); x.fill();
      g._dot = dot; g._rev = rev;
      g.querySelectorAll('[data-dot]').forEach(b => b.onclick = () => { if (+b.dataset.dot !== dot) { SFX.nope(); toast(tr('Не та сторона — чип не отвечает', 'Wrong side, the chip does not answer')); return; }
        progGame($('#prS'), [tr('Чип: Winbond 25Q64', 'Chip: Winbond 25Q64'), tr('Чтение 8 МБ…', 'Reading 8 MB…'), tr('Ревизия платы: ', 'Board revision: ') + rev, tr('Контрольная сумма: ОШИБКА', 'Checksum: ERROR')], () => {
          const opts = [m.name + '_' + rev + '.bin', m.name + '_r9.9.bin', 'universal_bios_fix.bin'].sort(() => R() - .5);
          $('#prS').insertAdjacentHTML('beforeend', `<p>2) ${tr('Выбери правильный файл прошивки:', 'Pick the right firmware file:')}</p>${opts.map(o => `<button class="btn sm" data-fw="${esc(o)}">📄 ${esc(o)}</button>`).join(' ')}<div id="prW"></div>`);
          g.querySelectorAll('[data-fw]').forEach(b => b.onclick = () => { if (!b.dataset.fw.includes(rev)) { SFX.nope(); toast(tr('Не та прошивка! Хорошо, что проверил перед записью.', 'Wrong firmware! Good thing you checked before writing.')); return; }
            progGame($('#prW'), [tr('Стирание…', 'Erasing…'), tr('Запись…', 'Writing…'), tr('Проверка: OK', 'Verify: OK')], () => { $('#prW').insertAdjacentHTML('beforeend', fixed8(it, 'bios_corrupt', 30, 0, tr('BIOS прошит! Ставь плату обратно.', 'BIOS flashed! Put the board back.'))); unlock('flash'); }); }); }); });
    });
  },
  nand(el, ph) {
    if (needOwn(el, 'prog') || needOwn(el, 'bga')) return;
    trayPick(el, ph, ['board'], ['nand_fail'], tr('Сними плату телефона в лоток', 'Remove the phone board to the tray'), (it, g) => {
      if (!it.faults.includes('nand_fail')) { g.innerHTML = `<p class="dim">${tr('Память отвечает, тест прошёл.', 'Storage responds, test passed.')}</p>`; return; }
      const cap = pick([64, 128, 256]);
      g.innerHTML = `<p>${tr('1) Сними старый чип: держи нагрев в зелёной зоне.', '1) Remove the old chip: keep the heat in the green zone.')}</p><div class="calb"><i id="ndH" style="width:0"></i></div><button class="btn" id="ndHeat">🔥 ${tr('Греть (зажми)', 'Heat (hold)')}</button> <b id="ndT">25°C</b><div id="ndS"></div>`;
      let temp = 25, prog = 0, hold = false; const hb = $('#ndHeat'); hb.onmousedown = () => hold = true; addEventListener('mouseup', () => hold = false, { once: false });
      g._hold = v => hold = v;
      const iv = setInterval(() => { if (!document.getElementById('ndT')) return clearInterval(iv); temp = clamp(temp + (hold ? 14 : -8), 25, 320); if (temp >= 230 && temp <= 260) prog += 4; if (temp > 290) prog = Math.max(0, prog - 6); $('#ndT').textContent = temp + '°C'; $('#ndH').style.width = Math.min(100, prog) + '%'; if (prog >= 100) { clearInterval(iv); stage2(); } }, 100);
      const stage2 = () => { $('#ndS').innerHTML = `<p>${tr('2) Чип снят. Наклейка на старом чипе: ', '2) Chip removed. Old chip label: ')}<b>${cap} GB</b>. ${tr('Какой ставим?', 'Which one goes in?')}</p>${[64, 128, 256].map(c => `<button class="btn sm" data-cap="${c}">${c} GB</button>`).join(' ')}<div id="ndW"></div>`;
        g.querySelectorAll('[data-cap]').forEach(b => b.onclick = () => { if (+b.dataset.cap !== cap) { SFX.nope(); toast(tr('Не тот объём: телефон его не примет', 'Wrong size: the phone will not accept it')); return; }
          progGame($('#ndW'), [tr('Запись разметки…', 'Writing layout…'), tr('Привязка к процессору…', 'Pairing with the CPU…'), tr('Готово', 'Done')], () => { $('#ndW').insertAdjacentHTML('beforeend', fixed8(it, 'nand_fail', 40, Math.round(cap / 4), tr(`Новая память стоит! Чип −$${Math.round(cap / 4)}.`, `New storage installed! Chip −$${Math.round(cap / 4)}.`))); unlock('nand'); }); }); };
      g._cap = cap;
    });
  },
  data(el, ph) {
    const its = benchItems(ph).map(x => x[0]).filter(i => ['hdd', 'ssd', 'board'].includes(i.kind) && i.faults.some(f => FAULTS[f].data));
    const c = S.counter && S.counter.phone === ph.uid ? S.counter : null;
    if (!its.length) { el.innerHTML = `<p class="dim">${tr('Тут спасают фото и файлы с умирающих дисков и памяти. Найди устройство с щёлкающим диском, мёртвым SSD или памятью NAND.', 'Rescue photos and files from dying drives and memory. Find a device with a clicking drive, dead SSD or NAND.')}</p>${ph.dataRec ? `<p class="good">✓ ${tr('Уже спасено: ', 'Already recovered: ')}${Math.round(ph.dataRec * 100)}%</p>` : ''}`; return; }
    if (ph.dataRec) { el.innerHTML = `<p class="good">✓ ${tr('Данные сохранены на флешку клиенту: ', 'Data saved to a USB stick for the customer: ')}${Math.round(ph.dataRec * 100)}%</p>`; return; }
    el.innerHTML = `<p>${tr('Щёлкай по целым файлам (синим), пока сектора не испортились. Красные — битые, их не трогай.', 'Click whole files (blue) before the sectors rot. Red ones are broken, leave them.')} ${c && c.dataReq ? '<b>' + tr('Клиент заплатит за каждый спасённый процент.', 'The customer pays for every percent saved.') + '</b>' : ''}</p><canvas id="dtCv" width="520" height="260" style="cursor:pointer;width:100%"></canvas><p id="dtR"></p>`;
    const cv = $('#dtCv'), x = cv.getContext('2d'), cells = Array.from({ length: 80 }, (_, i) => ({ i, s: R() < .7 ? 'f' : 'e', life: 3 + R() * 12 })); let t = 0, got = 0, tot = cells.filter(c => c.s === 'f').length, over = false, last = performance.now();
    cv._cells = cells; cv._click = i => clk(i);
    const clk = i => { const c = cells[i]; if (!c || over) return; if (c.s === 'f') { c.s = 'ok'; got++; tone(880, .03, 'sine', .04); } else if (c.s === 'bad') { c.s = 'x'; tot = Math.max(1, tot); SFX.nope(); } };
    cv.onclick = e => { const b = cv.getBoundingClientRect(), mx = (e.clientX - b.left) * 520 / b.width, my = (e.clientY - b.top) * 260 / b.height; clk(Math.floor(my / 26) * 10 + Math.floor(mx / 52)); };
    const end = () => { over = true; const p = clamp(got / tot, 0, 1); ph.dataRec = Math.max(.01, p); if (p >= .9) unlock('datahero'); addXP(10 + Math.round(p * 20)); save(); $('#dtR').innerHTML = `<b class="good">${tr('Спасено ', 'Recovered ')}${Math.round(p * 100)}%</b> · ${tr('диск всё равно меняй', 'still replace the drive')}`; };
    cv._end = end;
    const lp = () => { if (!document.body.contains(cv) || over) return; const nw = performance.now(), dt = (nw - last) / 1000; last = nw; t += dt;
      for (const c of cells) if (c.s === 'f' && t > c.life) c.s = 'bad';
      x.fillStyle = '#0f1420'; x.fillRect(0, 0, 520, 260); for (const c of cells) { const cx = (c.i % 10) * 52, cy = Math.floor(c.i / 10) * 26; x.fillStyle = { f: t > c.life - 1.5 ? '#c08a3a' : '#2a6fc0', e: '#1c2230', ok: '#3fa66b', bad: '#a33', x: '#511' }[c.s]; x.fillRect(cx + 3, cy + 3, 46, 20); }
      if (t > 16 || !cells.some(c => c.s === 'f')) return end(); requestAnimationFrame(lp); }; lp();
  },
  usbc(el, ph) {
    if (needOwn(el, 'station')) return;
    trayPick(el, ph, ['port', 'subboard', 'board'], [], tr('Сними разъём зарядки (или плату с ним) в лоток. Старый microUSB/гнездо меняется на USB-C.', 'Remove the charging port (or its board). The old microUSB/barrel is swapped for USB-C.'), (it, g) => {
      if (it.usbc) { g.innerHTML = `<p class="good">✓ ${tr('Тут уже стоит USB-C', 'USB-C is already here')}</p>`; return; }
      solderGame(g, 8, { text: tr('Припаяй 8 контактов нового гнезда USB-C (и резисторы 5.1 кОм).', 'Solder the 8 pins of the new USB-C socket (and the 5.1k resistors).') }, () => { it.usbc = 1; ph.usbc = 1; S.money -= 4; updTop(); addXP(20); SFX.ding(); save(); $('#sgT').innerHTML = `<b class="good">${tr('Готово! Теперь заряжается от любой современной зарядки. Гнездо −$4.', 'Done! Now it charges from any modern charger. Socket −$4.')}</b>`; });
    });
  },
  psu(el, ph) {
    if (needOwn(el, 'labpsu')) return;
    trayPick(el, ph, ['board', 'subboard', 'psu'], ['cap_short', 'chip_ball', 'nand_fail', 'bios_corrupt', 'corrosion'], tr('Сними плату в лоток и подключи щупы', 'Remove a board to the tray and attach the probes'), (it, g) => {
      const big = ['laptop', 'tv', 'monitor', 'printer', 'microwave', 'synth'].includes(MODEL(ph.model).type);
      g.innerHTML = `<div class="chF">${tr('Напряжение', 'Voltage')} <select id="psV">${[3.8, 5, 12, 19].map(v => `<option ${v === (big ? 19 : 3.8) ? 'selected' : ''}>${v}</option>`).join('')}</select> ${tr('Лимит тока', 'Current limit')} <select id="psA"><option>0.5</option><option selected>1</option><option>3</option></select> <button class="btn pri" id="psGo">⚡ ${tr('Подать', 'Apply')}</button></div><canvas id="psCv" width="520" height="200" style="width:100%;cursor:pointer"></canvas><p id="psR"></p>`;
      const cv = $('#psCv'), x = cv.getContext('2d'), caps = Array.from({ length: 12 }, (_, i) => [60 + (i % 6) * 75, 70 + Math.floor(i / 6) * 70]), bad = Math.floor(R() * 12); let on = false, heat = 0;
      cv._bad = bad;
      const draw = () => { if (!document.body.contains(cv)) return; x.fillStyle = '#1c4a2c'; x.fillRect(0, 0, 520, 200); caps.forEach(([a, b], i) => { x.fillStyle = '#8a6a3a'; x.fillRect(a - 10, b - 6, 20, 12); if (on && i === bad && it.faults.includes('cap_short')) { x.fillStyle = `rgba(255,${200 - heat * 120},40,${Math.min(.9, heat)})`; x.beginPath(); x.arc(a, b, 10 + heat * 16, 0, 7); x.fill(); } }); if (on && it.faults.includes('cap_short') && heat < 1) heat += .01; requestAnimationFrame(draw); }; draw();
      $('#psGo').onclick = () => { const V = +$('#psV').value, A = +$('#psA').value, want = big ? 19 : 3.8; on = true; heat = 0; let msg;
        if (V > want + 1) { msg = `<b class="bad">${tr('Слишком высокое напряжение! Хорошо, что стоял лимит тока.', 'Voltage too high! Good thing the current limit was on.')}</b>`; on = false; }
        else if (it.faults.includes('cap_short')) { msg = `${tr('Ток упёрся в лимит: ', 'Current hit the limit: ')}<b>${A.toFixed(2)} A</b> — ${tr('КЗ! Смотри, какой конденсатор греется, и щёлкни по нему.', 'SHORT! Watch which capacitor heats up and click it.')}`; it.known = true; unlock('short'); }
        else if (it.faults.includes('nand_fail')) { msg = `${tr('Ток 0.05 A и стоит на месте: процессор не видит память (NAND).', 'Current 0.05 A and stuck: the CPU cannot see the storage (NAND).')}`; it.known = true; }
        else if (it.faults.includes('bios_corrupt')) { msg = `${tr('Ток скачет 0.2 → 0.8 → 0.2 A по кругу: прошивка не стартует (BIOS).', 'Current cycles 0.2 → 0.8 → 0.2 A: firmware does not start (BIOS).')}`; it.known = true; }
        else if (it.faults.includes('chip_ball')) { msg = `${tr('Ток то есть, то пропадает: отвал чипа, нужен реболл.', 'Current comes and goes: a cracked chip, needs reballing.')}`; it.known = true; }
        else if (it.faults.includes('corrosion')) { msg = `${tr('Утечка 0.15 A в выключенном состоянии: коррозия, отмой плату.', 'Leakage 0.15 A while off: corrosion, clean the board.')}`; it.known = true; }
        else msg = `<b class="good">${tr('Ток 0.32 A, плата запускается. Всё в норме.', 'Current 0.32 A, the board boots. All normal.')}</b>`;
        $('#psR').innerHTML = msg; save(); };
      cv.onclick = e => { if (!on || !it.faults.includes('cap_short')) return; const b = cv.getBoundingClientRect(), mx = (e.clientX - b.left) * 520 / b.width, my = (e.clientY - b.top) * 200 / b.height; const i = caps.findIndex(([a, c]) => Math.abs(a - mx) < 16 && Math.abs(c - my) < 14); if (i === bad) { on = false; $('#psR').innerHTML = fixed8(it, 'cap_short', 25, 2, tr('Пробитый конденсатор заменён! −$2', 'Shorted capacitor replaced! −$2')); } else if (i >= 0) { SFX.nope(); toast(tr('Этот холодный', 'This one is cold')); } };
      cv._pick = i => { const [a, c] = caps[i], b = cv.getBoundingClientRect(); cv.onclick({ clientX: b.left + a * b.width / 520, clientY: b.top + c * b.height / 200 }); };
    });
  },
  call(el) {
    const L8 = LB(); if (L8.call === S.day) { el.innerHTML = `<p class="dim">${tr('Сегодня звонков больше нет. Завтра будет новый.', 'No more calls today. A new one comes tomorrow.')}</p>`; return; }
    const Q = REMOTE[L8.callI === undefined || L8.callD !== S.day ? (L8.callI = Math.floor(R() * REMOTE.length), L8.callD = S.day, L8.callI) : L8.callI], ch = pick(CHARS.filter(c => c.gen));
    el.innerHTML = `<div class="vcall"><div class="vcam">📹 <b>${esc(L(ch))}</b><small>${tr('на связи', 'online')}</small></div><p>«${esc(tr(...Q[0]))}»</p><p class="dim">${tr('Отметь два правильных совета и нажми «Объяснить».', 'Tick the two right tips and press "Explain".')}</p>${Q[1].map((a, i) => `<label class="vopt"><input type="checkbox" value="${i}"> ${esc(tr(a[0], a[1]))}</label>`).join('')}<button class="btn pri" id="vcGo">${tr('Объяснить', 'Explain')}</button><p id="vcR"></p></div>`;
    $('#vcGo').onclick = () => { const sel = [...el.querySelectorAll('.vopt input:checked')].map(i => +i.value).sort().join(), ok = Q[1].map((a, i) => a[2] ? i : -1).filter(i => i >= 0).join(); L8.call = S.day;
      if (sel === ok) { const p = 15 + S.level * 3; S.money += p; S.karma = (S.karma || 0) + 1; unlock('remote'); updTop(); SFX.cash(); $('#vcR').innerHTML = `<b class="good">${tr('Получилось! Клиент перевёл ', 'It worked! The customer sent ')}${money(p)}${tr(' и обещал зайти.', ' and promised to visit.')}</b>`; S.queue.push(genJob(ch.id)); }
      else { $('#vcR').innerHTML = `<b class="bad">${tr('Не помогло. Клиент принесёт устройство сам.', 'It did not help. The customer will bring the device in.')}</b>`; S.queue.push(genJob(ch.id)); }
      save(); el.querySelector('#vcGo').disabled = true; };
  },
  ret(el, ph) {
    const its = ph.tray.map(u => ph.items[u]).filter(i => i.isNew);
    el.innerHTML = `<p class="dim">${tr('Новые детали иногда приходят бракованными (оригинальные реже). Проверь мультиметром или включением. Брак вернут с компенсацией, а за целую деталь возьмут $3 за проверку.', 'New parts are sometimes defective (originals less often). Check with the multimeter or a power test. Defects are refunded with compensation, a good part costs a $3 check fee.')}</p>` + (its.length ? its.map((it, i) => `<div class="crow"><b>${esc(L(KINDS[it.kind]))}${it.orig ? ' ★' : ''}</b><span>${money(it.paid || 0)}</span><button class="btn sm" data-rt="${it.uid}">${tr('Вернуть поставщику', 'Return to supplier')}</button></div>`).join('') : `<p><i class="dim">${tr('В лотке нет новых деталей', 'No new parts in the tray')}</i></p>`);
    el.querySelectorAll('[data-rt]').forEach(b => b.onclick = () => { const it = ph.items[b.dataset.rt]; if (it.defect) { S.money += (it.paid || 0) + 5; ph.tray = ph.tray.filter(u => u !== it.uid); delete ph.items[it.uid]; unlock('refund'); SFX.cash(); toast(tr('Брак подтверждён: деньги вернули +$5 компенсации', 'Defect confirmed: refunded +$5 compensation')); } else { S.money -= 3; SFX.nope(); toast(tr('Деталь исправна. Проверка −$3', 'The part is fine. Check fee −$3')); } updTop(); save(); LAB_T.ret(el, ph); });
  },
  sta(el) {
    if (needOwn(el, 'station')) return; const L8 = LB();
    el.innerHTML = `<div class="calr"><b>🌡 ${tr('Температура', 'Temperature')}</b><input id="stT" type="range" min="150" max="450" step="10" value="${L8.temp}"><b id="stTv">${L8.temp}°C</b></div>
      <div class="calr"><b>🧴 ${tr('Флюс', 'Flux')}</b><select id="stF">${[['none', 'Без флюса (тяжело)', 'No flux (hard)'], ['rosin', 'Канифоль', 'Rosin'], ['gel', 'Гель no-clean (лучший)', 'No-clean gel (best)']].map(o => `<option value="${o[0]}" ${L8.flux === o[0] ? 'selected' : ''}>${tr(o[1], o[2])}</option>`).join('')}</select></div>
      <div class="calr"><b>🧵 ${tr('Припой', 'Solder')}</b><select id="stS">${[['pb', 'ПОС-63 (300–360°C)', 'Sn63/Pb37 (300–360°C)'], ['free', 'Бессвинцовый (340–400°C)', 'Lead-free (340–400°C)'], ['low', 'Низкотемпературный (180–250°C)', 'Low-temp (180–250°C)']].map(o => `<option value="${o[0]}" ${L8.sol === o[0] ? 'selected' : ''}>${tr(o[1], o[2])}</option>`).join('')}</select></div>
      <div class="calr"><b>✏️ ${tr('Жало', 'Tip')}</b><div class="calb"><i style="width:${L8.tip}%;background:${L8.tip < 30 ? '#d9534f' : '#3fa66b'}"></i></div><button class="btn sm" id="stC">${tr('Почистить о губку', 'Wipe on sponge')}</button><button class="btn sm" id="stN">${tr('Новое жало $12', 'New tip $12')}</button></div>
      <p class="dim">${tr('Температура должна подходить к припою. Выше 400°C жало стирается втрое быстрее. Без флюса каждый контакт паяется дважды. Настройки работают в пайке разъёмов и USB-C.', 'Temperature must suit the solder. Above 400°C the tip wears three times faster. Without flux every pin needs two passes. Used in port soldering and USB-C.')}</p>`;
    $('#stT').oninput = () => { L8.temp = +$('#stT').value; $('#stTv').textContent = L8.temp + '°C'; save(); };
    $('#stF').onchange = () => { L8.flux = $('#stF').value; save(); }; $('#stS').onchange = () => { L8.sol = $('#stS').value; save(); };
    $('#stC').onclick = () => { L8.tip = Math.min(100, L8.tip + 8); save(); LAB_T.sta(el); }; $('#stN').onclick = () => { if (S.money < 12) return toast(tr('Не хватает денег', 'Not enough money')); S.money -= 12; L8.tip = 100; updTop(); SFX.cash(); save(); LAB_T.sta(el); };
  },
  tools(el) {
    const L8 = LB(), ph = PH();
    el.innerHTML = `<h3>${tr('Марка инструментов', 'Tool brands')}</h3><p class="dim">${tr('Дешёвые изнашиваются быстрее, премиум служат долго.', 'Cheap ones wear faster, premium lasts long.')}</p>` + ['driver', 'heat', 'suction', 'pick'].map(id => { const cur = L8.brand[id] || 'std'; return `<div class="crow"><b>${esc(L(TOOLS.find(t => t.id === id)))}</b><span>${esc(tr(...BRANDS.find(b => b[0] === cur)[1]))} · ${tr('износ ', 'wear ')}×${BRANDS.find(b => b[0] === cur)[2]}</span>${BRANDS.filter(b => b[3] && b[0] !== cur).map(b => `<button class="btn sm" data-br="${id}" data-bv="${b[0]}">${esc(tr(...b[1]))} ${money(b[3])}</button>`).join('')}</div>`; }).join('')
      + `<div class="crow"><b>📦 ${tr('Проверенный поставщик', 'Trusted supplier')}</b><span>${tr('Брак деталей 2% вместо 6%', 'Defects 2% instead of 6%')}</span>${L8.brand.supplier ? '<i class="good">✓</i>' : `<button class="btn sm" data-sup>${money(200)}</button>`}</div>`
      + `<div class="crow"><b>🖥 ${tr('Экраны по умолчанию', 'Default screens')}</b><span>${tr('Оригинал: +50% к цене, клиенты дают больше чаевых, брак 1%', 'Original: +50% price, bigger tips, 1% defects')}</span><button class="btn sm ${L8.oled === 'orig' ? 'pri' : ''}" data-ol="orig">${tr('Оригинал', 'Original')}</button><button class="btn sm ${L8.oled !== 'orig' ? 'pri' : ''}" data-ol="std">${tr('Стандарт', 'Standard')}</button></div>`
      + `<h3>🧲 ${tr('Схема винтов', 'Screw map')}</h3>` + (S.owned.magmat ? (ph ? `<div class="smap">${T_(ph).comps.filter(c => c.screws && c.screws.length).map(c => `<div><b>${esc(L(KINDS[c.kind]))}</b><span>${c.screws.map((_, i) => `<i class="${ph.slots[c.id].screws[i] ? 'in' : ''}"></i>`).join('')}</span><small>${esc(L(BITS[c.bit || 'ph']))}</small></div>`).join('')}</div>` : `<p class="dim">${tr('Положи устройство на стол', 'Put a device on the desk')}</p>`) : `<p class="dim">${tr('Купи магнитный коврик в магазине ($25): на нём схема винтов, и они не падают.', 'Buy the magnetic mat in the shop ($25): it maps the screws and stops them dropping.')}</p>`)
      + `<p class="dim">${tr('Биты: ', 'Bits: ')}${Object.values(BITS).map(b => L(b)).join(', ')}. ${tr('Упало винтов на пол: ', 'Screws dropped: ')}${L8.lost}</p>`;
    el.querySelectorAll('[data-br]').forEach(b => b.onclick = () => { const p = BRANDS.find(x => x[0] === b.dataset.bv)[3]; if (S.money < p) return toast(tr('Не хватает денег', 'Not enough money')); S.money -= p; L8.brand[b.dataset.br] = b.dataset.bv; if (b.dataset.bv === 'prem') unlock('brand'); updTop(); SFX.cash(); save(); LAB_T.tools(el); });
    const sp = el.querySelector('[data-sup]'); if (sp) sp.onclick = () => { if (S.money < 200) return toast(tr('Не хватает денег', 'Not enough money')); S.money -= 200; L8.brand.supplier = 1; updTop(); save(); LAB_T.tools(el); };
    el.querySelectorAll('[data-ol]').forEach(b => b.onclick = () => { L8.oled = b.dataset.ol; save(); LAB_T.tools(el); });
  },
  craft(el) {
    const L8 = LB(), M = L8.mat;
    el.innerHTML = `<p>${tr('Материалы из утиля (сдавай старые детали): ', 'Materials from scrap (scrap old parts): ')}<b>🔩 ${M.m}</b> ${tr('металл', 'metal')} · <b>🧱 ${M.p}</b> ${tr('пластик', 'plastic')} · <b>🟠 ${M.c}</b> ${tr('медь', 'copper')}</p>` + CRAFT.map(r => `<div class="crow"><b>${r[1]} ${esc(tr(...r[2]))}</b><span>${esc(tr(...r[3]))} · ${Object.entries(r[4]).map(([k, v]) => ({ m: '🔩', p: '🧱', c: '🟠' })[k] + v).join(' ')}</span><button class="btn sm" data-cr="${r[0]}" ${Object.entries(r[4]).every(([k, v]) => M[k] >= v) && !(r[6] && L8.crafted[r[0]]) ? '' : 'disabled'}>${tr('Сделать', 'Craft')}</button></div>`).join('');
    el.querySelectorAll('[data-cr]').forEach(b => b.onclick = () => { const r = CRAFT.find(x => x[0] === b.dataset.cr); for (const [k, v] of Object.entries(r[4])) M[k] -= v; r[5](); L8.crafted[r[0]] = 1; unlock('crafter'); SFX.ding(); save(); LAB_T.craft(el); });
  },
};
['usonic', 'prog', 'nand', 'data', 'usbc', 'psu', 'ret'].forEach(k => LAB_T[k].dev = 1);
const REMOTE = [
  [['Телефон не заряжается, но провод новый!', 'My phone will not charge, but the cable is new!'], [['Почистить разъём деревянной зубочисткой', 'Clean the port with a wooden toothpick', 1], ['Попробовать другой блок питания', 'Try another power adapter', 1], ['Положить телефон в рис на неделю', 'Put the phone in rice for a week', 0], ['Сбросить до заводских настроек', 'Factory reset it', 0]]],
  [['Ноутбук жутко шумит и горячий.', 'My laptop is very loud and hot.'], [['Поставить на твёрдую поверхность, не на одеяло', 'Put it on a hard surface, not a blanket', 1], ['Закрыть все лишние программы и проверить автозагрузку', 'Close extra apps and check startup programs', 1], ['Залить кулер маслом через решётку', 'Pour oil into the fan through the vent', 0], ['Положить в морозилку', 'Put it in the freezer', 0]]],
  [['Телефон упал в воду минуту назад!', 'My phone fell into water a minute ago!'], [['Сразу выключить и не заряжать', 'Turn it off right away and do not charge', 1], ['Нести в мастерскую сегодня же', 'Bring it to the shop today', 1], ['Сушить феном на максимуме', 'Dry it with a hair dryer on max', 0], ['Потрясти и включить проверить', 'Shake it and turn it on to check', 0]]],
  [['Wi-Fi роутер еле работает, всё тормозит.', 'The Wi-Fi router barely works, everything is slow.'], [['Перезагрузить роутер, выдернув на 30 секунд', 'Unplug the router for 30 seconds', 1], ['Поставить повыше, подальше от микроволновки', 'Place it higher, away from the microwave', 1], ['Обмотать фольгой для усиления', 'Wrap it in foil to boost it', 0], ['Купить второй такой же', 'Buy a second identical one', 0]]],
  [['Робот-пылесос пищит и не едет.', 'The robot vacuum beeps and will not move.'], [['Снять щётку и срезать намотанные волосы', 'Remove the brush and cut off the tangled hair', 1], ['Протереть датчики снизу сухой тряпкой', 'Wipe the bottom sensors with a dry cloth', 1], ['Залить воду в контейнер для пыли', 'Pour water into the dust bin', 0], ['Ударить ладонью сверху', 'Slap it on top', 0]]],
  [['Принтер печатает полосами.', 'The printer prints stripes.'], [['Запустить чистку головки в настройках', 'Run head cleaning from the settings', 1], ['Проверить уровень чернил', 'Check the ink level', 1], ['Протереть головку наждачкой', 'Sand the print head', 0], ['Печатать дальше, разойдётся', 'Keep printing, it will clear up', 0]]],
  [['Телевизор: звук есть, картинки нет.', 'TV: sound but no picture.'], [['Посветить фонариком на экран: видно картинку — значит подсветка', 'Shine a flashlight on the screen: if you see an image, it is the backlight', 1], ['Нести в мастерскую на замену подсветки', 'Bring it in for a backlight replacement', 1], ['Постучать по углу экрана', 'Knock on the corner of the screen', 0], ['Купить новый пульт', 'Buy a new remote', 0]]],
  [['Синтезатор: некоторые клавиши молчат.', 'Synth: some keys are silent.'], [['Проверить, не залито ли, и не включать', 'Check for spills and do not power it', 1], ['Привезти, почистим контакты клавиатуры', 'Bring it in, we will clean the key contacts', 1], ['Залить WD-40 между клавиш', 'Spray WD-40 between the keys', 0], ['Играть сильнее', 'Play harder', 0]]],
];
const CRAFT = [
  ['pick', '🎸', ['Медиатор из старой карты', 'Pick from an old card'], ['Медиатор служит вдвое дольше', 'The pick lasts twice as long'], { p: 3 }, () => { LB().brand.pick = 'craft'; }, 1],
  ['driver', '🪛', ['Отвёртка с удобной ручкой', 'Screwdriver with a comfy grip'], ['Отвёртка изнашивается вдвое медленнее', 'The screwdriver wears half as fast'], { m: 4, p: 2 }, () => { LB().brand.driver = 'craft'; }, 1],
  ['tip', '✏️', ['Жало из медного провода', 'Tip from copper wire'], ['Жало паяльника как новое', 'The soldering tip is like new'], { c: 3 }, () => { LB().tip = 100; }, 0],
  ['mat', '🧲', ['Магнитный коврик из колонок', 'Magnetic mat from speakers'], ['Как магазинный коврик, бесплатно', 'Same as the store mat, for free'], { m: 4, p: 3 }, () => { S.owned.magmat = 1; }, 1],
  ['heat', '🔥', ['Сопло для фена', 'Heat gun nozzle'], ['Фен изнашивается вдвое медленнее', 'The heat gun wears half as fast'], { m: 3, c: 2 }, () => { LB().brand.heat = 'craft'; }, 1],
  ['cash', '💰', ['Продать сплав', 'Sell the alloy'], ['Медь и металл в деньги: +$30', 'Copper and metal for cash: +$30'], { m: 2, c: 2 }, () => { S.money += 30; updTop(); }, 0],
];
// improved port soldering that uses the soldering station
benchSolder = function (el, ph) {
  if (needOwn(el, 'bga')) return;
  trayPick(el, ph, ['port', 'subboard', 'board', 'jack'], ['port_broken', 'port_pin', 'jack_crackle'], tr('Сними разъём (или плату с ним) в лоток', 'Remove the port (or its board) to the tray'), (it, g) => {
    const f = it.faults.find(f => f === 'port_broken' || f === 'port_pin' || f === 'jack_crackle'); if (!f) { g.innerHTML = `<p class="dim">${tr('Разъём на этой детали целый', 'The port on this part is fine')}</p>`; return; }
    solderGame(g, 10, { text: tr('Паяй контакты по порядку: щёлкай по подсвеченному, пока он горит.', 'Solder the pins in order: click the lit one while it glows.') }, () => { $('#sgT').innerHTML = fixed8(it, f, 15, 3, tr('Разъём перепаян! Припой −$3.', 'Port resoldered! Solder −$3.')); unlock('solder'); });
  });
};
addEventListener('keydown', e => { if (UI.screen !== 'game' || UI.modal || (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName))) return; if ('yYнН'.includes(e.key)) openLab(); });
setInterval(() => { const j = document.getElementById('bJournal'); if (j && !document.getElementById('bLab')) { j.insertAdjacentHTML('beforebegin', '<button class="tb" id="bLab" title="Lab (Y)" style="font-size:19px">🧪</button>'); document.getElementById('bLab').onclick = () => openLab(); } }, 1000);
document.head.insertAdjacentHTML('beforeend', `<style>.pglog{background:#0f1420;color:#8fe3a8;font:12px ui-monospace,monospace;padding:8px;border-radius:8px;min-height:40px;white-space:pre-wrap}.chip4{display:flex;gap:6px;margin:6px 0}.vcall{background:linear-gradient(180deg,#1b2433,#121826);color:#e8eef8;border-radius:14px;padding:14px}.vcam{display:flex;gap:8px;align-items:center;font-size:18px;margin-bottom:6px}.vcam small{color:#5dff9a}.vopt{display:block;padding:6px 8px;margin:4px 0;background:rgba(255,255,255,.06);border-radius:8px;cursor:pointer}.smap{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:6px}.smap>div{background:rgba(0,0,0,.05);border-radius:8px;padding:6px 8px;display:flex;flex-direction:column}.smap i{display:inline-block;width:10px;height:10px;border-radius:50%;border:2px solid #8f959e;margin-right:3px}.smap i.in{background:#8f959e}.bad{color:#d9534f}</style>`);
