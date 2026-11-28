// ===== v6.3 CITY & ECONOMY: map, house calls, junkyard, competitors, ads, taxes, TV news, events, karma =====
ACH.push(['housecall', 'На выезде', 'House call', 'Выполни выезд к клиенту', 'Complete a house call'],
  ['junk', 'Сокровища свалки', 'Junk treasure', 'Найди устройство на свалке', 'Find a device at the junkyard'],
  ['ads', 'Сарафанное радио', 'Word of mouth', 'Запусти рекламу', 'Run an ad'],
  ['taxes', 'Честный бизнес', 'Honest business', 'Заплати налоги', 'Pay your taxes'],
  ['rival', 'Лучший в городе', 'Best in town', 'Обгони всех конкурентов по рейтингу', 'Beat every rival in rating'],
  ['saint', 'Добрый мастер', 'Kind master', 'Набери 15 кармы', 'Reach 15 karma']);
const CITY0 = () => ({ ads: [], e0: S.earned || 0, rivals: [{ n: ['ФиксМастер Олега', "Oleg's FixMaster"], r: 4.2, p: 1.1 }, { n: ['Сервис «Молния»', 'Lightning Service'], r: 3.8, p: .9 }, { n: ['Ремонт у Ашота', "Ashot's Repairs"], r: 4.5, p: 1 }], calls: [], junk: 0, news: [], fx: null });
const CITY = () => S.city || (S.city = CITY0());
const ADS = [
  { id: 'fly', ic: '📄', price: 40, days: 3, add: 1, ru: 'Листовки у метро', en: 'Flyers at the metro' },
  { id: 'radio', ic: '📻', price: 120, days: 3, add: 2, ru: 'Ролик на радио', en: 'Radio spot' },
  { id: 'blog', ic: '🎥', price: 300, days: 2, add: 2, star: 1, ru: 'Обзор у блогера', en: 'Blogger review' },
  { id: 'map', ic: '📍', price: 60, days: 7, add: 0, rate: 1, ru: 'Карточка на картах', en: 'Map listing' },
];
const NEWS_FX = [
  { id: 'rain', ru: 'Ливни на всю неделю: синоптики советуют прятать телефоны', en: 'Heavy rain all week: forecasters say hide your phones', f: 'corrosion' },
  { id: 'heat', ru: 'Аномальная жара: аккумуляторы вздуваются', en: 'Heat wave: batteries are swelling', f: 'bat_swollen' },
  { id: 'ice', ru: 'Гололёд! Травмпункты и сервисы переполнены', en: 'Black ice! Clinics and repair shops are full', f: 'screen_crack' },
  { id: 'sale', ru: 'Распродажа на складе запчастей: детали дешевле на 20%', en: 'Parts warehouse sale: parts 20% cheaper' },
  { id: 'fest', ru: 'В городе фестиваль: людей на улицах вдвое больше', en: 'City festival: twice as many people downtown' },
  { id: 'release', ru: 'Вышел новый флагман: все несут старые телефоны готовить к продаже', en: 'A new flagship is out: everyone wants their old phone fixed up to sell', pay: 1.15 },
  { id: 'fair', ru: 'Ярмарка электроники: на барахолке скидки', en: 'Electronics fair: flea market discounts' },
];
const NEWS_FLUFF = [['Кот мэра спас голубя', "Mayor's cat saves a pigeon"], ['Учёные: смартфон лучше держать двумя руками', 'Scientists: hold your phone with both hands'], ['Местная бабушка освоила стикеры', 'Local granny mastered stickers'], ['Курс доллара не изменился, все удивлены', 'Exchange rate unchanged, everyone surprised'], ['В парке открыли зону без Wi-Fi. Очередей нет', 'Park opens a Wi-Fi free zone. No queues'], ['Самокаты научились парковаться сами', 'Scooters learned to park themselves'], ['Школьник собрал робота из трёх калькуляторов', 'A kid built a robot from three calculators'], ['Найден телефон, пролежавший в озере 2 года. Работает', 'Phone found after 2 years in a lake. It works']];

const _newDayC = newDay;
newDay = function () {
  _newDayC.apply(this, arguments);
  const C = CITY(), notes = [];
  // taxes every 7 days
  if (S.day > 1 && S.day % 7 === 1) { const base = Math.max(0, (S.earned || 0) - C.e0), tax = Math.round(base * .1); C.e0 = S.earned || 0; if (tax > 0) { S.money -= tax; C.lastTax = tax; notes.push(tr('Налоговая списала 10% за неделю: ', 'The tax office took 10% for the week: ') + money(tax)); unlock('taxes'); } }
  // news & effect
  C.fx = R() < .7 ? pick(NEWS_FX).id : null; const fx = NEWS_FX.find(n => n.id === C.fx);
  C.news = [...(fx ? [L(fx)] : []), ...[...NEWS_FLUFF].sort(() => R() - .5).slice(0, 2).map(x => tr(x[0], x[1]))];
  if (C.fx === 'fest') S.queue.push(genJob());
  if (C.fx === 'fair' && S.flea) S.flea.forEach(o => o.price = Math.round(o.price * .7));
  // ads
  for (const a of C.ads) { const d = ADS.find(x => x.id === a.id); for (let i = 0; i < d.add; i++) S.queue.push(genJob()); a.days--; }
  C.ads = C.ads.filter(a => a.days > 0);
  // karma
  const k = S.karma || 0;
  if (k <= -5 && S.queue.length > 2) { S.queue.pop(); notes.push(tr('Про мастерскую ходят плохие слухи — клиентов меньше.', 'Bad rumours about the workshop: fewer customers.')); }
  if (k >= 10) S.queue.push(genJob());
  if (k >= 15) unlock('saint');
  // rivals
  const st = S.stats.stars.slice(-20), my = st.length ? st.reduce((a, b) => a + b, 0) / st.length : 4;
  C.rivals.forEach(r => r.r = clamp(r.r + (R() - .5) * .3, 3, 4.95));
  const best = C.rivals.reduce((a, b) => a.r > b.r ? a : b);
  if (my + (C.ads.some(a => a.id === 'map') ? .3 : 0) < best.r - .2 && S.queue.length > 2 && R() < .5) { S.queue.pop(); notes.push(tr('Один клиент ушёл к конкуренту: ', 'A customer went to a rival: ') + tr(...best.n)); }
  if (st.length >= 5 && C.rivals.every(r => my > r.r)) unlock('rival');
  // house calls
  C.calls = S.level >= 2 ? Array.from({ length: 1 + (R() < .4 ? 1 : 0) }, () => { let j = genJob(); for (let t = 0; t < 6 && (j.story || j.warranty || j.lock); t++) j = genJob(); j.house = true; j.price = Math.round(j.price * 1.6); j.addr = pick(['ул. Ленина, 5', 'пр. Мира, 12', 'ул. Садовая, 3', 'пер. Тихий, 8', 'ул. Речная, 21']); return j; }) : [];
  C.notes = notes;
};
const _genJobC = genJob;
genJob = function () {
  const j = _genJobC.apply(this, arguments), fx = S.city && NEWS_FX.find(n => n.id === S.city.fx);
  if (fx && fx.f && !j.warranty && !j.lock && R() < .35 && faultsFor(MODEL(j.model)).includes(fx.f) && !j.faults.includes(fx.f)) { j.faults.push(fx.f); j.price += FAULTS[fx.f].labor; j.says = j.says || {}; j.says[fx.f] = pick(FAULTS[fx.f].say); }
  if (fx && fx.pay) j.price = Math.round(j.price * fx.pay);
  return j;
};
const _partPriceC = partPrice;
partPrice = function () { const p = _partPriceC.apply(this, arguments); return S.city && S.city.fx === 'sale' ? Math.round(p * .8) : p; };
const _dayIntroC = dayIntro;
dayIntro = function () {
  _dayIntroC.apply(this, arguments); const C = CITY();
  if (C.news && C.news[0]) setTimeout(() => toast('📺 ' + C.news[0]), 2800);
  (C.notes || []).forEach((n, i) => setTimeout(() => toast(n), 5600 + i * 2800)); C.notes = [];
};
const _onRetH = onJobReturn;
onJobReturn = function (c, ph, res) {
  _onRetH.apply(this, arguments);
  if (c.house) { res.notes.push(tr('Выезд: −$10 на такси, но клиент доволен сервисом', 'House call: −$10 for the taxi, but the customer loved the service')); res.extra = (res.extra || 0) - 10; if (res.stars >= 4) unlock('housecall'); }
  if (res.stars >= 5 && R() < .25) S.karma = (S.karma || 0) + 1;
};
const _tExtrasC = ticketExtras;
ticketExtras = function (c) { let h = _tExtrasC(c); if (c.house) h = `<div class="chip offer">🚗 ${tr('Выезд', 'House call')} · ${esc(c.addr || '')}</div>` + h; return h; };

// ---- city map modal (key M) ----
const SPOTS = [
  { id: 'home', ic: '🔧', x: 300, y: 165, ru: 'Твоя мастерская', en: 'Your workshop' },
  { id: 'calls', ic: '🏠', x: 120, y: 80, ru: 'Выезды', en: 'House calls' },
  { id: 'junk', ic: '🗑', x: 520, y: 245, ru: 'Свалка', en: 'Junkyard' },
  { id: 'rivals', ic: '🏪', x: 470, y: 70, ru: 'Конкуренты', en: 'Rivals' },
  { id: 'ads', ic: '📣', x: 130, y: 240, ru: 'Реклама', en: 'Advertising' },
  { id: 'tv', ic: '📺', x: 330, y: 50, ru: 'Телецентр', en: 'TV center' },
  { id: 'tax', ic: '🏛', x: 560, y: 150, ru: 'Налоговая', en: 'Tax office' },
];
function cityMapSvg(sel) {
  const roads = '<path d="M0 165H640M300 0V330M0 60Q200 110 640 40M90 330Q160 200 300 165T640 280" stroke="#cdbb9a" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M0 165H640M300 0V330" stroke="#fff6" stroke-width="2" stroke-dasharray="10 10" fill="none"/>';
  const blocks = [[20, 90, 90, 50], [190, 190, 80, 110], [340, 190, 110, 40], [400, 90, 60, 50], [30, 190, 60, 30], [480, 180, 60, 40], [200, 20, 70, 30], [560, 60, 60, 60]].map(b => `<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="8" fill="#e3d6bd"/>`).join('');
  const park = '<ellipse cx="420" cy="275" rx="60" ry="30" fill="#b9d8a4"/><circle cx="400" cy="270" r="9" fill="#8fbf7a"/><circle cx="440" cy="280" r="11" fill="#8fbf7a"/><path d="M560 300q40-30 80-10v40h-80z" fill="#9cc7e0"/>';
  return `<svg viewBox="0 0 640 330" class="cmap"><rect width="640" height="330" rx="16" fill="#efe4cf"/>${park}${blocks}${roads}${SPOTS.map(s => `<g class="cspot ${s.id === sel ? 'on' : ''}" data-sp="${s.id}" transform="translate(${s.x} ${s.y})"><circle r="24" fill="${s.id === 'home' ? '#e8743b' : '#fff'}" stroke="#3a2a22" stroke-width="3"/><text y="8" text-anchor="middle" font-size="22">${s.ic}</text><text y="42" text-anchor="middle" font-size="12" font-weight="800" fill="#3a2a22">${esc(L(s))}</text>${s.id === 'calls' && CITY().calls.length ? `<circle cx="18" cy="-18" r="9" fill="#e5533d"/><text x="18" y="-14" text-anchor="middle" font-size="11" fill="#fff" font-weight="900">${CITY().calls.length}</text>` : ''}</g>`).join('')}</svg>`;
}
function openCity(sel) {
  const C = CITY(); sel = sel || 'home';
  modal(`<h2>🏙 ${tr('Город', 'City')} <small>${money(S.money)} · ${tr('карма', 'karma')} ${S.karma || 0}</small></h2>${cityMapSvg(sel)}<div id="cityP" class="cityP"></div>`, () => {
    document.querySelectorAll('[data-sp]').forEach(g => g.onclick = () => openCity(g.dataset.sp));
    const el = $('#cityP'), f = CITY_P[sel]; f(el, C);
  });
}
const CITY_P = {
  home: (el, C) => { const st = S.stats.stars.slice(-20), my = st.length ? (st.reduce((a, b) => a + b, 0) / st.length).toFixed(1) : '—', k = S.karma || 0; el.innerHTML = `<h3>${tr('Твоя мастерская', 'Your workshop')}</h3><p>★ ${my} · ${tr('карма', 'karma')} <b>${k}</b> — ${k >= 10 ? tr('тебя обожают, клиентов больше', 'people love you, more customers') : k <= -5 ? tr('ходят слухи, клиентов меньше', 'rumours spread, fewer customers') : tr('нормальная репутация', 'normal reputation')}. ${tr('Слава', 'Fame')}: ${S.fame || 0}</p><p class="dim">${tr('Щёлкай по точкам на карте. Клавиша M — открыть город.', 'Click the map pins. Key M opens the city.')}</p>`; },
  calls: (el, C) => {
    if (S.level < 2) { el.innerHTML = `<p class="dim">${tr('Выезды открываются на 2 уровне.', 'House calls open at level 2.')}</p>`; return; }
    el.innerHTML = `<h3>🏠 ${tr('Заявки на выезд', 'House call requests')}</h3>` + (C.calls.length ? C.calls.map((j, i) => `<div class="crow"><b>${esc(CHAR(j.ch).ru && L(CHAR(j.ch)) || '')}</b><span>${esc(MODEL(j.model).name)} · ${esc(j.addr)} · ${j.faults.map(f => L(FAULTS[f].sym)).join(', ')}</span><b>${money(j.price)}</b><button class="btn pri" data-hc="${i}">${tr('Взять', 'Take')}</button></div>`).join('') : `<p class="dim">${tr('Сегодня заявок больше нет', 'No more requests today')}</p>`) + `<p class="dim">${tr('Выезд платит в 1.6 раза больше, такси −$10. Клиент встанет первым в очередь.', 'House calls pay 1.6×, taxi −$10. The customer goes first in the queue.')}</p>`;
    el.querySelectorAll('[data-hc]').forEach(b => b.onclick = () => { const j = C.calls.splice(+b.dataset.hc, 1)[0]; S.queue.unshift(j); SFX.ding(); toast(tr('Выезд принят: клиент в очереди', 'House call accepted: the customer is in the queue')); save(); refreshPanel(); openCity('calls'); });
  },
  junk: (el, C) => {
    const done = C.junk === S.day;
    el.innerHTML = `<h3>🗑 ${tr('Свалка', 'Junkyard')}</h3><p>${tr('Вход $15, раз в день. Выбери кучу — там может быть сломанное устройство, детали на продажу или ничего.', 'Entry $15, once a day. Pick a pile: a broken device, parts to sell, or nothing.')}</p><div class="piles">${[0, 1, 2, 3, 4, 5].map(i => `<button class="pile" data-pl="${i}" ${done ? 'disabled' : ''}>${['🗑', '📦', '🧺', '🛢', '🗃', '🪣'][i]}</button>`).join('')}</div><p id="jkT" class="dim">${done ? tr('Сегодня ты уже копался. Приходи завтра.', 'You already dug today. Come back tomorrow.') : ''}</p>`;
    el.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => {
      if (S.money < 15) { toast(tr('Не хватает денег', 'Not enough money')); return; }
      S.money -= 15; C.junk = S.day; updTop(); el.querySelectorAll('.pile').forEach(x => x.disabled = true); b.classList.add('on');
      const r = R(), T = $('#jkT');
      if (r < .4) { const m = pick(unlockedModels()), fs = faultsFor(m).sort(() => R() - .5).slice(0, 2 + Math.floor(R() * 2)); const ph = makePhone(m.id, fs, { owner: 'me', grime: 6 }); ph.bought = 15; S.phones.push(ph); unlock('junk'); T.innerHTML = `<b class="good">${tr('Находка: ', 'Found: ')}${esc(m.name)}!</b> ${tr('Он на полке. Почини и продай.', 'It is on your shelf. Fix and sell it.')}`; SFX.ding(); }
      else if (r < .8) { const v = 10 + Math.floor(R() * 40); S.money += v; T.innerHTML = `<b class="good">${tr('Детали на продажу: ', 'Parts to sell: ')}+${money(v)}</b>`; SFX.cash(); }
      else { T.textContent = tr('Только ржавые гвозди и банановая кожура.', 'Only rusty nails and a banana peel.'); SFX.nope(); }
      updTop(); save();
    });
  },
  rivals: (el, C) => {
    const st = S.stats.stars.slice(-20), my = st.length ? st.reduce((a, b) => a + b, 0) / st.length : 0;
    const rows = [...C.rivals.map(r => ({ n: tr(...r.n), r: r.r, p: r.p })), { n: tr('Ты', 'You'), r: my, me: 1 }].sort((a, b) => b.r - a.r);
    el.innerHTML = `<h3>🏪 ${tr('Рейтинг сервисов города', 'City repair shop rating')}</h3>${rows.map((r, i) => `<div class="crow ${r.me ? 'me' : ''}"><b>${i + 1}.</b><span>${esc(r.n)}</span><b>★ ${r.r ? r.r.toFixed(2) : '—'}</b><span class="dim">${r.me ? '' : tr('цены ', 'prices ') + (r.p > 1 ? tr('выше', 'higher') : r.p < 1 ? tr('ниже', 'lower') : tr('как у тебя', 'like yours'))}</span></div>`).join('')}<p class="dim">${tr('Если твой рейтинг ниже лучшего конкурента, клиенты иногда уходят к нему. Карточка на картах даёт +0.3.', 'If your rating is below the best rival, customers sometimes leave. A map listing gives +0.3.')}</p>`;
  },
  ads: (el, C) => {
    el.innerHTML = `<h3>📣 ${tr('Реклама', 'Advertising')}</h3>${ADS.map(a => { const on = C.ads.find(x => x.id === a.id); return `<div class="crow"><b>${a.ic} ${esc(L(a))}</b><span>${a.add ? '+' + a.add + tr(' клиент(а) в день', ' customer(s) a day') : tr('+0.3 к рейтингу против конкурентов', '+0.3 rating vs rivals')} · ${a.days} ${tr('дн.', 'days')}</span>${on ? `<span class="good">${tr('идёт, ещё ', 'running, ')}${on.days} ${tr('дн.', 'd')}</span>` : `<button class="btn" data-ad="${a.id}">${money(a.price)}</button>`}</div>`; }).join('')}`;
    el.querySelectorAll('[data-ad]').forEach(b => b.onclick = () => { const a = ADS.find(x => x.id === b.dataset.ad); if (S.money < a.price) { toast(tr('Не хватает денег', 'Not enough money')); return; } S.money -= a.price; C.ads.push({ id: a.id, days: a.days }); if (a.star) S.fame = (S.fame || 0) + 1; for (let i = 0; i < a.add; i++) S.queue.push(genJob()); unlock('ads'); updTop(); SFX.cash(); save(); refreshPanel(); openCity('ads'); });
  },
  tv: (el, C) => { el.innerHTML = `<h3>📺 ${tr('Утренние новости', 'Morning news')} · ${tr('день', 'day')} ${S.day}</h3><div class="tvbox">${(C.news.length ? C.news : [tr('Новостей пока нет — начни новый день', 'No news yet: start a new day')]).map((n, i) => `<p>${i === 0 && C.fx ? '🔴 ' : '• '}${esc(n)}</p>`).join('')}</div><p class="dim">${tr('Важные новости влияют на день: больше залитых или разбитых телефонов, скидки на детали, толпы клиентов.', 'Big news affects the day: more water damage or cracks, parts discounts, crowds of customers.')}</p>`; },
  tax: (el, C) => { const base = Math.max(0, (S.earned || 0) - C.e0); const left = 7 - ((S.day - 1) % 7); el.innerHTML = `<h3>🏛 ${tr('Налоговая', 'Tax office')}</h3><p>${tr('Налог 10% с заработка за неделю, списывается автоматически.', '10% tax on weekly earnings, taken automatically.')}</p><p>${tr('Заработано за неделю: ', 'Earned this week: ')}<b>${money(base)}</b> → ${tr('налог', 'tax')} <b>${money(Math.round(base * .1))}</b> ${tr('через', 'in')} ${left} ${tr('дн.', 'd')}</p>${C.lastTax ? `<p class="dim">${tr('Прошлый налог: ', 'Last tax: ')}${money(C.lastTax)}</p>` : ''}`; },
};
addEventListener('keydown', e => { if (UI.screen !== 'game' || UI.modal || (e.target && e.target.tagName === 'INPUT')) return; if ('mMьЬ'.includes(e.key)) openCity(); });
setInterval(() => { const j = document.getElementById('bJournal'); if (j && !document.getElementById('bCity')) { j.insertAdjacentHTML('beforebegin', '<button class="tb" id="bCity" title="City (M)" style="font-size:20px">🏙</button>'); document.getElementById('bCity').onclick = () => { if (UI.screen === 'game' && !UI.modal) openCity(); }; } }, 800);
