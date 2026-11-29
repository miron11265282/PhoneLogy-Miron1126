// ===== v7.7 HOME & FREE TIME: apartment, rhythm guitar, fishing, cooking, arcade, city walks, friendships, season pass, playlists & music by time of day =====
ACH.push(['rhythm', 'Рок-звезда', 'Rock star', 'Сыграй песню на 90%+', 'Play a song at 90%+'], ['fisher', 'Рыбак', 'Angler', 'Поймай редкую рыбу', 'Catch a rare fish'],
  ['chef', 'Шеф-повар', 'Head chef', 'Приготовь блюдо без ошибок', 'Cook a dish without mistakes'], ['arcade', 'Аркадный ас', 'Arcade ace', 'Набери 30 очков в аркаде', 'Score 30 in the arcade'],
  ['walker', 'Гуляка', 'Wanderer', 'Погуляй во всех местах города', 'Walk to every place in town'], ['bff', 'Лучший друг', 'Best friend', 'Стань лучшим другом', 'Become someone\'s best friend'], ['season', 'Сезон закрыт', 'Season done', 'Пройди сезонный пропуск до конца', 'Finish the season pass']);
const HM = () => S.home || (S.home = { own: {}, done: {}, rel: {}, walks: {}, fish: {}, buff: null, arc: 0, gift: {} });
const HOME_IT = [['bed', '🛏', 0, ['Кровать', 'Bed'], ['Есть с самого начала', 'You start with one']], ['guitar', '🎸', 120, ['Гитара', 'Guitar'], ['Ритм-игра, поднимает карму', 'Rhythm game, raises karma']],
  ['kitchen', '🍳', 200, ['Кухня', 'Kitchen'], ['Готовка: обед даёт +10% чаевых на день', 'Cooking: lunch gives +10% tips for the day']], ['rod', '🎣', 90, ['Удочка', 'Fishing rod'], ['Рыбалка на набережной, рыбу можно продать', 'Fishing at the embankment, sell the fish']],
  ['arcade', '🕹', 300, ['Игровой автомат', 'Arcade machine'], ['Аркада «Лови винты», очки меняются на деньги', '"Catch the screws" arcade, points turn into cash']], ['plant', '🪴', 30, ['Цветок', 'Houseplant'], ['Просто уютно', 'Just cozy']], ['lamp', '🛋', 150, ['Диван и торшер', 'Sofa & lamp'], ['Отдых: +1 к навыку рук завтра', 'Rest: +1 hand skill tomorrow']]];
const today = k => HM().done[k] === S.day;
const markDone = k => { HM().done[k] = S.day; save(); };
// ---- season pass (free) ----
const SEASON_LEN = 28, TIERS = 20, TIER_XP = 100;
const SEASON_REW = i => { const r = [['cash', 30 + i * 10], ['col'], ['furn', ['plant', 'cactus', 'poster', 'clock', 'radio', 'lamp', 'shelf', 'trophy'][i % 8]], ['title']][i % 4]; if (i === TIERS - 1) return ['cash', 1000]; return r; };
const TITLES = [['Новичок сезона', 'Season rookie'], ['Мастер винтов', 'Screw master'], ['Гроза шлейфов', 'Ribbon tamer'], ['Паяльный маг', 'Solder wizard'], ['Легенда района', 'District legend']];
function SEA() { const H = HM(), n = Math.floor(((S.day || 1) - 1) / SEASON_LEN) + 1; if (!H.sea || H.sea.n !== n) H.sea = { n, xp: 0, got: [] }; return H.sea; }
function seaXP(x) { const s = SEA(), b = Math.floor(s.xp / TIER_XP); s.xp = Math.min(TIERS * TIER_XP, s.xp + x); const a = Math.floor(s.xp / TIER_XP); if (a > b) toast(`🎟 ${tr('Сезонный пропуск: открыт уровень ', 'Season pass: tier ')}${a}${tr('! Забери награду (клавиша N)', ' unlocked! Claim it (N key)')}`); }
function claimTier(i) {
  const s = SEA(); if (s.got.includes(i) || s.xp < (i + 1) * TIER_XP) return; s.got.push(i); const r = SEASON_REW(i); let msg = '';
  if (r[0] === 'cash') { S.money += r[1]; msg = '+' + money(r[1]); }
  else if (r[0] === 'col') { const n = []; if (typeof findCollectible === 'function') findCollectible(n); msg = n[0] || '🧺'; }
  else if (r[0] === 'furn') { const W = typeof WS === 'function' ? WS() : null; if (W) W.inv[r[1]] = (W.inv[r[1]] || 0) + 1; msg = tr('предмет для мастерской', 'a workshop item'); }
  else { HM().title = TITLES[Math.min(TITLES.length - 1, Math.floor(i / 4))]; msg = tr('титул «', 'title "') + tr(...HM().title) + tr('»', '"'); }
  if (s.got.length >= TIERS) unlock('season'); SFX.cash(); updTop(); save(); toast('🎟 ' + msg);
}
const _onRetR = onJobReturn;
onJobReturn = function (c, ph, res) {
  _onRetR.apply(this, arguments); const H = HM();
  if (H.buff && H.buff.day === S.day && H.buff.k === 'lunch' && res.tip) { res.tip = Math.round(res.tip * 1.1); }
  seaXP(10 + res.stars * 5);
  const r = H.rel[c.ch]; if (r && r.lv >= 2 && res.tip) res.tip += 2 * r.lv;
};
const _tickSpinR = tickSpin; tickSpin = function (dt) { const H = S.home; if (H && H.buff && H.buff.day === S.day && H.buff.k === 'rest') { S.skills = S.skills || {}; const h = S.skills.hands || 0; S.skills.hands = h + 1; try { return _tickSpinR.apply(this, arguments); } finally { S.skills.hands = h; } } return _tickSpinR.apply(this, arguments); };
// best friends send customers
const _newDayR = newDay;
newDay = function () { _newDayR.apply(this, arguments); const H = HM(); for (const id in H.rel) if (H.rel[id].lv >= 3 && R() < .5 && CHARS.some(c => c.id === id)) { const j = genJob(); S.queue.push(j); H.relNote = tr(`${L(CHAR(id))} прислал(а) к тебе знакомого`, `${L(CHAR(id))} sent a friend your way`); break; } };
const _dayIntroR = dayIntro; dayIntro = function () { _dayIntroR.apply(this, arguments); const H = HM(); if (H.relNote) { const t = H.relNote; H.relNote = null; setTimeout(() => toast('🤝 ' + t), 7500); } };
// ---- friendships ----
const REL_LV = [['Знакомый', 'Acquaintance'], ['Приятель', 'Buddy'], ['Друг', 'Friend'], ['Лучший друг', 'Best friend']];
const GIFTS = [['🍫', 8, ['Шоколадка', 'Chocolate']], ['💐', 15, ['Цветы', 'Flowers']], ['☕', 5, ['Кофе', 'Coffee']], ['🎮', 40, ['Игра', 'A game']]];
function relAdd(id, n) { const H = HM(), r = H.rel[id] || (H.rel[id] = { p: 0, lv: 0 }); r.p += n; const lv = r.p >= 60 ? 3 : r.p >= 30 ? 2 : r.p >= 10 ? 1 : 0; if (lv > r.lv) { r.lv = lv; toast(`🤝 ${L(CHAR(id))}: ${tr(...REL_LV[lv])}!`); if (lv === 3) unlock('bff'); } save(); }
// ---- walks ----
const PLACES = [
  { id: 'park', ic: '🌳', n: ['Парк', 'Park'], ev: [['Бабушка на лавочке просит настроить ей телефон. Пять минут, и она счастлива.', 'A granny on a bench asks you to set up her phone. Five minutes and she is happy.', 'karma', 1], ['В траве лежит старый телефон. Хозяина не видно, отнесёшь в мастерскую на запчасти.', 'An old phone lies in the grass. No owner around, so you take it for parts.', 'money', 25], ['Ты просто посидел(а) в тени. Голова отдохнула.', 'You just sat in the shade. Your head feels rested.', 'rest', 0]] },
  { id: 'river', ic: '🌊', n: ['Набережная', 'Embankment'], ev: [['Тихо, плещет вода. Хорошее место для рыбалки.', 'Quiet, the water laps. A good fishing spot.', 'fish', 0], ['Уличный музыкант играет на гитаре. Ты кинул(а) монетку, он подмигнул.', 'A street musician plays guitar. You toss a coin, he winks.', 'money', -2], ['Ветер унёс чью-то шляпу, ты поймал(а). Девушка благодарит и обещает зайти в мастерскую.', 'The wind blows away someone\'s hat, you catch it. She thanks you and promises to visit your shop.', 'cust', 0]] },
  { id: 'market', ic: '🧺', n: ['Рынок', 'Market'], ev: [['На развале нашлась редкая отвёртка за копейки.', 'A rare screwdriver at a flea stall for pennies.', 'money', 20], ['Продавец пытается всучить «оригинальный» дисплей. Ты сразу видишь подделку.', 'A seller pushes an "original" display. You spot the fake instantly.', 'karma', 1], ['Купил(а) свежих овощей для кухни.', 'You bought fresh vegetables for the kitchen.', 'money', -5]] },
  { id: 'cafe', ic: '☕', n: ['Кафе', 'Café'], ev: [['Бариста узнаёт тебя: «Это вы починили мне телефон! Кофе за счёт заведения».', 'The barista recognizes you: "You fixed my phone! Coffee is on the house."', 'rest', 0], ['За соседним столиком спорят, где лучше чинить телефоны. Ты молча улыбаешься.', 'People at the next table argue about where to fix phones. You smile quietly.', 'karma', 1]] },
  { id: 'square', ic: '⛲', n: ['Площадь', 'Square'], ev: [['На площади ярмарка. Раздаёшь визитки, и люди интересуются.', 'There is a fair on the square. You hand out business cards and people are interested.', 'cust', 0], ['Фонтан, голуби, мороженое. Хороший вечер.', 'A fountain, pigeons, ice cream. A nice evening.', 'money', -3]] },
];
function doWalk(pl, el) {
  const H = HM(); if (today('walk')) { toast(tr('Сегодня ты уже гулял(а)', 'You already went for a walk today')); return; }
  markDone('walk'); H.walks[pl.id] = (H.walks[pl.id] || 0) + 1; if (PLACES.every(p => H.walks[p.id])) unlock('walker');
  const e = pick(pl.ev), friends = CHARS.filter(c => S.cust && S.cust[c.id] && S.cust[c.id].v >= 1 && !c.story && !c.star), fr = friends.length && R() < .5 ? pick(friends) : null;
  let extra = '';
  if (e[2] === 'money') { S.money += e[3]; extra = e[3] > 0 ? '+' + money(e[3]) : '−' + money(-e[3]); }
  if (e[2] === 'karma') { S.karma = (S.karma || 0) + 1; extra = tr('карма +1', 'karma +1'); }
  if (e[2] === 'rest') { H.buff = { k: 'rest', day: S.day + 1 }; extra = tr('завтра руки быстрее', 'faster hands tomorrow'); }
  if (e[2] === 'cust') { S.queue.push(genJob()); extra = tr('+1 клиент в очереди', '+1 customer in line'); }
  if (e[2] === 'fish') { H.fishBonus = S.day; extra = tr('рыбалка сегодня удачнее', 'better fishing today'); }
  if (fr) { relAdd(fr.id, 4); extra += (extra ? ' · ' : '') + tr(`встретил(а) ${L(fr)}, поболтали (дружба +4)`, `met ${L(fr)} and chatted (friendship +4)`); }
  updTop(); SFX.ding(); el.innerHTML = `<div class="walkres"><div class="big">${pl.ic}</div><p>${esc(tr(e[0], e[1]))}</p><b>${extra}</b></div>`;
}
// ---- mini-games ----
function gameRhythm(el, done) {
  const lanes = ['D', 'F', 'J', 'K'], N = 28, spd = 260, notes = Array.from({ length: N }, (_, i) => ({ l: Math.floor(R() * 4), t: 1.2 + i * .62 + (R() < .3 ? .31 : 0), hit: 0 }));
  el.innerHTML = `<p class="dim">${tr('Жми D F J K (или кликай по дорожке), когда нота в светлой полосе.', 'Press D F J K (or click the lane) when a note is in the light bar.')}</p><canvas id="rgCv" width="360" height="420"></canvas><p id="rgS"></p>`;
  const cv = $('#rgCv'), g = cv.getContext('2d'), HY = 370; let t0 = performance.now(), hits = 0, miss = 0, over = 0, fl = [0, 0, 0, 0];
  const now = () => (performance.now() - t0) / 1000;
  const hit = l => { const t = now(); const n = notes.find(q => !q.hit && q.l === l && Math.abs((t - q.t) * spd) < 38); fl[l] = 8; if (n) { n.hit = 1; hits++; tone([330, 392, 440, 523][l], .12, 'triangle', .06); } else { miss++; tone(150, .05, 'square', .02); } };
  el._hit = hit; el._notes = notes; el._now = now;
  const kd = e => { const i = lanes.indexOf((e.code || '').replace('Key', '')); if (i >= 0) { e.preventDefault(); e.stopPropagation(); hit(i); } }; addEventListener('keydown', kd, true);
  cv.onmousedown = e => { const b = cv.getBoundingClientRect(); hit(Math.floor((e.clientX - b.left) / b.width * 4)); };
  const fin = () => { over = 1; removeEventListener('keydown', kd, true); const pct = Math.round(hits / N * 100); const rs = $('#rgS'); if (rs) rs.innerHTML = `<b>${pct}%</b> · ${pct >= 90 ? tr('Овации!', 'Standing ovation!') : pct >= 60 ? tr('Неплохо!', 'Not bad!') : tr('Нужно больше практики', 'Needs more practice')}`; if (pct >= 90) unlock('rhythm'); done(pct); };
  const lp = () => { if (over || !document.body.contains(cv)) { removeEventListener('keydown', kd, true); return; } const t = now(); g.fillStyle = '#1b1530'; g.fillRect(0, 0, 360, 420);
    for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#221b3c' : '#261e44'; g.fillRect(i * 90, 0, 90, 420); if (fl[i] > 0) { g.fillStyle = `rgba(255,220,120,${fl[i] / 20})`; g.fillRect(i * 90, 0, 90, 420); fl[i]--; } }
    g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(0, HY - 14, 360, 28); g.fillStyle = '#fff'; g.font = '800 16px Nunito'; g.textAlign = 'center'; lanes.forEach((k, i) => g.fillText(k, i * 90 + 45, 410));
    for (const n of notes) { if (n.hit) continue; const y = HY - (n.t - t) * spd; if (y > 440) continue; if (y < -20) continue; g.fillStyle = ['#ff6b6b', '#ffd166', '#06d6a0', '#4cc9f0'][n.l]; g.beginPath(); g.roundRect(n.l * 90 + 12, y - 10, 66, 20, 10); g.fill(); }
    g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText(`${hits}/${N}`, 8, 20);
    if (t > notes[N - 1].t + .8) return fin(); requestAnimationFrame(lp); };
  lp();
}
const FISH = [['🐟', 'Плотва', 'Roach', 6, 40], ['🐠', 'Окунь', 'Perch', 12, 28], ['🐡', 'Ёрш', 'Ruffe', 9, 15], ['🦐', 'Креветка?!', 'A shrimp?!', 15, 8], ['🐋', 'Сом-гигант', 'Giant catfish', 60, 4], ['👢', 'Старый ботинок', 'An old boot', 0, 5]];
function gameFish(el, done) {
  const H = HM(); let casts = 3, state = 'idle', biteAt = 0, tm = 0, caught = [];
  el.innerHTML = `<p class="dim">${tr('Закинь удочку и подсекай (клик), как только поплавок дёрнется. Три заброса.', 'Cast and strike (click) as soon as the bobber dips. Three casts.')}</p><canvas id="fsCv" width="420" height="220" style="cursor:pointer"></canvas><p id="fsS"></p>`;
  const cv = $('#fsCv'), g = cv.getContext('2d'), T0 = performance.now(); let t = 0;
  const msg = s => { const m = $('#fsS'); if (m) m.innerHTML = s; };
  const cast = () => { if (!casts) return; casts--; state = 'wait'; biteAt = t + 1.2 + R() * 2.4; msg(tr('Ждём поклёвку…', 'Waiting for a bite…')); };
  const strike = () => { if (state === 'idle') return cast(); if (state === 'wait') { state = 'idle'; msg(tr('Рано! Рыба испугалась.', 'Too early! The fish got scared.')); return end(); } if (state === 'bite') { state = 'idle'; const lucky = H.fishBonus === S.day ? 2 : 1; const pool = FISH.flatMap(f => Array(f[0] === '🐋' ? f[4] * lucky : f[4]).fill(f)); const f = pick(pool); caught.push(f); H.fish[f[1]] = (H.fish[f[1]] || 0) + 1; if (f[0] === '🐋') unlock('fisher'); SFX.ding(); msg(`${f[0]} ${tr(f[1], f[2])}${f[3] ? ' · ' + money(f[3]) : ''}`); return end(); } };
  const end = () => { if (!casts) { const sum = caught.reduce((a, f) => a + f[3], 0); S.money += sum; updTop(); setTimeout(() => msg(`${caught.map(f => f[0]).join(' ') || '—'} · ${tr('продано на ', 'sold for ')}${money(sum)}`), 900); state = 'over'; done(sum); } else setTimeout(() => { if (state === 'idle') msg(tr('Клик, чтобы закинуть снова', 'Click to cast again')); }, 900); };
  el._strike = strike; el._state = () => state; el._t = () => [t, biteAt];
  cv.onclick = strike;
  const lp = () => { if (!document.body.contains(cv)) return; t = (performance.now() - T0) / 1000; g.fillStyle = '#a7d3e8'; g.fillRect(0, 0, 420, 90); g.fillStyle = '#3d7ea6'; g.fillRect(0, 90, 420, 130); g.strokeStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 110 + i * 18 + Math.sin(t * 2 + i) * 3); g.bezierCurveTo(140, 104 + i * 18, 280, 116 + i * 18, 420, 110 + i * 18); g.stroke(); }
    if (state === 'wait' && t >= biteAt) { state = 'bite'; tm = t; tone(880, .08, 'sine', .06); }
    if (state === 'bite' && t - tm > .9) { state = 'idle'; msg(tr('Сорвалась!', 'It got away!')); end(); }
    const by = 100 + (state === 'bite' ? 12 + Math.sin(t * 30) * 4 : Math.sin(t * 2) * 2);
    g.strokeStyle = '#333'; g.beginPath(); g.moveTo(40, 0); g.quadraticCurveTo(200, 30, 260, by - 8); g.stroke();
    if (state !== 'idle' && state !== 'over' || state === 'idle') { g.fillStyle = '#e63946'; g.beginPath(); g.arc(260, by, 7, Math.PI, 0); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(260, by, 7, 0, Math.PI); g.fill(); }
    if (state === 'bite') { g.fillStyle = '#e63946'; g.font = '900 30px Nunito'; g.fillText('!', 275, by - 12); }
    requestAnimationFrame(lp); };
  lp(); msg(tr('Клик, чтобы закинуть', 'Click to cast'));
}
const RECIPES = [['Борщ', 'Borscht', ['🥔', '🥕', '🧅', '🍅', '🥩']], ['Омлет', 'Omelette', ['🥚', '🧀', '🍅', '🧅']], ['Пицца', 'Pizza', ['🍞', '🍅', '🧀', '🍄']], ['Блины', 'Pancakes', ['🥚', '🥛', '🍞', '🍯']], ['Пельмени', 'Dumplings', ['🍞', '🥩', '🧅', '🥛']]];
function gameCook(el, done) {
  const r = pick(RECIPES), all = [...new Set(RECIPES.flatMap(x => x[2]))]; let pos = 0, err = 0, phase = 'show';
  el.innerHTML = `<p class="dim">${tr('Запомни порядок ингредиентов, потом добавь их и сними блюдо с огня в зелёной зоне.', 'Remember the ingredient order, add them, then take the dish off the heat in the green zone.')}</p><h3>🍳 ${esc(tr(r[0], r[1]))}</h3><div class="ckR" id="ckR">${r[2].join(' ')}</div><div class="ckI" id="ckI"></div><div id="ckB"></div><p id="ckS"></p>`;
  el._recipe = r[2];
  const showIng = () => { if (phase !== 'show' || !document.getElementById('ckR')) return; phase = 'add'; $('#ckR').textContent = r[2].map(() => '❔').join(' '); $('#ckI').innerHTML = all.map(i => `<button class="btn" data-ing="${i}">${i}</button>`).join('');
    el.querySelectorAll('[data-ing]').forEach(b => b.onclick = () => { if (phase !== 'add') return; if (b.dataset.ing === r[2][pos]) { pos++; tone(500 + pos * 80, .06, 'sine', .05); const a = $('#ckR').textContent.split(' '); a[pos - 1] = r[2][pos - 1]; $('#ckR').textContent = a.join(' '); if (pos >= r[2].length) heat(); } else { err++; SFX.nope(); } }); };
  const heat = () => { phase = 'heat'; $('#ckI').innerHTML = ''; $('#ckB').innerHTML = `<div class="ckBar"><i class="ok"></i><i class="mk" id="ckM"></i></div><button class="btn pri" id="ckStop">🍽 ${tr('Снять с огня', 'Take off the heat')}</button>`; let x = 0, d = 1; const lp = () => { if (phase !== 'heat' || !document.getElementById('ckM')) return; x += d * 1.4; if (x > 100 || x < 0) d = -d; $('#ckM').style.left = x + '%'; requestAnimationFrame(lp); }; lp();
    el._x = () => x; el._setX = v => { x = v; d = 0; }; $('#ckStop').onclick = () => { phase = 'over'; const ok = x >= 58 && x <= 78, perfect = ok && !err; $('#ckS').innerHTML = ok ? `<b class="good">${tr('Вкусно!', 'Delicious!')}</b> ${tr('Обед даёт +10% чаевых сегодня.', 'Lunch gives +10% tips today.')}` : `<b class="bad">${tr('Подгорело…', 'Burnt…')}</b>`; if (ok) HM().buff = { k: 'lunch', day: S.day }; if (perfect) unlock('chef'); ok ? SFX.ding() : SFX.nope(); done(ok ? (perfect ? 2 : 1) : 0); }; };
  setTimeout(showIng, 1800 + r[2].length * 250); el._skip = showIng;
}
function gameArcade(el, done) {
  el.innerHTML = `<p class="dim">${tr('Лови винты лотком (мышь), уворачивайся от капель клея. 40 секунд.', 'Catch screws with the tray (mouse), dodge the glue drops. 40 seconds.')}</p><canvas id="acCv" width="400" height="300" style="cursor:none"></canvas><p id="acS"></p>`;
  const cv = $('#acCv'), g = cv.getContext('2d'), it = []; let px = 200, sc = 0, t = 0, over = 0, sp = 0, lt = performance.now();
  cv.onmousemove = e => { const b = cv.getBoundingClientRect(); px = (e.clientX - b.left) * 400 / b.width; };
  el._set = x => px = x; el._items = it; el._score = () => sc;
  const fin = () => { over = 1; const cash = sc * 2; S.money += cash; HM().arc = Math.max(HM().arc || 0, sc); if (sc >= 30) unlock('arcade'); updTop(); const as = $('#acS'); if (as) as.innerHTML = `<b>${sc}</b> ${tr('очков', 'points')} · +${money(cash)} · ${tr('рекорд', 'best')} ${HM().arc}`; done(sc); };
  el._end = () => { t = 99; };
  const lp = () => { if (over || !document.body.contains(cv)) return; const nw = performance.now(), dt = Math.min(.05, (nw - lt) / 1000); lt = nw; if (t < 99) t += dt; sp += dt; const k = dt * 60; if (sp > Math.max(.28, .7 - t * .01)) { sp = 0; it.push({ x: 20 + R() * 360, y: -10, v: 2 + R() * 2 + t * .04, bad: R() < .22 }); }
    g.fillStyle = '#111827'; g.fillRect(0, 0, 400, 300); g.fillStyle = '#1f2937'; for (let i = 0; i < 400; i += 40) g.fillRect(i, 0, 1, 300);
    for (let i = it.length - 1; i >= 0; i--) { const o = it[i]; o.y += o.v * k; if (o.y > 262 && o.y < 282 && Math.abs(o.x - px) < 38) { if (o.bad) { sc = Math.max(0, sc - 3); tone(140, .1, 'square', .04); } else { sc++; tone(900, .03, 'square', .03); } it.splice(i, 1); continue; } if (o.y > 310) { it.splice(i, 1); continue; }
      if (o.bad) { g.fillStyle = '#facc15'; g.beginPath(); g.arc(o.x, o.y, 8, 0, 7); g.fill(); } else { g.fillStyle = '#cbd5e1'; g.beginPath(); g.arc(o.x, o.y, 7, 0, 7); g.fill(); g.strokeStyle = '#475569'; g.lineWidth = 2; g.beginPath(); g.moveTo(o.x - 4, o.y); g.lineTo(o.x + 4, o.y); g.stroke(); } }
    g.fillStyle = '#e8743b'; g.beginPath(); g.roundRect(px - 38, 270, 76, 12, 6); g.fill(); g.fillStyle = '#fff'; g.font = '800 16px ui-monospace,monospace'; g.fillText(`${sc}`, 10, 22); g.fillText(`${Math.max(0, Math.ceil(40 - t))}s`, 350, 22);
    if (t >= 40) return fin(); requestAnimationFrame(lp); };
  lp();
}
// ---- modal ----
function openHome(tab) {
  tab = tab || UI.hmTab || 'home'; UI.hmTab = tab; const H = HM(); H.own.bed = 1;
  const T = [['home', '🏠', tr('Квартира', 'Apartment')], ['walk', '🚶', tr('Прогулка', 'Walk')], ['rel', '🤝', tr('Друзья', 'Friends')], ['season', '🎟', tr('Сезон', 'Season')], ['music', '🎵', tr('Музыка', 'Music')]];
  modal(`<h2>🛋 ${tr('После работы', 'After work')}${H.title ? ` <small class="ttl">«${esc(tr(...H.title))}»</small>` : ''}</h2><div class="bnT">${T.map(t => `<button class="btn ${t[0] === tab ? 'pri' : ''}" data-hmt="${t[0]}">${t[1]} ${t[2]}</button>`).join('')}</div><div class="bnB" id="hmB"></div>`, () => {
    document.querySelectorAll('[data-hmt]').forEach(b => b.onclick = () => openHome(b.dataset.hmt)); HM_T[tab]($('#hmB'), H);
  });
}
const ACT = { guitar: ['🎸', ['Сыграть на гитаре', 'Play guitar'], gameRhythm, p => { if (p >= 60) S.karma = (S.karma || 0) + 1; }], rod: ['🎣', ['Порыбачить', 'Go fishing'], gameFish], kitchen: ['🍳', ['Приготовить обед', 'Cook lunch'], gameCook], arcade: ['🕹', ['Поиграть в автомат', 'Play the arcade'], gameArcade], lamp: ['🛋', ['Отдохнуть на диване', 'Rest on the sofa'], null] };
const HM_T = {
  home(el, H) {
    el.innerHTML = `<div class="flat">${HOME_IT.map(i => `<div class="flc ${H.own[i[0]] ? 'on' : ''}"><b>${i[1]}</b><span>${esc(tr(...i[3]))}</span><small>${esc(tr(...i[4]))}</small>${H.own[i[0]] ? (ACT[i[0]] ? `<button class="btn sm pri" data-act="${i[0]}" ${today(i[0]) ? 'disabled' : ''}>${today(i[0]) ? tr('завтра', 'tomorrow') : esc(tr(...ACT[i[0]][1]))}</button>` : '<i class="good">✓</i>') : `<button class="btn sm" data-hb="${i[0]}">${money(i[2])}</button>`}</div>`).join('')}</div><div id="hmG"></div>`;
    el.querySelectorAll('[data-hb]').forEach(b => b.onclick = () => { const i = HOME_IT.find(x => x[0] === b.dataset.hb); if (S.money < i[2]) { toast(tr('Не хватает денег', 'Not enough money')); return; } S.money -= i[2]; H.own[i[0]] = 1; updTop(); SFX.cash(); save(); HM_T.home(el, H); });
    el.querySelectorAll('[data-act]').forEach(b => b.onclick = () => { const k = b.dataset.act, a = ACT[k]; markDone(k); el.querySelectorAll('[data-act]').forEach(x => x.disabled = true); if (a[2]) el.querySelector('.flat').style.display = 'none';
      if (!a[2]) { H.buff = { k: 'rest', day: S.day + 1 }; SFX.ding(); toast(tr('Ты отдохнул(а). Завтра руки быстрее.', 'You rested. Faster hands tomorrow.')); return; }
      a[2]($('#hmG'), r => { if (a[3]) a[3](r); save(); }); });
  },
  walk(el, H) {
    el.innerHTML = `<p class="dim">${tr('Одна прогулка в день. В городе можно встретить знакомых клиентов, найти полезное и новых клиентов.', 'One walk a day. You can meet customers you know, find useful things and new customers.')}</p><div class="flat">${PLACES.map(p => `<button class="flc on wk" data-wk="${p.id}" ${today('walk') ? 'disabled' : ''}><b>${p.ic}</b><span>${esc(tr(...p.n))}</span><small>${tr('был(а) ', 'visited ')}${H.walks[p.id] || 0}×</small></button>`).join('')}</div><div id="wkR"></div>`;
    el.querySelectorAll('[data-wk]').forEach(b => b.onclick = () => { doWalk(PLACES.find(p => p.id === b.dataset.wk), $('#wkR')); el.querySelectorAll('[data-wk]').forEach(x => x.disabled = true); });
  },
  rel(el, H) {
    const ppl = CHARS.filter(c => S.cust && S.cust[c.id] && S.cust[c.id].v >= 1 && !c.star && !c.story).sort((a, b) => ((H.rel[b.id] || {}).p || 0) - ((H.rel[a.id] || {}).p || 0) || S.cust[b.id].v - S.cust[a.id].v).slice(0, 30);
    el.innerHTML = `<p class="dim">${tr('Дари подарки и болтай на прогулках. Приятели дают больше чаевых, а лучшие друзья присылают клиентов.', 'Give gifts and chat on walks. Buddies tip more, best friends send you customers.')}</p>` + (ppl.length ? ppl.map(c => { const r = H.rel[c.id] || { p: 0, lv: 0 }; return `<div class="crow"><b>${esc(L(c))}</b><span>${esc(tr(...REL_LV[r.lv]))} · ${'❤'.repeat(r.lv)}${'♡'.repeat(3 - r.lv)} · ${tr('визитов ', 'visits ')}${S.cust[c.id].v}</span>${H.gift[c.id] === S.day ? `<i class="dim">${tr('уже подарено', 'gifted today')}</i>` : GIFTS.map((g, i) => `<button class="btn sm" data-gf="${c.id}" data-gi="${i}" title="${esc(tr(...g[2]))}">${g[0]} $${g[1]}</button>`).join('')}</div>`; }).join('') : `<p><i class="dim">${tr('Пока никого. Чини телефоны, и клиенты станут знакомыми.', 'Nobody yet. Fix phones and customers will become acquaintances.')}</i></p>`);
    el.querySelectorAll('[data-gf]').forEach(b => b.onclick = () => { const g = GIFTS[+b.dataset.gi], id = b.dataset.gf; if (S.money < g[1]) { toast(tr('Не хватает денег', 'Not enough money')); return; } S.money -= g[1]; H.gift[id] = S.day; relAdd(id, Math.round(g[1] / 2) + 3); updTop(); SFX.ding(); HM_T.rel(el, H); });
  },
  season(el, H) {
    const s = SEA(), lv = Math.floor(s.xp / TIER_XP), left = SEASON_LEN - ((S.day - 1) % SEASON_LEN);
    const rew = r => r[0] === 'cash' ? '💵 ' + money(r[1]) : r[0] === 'col' ? '🧺 ' + tr('находка', 'collectible') : r[0] === 'furn' ? '🪑 ' + tr('мебель', 'furniture') : '🏷 ' + tr('титул', 'title');
    el.innerHTML = `<p class="dim">${tr('Бесплатный сезонный пропуск. Опыт за каждый ремонт, новый сезон каждые 28 дней.', 'A free season pass. XP for every repair, a new season every 28 days.')} <b>${tr('Сезон', 'Season')} ${s.n}</b> · ${tr('осталось дней: ', 'days left: ')}${left} · ${s.xp}/${TIERS * TIER_XP} XP</p><div class="calb" style="margin:8px 0"><i style="width:${s.xp / (TIERS * TIER_XP) * 100}%;background:#e8743b"></i></div>
      <div class="sea">${Array.from({ length: TIERS }, (_, i) => `<button class="seac ${s.got.includes(i) ? 'got' : i < lv ? 'rdy' : ''}" data-tier="${i}" ${s.got.includes(i) || i >= lv ? 'disabled' : ''}><small>${i + 1}</small><span>${rew(SEASON_REW(i))}</span></button>`).join('')}</div>`;
    el.querySelectorAll('[data-tier]').forEach(b => b.onclick = () => { claimTier(+b.dataset.tier); HM_T.season(el, H); });
  },
  music(el, H) {
    const set = S.set, pls = set.pls || (set.pls = {}), list = Radio.list || [];
    el.innerHTML = `<div class="crow"><b>🌗 ${tr('Музыка по времени суток', 'Music by time of day')}</b><span>${tr('Утром бодрое, днём спокойное, вечером и ночью тихое', 'Upbeat in the morning, calm in the day, quiet in the evening and night')}</span><button class="btn sm ${set.tod ? 'pri' : ''}" id="muTod">${set.tod ? tr('Вкл', 'On') : tr('Выкл', 'Off')}</button></div>
      <h3>${tr('Плейлисты', 'Playlists')}</h3>${Object.keys(pls).map(n => `<div class="crow ${set.pl === n ? 'me' : ''}"><b>🎶 ${esc(n)}</b><span>${pls[n].length} ${tr('треков', 'tracks')}</span><button class="btn sm ${set.pl === n ? 'pri' : ''}" data-plu="${esc(n)}">${set.pl === n ? tr('Играет', 'Active') : tr('Включить', 'Use')}</button><button class="btn sm" data-pld="${esc(n)}">🗑</button></div>`).join('')}
      ${set.pl ? `<button class="btn sm" id="muAll">${tr('Играть все треки', 'Play all tracks')}</button>` : ''}
      <div class="chF"><input id="muN" maxlength="20" placeholder="${tr('Название нового плейлиста', 'New playlist name')}"></div><div class="mul">${list.map(t => `<label><input type="checkbox" value="${esc(t.id)}"> ${esc(t.t)} <small class="dim">${esc(t.a || '')}</small></label>`).join('')}</div><button class="btn pri" id="muMk">${tr('Создать плейлист', 'Create playlist')}</button>`;
    $('#muN').onkeydown = e => e.stopPropagation();
    $('#muTod').onclick = () => { set.tod = !set.tod; save(); HM_T.music(el, H); };
    $('#muMk').onclick = () => { const n = $('#muN').value.trim(), ids = [...el.querySelectorAll('.mul input:checked')].map(i => i.value); if (!n || !ids.length) { toast(tr('Название и хотя бы один трек', 'A name and at least one track')); return; } pls[n] = ids; set.pl = n; Radio.rebuild(); save(); HM_T.music(el, H); };
    el.querySelectorAll('[data-plu]').forEach(b => b.onclick = () => { set.pl = b.dataset.plu; Radio.rebuild(); Radio.idx = 0; save(); HM_T.music(el, H); });
    el.querySelectorAll('[data-pld]').forEach(b => b.onclick = () => { delete pls[b.dataset.pld]; if (set.pl === b.dataset.pld) set.pl = null; Radio.rebuild(); save(); HM_T.music(el, H); });
    const a = $('#muAll'); if (a) a.onclick = () => { set.pl = null; Radio.rebuild(); save(); HM_T.music(el, H); };
  },
};
// playlists & time-of-day music hook into the radio
const _rebuildR = Radio.rebuild; Radio.rebuild = function () { _rebuildR.apply(this, arguments); const s = typeof S !== 'undefined' && S && S.set; if (s && s.pl && s.pls && s.pls[s.pl]) { const f = this.list.filter(t => s.pls[s.pl].includes(t.id)); if (f.length) this.list = f; } if (this.idx >= this.list.length) this.idx = 0; };
const TOD = () => { const h = new Date().getHours(); return h >= 6 && h < 11 ? ['b1', 'b4'] : h >= 11 && h < 17 ? ['b2', 'b1'] : h >= 17 && h < 22 ? ['b5', 'b2'] : ['b3', 'b5']; };
const _nextR = Radio.next; Radio.next = function () { if (S.set.tod && !S.set.pl) { const ids = TOD(), c = this.list.map((t, i) => ids.includes(t.id) ? i : -1).filter(i => i >= 0 && i !== this.idx); if (c.length) { this.idx = pick(c); this.el.dataset.id = ''; return this.play(); } } return _nextR.apply(this, arguments); };
addEventListener('keydown', e => { if (UI.screen !== 'game' || UI.modal || (e.target && e.target.tagName === 'INPUT')) return; if ('nNтТ'.includes(e.key)) openHome(); });
setInterval(() => { const j = document.getElementById('bJournal'); if (j && !document.getElementById('bHome')) { j.insertAdjacentHTML('beforebegin', '<button class="tb" id="bHome" title="After work (N)" style="font-size:19px">🛋</button>'); document.getElementById('bHome').onclick = () => openHome(); } }, 1000);
