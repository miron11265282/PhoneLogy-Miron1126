// ===== EXTRA v5: splash, workshop name, day/night, weather, events, tasks, skills, auction, bank, helper, pets, journal, sandbox =====
Object.assign(UIC, {
  book: `<path d="M7 8h11a4 4 0 0 1 4 4v20a3 3 0 0 0-3-3H7zM33 8H22a4 4 0 0 0-4 4" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M33 8v21h-11" fill="none" stroke="currentColor" stroke-width="3"/>`,
  gavel: `<path d="M14 10l9 9M18 6l9 9M12 14l10-10 6 6-10 10zM20 18L8 30" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 34h14" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>`,
  full: `<path d="M8 15V8h7M25 8h7v7M32 25v7h-7M15 32H8v-7" stroke="currentColor" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
  star: `<path d="M20 6l4.2 8.6 9.4 1.4-6.8 6.6 1.6 9.4L20 27.6 11.6 32l1.6-9.4-6.8-6.6 9.4-1.4z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>`,
});

// ---------- splash ----------
function showSplash() {
  const d = document.createElement('div'); d.id = 'splash';
  d.innerHTML = `<div class="sp-in"><div class="sp-ico"><svg viewBox="0 0 120 120" width="150" height="150"><rect x="34" y="10" width="52" height="100" rx="12" fill="#2b2f36" stroke="#e8743b" stroke-width="5"/><rect x="41" y="20" width="38" height="70" rx="5" fill="#f5ead8"/><circle cx="60" cy="100" r="4" fill="#e8743b"/><g class="sp-scr"><circle cx="60" cy="55" r="13" fill="#c0c6cc"/><path d="M52 55h16M60 47v16" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/></g></svg></div>
    <div class="sp-by">Miron1126 ${tr('представляет', 'presents')}</div><h1>Phone<i>Logy</i></h1><div class="sp-sub">${tr('уютная мастерская', 'a cozy repair workshop')}</div>
    <div class="sp-go">${tr('Нажми, чтобы войти', 'Click to enter')}</div></div>`;
  document.body.appendChild(d);
  d.onclick = () => {
    Audio0.unlock(); try { tone(660, .25, 'sine', .15); tone(990, .35, 'sine', .12, 0, .12); } catch (e) {}
    if (S.set.fs !== false) goFull();
    d.classList.add('out'); setTimeout(() => d.remove(), 600);
  };
}
function goFull() { const el = document.documentElement; try { if (!document.fullscreenElement && el.requestFullscreen) el.requestFullscreen().catch(() => {}); } catch (e) {} }
function toggleFull() { try { if (document.fullscreenElement) document.exitFullscreen(); else goFull(); } catch (e) {} }

// ---------- workshop name ----------
const NAME_IDEAS = [['Мастерская Буси', "Busya's Workshop"], ['Винтик и Шпунтик', 'Nuts & Bolts'], ['Тёплый паяльник', 'Warm Iron'], ['Добрый винт', 'Kind Screw'], ['Кот и отвёртка', 'Cat & Screwdriver'], ['Ламповая починка', 'Lamp-lit Repairs'], ['Паяльник и платы', 'Solder & Boards'], ['Вторая жизнь', 'Second Life'], ['Уголок Мирона', "Miron's Corner"], ['Мастерская под лампой', 'Under the Lamp']];
function askWorkshopName(after) {
  const idea = pick(NAME_IDEAS);
  modal(`<h2>${svgUI('shelf', 26)} ${tr('Как назовёшь мастерскую?', 'Name your workshop')}</h2>
    <p class="dim">${tr('Название будет на вывеске, в отзывах и в общем рейтинге.', 'It goes on the sign, in reviews and on the leaderboard.')}</p>
    <div class="set"><input id="wsName" maxlength="24" placeholder="${esc(tr('например, ', 'e.g. ') + tr(idea[0], idea[1]))}" value="${esc(S.name || '')}" style="flex:1;font-size:18px;padding:10px 12px"><button class="btn sm" id="wsDice" title="${tr('Случайное', 'Random')}">🎲</button></div>
    <button class="btn pri" id="wsOk" style="width:100%;margin-top:14px">${tr('Открыть мастерскую', 'Open the workshop')}</button>`, () => {
    const inp = $('#wsName'); setTimeout(() => inp.focus(), 50);
    $('#wsDice').onclick = () => { const n = pick(NAME_IDEAS); inp.value = tr(n[0], n[1]); SFX.click(); };
    const ok = () => { S.name = (inp.value.trim() || tr(idea[0], idea[1])).slice(0, 24); save(); closeModal(); updTop(); if (after) after(); };
    $('#wsOk').onclick = ok; inp.onkeydown = e => { if (e.key === 'Enter') ok(); };
  });
}

// ---------- seasons & events ----------
function season() {
  const d = new Date(), m = d.getMonth() + 1, dd = d.getDate();
  if ((m === 12) || (m === 1 && dd <= 10)) return 'ny';
  if (m === 10 && dd >= 25 || m === 11 && dd <= 1) return 'hw';
  if (m === 2 && dd >= 10 && dd <= 15) return 'vd';
  if (m === 3 && dd >= 6 && dd <= 9) return 'mar8';
  return null;
}
const EVENTS = {
  ny: { ru: 'Новогодняя неделя: снег, ёлка и щедрые чаевые!', en: 'New Year week: snow, a tree and generous tips!', tip: 1.25 },
  hw: { ru: 'Хэллоуин: тыквы на столе и жутковатые клиенты.', en: 'Halloween: pumpkins on the desk and spooky customers.', tip: 1.1 },
  vd: { ru: 'День влюблённых: все хотят розовые плёнки.', en: "Valentine's: everyone wants pink wraps.", tip: 1.1 },
  mar8: { ru: 'Весенний праздник: цветы и хорошее настроение.', en: 'Spring holiday: flowers and good moods.', tip: 1.15 },
};
// ---------- weather & day cycle ----------
const WX = { sun: { ru: 'Солнечно', en: 'Sunny', ic: '☀️' }, cloud: { ru: 'Облачно', en: 'Cloudy', ic: '⛅' }, rain: { ru: 'Дождь', en: 'Rain', ic: '🌧️' }, snow: { ru: 'Снег', en: 'Snow', ic: '❄️' }, storm: { ru: 'Гроза', en: 'Storm', ic: '⛈️' } };
function rollWeather() {
  const m = new Date().getMonth() + 1, winter = m >= 11 || m <= 3;
  const r = R();
  return winter ? (r < .45 ? 'snow' : r < .7 ? 'cloud' : r < .85 ? 'sun' : 'rain') : (r < .4 ? 'sun' : r < .65 ? 'cloud' : r < .88 ? 'rain' : 'storm');
}
function dayPhase() { const n = Math.max(1, S.dayN || 4); const p = (S.today ? S.today.served : 0) / n; return S.queue.length || S.counter ? clamp(p * .85, 0, .85) : 1; }
function skyAt(t) { // t: 0 morning .. 1 night
  const stops = [[0, '#ffd7a8', '#ffeacc'], [.4, '#8fc6ee', '#d6ecfa'], [.75, '#f2a26b', '#f7d2a0'], [1, '#1c2546', '#3a3f6b']];
  let a = stops[0], b = stops[stops.length - 1]; for (let i = 0; i < stops.length - 1; i++) if (t >= stops[i][0] && t <= stops[i + 1][0]) { a = stops[i]; b = stops[i + 1]; break; }
  const k = (t - a[0]) / Math.max(.001, b[0] - a[0]);
  const mix = (c1, c2) => { const x = parseInt(c1.slice(1), 16), y = parseInt(c2.slice(1), 16); const ch = s => Math.round(((x >> s) & 255) * (1 - k) + ((y >> s) & 255) * k); return `rgb(${ch(16)},${ch(8)},${ch(0)})`; };
  return [mix(a[1], b[1]), mix(a[2], b[2])];
}
// window in the portrait background
function drawWindowSky(g, x, y, w, h, t) {
  const ph = UI.screen === 'game' ? dayPhase() : .3, wx = S.wx || 'sun';
  let [c1, c2] = skyAt(ph); if (wx === 'rain' || wx === 'storm' || wx === 'cloud') { c1 = shade(c1.startsWith('rgb') ? rgbHex(c1) : c1, -.25); c2 = shade(rgbHex(c2), -.2); }
  const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fillRect(x, y, w, h);
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  if (ph > .85) { g.fillStyle = '#f3efd6'; g.beginPath(); g.arc(x + w * .7, y + h * .25, 16, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 8; i++) g.fillRect(x + (i * 53) % w, y + (i * 37) % (h * .6), 2, 2); }
  else if (wx === 'sun') { g.fillStyle = 'rgba(255,240,180,.9)'; g.beginPath(); g.arc(x + w * .3, y + h * (.2 + ph * .3), 20, 0, 7); g.fill(); }
  if (wx !== 'sun') { g.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 3; i++) { const cx = x + ((t / 60 + i * 90) % (w + 80)) - 40, cy = y + 30 + i * 22; g.beginPath(); g.arc(cx, cy, 18, 0, 7); g.arc(cx + 18, cy - 6, 20, 0, 7); g.arc(cx + 36, cy, 16, 0, 7); g.fill(); } }
  if (wx === 'rain' || wx === 'storm') { g.strokeStyle = 'rgba(220,235,255,.6)'; g.lineWidth = 2; for (let i = 0; i < 30; i++) { const rx = x + (i * 37 + t / 3) % w, ry = y + (i * 53 + t / 1.5) % h; g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx - 4, ry + 14); g.stroke(); } }
  if (wx === 'storm' && (t % 7000) < 120) { g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(x, y, w, h); }
  if (wx === 'snow') { g.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 26; i++) { const sx = x + (i * 41 + Math.sin(t / 900 + i) * 12) % w, sy = y + (i * 29 + t / 25) % h; g.beginPath(); g.arc(sx, sy, 2 + i % 3, 0, 7); g.fill(); } }
  g.restore();
}
function rgbHex(c) { if (c[0] === '#') return c; const m = c.match(/\d+/g); return '#' + m.slice(0, 3).map(v => (+v).toString(16).padStart(2, '0')).join(''); }
// night shade over the desk
function nightOverlay() {
  if (UI.screen !== 'game') return; const p = dayPhase(); if (p < .6) return;
  const a = (p - .6) / .4 * .32; X.fillStyle = `rgba(14,18,40,${a})`; X.fillRect(0, 0, SW, SH);
}
const _drawLamp0 = drawLamp; drawLamp = function () { nightOverlay(); _drawLamp0(); drawSeasonDecor(); drawPets(); drawHelperFx(); };

// ---------- ambient sound: rain / city ----------
const Amb = { g: null, on: '', set(kind) {
  const A = Audio0; if (!A.ctx) return; if (this.on === kind) return; this.on = kind;
  if (!this.g) { const n = A.ctx.createBufferSource(); n.buffer = A.noise(3); n.loop = true; const f = A.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1200; this.f = f; this.g = A.ctx.createGain(); this.g.gain.value = 0; n.connect(f); f.connect(this.g); this.g.connect(A.master); n.start(); }
  const v = (S.set.amb ?? .5) * (kind === 'rain' ? .05 : kind === 'storm' ? .08 : kind === 'snow' ? .012 : 0);
  this.f.frequency.value = kind === 'snow' ? 500 : 1400; this.g.gain.setTargetAtTime(v, A.ctx.currentTime, .8);
} };

// ---------- daily tasks ----------
const TASKS = [
  { id: 'fix', n: [2, 3, 4], ru: 'Почини {n} устройства полностью', en: 'Fully fix {n} devices', get: () => S.stats.fixed, rw: 40 },
  { id: 'five', n: [2, 3], ru: 'Получи {n} оценки 5★', en: 'Get {n} five-star ratings', get: () => S.stats.fives || 0, rw: 45 },
  { id: 'screws', n: [30, 50, 80], ru: 'Открути {n} винтов', en: 'Remove {n} screws', get: () => S.stats.screws, rw: 30 },
  { id: 'earn', n: [150, 300, 600], ru: 'Заработай ${n}', en: 'Earn ${n}', get: () => S.earned, rw: 50 },
  { id: 'chat', n: [1, 2], ru: 'Поболтай с клиентами {n} раз(а)', en: 'Chat with customers {n} time(s)', get: () => S.stats.chats || 0, rw: 20 },
  { id: 'haggle', n: [1], ru: 'Удачно подними цену', en: 'Successfully ask for more', get: () => S.stats.haggles || 0, rw: 25, lvl: 2 },
  { id: 'custom', n: [1], ru: 'Сделай кастомизацию', en: 'Do a customization', get: () => S.stats.customs || 0, rw: 30, own: 'vinyl' },
  { id: 'nomis', n: [1], ru: 'Почини устройство без единой ошибки', en: 'Fix a device without a single mistake', get: () => S.stats.clean_jobs || 0, rw: 35 },
];
function genTasks() {
  const pool = TASKS.filter(t => (!t.lvl || S.level >= t.lvl) && (!t.own || S.owned[t.own]));
  const out = []; while (out.length < 3 && pool.length) { const t = pool.splice(Math.floor(R() * pool.length), 1)[0]; const n = pick(t.n); out.push({ id: t.id, n, base: t.get(), rw: t.rw + n * (t.id === 'earn' ? .1 : t.id === 'screws' ? .5 : 5), done: 0 }); }
  S.tasks = out;
}
function taskDef(t) { return TASKS.find(x => x.id === t.id); }
function taskProg(t) { return clamp(taskDef(t).get() - t.base, 0, t.n); }
function checkTasks() {
  if (!S.tasks) return;
  for (const t of S.tasks) if (!t.done && taskProg(t) >= t.n) { t.done = 1; const rw = Math.round(t.rw); S.money += rw; addXP(Math.round(rw / 2)); SFX.ach(); toast('✅ ' + tr('Задание дня: ', 'Daily task: ') + tr(taskDef(t).ru, taskDef(t).en).replace('{n}', t.n) + ' +' + money(rw)); S.stats.tasks = (S.stats.tasks || 0) + 1; if (S.stats.tasks >= 10) unlock('tasks10'); save(); updTop(); }
}

// ---------- skills ----------
const SKILLS = [
  { id: 'hands', max: 3, ru: 'Ловкие руки', en: 'Nimble hands', d: { ru: 'Винты крутятся на 15% быстрее за уровень', en: 'Screws turn 15% faster per level' } },
  { id: 'heat', max: 3, ru: 'Чувство клея', en: 'Glue sense', d: { ru: 'Клей греется на 20% быстрее за уровень', en: 'Adhesive heats 20% faster per level' } },
  { id: 'clean', max: 3, ru: 'Чистюля', en: 'Neat freak', d: { ru: 'Чистка на 20% сильнее за уровень', en: 'Cleaning 20% stronger per level' } },
  { id: 'talk', max: 3, ru: 'Язык подвешен', en: 'Silver tongue', d: { ru: 'Легче торговаться, чаевые +5% за уровень', en: 'Easier haggling, tips +5% per level' } },
  { id: 'biz', max: 3, ru: 'Свои поставщики', en: 'Supplier friends', d: { ru: 'Детали дешевле на 8% за уровень', en: 'Parts 8% cheaper per level' } },
  { id: 'eye', max: 1, ru: 'Намётанный глаз', en: 'Keen eye', d: { ru: 'Лупа видит скрытые поломки', en: 'Loupe reveals hidden faults' } },
];
const _onLevelUp0 = onLevelUp; onLevelUp = function () { S.sp = (S.sp || 0) + 1; _onLevelUp0(); setTimeout(() => toast(tr('Новое очко навыка! Журнал → Навыки', 'New skill point! Journal → Skills')), 2600); };

// ---------- new day hook ----------
const _newDay0 = newDay; newDay = function () {
  _newDay0();
  S.dayN = S.queue.length; S.wx = rollWeather(); S.ev = season(); genTasks();
  if (S.ev === 'ny' && R() < .6) S.wx = 'snow';
  // loan interest
  if (S.loan > 0) { const i = Math.ceil(S.loan * .03); S.loan += i; }
  // helper wage
  if (S.owned.helper && S.day > 1) { S.money -= 20; }
  // auction lot
  S.lot = S.level >= 3 ? makeLot() : null;
  // police visit after shady unlocks
  if (S.shady && R() < .5) { S.shady = 0; S.money -= 120; S.pendingNote = tr('Заходил участковый: за взлом чужого телефона — штраф $120. Отзывы тоже не порадуют.', 'A police officer came by: unlocking someone else’s phone — $120 fine. Reviews will suffer too.'); (S.reviews = S.reviews || []).unshift({ ch: 'mih', s: 1, t: tr('Говорят, тут взламывают краденые телефоны…', 'Word is they unlock stolen phones here…'), d: S.day, m: 'k33' }); }
};
function dayIntro() {
  const w = WX[S.wx || 'sun'], ev = S.ev && EVENTS[S.ev];
  toast(w.ic + ' ' + L(w) + (ev ? ' · ' + L(ev) : ''));
  if (S.pendingNote) { const n = S.pendingNote; S.pendingNote = null; setTimeout(() => modal(`<h2>🚔 ${tr('Неприятный визит', 'An unpleasant visit')}</h2><p>${esc(n)}</p><button class="btn pri" id="mOk">${tr('Понятно', 'Understood')}</button>`, () => $('#mOk').onclick = closeModal), 1200); }
}

// ---------- auction ----------
const BIDDERS = [['Скупщик Жора', 'Dealer George'], ['Коллекционер Ада', 'Collector Ada'], ['Перекуп Стас', 'Flipper Stan'], ['Магазин «Б/У»', 'Used Store']];
function makeLot() {
  const ms = unlockedModels().filter(m => m.tier >= 2); const m = pick(ms.length ? ms : MODELS);
  let fs = faultsFor(m), faults = []; const k = 1 + Math.floor(R() * 3);
  for (let j = 0; j < k; j++) { fs = fs.filter(f => !faults.some(g => FAULTS[g].part === FAULTS[f].part)); if (fs.length) faults.push(pick(fs)); }
  return { model: m.id, faults, bid: Math.round(m.val * .12 / 5) * 5, who: null, cap: Math.round(m.val * (.25 + R() * .25)), open: 1 };
}
function openAuction() {
  const L0 = S.lot;
  if (!L0) { modal(`<h2>${svgUI('gavel', 26)} ${tr('Аукцион', 'Auction')}</h2><p class="dim">${S.level < 3 ? tr('Аукцион откроется на 3 уровне мастерской.', 'The auction opens at workshop level 3.') : tr('Сегодня лотов нет. Загляни завтра.', 'No lots today. Come back tomorrow.')}</p>`); return; }
  const m = MODEL(L0.model);
  modal(`<h2>${svgUI('gavel', 26)} ${tr('Аукцион дня', 'Auction of the day')} <small>${money(S.money)}</small></h2>
    <div class="lot"><img src="${phoneThumb(m.id)}" alt=""><div><b>${esc(m.name)}</b><span>${esc(L(TYPES[m.type]))} · ${tr('состояние неизвестно, продаётся как есть', 'condition unknown, sold as is')}</span>
    <span>${tr('Новый стоит около', 'New worth about')} ${money(m.val)}</span>
    <div class="bid">${tr('Ставка', 'Bid')}: <b>${money(L0.bid)}</b> ${L0.who ? '· ' + esc(L0.who === 'me' ? tr('твоя', 'yours') : tr(...BIDDERS[L0.who - 1])) : ''}</div></div></div>
    ${L0.open ? `<div class="row3"><button class="btn" data-bid="10">+$10</button><button class="btn" data-bid="25">+$25</button><button class="btn" data-bid="50">+$50</button><button class="btn" id="aPass">${tr('Пас', 'Pass')}</button></div>` : `<p class="good">${L0.won ? tr('Лот твой! Он ждёт на полке (кнопка «Полка»).', 'The lot is yours! It is waiting on the shelf.') : tr('Торги закрыты.', 'Bidding closed.')}</p>`}`, () => {
    document.querySelectorAll('[data-bid]').forEach(b => b.onclick = () => {
      const nb = L0.bid + +b.dataset.bid; if (nb > S.money) { toast(tr('Не хватает денег', 'Not enough money')); SFX.nope(); return; }
      L0.bid = nb; L0.who = 'me'; SFX.click();
      // NPCs respond
      if (L0.bid < L0.cap && R() < .75) { L0.bid += 5 * (1 + Math.floor(R() * 4)); L0.who = 1 + Math.floor(R() * BIDDERS.length); }
      else { L0.open = 0; L0.won = 1; S.money -= L0.bid; const ph = makePhone(L0.model, L0.faults, { owner: 'me' }); ph.bought = L0.bid; S.phones.push(ph); SFX.cash(); unlock('auction'); }
      save(); updTop(); openAuction();
    });
    const ps = $('#aPass'); if (ps) ps.onclick = () => { L0.open = 0; save(); openAuction(); };
  });
}

// ---------- bank ----------
function openBank() {
  const cap = 300 + S.level * 250;
  modal(`<h2>🏦 ${tr('Банк «Уютный»', 'Cozy Bank')} <small>${money(S.money)}</small></h2>
    <p>${tr('Долг', 'Debt')}: <b>${money(S.loan || 0)}</b> · ${tr('3% в день', '3% per day')} · ${tr('лимит', 'limit')} ${money(cap)}</p>
    <div class="row3">${[200, 500, 1000].map(v => `<button class="btn" data-take="${v}" ${(S.loan || 0) + v > cap ? 'disabled' : ''}>${tr('Взять', 'Borrow')} ${money(v)}</button>`).join('')}</div>
    <div class="row3" style="margin-top:10px">${[100, 500].map(v => `<button class="btn" data-pay="${v}">${tr('Вернуть', 'Repay')} ${money(v)}</button>`).join('')}<button class="btn pri" data-pay="all">${tr('Вернуть всё', 'Repay all')}</button></div>
    <p class="dim">${tr('Кредит помогает купить дорогой инструмент пораньше. Не затягивай с возвратом.', 'A loan helps you get pricey tools early. Do not wait too long to repay.')}</p>`, () => {
    document.querySelectorAll('[data-take]').forEach(b => b.onclick = () => { const v = +b.dataset.take; S.loan = (S.loan || 0) + v; S.money += v; SFX.cash(); save(); updTop(); openBank(); });
    document.querySelectorAll('[data-pay]').forEach(b => b.onclick = () => { let v = b.dataset.pay === 'all' ? (S.loan || 0) : +b.dataset.pay; v = Math.min(v, S.loan || 0, S.money); if (v <= 0) return; S.loan -= v; S.money -= v; if (!S.loan) unlock('debtfree'); SFX.cash(); save(); updTop(); openBank(); });
  });
}

// ---------- helper & pets ----------
UPG.push(
  { id: 'helper', cat: 'tool', price: 420, lvl: 3, ru: 'Помощник Тёма', en: 'Helper Tim', d: { ru: 'Сам чистит детали в лотке. Зарплата $20 в день', en: 'Cleans parts in the tray. Wage $20 a day' } },
  { id: 'parrot', cat: 'decor', price: 160, ru: 'Попугай Кеша', en: 'Kesha the parrot', d: { ru: 'Болтает и подбадривает', en: 'Chats and cheers you on' } },
  { id: 'dog', cat: 'decor', price: 220, ru: 'Пёс Бублик', en: 'Bublik the dog', d: { ru: 'Спит у стола, любит, когда гладят', en: 'Naps by the desk, loves pets' } },
  { id: 'xtree', cat: 'decor', price: 80, ru: 'Мини-ёлка', en: 'Mini tree', d: { ru: 'Новогоднее настроение', en: 'Holiday mood' } },
  { id: 'radio_deco', cat: 'decor', price: 60, ru: 'Ламповое радио', en: 'Tube radio', d: { ru: 'Стоит на столе и светится', en: 'Sits on the desk and glows' } },
);
let helperT = 0, helperFx = null, parrotT = 0, dogWag = 0;
function tickHelper(dt) {
  const ph = PH();
  if (S.owned.helper && ph && UI.screen === 'game') {
    helperT += dt; if (helperT > 1.2) { helperT = 0;
      for (let i = 0; i < ph.tray.length; i++) { const it = ph.items[ph.tray[i]]; const d = it.dirt.find(x => x.hp > 0 && (x.t === 'dust' || x.t === 'grime') && !x.f); if (d) { d.hp -= .34; helperFx = { i, l: 1 }; if (d.hp <= 0) SFX.sparkle(); break; } }
    }
  }
  if (S.owned.parrot && UI.screen === 'game' && !UI.modal) { parrotT += dt; if (parrotT > 55) { parrotT = 0; const ln = pick([['Кеша хор-роший!', 'Kesha good boy!'], ['Винтики! Винтики!', 'Screws! Screws!'], ['Отключи батар-рею!', 'Disconnect the batter-ry!'], ['Пр-ривет, клиент!', 'Hel-lo, customer!'], ['Кр-расота!', 'Beau-tiful!']]); toast('🦜 ' + tr(ln[0], ln[1])); tone(1800, .06, 'square', .05); tone(2200, .08, 'square', .05, 0, .08); } }
  dogWag = Math.max(0, dogWag - dt);
}
function drawHelperFx() {
  if (helperFx && helperFx.l > 0) { helperFx.l -= .02; const c = trayCell(helperFx.i); X.globalAlpha = helperFx.l; X.font = '22px sans-serif'; X.textAlign = 'center'; X.fillText('🧹', c.x + c.w - 18, c.y + 26 + Math.sin(tNow / 80) * 3); X.globalAlpha = 1; }
}
const PET = { parrot: { x: 618, y: 828 }, dog: { x: 520, y: 852 } };
function drawPets() {
  if (UI.screen !== 'game') return;
  if (S.owned.parrot) { const { x, y } = PET.parrot; X.strokeStyle = '#6b4a2a'; X.lineWidth = 4; X.beginPath(); X.moveTo(x - 26, y + 22); X.lineTo(x + 26, y + 22); X.stroke(); X.fillStyle = '#3fa66b'; X.beginPath(); X.ellipse(x, y, 14, 20, 0, 0, 7); X.fill(); X.fillStyle = '#e94f37'; X.beginPath(); X.arc(x, y - 22, 11, 0, 7); X.fill(); X.fillStyle = '#f2c14e'; X.beginPath(); X.moveTo(x + 8, y - 24); X.lineTo(x + 16, y - 19); X.lineTo(x + 8, y - 16); X.fill(); X.fillStyle = '#111'; X.beginPath(); X.arc(x + 3, y - 25, 2, 0, 7); X.fill(); X.fillStyle = '#2f7d50'; X.beginPath(); X.moveTo(x - 4, y + 14); X.lineTo(x - 10, y + 34); X.lineTo(x + 2, y + 16); X.fill(); }
  if (S.owned.dog) { const { x, y } = PET.dog; const w = Math.sin(tNow / 60) * (dogWag > 0 ? 10 : 2);
    X.fillStyle = '#b07a3c'; X.beginPath(); X.ellipse(x, y, 44, 22, 0, 0, 7); X.fill(); X.beginPath(); X.arc(x + 40, y - 8, 18, 0, 7); X.fill();
    X.fillStyle = '#7a4f24'; X.beginPath(); X.ellipse(x + 34, y - 14, 7, 14, .5, 0, 7); X.fill(); X.strokeStyle = '#b07a3c'; X.lineWidth = 7; X.lineCap = 'round'; X.beginPath(); X.moveTo(x - 42, y); X.lineTo(x - 58, y - 8 + w); X.stroke(); X.lineCap = 'butt';
    X.strokeStyle = '#3b2a1e'; X.lineWidth = 2; X.beginPath(); X.arc(x + 44, y - 8, 4, .2, 2.9); X.stroke(); X.fillStyle = '#222'; X.beginPath(); X.arc(x + 57, y - 6, 3, 0, 7); X.fill(); }
}
function drawSeasonDecor() {
  if (UI.screen !== 'game') return;
  const ev = S.ev;
  if (ev === 'ny' || S.owned.xtree) { const x = 1135, y = 840; X.fillStyle = '#6b4a2a'; X.fillRect(x - 4, y + 10, 8, 14); X.fillStyle = '#2f7d50'; for (let i = 0; i < 3; i++) { X.beginPath(); X.moveTo(x, y - 54 + i * 18); X.lineTo(x - 18 - i * 6, y - 22 + i * 16); X.lineTo(x + 18 + i * 6, y - 22 + i * 16); X.fill(); } for (let i = 0; i < 6; i++) { X.fillStyle = ['#ff5a5a', '#ffd23f', '#5aa0ff'][i % 3]; X.globalAlpha = .6 + .4 * Math.sin(tNow / 300 + i); X.beginPath(); X.arc(x - 12 + (i * 7) % 26, y - 38 + i * 9, 3, 0, 7); X.fill(); } X.globalAlpha = 1; X.fillStyle = '#ffd23f'; X.font = '16px sans-serif'; X.textAlign = 'center'; X.fillText('★', x, y - 54); }
  if (ev === 'hw') { const x = 1130, y = 846; X.fillStyle = '#e8742a'; X.beginPath(); X.ellipse(x, y, 26, 20, 0, 0, 7); X.fill(); X.fillStyle = '#3a2410'; X.beginPath(); X.moveTo(x - 10, y - 4); X.lineTo(x - 4, y - 10); X.lineTo(x - 2, y - 2); X.fill(); X.beginPath(); X.moveTo(x + 10, y - 4); X.lineTo(x + 4, y - 10); X.lineTo(x + 2, y - 2); X.fill(); X.fillStyle = '#ffd23f'; X.globalAlpha = .5 + .3 * Math.sin(tNow / 200); X.fillRect(x - 10, y + 6, 20, 4); X.globalAlpha = 1; }
  if (S.owned.radio_deco) { const x = 980, y = 870; X.fillStyle = '#7a4a28'; rr(x - 30, y - 22, 60, 38, 8); X.fill(); X.fillStyle = '#e9d39a'; rr(x - 22, y - 14, 26, 22, 4); X.fill(); X.fillStyle = `rgba(255,170,80,${.4 + .3 * Math.sin(tNow / 400)})`; X.beginPath(); X.arc(x + 14, y - 3, 6, 0, 7); X.fill(); }
}

// ---------- shady unlock (moral choice) ----------
function maybeShady(j, go) {
  if (!j.lock || !j.noReceipt) return go();
  modal(`<h2>🤔 ${tr('Чека нет', 'No receipt')}</h2><p>${tr('Клиент просит разблокировать телефон, но ни чека, ни коробки нет. Говорит: «Да мой он, мой, просто забыл пароль». Заплатит в полтора раза больше.', 'The customer wants the phone unlocked but has no receipt or box. "It is mine, I just forgot the code." They will pay one and a half times more.')}</p>
    <div class="row3"><button class="btn" id="shYes">${tr('Взломать (+50%, риск)', 'Unlock (+50%, risky)')}</button><button class="btn pri" id="shNo">${tr('Отказать: только с чеком', 'Refuse: receipt only')}</button></div>`, () => {
    $('#shYes').onclick = () => { j.price = Math.round(j.price * 1.5); j.shady = 1; closeModal(); go(); };
    $('#shNo').onclick = () => { closeModal(); S.stats.honest = (S.stats.honest || 0) + 1; if (S.stats.honest >= 3) unlock('honest'); say(tr('Ну и ладно… Пойду в другое место.', 'Fine… I will go somewhere else.'), CHAR(j.ch), 'angry'); addXP(10); (S.reviews = S.reviews || []).unshift({ ch: 'ark', s: 5, t: tr('Честная мастерская: не берутся за сомнительное.', 'An honest workshop: they do not take shady jobs.'), d: S.day, m: j.model }); setTimeout(() => { S.counter = null; save(); refreshPanel(); }, 1400); };
  });
}
const _acceptJob0 = acceptJob; acceptJob = function () { const j = S.counter; if (!j) return; maybeShady(j, () => _acceptJob0()); };
const _onArr0 = onCustomerArrive; onCustomerArrive = function (j) { _onArr0(j); const ch = CHAR(j.ch); if (j.lock && ch.gen && (ch.trait === 'tricky' || R() < .25)) j.noReceipt = 1; };
const _onRet0 = onJobReturn; onJobReturn = function (c, ph, res) {
  _onRet0(c, ph, res);
  const m = MODEL(c.model), af = activeFaults(ph), full = !c.faults.some(f => af.includes(f));
  if (full) { S.stats.types = S.stats.types || {}; S.stats.types[m.type] = (S.stats.types[m.type] || 0) + 1; S.coll = S.coll || {}; S.coll[m.id] = Math.max(S.coll[m.id] || 0, res.stars); if (Object.keys(S.coll).length >= 25) unlock('coll25'); if (Object.keys(S.stats.types).length >= 6) unlock('alltypes'); }
  if (res.stars === 5) { S.stats.fives = (S.stats.fives || 0) + 1; S.album = S.album || []; S.album.unshift({ m: m.id, ch: c.ch, d: S.day, cu: ph.custom || null }); S.album = S.album.slice(0, 40); }
  if (full && !(ph._mist)) S.stats.clean_jobs = (S.stats.clean_jobs || 0) + 1;
  if (c.shady) S.shady = 1;
  const ev = S.ev && EVENTS[S.ev]; if (ev && res.tip) res.tip = Math.round(res.tip * ev.tip);
  if (res.tip && S.skills && S.skills.talk) res.tip = Math.round(res.tip * (1 + .05 * S.skills.talk));
  if (m.type === 'laptop' && full) unlock('laptop1'); if (m.type === 'console' && full) unlock('console1'); if (m.type === 'retro' && full) unlock('retro1'); if (m.type === 'watch' && full) unlock('watch1');
};

// ---------- journal ----------
function openJournal(tab = 'tasks') {
  const tabs = [['tasks', tr('Задания', 'Tasks')], ['skills', tr('Навыки', 'Skills') + (S.sp ? ' •' : '')], ['reviews', tr('Отзывы', 'Reviews')], ['coll', tr('Коллекция', 'Collection')], ['album', tr('Альбом', 'Album')], ['enc', tr('Энциклопедия', 'Encyclopedia')], ['stats', tr('Статистика', 'Stats')], ['keys', tr('Клавиши', 'Keys')]];
  let body = '';
  if (tab === 'tasks') {
    body = `<div class="tasks">${(S.tasks || []).map(t => { const d = taskDef(t), p = taskProg(t); return `<div class="task ${t.done ? 'done' : ''}"><b>${t.done ? '✅' : '⬜'} ${esc(tr(d.ru, d.en).replace('{n}', t.n))}</b><div class="pb"><i style="width:${p / t.n * 100}%"></i></div><span>${Math.round(p)}/${t.n} · ${money(Math.round(t.rw))}</span></div>`; }).join('') || `<p class="dim">${tr('Задания появятся с новым днём.', 'Tasks appear with the new day.')}</p>`}</div>
      <p class="dim">${WX[S.wx || 'sun'].ic} ${L(WX[S.wx || 'sun'])}${S.ev ? ' · ' + esc(L(EVENTS[S.ev])) : ''}</p>
      <div class="row3"><button class="btn" id="jAuc">${svgUI('gavel', 18)} ${tr('Аукцион', 'Auction')}</button><button class="btn" id="jBank">🏦 ${tr('Банк', 'Bank')}${S.loan ? ' · ' + money(S.loan) : ''}</button></div>`;
  } else if (tab === 'skills') {
    S.skills = S.skills || {};
    body = `<p>${tr('Очки навыков', 'Skill points')}: <b>${S.sp || 0}</b> <span class="dim">${tr('(одно за каждый новый уровень)', '(one per level up)')}</span></p><div class="grid">${SKILLS.map(s => { const lv = S.skills[s.id] || 0; return `<div class="card ${lv >= s.max ? 'own' : ''}"><b>${esc(L(s))} ${'●'.repeat(lv)}${'○'.repeat(s.max - lv)}</b><span>${esc(L(s.d))}</span>${lv < s.max ? `<button class="btn sm ${S.sp ? 'pri' : ''}" data-sk="${s.id}" ${S.sp ? '' : 'disabled'}>${tr('Изучить', 'Learn')}</button>` : ''}</div>`; }).join('')}</div>`;
  } else if (tab === 'reviews') {
    const rv = S.reviews || [];
    body = `<p>${tr('Рейтинг мастерской', 'Workshop rating')}: <b>★ ${repScore().toFixed(1)}</b> · ${rv.length} ${tr('отзывов', 'reviews')}</p><div class="revs">${rv.slice(0, 40).map(r => { const ch = CHAR(r.ch); return `<div class="rev"><b>${'★'.repeat(r.s)}<i>${'★'.repeat(5 - r.s)}</i> ${esc(ch ? L(ch) : '')}</b><span>${esc(r.t)}</span><small>${tr('день', 'day')} ${r.d}</small></div>`; }).join('') || `<p class="dim">${tr('Пока нет отзывов.', 'No reviews yet.')}</p>`}</div>`;
  } else if (tab === 'coll') {
    const co = S.coll || {}; const ty = Object.keys(TYPES);
    body = `<p>${tr('Починено моделей', 'Models fixed')}: <b>${Object.keys(co).length}</b> / ${MODELS.length}</p>${ty.map(t => { const ms = MODELS.filter(m => m.type === t); return `<h3>${esc(L(TYPES[t]))} <small>${ms.filter(m => co[m.id]).length}/${ms.length}</small></h3><div class="coll">${ms.map(m => `<span class="${co[m.id] ? 'have' : ''}" title="${esc(m.name)}">${co[m.id] ? esc(m.name) : '???'}</span>`).join('')}</div>`; }).join('')}`;
  } else if (tab === 'album') {
    const al = S.album || [];
    body = al.length ? `<div class="album">${al.map(a => { const ch = CHAR(a.ch); return `<figure><img src="${phoneThumb(a.m, a.cu)}" alt=""><figcaption><b>${esc(MODEL(a.m).name)}</b>${esc(ch ? L(ch) : '')} · ${tr('день', 'day')} ${a.d}</figcaption></figure>`; }).join('')}</div>` : `<p class="dim">${tr('Сюда попадают фото устройств, за которые клиенты поставили 5★.', 'Photos of devices that earned 5★ land here.')}</p>`;
  } else if (tab === 'enc') {
    body = `<h3>${tr('Инструменты', 'Tools')}</h3><div class="enc">${TOOLS.map(t => `<div><b>${t.key} · ${esc(L(t))}</b><span>${esc(L(t.tip))}</span></div>`).join('')}</div>
      <h3>${tr('Поломки', 'Faults')}</h3><div class="enc">${Object.entries(FAULTS).map(([id, f]) => `<div><b>${esc(L(f.sym))}</b><span>${tr('Деталь', 'Part')}: ${esc(L(KINDS[f.part] || KINDS.board))} · ${f.fix === 'clean' ? tr('чистить', 'clean it') : f.fix === 'bench' ? tr('стенд (B) или замена', 'bench (B) or replace') : tr('менять', 'replace it')} · ${f.vis === 'meter' ? tr('видно мультиметром', 'multimeter shows it') : f.vis === 'power' ? tr('видно при включении', 'shows on power-up') : f.vis === 'edge' ? tr('видно на торце', 'visible on the edge') : tr('видно глазами', 'visible to the eye')}</span></div>`).join('')}</div>
      <h3>${tr('Типы устройств', 'Device types')}</h3><div class="enc"><div><b>${tr('Стеклянная спинка', 'Glass back')}</b><span>${tr('Греть → присоска → медиатор по краям → винты → шлейфы (батарея первой!).', 'Heat → suction → pick around → screws → cables (battery first!).')}</span></div><div><b>${tr('Экран на петле', 'Hinged screen')}</b><span>${tr('Нижние винты → нагрев → медиатор → экран открывается книжкой → защита → батарея.', 'Bottom screws → heat → pick → screen opens like a book → bracket → battery.')}</span></div><div><b>${tr('Классика и ретро', 'Classic & retro')}</b><span>${tr('Защёлка медиатором → батарея руками → винты Torx.', 'Pick the clip → battery by hand → Torx screws.')}</span></div><div><b>${tr('Ноутбук', 'Laptop')}</b><span>${tr('10 винтов на дне → защёлки → батарея → кулер, SSD, память.', '10 bottom screws → clips → battery → fan, SSD, RAM.')}</span></div><div><b>${tr('Приставка', 'Console')}</b><span>${tr('Tri-point винты → крышка → батарея на клеевых язычках → стики и кулер.', 'Tri-point screws → shell → battery pull tabs → sticks and fan.')}</span></div></div>`;
  } else if (tab === 'stats') {
    const st = S.stats, avg = st.stars.length ? (st.stars.reduce((a, b) => a + b, 0) / st.stars.length).toFixed(2) : '—';
    const fav = Object.entries(S.cust || {}).sort((a, b) => b[1].v - a[1].v)[0];
    const rows = [[tr('Дней в мастерской', 'Days in the shop'), S.day], [tr('Клиентов обслужено', 'Customers served'), st.stars.length], [tr('Починено полностью', 'Fully fixed'), st.fixed], [tr('Средняя оценка', 'Average rating'), avg + '★'], [tr('Оценок 5★', 'Five-star ratings'), st.fives || 0], [tr('Заработано всего', 'Total earned'), money(S.earned)], [tr('Винтов откручено', 'Screws removed'), st.screws], [tr('Ошибок (искры, трещины)', 'Mistakes (sparks, cracks)'), st.mistakes || 0], [tr('Удачных торгов', 'Successful haggles'), st.haggles || 0], [tr('Разговоров', 'Chats'), st.chats || 0], [tr('Взломов', 'Unlocks'), st.hacks || 0], [tr('Заданий дня', 'Daily tasks'), st.tasks || 0], [tr('Котика погладили', 'Cat petted'), st.cat], [tr('Постоянный клиент №1', 'Top regular'), fav ? L(CHAR(fav[0])) + ' (' + fav[1].v + ')' : '—']];
    const ty = st.types || {};
    body = `<table class="stt">${rows.map(r => `<tr><td>${esc(r[0])}</td><td><b>${esc(String(r[1]))}</b></td></tr>`).join('')}</table><h3>${tr('По типам устройств', 'By device type')}</h3><div class="coll">${Object.keys(TYPES).map(t => `<span class="${ty[t] ? 'have' : ''}">${esc(L(TYPES[t]))}: ${ty[t] || 0}</span>`).join('')}</div>`;
  } else if (tab === 'keys') {
    const K = [['1–0', tr('инструменты', 'tools')], ['F', tr('перевернуть', 'flip')], ['T', tr('включить', 'power')], ['H', tr('подсказки', 'hints')], [tr('Колесо', 'Wheel'), tr('зум к курсору', 'zoom to cursor')], ['+ / −', tr('зум', 'zoom')], ['Z', tr('сбросить зум', 'reset zoom')], [tr('Средняя кнопка / Пробел+мышь', 'Middle button / Space+drag'), tr('двигать стол', 'pan')], ['J', tr('журнал', 'journal')], ['Esc', tr('закрыть окно', 'close window')], [tr('ПКМ', 'Right click'), tr('меню детали', 'part menu')]];
    body = `<table class="stt">${K.map(k => `<tr><td><kbd>${esc(k[0])}</kbd></td><td>${esc(k[1])}</td></tr>`).join('')}</table>`;
  }
  modal(`<h2>${svgUI('book', 26)} ${tr('Журнал мастерской', 'Workshop journal')} <small>${esc(S.name || '')}</small></h2><div class="tabs">${tabs.map(t => `<button class="tab ${t[0] === tab ? 'on' : ''}" data-jt="${t[0]}">${t[1]}</button>`).join('')}</div><div class="jbody">${body}</div>`, () => {
    document.querySelectorAll('[data-jt]').forEach(b => b.onclick = () => openJournal(b.dataset.jt));
    document.querySelectorAll('[data-sk]').forEach(b => b.onclick = () => { if (!S.sp) return; S.skills[b.dataset.sk] = (S.skills[b.dataset.sk] || 0) + 1; S.sp--; SFX.level(); save(); openJournal('skills'); });
    const a = $('#jAuc'); if (a) a.onclick = openAuction; const bk = $('#jBank'); if (bk) bk.onclick = openBank;
  });
}

// ---------- sandbox ----------
function startSandbox() {
  SAVE_KEY = 'phonelogy4_sandbox'; load();
  if (!S.sandbox) { const lang = S.lang; S = newSave(); S.lang = lang; S.sandbox = 1; S.started = true; S.tut = 1; S.tutI = 99; S.name = tr('Песочница', 'Sandbox'); }
  S.money = 999999; S.level = 12; S.xp = XP_TABLE[11]; for (const u of UPG) S.owned[u.id] = 1; S.queue = []; S.counter = null;
  UI.screen = 'game'; $('#title').classList.remove('on'); Audio0.unlock(); save(); applyLang(); refreshPanel(); openPicker();
}
function openPicker(type) {
  type = type || 'phone';
  modal(`<h2>🧰 ${tr('Выбери устройство', 'Pick a device')}</h2><div class="tabs">${Object.keys(TYPES).map(t => `<button class="tab ${t === type ? 'on' : ''}" data-pt="${t}">${esc(L(TYPES[t]))}</button>`).join('')}</div>
    <div class="picker">${MODELS.filter(m => m.type === type).map(m => `<button data-pm="${m.id}"><img src="${phoneThumb(m.id)}" alt=""><span>${esc(m.name)}</span></button>`).join('')}</div>`, () => {
    document.querySelectorAll('[data-pt]').forEach(b => b.onclick = () => openPicker(b.dataset.pt));
    document.querySelectorAll('[data-pm]').forEach(b => b.onclick = () => { const m = MODEL(b.dataset.pm); const fs = faultsFor(m).filter(() => R() < .3).slice(0, 2); const ph = makePhone(m.id, fs, { owner: 'me' }); S.phones = S.phones.filter(p => p.owner !== 'me' || p.uid === S.active && false); S.phones.push(ph); S.active = ph.uid; resetView(); closeModal(); save(); refreshPanel(); });
  });
}
const _refreshPanel0 = refreshPanel; refreshPanel = function () {
  _refreshPanel0();
  if (S.sandbox && !S.counter) { const bt = $('#pbtns'); if (bt) { bt.innerHTML = `<button class="btn pri" id="bPick">🧰 ${tr('Взять устройство', 'Take a device')}</button>` + (PH() ? `<button class="btn" id="bCustom">${svgUI('brushc', 16)} ${tr('Кастомизация', 'Customize')}</button>` : '') + `<button class="btn" id="bQuitSb">${tr('Выйти из песочницы', 'Leave sandbox')}</button>`; $('#bPick').onclick = () => openPicker(); const bc = $('#bCustom'); if (bc) bc.onclick = openCustomize; $('#bQuitSb').onclick = () => { save(true); SAVE_KEY = 'phonelogy4'; load(); location.reload(); }; } }
  if (S.sandbox && !S.counter) { const tk = $('#ticket'); if (tk) tk.innerHTML = `<div class="tk"><div class="tkh">${tr('Песочница', 'Sandbox')}</div><p class="dim">${tr('Бесконечные деньги, все инструменты. Бери любое устройство и разбирай как хочешь.', 'Infinite money, all tools. Take any device and take it apart however you like.')}</p></div>`; }
};

// ---------- loop & boot hooks ----------
let extT = 0;
function tickExtra(dt) {
  tickHelper(dt); extT += dt;
  if (extT > 1) { extT = 0; if (UI.screen === 'game') { checkTasks(); Amb.set(S.set.amb === 0 ? '' : (S.wx === 'rain' || S.wx === 'storm' || S.wx === 'snow') ? S.wx : ''); } else Amb.set(''); }
}
