// ===== v9.3 content: 90s retro toys, future gadgets, robot toys, company orders, seasonal customers, weekly hello from the developer =====
Object.assign(TYPES, {
  pet90: { ru: 'Карманный питомец', en: 'Pocket pet' }, pager: { ru: 'Пейджер', en: 'Pager' }, tape: { ru: 'Кассетный плеер', en: 'Cassette player' }, brick90: { ru: 'Карманная приставка', en: 'Handheld console' },
  robot: { ru: 'Робот-игрушка', en: 'Robot toy' }, holo: { ru: 'Голо-браслет', en: 'Holo bracelet' }, arglass: { ru: 'Умные очки', en: 'Smart glasses' },
});
Object.assign(GSPEC, {
  pet90: [200, 240, 100, 'none', [.26, .3, .74, .6], [['battery', 'battery', [.3, .66, .7, .88], { look: 'coin' }], ['speaker', 'speaker', [.14, .1, .34, .24]]], 'snap'],
  pager: [300, 180, 24, 'none', [.08, .12, .66, .58], [['battery', 'battery', [.7, .1, .94, .9], { look: 'aa' }], ['taptic', 'taptic', [.1, .66, .38, .9]], ['antenna', 'antenna', [.42, .66, .66, .9]]], 'snap'],
  tape: [300, 400, 20, 'none', null, [['motor', 'motor', [.28, .2, .72, .46]], ['battery', 'battery', [.1, .56, .9, .8], { look: 'aa' }], ['speaker', 'speaker', [.1, .84, .34, .95]]], 'snap'],
  brick90: [260, 420, 24, 'none', [.14, .08, .86, .44], [['joy', 'joy', [.1, .5, .38, .62]], ['battery', 'battery', [.14, .66, .86, .84], { look: 'aa' }], ['speaker', 'speaker', [.62, .86, .9, .96]]], 'snap'],
  robot: [300, 340, 40, 'usbc', [.3, .1, .7, .28], [['battery', 'battery', [.28, .36, .72, .56], { look: 'pouch' }], ['speaker', 'speaker', [.4, .58, .6, .66]], ['motor', 'motor', [.06, .7, .42, .94]], ['motor2', 'motor', [.58, .7, .94, .94]]], 'snap'],
  holo: [140, 320, 60, 'none', [.15, .24, .85, .58], [['battery', 'battery', [.2, .64, .8, .84], { look: 'coin' }], ['antenna', 'antenna', [.3, .06, .7, .18]]], 'pry'],
  arglass: [420, 160, 40, 'usbc', [.06, .2, .4, .8], [['battery', 'battery', [.44, .24, .56, .76], { look: 'pouch' }], ['camera', 'camera', [.6, .3, .7, .62]], ['speaker', 'speaker', [.76, .3, .92, .7]]], 'pry'],
});
const GM9 = [
  ['pet90', 'Яйцо-Дружок', 1, 25, '#f0c7d6'], ['pet90', 'Пиксель-Пёс', 1, 30, '#9fd3c7'],
  ['pager', 'Мотола Бип-90', 1, 35, '#2b2d33'], ['pager', 'Звонок Лайт', 1, 30, '#4a6a8c'],
  ['tape', 'Волна Кассет', 2, 60, '#c9c3b5'], ['tape', 'Сонк Спорт', 2, 80, '#f0b429'],
  ['brick90', 'Карман Бой', 2, 70, '#cfcac0'], ['brick90', 'Пиксель Микро', 2, 85, '#7a5aa6'],
  ['robot', 'Робик Шаг', 2, 120, '#e8743b'], ['robot', 'Жестянка-3000', 3, 220, '#9aa0a8'],
  ['holo', 'Голо Лента', 4, 900, '#c8d8f0'], ['holo', 'Аура Икс', 5, 1500, '#e6e0ff'],
  ['arglass', 'Взгляд Эйр', 4, 1100, '#2b2d33'], ['arglass', 'Линза Про', 5, 1800, '#d8dce2'],
];
GM9.forEach(([t, name, tier, val, col], i) => { const s = GSPEC[t]; MODELS.push({ id: 'g9_' + t + (i % 2), name, fam: 'cl', type: t, front: 'g_' + t, cam: 'none', tier, val, col, frame: shade(col, -.15), w: s[0], h: s[1], r: s[2], era9: tier >= 4 ? 'future' : 'retro' }); });
const _drawRetroFront9 = drawRetroFront;
drawRetroFront = function (ph, P, m) { _drawRetroFront9.apply(this, arguments); const t = m.type; if (!TYPES[t] || !GM9.some(g => g[0] === t)) return;
  const cx = P.x + P.w / 2, cy = P.y + P.h / 2, col = m.col, circ = (x, y, r) => { X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); };
  X.save();
  if (t === 'pet90') { X.fillStyle = shade(col, -.25); circ(P.x + P.w * .3, P.y + P.h * .78, 10); circ(cx, P.y + P.h * .82, 10); circ(P.x + P.w * .7, P.y + P.h * .78, 10); if (ph.powered && itemOf(ph, 'display')) { X.fillStyle = '#2b2d33'; const px = cx - 12, py = cy - 26; [[1,0],[2,0],[0,1],[3,1],[0,2],[1,2],[2,2],[3,2],[1,3],[2,3]].forEach(([a, b]) => X.fillRect(px + a * 6, py + b * 6, 6, 6)); } }
  if (t === 'pager') { X.fillStyle = shade(col, .25); rr(P.x + P.w * .72, P.y + P.h * .3, 60, 22, 8); X.fill(); X.fillStyle = shade(col, -.3); X.fillRect(P.x + 20, P.y + P.h * .72, P.w * .5, 10); }
  if (t === 'tape') { X.fillStyle = '#1b1b1d'; rr(P.x + 30, P.y + 40, P.w - 60, P.h * .4, 10); X.fill(); X.fillStyle = '#e9e1cf'; rr(P.x + 44, P.y + 54, P.w - 88, P.h * .4 - 28, 6); X.fill(); X.fillStyle = '#3a2a1e'; circ(cx - 46, P.y + 54 + P.h * .1, 16); circ(cx + 46, P.y + 54 + P.h * .1, 16); X.fillStyle = '#e9e1cf'; circ(cx - 46, P.y + 54 + P.h * .1, 6); circ(cx + 46, P.y + 54 + P.h * .1, 6); ['#d9534f', '#3a3c42', '#3a3c42', '#3a3c42'].forEach((c, i) => { X.fillStyle = c; rr(P.x + 40 + i * 58, P.y + P.h * .62, 46, 26, 5); X.fill(); }); }
  if (t === 'brick90') { X.fillStyle = shade(col, -.35); X.fillRect(P.x + P.w * .2, P.y + P.h * .6, 16, 50); X.fillRect(P.x + P.w * .2 - 17, P.y + P.h * .6 + 17, 50, 16); X.fillStyle = '#a3245a'; circ(P.x + P.w * .7, P.y + P.h * .62, 15); circ(P.x + P.w * .84, P.y + P.h * .57, 15); X.fillStyle = shade(col, -.2); for (let i = 0; i < 5; i++) X.fillRect(P.x + P.w * .62 + i * 12, P.y + P.h * .86, 5, 34); }
  if (t === 'robot') { X.fillStyle = shade(col, -.25); rr(cx - 8, P.y - 34, 16, 36, 6); X.fill(); X.fillStyle = '#ffd34d'; circ(cx, P.y - 36, 10); X.fillStyle = shade(col, -.3); rr(P.x - 26, P.y + P.h * .35, 30, 100, 12); X.fill(); rr(P.x + P.w - 4, P.y + P.h * .35, 30, 100, 12); X.fill(); X.fillStyle = '#2b2d33'; rr(P.x + 30, P.y + P.h - 10, 90, 30, 10); X.fill(); rr(P.x + P.w - 120, P.y + P.h - 10, 90, 30, 10); X.fill(); }
  if (t === 'holo') { if (ph.powered && itemOf(ph, 'display')) { const g = X.createLinearGradient(cx, P.y + P.h * .2, cx, P.y - 120); g.addColorStop(0, 'rgba(120,220,255,.45)'); g.addColorStop(1, 'rgba(120,220,255,0)'); X.fillStyle = g; X.beginPath(); X.moveTo(P.x + 20, P.y + P.h * .24); X.lineTo(P.x - 30, P.y - 120); X.lineTo(P.x + P.w + 30, P.y - 120); X.lineTo(P.x + P.w - 20, P.y + P.h * .24); X.fill(); } X.fillStyle = shade(col, -.2); X.fillRect(cx - 34, P.y - 30, 68, 30); X.fillRect(cx - 34, P.y + P.h, 68, 30); }
  if (t === 'arglass') { X.fillStyle = 'rgba(140,200,255,.25)'; rr(P.x + P.w * .06, P.y + P.h * .18, P.w * .36, P.h * .64, 30); X.fill(); rr(P.x + P.w * .58, P.y + P.h * .18, P.w * .36, P.h * .64, 30); X.fill(); X.fillStyle = shade(col, -.2); X.fillRect(P.x - 60, cy - 8, 62, 16); X.fillRect(P.x + P.w - 2, cy - 8, 62, 16); }
  X.restore(); };
// ---- customers: company orders, seasonal moods, a weekly hello from the developer ----
const SEASON9 = () => { const m = new Date().getMonth(); return m < 2 || m === 11 ? 0 : m < 5 ? 1 : m < 8 ? 2 : 3; };
const SEAS9 = [
  [['На морозе сел за пять минут, пальцы мёрзнут, а он ещё и барахлит.', 'It died in five minutes in the frost, and now it acts up too.'], ['Под ёлку хотел подарить, а он сломался.', 'I wanted to give it as a present, and it broke.']],
  [['Весна, хочу гулять с музыкой, а тут такое.', 'It is spring, I want to walk with music, and then this.'], ['Мыл окна, уронил с подоконника.', 'I was washing windows and dropped it off the sill.']],
  [['Только с дачи вернулся, весь в пыли.', 'Just back from the country house, all dusty.'], ['На пляже песок попал везде.', 'At the beach sand got everywhere.']],
  [['Осень, дожди, а он как назло сломался.', 'Autumn rain, and of course it broke.'], ['Перед школой хотел починить, первое сентября же.', 'I wanted it fixed before school starts.']]];
const CORP9 = [['кофейня «Зерно»', 'Bean coffee shop'], ['такси «Шашка»', 'Checker taxi'], ['пекарня «Батон»', 'Loaf bakery'], ['школа №7', 'School No. 7'], ['цветочный «Ромашка»', 'Daisy flower shop'], ['склад «Коробка»', 'Box warehouse']];
const _genJob93 = genJob;
genJob = function () { const j = _genJob93.apply(this, arguments); if (!j || j.tut || !S.started || !S.tut) return j;
  if (S.dev9 !== S.day && S.day % 7 === 0 && S.day > 1) { S.dev9 = S.day; j.flav9 = { ru: 'Передаю привет от Мирона, который придумал эту мастерскую! Он просил узнать, как у тебя дела.', en: 'Greetings from Miron, who dreamed up this workshop! He asked how you are doing.' }; j.price += 50; j.dev9 = 1; return j; }
  if (S.level >= 3 && R() < .07) { const c = pick(CORP9); j.flav9 = { ru: `Я от фирмы: ${c[0]}. Это рабочий аппарат, счёт оплатит фирма.`, en: `I am from ${c[1]}. It is a work device, the company pays.` }; j.price = Math.round(j.price * 1.5); j.corp9 = 1; return j; }
  if (R() < .2) { const s = pick(SEAS9[SEASON9()]); j.flav9 = { ru: s[0], en: s[1] }; }
  return j; };
const _onArr93 = onCustomerArrive; onCustomerArrive = function (j) { _onArr93.apply(this, arguments); if (!j || !j.flav9 || !j.says) return; const f0 = j.faults.find(f => j.says[f]); if (!f0) return; const o = j.says[f0]; j.says[f0] = { ru: j.flav9.ru + ' ' + o.ru, en: j.flav9.en + ' ' + o.en }; };
// retro devices show up more often for old customers, future devices for rich ones
const _unlocked93 = unlockedModels; unlockedModels = function () { const l = _unlocked93.apply(this, arguments); return l.filter(m => m.era9 !== 'future' || S.level >= 5); };
