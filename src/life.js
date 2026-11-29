// ===== v7.6 LIFE & ECONOMY: customers' pets that get in the way, stock market, inflation, wholesale card, insurance, bankruptcy, certificates, collections, prestige =====
ACH.push(['petcalm', 'Друг животных', 'Animal friend', 'Угости питомца клиента', 'Give a treat to a customer\'s pet'], ['investor', 'Инвестор', 'Investor', 'Заработай $500 на бирже', 'Earn $500 on the stock market'],
  ['insured', 'Застрахован', 'Insured', 'Страховка покрыла убыток', 'Insurance covered a loss'], ['phoenix', 'Феникс', 'Phoenix', 'Переживи банкротство', 'Survive bankruptcy'],
  ['cert', 'Сертифицирован', 'Certified', 'Получи сертификат мастера', 'Earn a master certificate'], ['collector', 'Коллекционер', 'Collector', 'Собери целую коллекцию', 'Complete a collection'], ['prestige', 'Престиж', 'Prestige', 'Начни путь заново с престижем', 'Restart with prestige']);
const LF = () => S.life || (S.life = { stk: null, bulk: 0, ins: 0, insPaid: 0, fam: {}, cert: {}, col: {}, prest: 0, profit: 0, warn: 0 });
// ---- pets ----
const PETS = [['dog', '🐕', 'собака', 'dog'], ['cat', '🐈', 'кошка', 'cat'], ['parrot', '🦜', 'попугай', 'parrot'], ['hamster', '🐹', 'хомяк', 'hamster'], ['puppy', '🐶', 'щенок', 'puppy']];
const PET_MISCHIEF = {
  dog: [['tool', 'Собака ткнулась носом в руку, инструмент упал!', 'The dog nudged your hand and you dropped the tool!'], ['dirt', 'Собака положила мокрый нос прямо на телефон…', 'The dog put its wet nose right on the phone…']],
  puppy: [['tool', 'Щенок схватил отвёртку и убежал, пришлось отнимать!', 'The puppy grabbed the screwdriver and ran off!'], ['dirt', 'Щенок обслюнявил корпус.', 'The puppy drooled on the case.']],
  cat: [['dirt', 'Кошка прошлась по телефону лапами.', 'The cat walked across the phone.'], ['spin', 'Кошка прыгнула на стол, винт сорвался!', 'The cat jumped on the desk and the screw slipped!']],
  parrot: [['spin', 'Попугай заорал «РРРЕМОНТ!», ты вздрогнул(а).', 'The parrot screamed "RRREPAIR!" and you flinched.'], ['tool', 'Попугай утащил инструмент на люстру!', 'The parrot carried your tool up to the lamp!']],
  hamster: [['spin', 'Хомяк сбежал из клетки, пришлось ловить!', 'The hamster escaped its cage and you had to catch it!'], ['dirt', 'Хомяк насорил опилками на телефон.', 'The hamster scattered sawdust on the phone.']],
};
const PETF = id => PETS.find(p => p[0] === id);
let petT = 0;
setInterval(() => {
  if (typeof S === 'undefined' || UI.screen !== 'game') return; const c = S.counter, pc = document.getElementById('pcard'); if (!pc) return;
  let pe = document.getElementById('petB'); const p = c && c.pet && PETF(c.pet);
  if (!p) { if (pe) pe.remove(); return; }
  if (!pe) { pc.insertAdjacentHTML('beforeend', '<div id="petB"></div>'); pe = document.getElementById('petB'); }
  pe.textContent = p[1]; pe.classList.toggle('calm', !!c.petCalm);
  if (!c.accepted || c.petCalm || UI.modal || !PH()) return;
  petT += 1; if (petT < 22 + (c.petN || 0) * 6 || R() > .4) return; petT = 0; c.petN = (c.petN || 0) + 1;
  const m = pick(PET_MISCHIEF[p[0]]), ph = PH(); pe.classList.add('bad'); setTimeout(() => pe.classList.remove('bad'), 900);
  if (m[0] === 'tool') { try { setTool('hand'); } catch (e) {} }
  else if (m[0] === 'spin') UI.spin = null;
  else if (ph && ph.shell) ph.shell.back.push({ t: 'grime', x: .2 + R() * .6, y: .2 + R() * .6, r: 14 + R() * 12, hp: 1 });
  tone(m[0] === 'spin' ? 900 : 260, .12, 'square', .04); toast(p[1] + ' ' + tr(m[1], m[2]) + ' ' + tr('(угости питомца, чтобы успокоить)', '(give the pet a treat to calm it)'));
}, 1000);
// ---- job generation: pets, inflation, prestige, certificates ----
const infl = () => 1 + Math.min(.3, Math.max(0, (S.day || 1) - 1) * .003);
const _genJobL = genJob;
genJob = function (forceChar) {
  const j = _genJobL.apply(this, arguments), L0 = LF(), ch = CHAR(j.ch);
  if (!j.tut && !j.story && !ch.story && R() < .1) j.pet = pick(PETS)[0];
  const fam = (MODEL(j.model) || {}).fam;
  if (j.price) j.price = Math.round(j.price * infl() * (1 + .1 * (L0.prest || 0)) * (L0.cert[fam] ? 1.05 : 1));
  return j;
};
const _partPriceL = partPrice; partPrice = function () { const L0 = LF(); return Math.round(_partPriceL.apply(this, arguments) * infl() * (L0.bulk >= S.day ? .85 : 1)); };
const _tExtrasL = ticketExtras;
ticketExtras = function (c) {
  let h = _tExtrasL(c); const p = c.pet && PETF(c.pet); if (!p) return h;
  h += `<div class="chip">${p[1]} ${tr('С питомцем: ', 'Brought a pet: ')}${tr(p[2], p[3])}${c.petCalm ? ' · ' + tr('спокоен', 'calm') : ''}</div>`;
  if (!c.petCalm) h += `<div class="talk"><button class="btn sm" id="tPet">🦴 ${tr('Угостить питомца', 'Give the pet a treat')} $2</button></div>`;
  return h;
};
const _bindTEL = bindTicketExtras;
bindTicketExtras = function () { _bindTEL.apply(this, arguments); const b = $('#tPet'); if (b) b.onclick = () => { const c = S.counter; if (!c || S.money < 2) return; S.money -= 2; c.petCalm = 1; c.mood = (c.mood || 0) + 1; updTop(); unlock('petcalm'); tone(700, .08, 'sine', .05); toast(tr('Питомец доволен и задремал 💤', 'The pet is happy and dozes off 💤')); save(); refreshPanel(); }; };
// ---- collections ----
const COLS = [
  { id: 'coin', ic: '🪙', n: ['Монеты', 'Coins'], it: [['1 копейка 1961', '1 kopeck 1961'], ['Жетон метро', 'Metro token'], ['Евроцент', 'Euro cent'], ['Монета-сувенир', 'Souvenir coin'], ['Пятак с дыркой', 'Holed coin'], ['Золотая монетка?!', 'A gold coin?!']] },
  { id: 'sim', ic: '📶', n: ['Старые SIM-карты', 'Old SIM cards'], it: [['Полноразмерная SIM', 'Full-size SIM'], ['SIM без оператора', 'Unbranded SIM'], ['Мини-SIM', 'Mini SIM'], ['Микро-SIM', 'Micro SIM'], ['Нано-SIM', 'Nano SIM'], ['Гостевая SIM 2003', 'Guest SIM 2003']] },
  { id: 'stk', ic: '🌈', n: ['Наклейки', 'Stickers'], it: [['Котик', 'Kitty'], ['Пицца', 'Pizza'], ['Ракета', 'Rocket'], ['Динозавр', 'Dinosaur'], ['Радуга', 'Rainbow'], ['Голографический дракон', 'Holo dragon']] },
  { id: 'note', ic: '📝', n: ['Записки', 'Notes'], it: [['«Купить хлеб»', '"Buy bread"'], ['Пароль от Wi-Fi', 'A Wi-Fi password'], ['Стих про любовь', 'A love poem'], ['Схема клада', 'A treasure map'], ['«Не открывать!»', '"Do not open!"'], ['Рецепт бабушкиных пирожков', 'Grandma\'s pie recipe']] },
];
function findCollectible(notes) {
  const L0 = LF(), set = pick(COLS), i = Math.floor(R() * 6), k = set.id + i; const nw = !L0.col[k]; L0.col[k] = (L0.col[k] || 0) + 1;
  notes.push(`${set.ic} ${tr('Внутри нашлось: ', 'Found inside: ')}${tr(...set.it[i])}${nw ? ' · ' + tr('новое в коллекции!', 'new for the collection!') : ''}`);
  if (nw && set.it.every((_, q) => L0.col[set.id + q])) { S.money += 200; unlock('collector'); notes.push(tr(`Коллекция «${set.n[0]}» собрана! +$200`, `Collection "${set.n[1]}" complete! +$200`)); }
}
const FAMN = { bk: ['Смартфоны со стеклянной спинкой', 'Glass-back phones'], fr: ['Раскладушки и складные', 'Flip & fold phones'], cl: ['Классика и гаджеты', 'Classics & gadgets'], lp: ['Ноутбуки', 'Laptops'], cn: ['Консоли', 'Consoles'] };
const _onRetL = onJobReturn;
onJobReturn = function (c, ph, res) {
  _onRetL.apply(this, arguments); const L0 = LF();
  if (c.pet && c.petCalm) { res.tip = (res.tip || 0) + 3; res.notes.push(tr('Питомец ушёл довольным, хозяин оставил +$3', 'The pet left happy, its owner tipped +$3')); }
  if (res.stars >= 4) { const f = ph.fam; L0.fam[f] = (L0.fam[f] || 0) + 1; if (L0.fam[f] >= 10 && !L0.cert[f] && FAMN[f]) { L0.cert[f] = S.day; unlock('cert'); res.notes.push('📜 ' + tr('Сертификат мастера: ', 'Master certificate: ') + tr(...FAMN[f]) + ' (+5%)'); } }
  if (R() < .14) findCollectible(res.notes);
};
// ---- stock market ----
const STOCKS = [['blk', 'Блинк Мобайл', 'Blink Mobile', 42], ['krp', 'Кирпич Телеком', 'Kirpich Telecom', 18], ['vnt', 'Винтик Групп', 'Vintik Group', 65], ['pxl', 'ПиксельСтрой', 'PixelBuild', 120], ['sld', 'Паяльник и Ко', 'Solder & Co', 30]];
function STK() { const L0 = LF(); if (!L0.stk) { L0.stk = { px: {}, own: {}, cost: {}, hist: {} }; for (const s of STOCKS) { L0.stk.px[s[0]] = s[3]; L0.stk.hist[s[0]] = [s[3]]; } } return L0.stk; }
function stockDay() {
  const k = STK(), fx = S.city && S.city.fx;
  for (const s of STOCKS) { let ch = (R() - .48) * .14; if (fx === 'sale' && s[0] === 'sld') ch -= .06; if (fx === 'fest') ch += .03; if (S.camp && S.camp.flags && S.camp.flags.zero && s[0] === 'blk' && S.camp.ch === 5) ch -= .25;
    k.px[s[0]] = Math.max(3, Math.round(k.px[s[0]] * (1 + ch) * 100) / 100); const h = k.hist[s[0]]; h.push(k.px[s[0]]); if (h.length > 20) h.shift(); }
}
const spark = h => { const mn = Math.min(...h), mx = Math.max(...h), w = 90, ht = 26; return `<svg width="${w}" height="${ht}"><polyline fill="none" stroke="${h[h.length - 1] >= h[0] ? '#2f9e5b' : '#d0453a'}" stroke-width="2" points="${h.map((v, i) => `${(i / Math.max(1, h.length - 1) * w).toFixed(1)},${(ht - 2 - (v - mn) / Math.max(.01, mx - mn) * (ht - 4)).toFixed(1)}`).join(' ')}"/></svg>`; };
// ---- daily: stocks, insurance, bankruptcy ----
const _newDayL = newDay;
newDay = function () {
  const m0 = S.money, raids0 = S.camp && S.camp.flags ? S.camp.flags.raids || 0 : 0;
  _newDayL.apply(this, arguments); const L0 = LF(); stockDay(); L0.note = [];
  if (L0.ins) {
    if (S.day - L0.insPaid >= 7) { S.money -= 60; L0.insPaid = S.day; L0.note.push(tr('Страховка: взнос −$60 за неделю', 'Insurance: −$60 weekly premium')); }
    const raids1 = S.camp && S.camp.flags ? S.camp.flags.raids || 0 : 0;
    if (raids1 > raids0 && S.money < m0) { const back = Math.round((m0 - S.money) * .8); S.money += back; unlock('insured'); L0.note.push(tr(`Страховка вернула ${money(back)} штрафа`, `Insurance refunded ${money(back)} of the fine`)); }
  }
  if (S.money < 0) {
    if (L0.ins && !L0.insBail) { L0.insBail = S.day; L0.note.push(tr(`Страховка закрыла долг ${money(-S.money)}`, `Insurance covered a debt of ${money(-S.money)}`)); S.money = 0; unlock('insured'); }
    else if (S.money < -300) { const W = S.ws; if (W) { W.staff = []; W.branches = []; } const k = STK(); k.own = {}; S.money = 100; L0.bankrupt = (L0.bankrupt || 0) + 1; unlock('phoenix');
      L0.note.push(tr('💥 Банкротство! Работники уволены, филиалы и акции проданы. Начинаем с $100.', '💥 Bankruptcy! Staff let go, branches and shares sold. Starting again with $100.')); }
    else L0.note.push(tr('⚠️ Ты в минусе. Если долг превысит $300 — банкротство.', '⚠️ You are in debt. Over $300 of debt means bankruptcy.'));
  }
};
const _dayIntroL = dayIntro;
dayIntro = function () { _dayIntroL.apply(this, arguments); const L0 = LF(); (L0.note || []).forEach((t, i) => setTimeout(() => toast(t), 4500 + i * 2600)); L0.note = []; };
// ---- modal ----
function openLife(tab) {
  tab = tab || UI.lfTab || 'stock'; UI.lfTab = tab; const L0 = LF();
  const T = [['stock', '📈', tr('Биржа', 'Stocks')], ['money', '🛡', tr('Страховка и опт', 'Insurance & bulk')], ['col', '🧺', tr('Коллекции', 'Collections')], ['cert', '📜', tr('Сертификаты', 'Certificates')], ['prest', '⭐', tr('Престиж', 'Prestige')]];
  modal(`<h2>📈 ${tr('Дела и деньги', 'Business')} <small>${money(S.money)}</small></h2><div class="bnT">${T.map(t => `<button class="btn ${t[0] === tab ? 'pri' : ''}" data-lft="${t[0]}">${t[1]} ${t[2]}</button>`).join('')}</div><div class="bnB" id="lfB"></div>`, () => {
    document.querySelectorAll('[data-lft]').forEach(b => b.onclick = () => openLife(b.dataset.lft)); LF_T[tab]($('#lfB'), L0);
  });
}
const LF_T = {
  stock(el, L0) {
    const k = STK(), val = STOCKS.reduce((a, s) => a + (k.own[s[0]] || 0) * k.px[s[0]], 0);
    el.innerHTML = `<p class="dim">${tr('Цены меняются каждый день и зависят от новостей города. Покупай дёшево, продавай дорого.', 'Prices change daily and react to city news. Buy low, sell high.')} ${tr('Портфель', 'Portfolio')}: <b>${money(Math.round(val))}</b> · ${tr('прибыль', 'profit')}: <b class="${L0.profit >= 0 ? 'good' : 'bad'}">${money(Math.round(L0.profit))}</b></p>`
      + STOCKS.map(s => { const h = k.hist[s[0]], p = k.px[s[0]], d = h.length > 1 ? (p / h[h.length - 2] - 1) * 100 : 0; return `<div class="crow"><b>${esc(tr(s[1], s[2]))}</b>${spark(h)}<span>$${p.toFixed(2)} <small class="${d >= 0 ? 'good' : 'bad'}">${d >= 0 ? '▲' : '▼'}${Math.abs(d).toFixed(1)}%</small> · ${tr('у тебя', 'own')} ${k.own[s[0]] || 0}</span><button class="btn sm" data-sb="${s[0]}" data-n="1">+1</button><button class="btn sm" data-sb="${s[0]}" data-n="10">+10</button><button class="btn sm" data-ssl="${s[0]}" ${k.own[s[0]] ? '' : 'disabled'}>${tr('Продать всё', 'Sell all')}</button></div>`; }).join('');
    el.querySelectorAll('[data-sb]').forEach(b => b.onclick = () => { const id = b.dataset.sb, n = +b.dataset.n, cost = k.px[id] * n; if (S.money < cost) { toast(tr('Не хватает денег', 'Not enough money')); return; } S.money -= cost; k.own[id] = (k.own[id] || 0) + n; k.cost[id] = (k.cost[id] || 0) + cost; updTop(); SFX.cash(); save(); LF_T.stock(el, L0); });
    el.querySelectorAll('[data-ssl]').forEach(b => b.onclick = () => { const id = b.dataset.ssl, n = k.own[id] || 0, got = k.px[id] * n; S.money += got; L0.profit += got - (k.cost[id] || 0); k.own[id] = 0; k.cost[id] = 0; if (L0.profit >= 500) unlock('investor'); updTop(); SFX.cash(); save(); LF_T.stock(el, L0); });
  },
  money(el, L0) {
    el.innerHTML = `<div class="crow"><b>📊 ${tr('Инфляция', 'Inflation')}</b><span>${tr('Цены на ремонт и детали выросли на ', 'Repair and part prices are up by ')}${Math.round((infl() - 1) * 100)}% ${tr('с начала игры (максимум 30%)', 'since the start (max 30%)')}</span></div>
      <div class="crow"><b>🛡 ${tr('Страховка', 'Insurance')}</b><span>${tr('$60 в неделю. Возвращает 80% полицейских штрафов и один раз закрывает долг, спасая от банкротства.', '$60 a week. Refunds 80% of police fines and once covers your debt, saving you from bankruptcy.')}${L0.ins ? ' · <b class="good">' + tr('действует', 'active') + '</b>' : ''}</span><button class="btn sm ${L0.ins ? '' : 'pri'}" id="lfIns">${L0.ins ? tr('Отменить', 'Cancel') : tr('Оформить', 'Sign up')}</button></div>
      <div class="crow"><b>📦 ${tr('Оптовая карта', 'Wholesale card')}</b><span>${tr('$250: детали на 15% дешевле 7 дней.', '$250: parts 15% cheaper for 7 days.')}${L0.bulk >= S.day ? ' · <b class="good">' + tr('до дня ', 'until day ') + L0.bulk + '</b>' : ''}</span><button class="btn sm pri" id="lfBulk">${tr('Купить', 'Buy')}</button></div>
      <div class="crow"><b>💥 ${tr('Банкротство', 'Bankruptcy')}</b><span>${tr('Если долг на утро больше $300, ты теряешь работников, филиалы и акции. Пережито: ', 'If your debt exceeds $300 in the morning you lose staff, branches and shares. Survived: ')}${L0.bankrupt || 0}</span></div>`;
    $('#lfIns').onclick = () => { if (L0.ins) L0.ins = 0; else { if (S.money < 60) { toast(tr('Не хватает денег', 'Not enough money')); return; } S.money -= 60; L0.ins = 1; L0.insPaid = S.day; L0.insBail = 0; updTop(); SFX.cash(); } save(); LF_T.money(el, L0); };
    $('#lfBulk').onclick = () => { if (S.money < 250) { toast(tr('Не хватает денег', 'Not enough money')); return; } S.money -= 250; L0.bulk = Math.max(L0.bulk, S.day) + 7; updTop(); SFX.cash(); save(); LF_T.money(el, L0); };
  },
  col(el, L0) {
    el.innerHTML = `<p class="dim">${tr('Иногда внутри устройств находятся забытые вещи. Собери все 6 в наборе — получишь $200.', 'Sometimes you find forgotten things inside devices. Collect all 6 in a set for $200.')}</p>` + COLS.map(s => { const n = s.it.filter((_, i) => L0.col[s.id + i]).length; return `<h3>${s.ic} ${esc(tr(...s.n))} <small>${n}/6</small></h3><div class="colg">${s.it.map((t, i) => L0.col[s.id + i] ? `<div class="colc on"><b>${s.ic}</b><span>${esc(tr(...t))}</span>${L0.col[s.id + i] > 1 ? `<i>×${L0.col[s.id + i]}</i>` : ''}</div>` : `<div class="colc"><b>❓</b><span>???</span></div>`).join('')}</div>`; }).join('');
  },
  cert(el, L0) {
    el.innerHTML = `<p class="dim">${tr('10 ремонтов на 4–5 звёзд в одном семействе устройств дают сертификат: +5% к оплате таких заказов.', '10 repairs rated 4–5 stars in one device family earn a certificate: +5% pay on those orders.')}</p>` + Object.keys(FAMN).map(f => `<div class="crow ${L0.cert[f] ? 'me' : ''}"><b>${L0.cert[f] ? '📜' : '📄'} ${esc(tr(...FAMN[f]))}</b><div class="calb"><i style="width:${Math.min(100, (L0.fam[f] || 0) * 10)}%;background:#5dbb63"></i></div><span>${L0.cert[f] ? tr('получен в день ', 'earned on day ') + L0.cert[f] : (L0.fam[f] || 0) + '/10'}</span></div>`).join('');
  },
  prest(el, L0) {
    const max = XP_TABLE.length - 1, ok = S.level >= max;
    el.innerHTML = `<div class="stend"><div class="big">⭐${L0.prest ? '×' + L0.prest : ''}</div><p>${tr('Достиг последнего уровня? Начни путь заново: уровень и деньги сбрасываются, а мастерская, достижения, коллекции и сертификаты остаются. Каждая звезда престижа даёт +10% к оплате навсегда.', 'Reached the top level? Start over: level and money reset, while your workshop, achievements, collections and certificates stay. Each prestige star gives +10% pay forever.')}</p>
      <p><b>${tr('Сейчас', 'Now')}: +${(L0.prest || 0) * 10}%</b></p><button class="btn pri" id="lfPr" ${ok ? '' : 'disabled'}>⭐ ${ok ? tr('Получить звезду престижа', 'Claim a prestige star') : tr('Нужен уровень ', 'Needs level ') + max}</button></div>`;
    $('#lfPr').onclick = () => { if (S.level < max) return; L0.prest = (L0.prest || 0) + 1; S.level = 1; S.xp = 0; S.money = 500; unlock('prestige'); SFX.ach(); updTop(); save(); toast(tr('Новая звезда престижа! +10% к оплате', 'A new prestige star! +10% pay')); LF_T.prest(el, L0); };
  },
};
addEventListener('keydown', e => { if (UI.screen !== 'game' || UI.modal || (e.target && e.target.tagName === 'INPUT')) return; if ('lLдД'.includes(e.key)) openLife(); });
setInterval(() => { const j = document.getElementById('bJournal'); if (j && !document.getElementById('bLife')) { j.insertAdjacentHTML('beforebegin', '<button class="tb" id="bLife" title="Business (L)" style="font-size:19px">📈</button>'); document.getElementById('bLife').onclick = () => openLife(); } }, 1000);
