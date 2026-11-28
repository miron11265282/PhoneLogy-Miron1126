// ===== v7.3 WORKSHOP: rooms, furniture, staff & apprentices, branches, own master, sign, plants, aquarium, coffee, cleaning, days off =====
ACH.push(['hire', 'Начальник', 'The boss', 'Найми первого работника', 'Hire your first worker'], ['teacher', 'Наставник', 'Mentor', 'Выучи ученика', 'Train an apprentice'], ['branch', 'Сеть мастерских', 'Repair chain', 'Открой филиал', 'Open a branch'],
  ['gardener', 'Садовник', 'Gardener', 'Поливай растения 7 дней', 'Water plants for 7 days'], ['tidy', 'Чистюля', 'Neat freak', 'Убери мастерскую', 'Clean the workshop'], ['barista', 'Бариста', 'Barista', 'Выпей кофе перед сменой', 'Drink coffee before a shift'], ['dayoff', 'Отдых', 'Day off', 'Возьми выходной', 'Take a day off']);
const WS = () => S.ws || (S.ws = { rooms: {}, furn: [], inv: {}, staff: [], branches: [], dry: 0, fed: 0, dirt: 10, coffee: 0, sign: { text: '', col: '#e8743b', ic: '🔧' }, master: null, water7: 0 });
const ROOMS = [
  { id: 'storage', ic: '📦', price: 400, lvl: 2, ru: 'Склад', en: 'Storage', d: ['Детали на 10% дешевле', 'Parts 10% cheaper'] },
  { id: 'rest', ic: '🛋', price: 300, lvl: 2, ru: 'Комната отдыха', en: 'Break room', d: ['Место для кофемашины и аквариума', 'Room for a coffee machine and aquarium'] },
  { id: 'desk2', ic: '🧰', price: 800, lvl: 3, ru: 'Второй и третий стол', en: 'Second & third desk', d: ['Можно нанять до 3 работников', 'Hire up to 3 workers'] },
  { id: 'class', ic: '🎓', price: 500, lvl: 3, ru: 'Учебный класс', en: 'Classroom', d: ['Ученики учатся вдвое быстрее', 'Apprentices learn twice as fast'] },
];
const FURN = [['plant', '🪴', 25, 'Растение', 'Plant'], ['cactus', '🌵', 15, 'Кактус', 'Cactus'], ['fish', '🐠', 120, 'Аквариум', 'Aquarium', 'rest'], ['coffee', '☕', 150, 'Кофемашина', 'Coffee machine', 'rest'], ['sofa', '🛋', 90, 'Диван', 'Sofa'], ['lamp', '💡', 30, 'Торшер', 'Floor lamp'], ['books', '📚', 40, 'Полка со схемами', 'Schematics shelf'], ['poster', '🖼', 20, 'Постер', 'Poster'], ['clock', '🕰', 35, 'Часы', 'Clock'], ['radio', '📻', 45, 'Старое радио', 'Old radio'], ['trophy', '🏆', 60, 'Кубок', 'Trophy'], ['arcade', '🕹', 220, 'Игровой автомат', 'Arcade machine']];
const NAMES_W = [['Стёпа', 'Styopa'], ['Лиза', 'Liza'], ['Тимур', 'Timur'], ['Варя', 'Varya'], ['Гриша', 'Grisha'], ['Алина', 'Alina'], ['Матвей', 'Matvey'], ['Соня', 'Sonya']];
const DISTRICTS = [['Центр', 'Downtown'], ['Спальный район', 'Suburbs'], ['Студгородок', 'Campus'], ['Рынок', 'Market'], ['Вокзал', 'Station']];
const hasF = id => WS().furn.some(f => f.id === id);
// ---- daily simulation ----
const _newDayW = newDay;
newDay = function () {
  _newDayW.apply(this, arguments);
  const W = WS(), n = []; let inc = 0, cost = 0;
  for (const s of W.staff) {
    if (s.kind === 'appr') { s.xp += W.rooms.class ? 2 : 1; cost += 10; if (s.xp >= 6) { s.kind = 'worker'; s.lvl = 1; n.push(tr(`${s.n[0]} закончил(а) учёбу и стал(а) мастером!`, `${s.n[1]} finished training and became a technician!`)); unlock('teacher'); } }
    else { const e = 40 + s.lvl * 25; if (!s.branch) inc += e; cost += 30 + s.lvl * 10; s.xp = (s.xp || 0) + 1; if (s.xp >= 8 && s.lvl < 3) { s.lvl++; s.xp = 0; } }
  }
  for (const b of W.branches) { const st = S.stats.stars.slice(-20), r = st.length ? st.reduce((a, c) => a + c, 0) / st.length : 4; inc += Math.round(70 * b.lvl * r / 5); cost += 30 * b.lvl; }
  if (inc || cost) { S.money += inc - cost; n.push(tr(`Работники и филиалы: +${money(inc)}, зарплаты и аренда −${money(cost)}`, `Staff & branches: +${money(inc)}, wages & rent −${money(cost)}`)); }
  if (hasF('plant')) { W.dry++; if (W.dry >= 3) n.push(tr('Растения вянут — полей их (Мастерская → Уход)', 'Plants are wilting: water them (Workshop → Care)')); }
  if (hasF('fish') && S.day - W.fed >= 3) n.push(tr('Рыбки голодные!', 'The fish are hungry!'));
  W.dirt = Math.min(100, W.dirt + 9);
  if (W.dirt >= 60) n.push(tr('В мастерской грязно — клиенты замечают', 'The workshop is dirty: customers notice'));
  W.notes = n; updSign();
};
const _dayIntroW = dayIntro;
dayIntro = function () { _dayIntroW.apply(this, arguments); const W = WS(); (W.notes || []).forEach((t, i) => setTimeout(() => toast(t), 9000 + i * 2800)); W.notes = []; };
const _onRetW = onJobReturn;
onJobReturn = function (c, ph, res) {
  _onRetW.apply(this, arguments); const W = WS();
  if (hasF('plant') && W.dry < 2) res.tip = Math.round((res.tip || 0) * 1.05);
  if (W.dirt >= 60 && R() < .35) { res.stars = Math.max(1, res.stars - 1); res.notes.push(tr('Клиенту не понравилась грязь в мастерской', 'The customer did not like the mess in the workshop')); }
  if (W.furn.length >= 6 && res.stars >= 4) res.tip = (res.tip || 0) + 3;
  W.dirt = Math.min(100, W.dirt + 2);
};
const _partPriceW = partPrice; partPrice = function () { const p = _partPriceW.apply(this, arguments); return S.ws && S.ws.rooms.storage ? Math.round(p * .9) : p; };
const _tickSpinW = tickSpin; tickSpin = function (dt) { if (S.ws && S.ws.coffee === S.day) { S.skills = S.skills || {}; const h = S.skills.hands || 0; S.skills.hands = h + 2; try { return _tickSpinW.apply(this, arguments); } finally { S.skills.hands = h; } } return _tickSpinW.apply(this, arguments); };
// ---- sign in the top bar ----
function updSign() { const W = WS(), lg = document.querySelector('#top .logo'); if (!lg) return; let b = document.getElementById('wsSign'); if (!W.sign.text) { if (b) b.remove(); return; } if (!b) { lg.insertAdjacentHTML('afterend', '<div id="wsSign"></div>'); b = document.getElementById('wsSign'); } b.textContent = W.sign.ic + ' ' + W.sign.text; b.style.background = W.sign.col; }
setInterval(() => { if (typeof S !== 'undefined' && S.ws && UI.screen === 'game' && !document.getElementById('wsSign') && S.ws.sign.text) updSign(); }, 1500);
// ---- modal ----
function openWorkshop(tab) {
  tab = tab || UI.wsTab || 'room'; UI.wsTab = tab; const W = WS();
  const T = [['room', '🏠', tr('Комната', 'Room')], ['rooms', '🚪', tr('Помещения', 'Rooms')], ['care', '🌿', tr('Уход', 'Care')], ['staff', '👷', tr('Персонал', 'Staff')], ['branch', '🏙', tr('Филиалы', 'Branches')], ['me', '🧑‍🔧', tr('Мой мастер', 'My master')], ['sign', '🪧', tr('Вывеска', 'Sign')]];
  modal(`<h2>🏠 ${tr('Мастерская', 'Workshop')} <small>${money(S.money)}</small></h2><div class="bnT">${T.map(t => `<button class="btn ${t[0] === tab ? 'pri' : ''}" data-wt="${t[0]}">${t[1]} ${t[2]}</button>`).join('')}</div><div id="wsB" class="bnB"></div>`, () => {
    document.querySelectorAll('[data-wt]').forEach(b => b.onclick = () => openWorkshop(b.dataset.wt)); WS_T[tab]($('#wsB'), W);
  });
}
const buy = (pr) => { if (S.money < pr) { toast(tr('Не хватает денег', 'Not enough money')); SFX.nope(); return false; } S.money -= pr; updTop(); SFX.cash(); return true; };
const WS_T = {
  room(el, W) {
    const sel = UI.wsPick;
    el.innerHTML = `<p class="dim">${tr('Купи мебель и расставь её по клеткам. Щёлкни по предмету в комнате, чтобы переставить. 6+ предметов — клиенты оставляют больше чаевых.', 'Buy furniture and place it on the grid. Click an item in the room to move it. 6+ items: customers tip more.')}</p>
     <div class="wroom">${Array.from({ length: 60 }, (_, i) => { const f = W.furn.find(q => q.x === i % 10 && q.y === Math.floor(i / 10)); return `<button class="wc ${f ? 'f' : ''}" data-c="${i}">${f ? FURN.find(q => q[0] === f.id)[1] : ''}</button>`; }).join('')}</div>
     <div class="bnL" style="max-height:none">${FURN.map(f => { const own = W.inv[f[0]] || 0, need = f[5] && !W.rooms[f[5]]; return `<button class="btn ${sel === f[0] ? 'pri' : ''}" data-fu="${f[0]}" ${need ? 'disabled' : ''}>${f[1]} ${tr(f[3], f[4])} ${own ? '×' + own : money(f[2])}${need ? ' 🔒' : ''}</button>`; }).join('')}</div>`;
    el.querySelectorAll('[data-fu]').forEach(b => b.onclick = () => { const f = FURN.find(q => q[0] === b.dataset.fu); if (!(W.inv[f[0]] > 0)) { if (!buy(f[2])) return; W.inv[f[0]] = (W.inv[f[0]] || 0) + 1; } UI.wsPick = f[0]; toast(tr('Теперь щёлкни по клетке комнаты', 'Now click a cell in the room')); save(); WS_T.room(el, W); });
    el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const i = +b.dataset.c, x = i % 10, y = Math.floor(i / 10), f = W.furn.find(q => q.x === x && q.y === y);
      if (f) { W.furn = W.furn.filter(q => q !== f); W.inv[f.id] = (W.inv[f.id] || 0) + 1; UI.wsPick = f.id; }
      else if (UI.wsPick && W.inv[UI.wsPick] > 0) { W.furn.push({ id: UI.wsPick, x, y }); W.inv[UI.wsPick]--; if (!W.inv[UI.wsPick]) UI.wsPick = null; SFX.pop(); if (W.furn.length >= 5) unlock('decor'); }
      save(); WS_T.room(el, W); });
  },
  rooms(el, W) {
    el.innerHTML = ROOMS.map(r => `<div class="crow"><b>${r.ic} ${esc(L(r))}</b><span>${esc(tr(...r.d))}</span>${W.rooms[r.id] ? `<span class="good">✓</span>` : S.level < r.lvl ? `<span class="dim">${tr('ур. ', 'lv ')}${r.lvl}</span>` : `<button class="btn" data-rm="${r.id}">${money(r.price)}</button>`}</div>`).join('');
    el.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { const r = ROOMS.find(q => q.id === b.dataset.rm); if (!buy(r.price)) return; W.rooms[r.id] = 1; save(); WS_T.rooms(el, W); });
  },
  care(el, W) {
    const rows = [];
    rows.push(`<div class="crow"><b>🧹 ${tr('Чистота', 'Cleanliness')}</b><div class="calb"><i style="width:${100 - W.dirt}%;background:${W.dirt >= 60 ? '#e5533d' : '#5dbb63'}"></i></div><button class="btn" id="wcClean">${tr('Убрать', 'Clean')}</button></div>`);
    if (hasF('plant')) rows.push(`<div class="crow"><b>🪴 ${tr('Растения', 'Plants')}</b><span>${W.dry >= 3 ? tr('вянут!', 'wilting!') : W.dry ? tr('подсыхают', 'drying') : tr('свежие, +5% чаевых', 'fresh, +5% tips')}</span><button class="btn" id="wcWater" ${W.dry ? '' : 'disabled'}>💧 ${tr('Полить', 'Water')}</button></div>`);
    if (hasF('fish')) rows.push(`<div class="crow"><b>🐠 ${tr('Аквариум', 'Aquarium')}</b><span>${S.day - W.fed >= 3 ? tr('рыбки голодные', 'fish are hungry') : tr('рыбки довольны', 'fish are happy')}</span><button class="btn" id="wcFeed" ${W.fed === S.day ? 'disabled' : ''}>${tr('Покормить', 'Feed')}</button></div>`);
    if (hasF('coffee')) rows.push(`<div class="crow"><b>☕ ${tr('Кофе', 'Coffee')}</b><span>${W.coffee === S.day ? tr('бодрость: винты быстрее весь день', 'energized: faster screws all day') : tr('чашка ускоряет отвёртку на весь день', 'a cup speeds up the screwdriver all day')}</span><button class="btn" id="wcCoffee" ${W.coffee === S.day ? 'disabled' : ''}>$3</button></div>`);
    rows.push(`<div class="crow"><b>🛌 ${tr('Выходной', 'Day off')}</b><span>${tr('Пропустить день: клиентов не будет, работники и филиалы работают, карма +1', 'Skip a day: no customers, staff and branches still work, karma +1')}</span><button class="btn" id="wcOff">${tr('Отдохнуть', 'Rest')}</button></div>`);
    if (!hasF('plant') && !hasF('fish') && !hasF('coffee')) rows.push(`<p class="dim">${tr('Поставь растение, аквариум или кофемашину (вкладка «Комната»), чтобы за ними ухаживать.', 'Place a plant, aquarium or coffee machine (Room tab) to care for them.')}</p>`);
    el.innerHTML = rows.join('') + '<div id="wcG"></div>';
    $('#wcClean').onclick = () => cleanGame($('#wcG'), W, el);
    const w = $('#wcWater'); if (w) w.onclick = () => { W.dry = 0; W.water7++; if (W.water7 >= 7) unlock('gardener'); SFX.ding(); save(); WS_T.care(el, W); };
    const f = $('#wcFeed'); if (f) f.onclick = () => { W.fed = S.day; tone(800, .05, 'sine', .05); save(); WS_T.care(el, W); };
    const c = $('#wcCoffee'); if (c) c.onclick = () => { if (!buy(3)) return; W.coffee = S.day; unlock('barista'); save(); WS_T.care(el, W); };
    $('#wcOff').onclick = () => { if (S.counter || S.phones.some(p => p.owner !== 'me')) { toast(tr('Сначала отдай заказы клиентам', 'Finish your customer orders first')); return; } S.karma = (S.karma || 0) + 1; unlock('dayoff'); S.day++; S.today = { earned: 0, served: 0 }; newDay(); S.queue = []; save(); closeModal(); refreshPanel(); updTop(); toast(tr('Выходной! Клиентов сегодня нет. Завтра — новая смена.', 'Day off! No customers today. A new shift tomorrow.')); };
  },
  staff(el, W) {
    const cap = W.rooms.desk2 ? 3 : 1, workers = W.staff.filter(s => s.kind === 'worker' && !s.branch).length + W.staff.filter(s => s.kind === 'appr').length;
    el.innerHTML = (W.staff.length ? W.staff.map((s, i) => `<div class="crow"><b>${s.kind === 'appr' ? '🎒' : '👷'} ${esc(tr(...s.n))}</b><span>${s.kind === 'appr' ? tr('ученик, учёба ', 'apprentice, training ') + Math.min(6, s.xp) + '/6' : tr('мастер ур. ', 'technician lv ') + s.lvl + ' · ' + tr('чинит простые заказы, ~', 'fixes simple jobs, ~') + money(40 + s.lvl * 25) + tr('/день', '/day') + (s.branch ? ' · ' + tr('в филиале', 'at a branch') : '')}</span><span class="dim">${tr('зарплата ', 'wage ')}${money(s.kind === 'appr' ? 10 : 30 + s.lvl * 10)}</span><button class="btn sm" data-fire="${i}">${tr('Уволить', 'Let go')}</button></div>`).join('') : `<p class="dim">${tr('Пока ты работаешь один.', 'You work alone for now.')}</p>`)
      + `<div class="row3" style="margin-top:10px"><button class="btn pri" id="wsHire" ${S.level < 3 || workers >= cap ? 'disabled' : ''}>👷 ${tr('Нанять мастера', 'Hire a technician')} $100</button><button class="btn" id="wsAppr" ${S.level < 2 || workers >= cap + 1 ? 'disabled' : ''}>🎒 ${tr('Взять ученика', 'Take an apprentice')} $20</button></div><p class="dim">${tr('Столов: ', 'Desks: ')}${cap}. ${S.level < 3 ? tr('Мастера — с 3 уровня.', 'Technicians from level 3.') : ''}</p>`;
    const nm = () => NAMES_W[(W.staff.length + S.day) % NAMES_W.length];
    const h = $('#wsHire'); h.onclick = () => { if (!buy(100)) return; W.staff.push({ kind: 'worker', n: nm(), lvl: 1, xp: 0 }); unlock('hire'); save(); WS_T.staff(el, W); };
    $('#wsAppr').onclick = () => { if (!buy(20)) return; W.staff.push({ kind: 'appr', n: nm(), lvl: 0, xp: 0 }); save(); WS_T.staff(el, W); };
    el.querySelectorAll('[data-fire]').forEach(b => b.onclick = () => { const s = W.staff[+b.dataset.fire]; if (s.branch) { const br = W.branches.find(x => x.id === s.branch); if (br) br.mgr = null; } W.staff.splice(+b.dataset.fire, 1); save(); WS_T.staff(el, W); });
  },
  branch(el, W) {
    const free = W.staff.filter(s => s.kind === 'worker' && !s.branch), price = 1500 * (W.branches.length + 1);
    el.innerHTML = `<p class="dim">${tr('Филиал приносит деньги каждый день, зависит от твоего рейтинга. Нужен свободный мастер-управляющий.', 'A branch earns money every day based on your rating. It needs a free technician as manager.')}</p>` + W.branches.map((b, i) => `<div class="crow"><b>🏪 ${esc(tr(...DISTRICTS[b.d]))}</b><span>${tr('ур. ', 'lv ')}${b.lvl} · ~${money(70 * b.lvl)}${tr('/день', '/day')}</span>${b.lvl < 3 ? `<button class="btn" data-up="${i}">${tr('Улучшить', 'Upgrade')} ${money(800 * b.lvl)}</button>` : '<span class="good">MAX</span>'}</div>`).join('')
      + (W.branches.length < DISTRICTS.length ? `<div class="row3" style="margin-top:10px"><button class="btn pri" id="wsBr" ${S.level < 5 || !free.length ? 'disabled' : ''}>🏪 ${tr('Открыть филиал', 'Open a branch')}: ${esc(tr(...DISTRICTS[W.branches.length]))} — ${money(price)}</button></div><p class="dim">${S.level < 5 ? tr('Филиалы — с 5 уровня.', 'Branches from level 5.') : !free.length ? tr('Найми свободного мастера.', 'Hire a free technician.') : ''}</p>` : '');
    const b = $('#wsBr'); if (b) b.onclick = () => { if (!buy(price)) return; const id = 'b' + Date.now(); free[0].branch = id; W.branches.push({ id, d: W.branches.length, lvl: 1 }); unlock('branch'); save(); WS_T.branch(el, W); };
    el.querySelectorAll('[data-up]').forEach(x => x.onclick = () => { const br = W.branches[+x.dataset.up]; if (!buy(800 * br.lvl)) return; br.lvl++; save(); WS_T.branch(el, W); });
  },
  me(el, W) {
    const M = W.master || (W.master = { male: 1, skin: SKINS[2], hc: '#3b2a1e', hair: 'short', top: '#2f6157', glasses: 0, beard: 0 });
    const opt = (k, vals, lab) => `<div class="set"><label>${lab}</label><div class="thm">${vals.map(v => `<button class="btn sm ${M[k] === v[0] ? 'pri' : ''}" data-mk="${k}" data-mv="${v[0]}">${v[1]}</button>`).join('')}</div></div>`;
    el.innerHTML = `<div class="mst"><canvas id="mCv" width="760" height="500"></canvas><div>${opt('male', [[1, tr('Мужчина', 'Man')], [0, tr('Женщина', 'Woman')]], tr('Кто', 'Who'))}
      ${opt('skin', SKINS.slice(0, 8).map(s => [s, `<i style="background:${s}"></i>`]), tr('Кожа', 'Skin'))}
      ${opt('hair', [['short','Короткая','Short'],['slick','Зализанная','Slick'],['messy','Лохматая','Messy'],['curly','Кудри','Curly'],['long','Длинные','Long'],['bob','Каре','Bob'],['pony','Хвост','Ponytail'],['bun','Пучок','Bun'],['bald','Лысый','Bald']].map(h => [h[0], tr(h[1], h[2])]), tr('Причёска', 'Hair'))}
      ${opt('hc', ['#1d1d20', '#3b2a1e', '#7a4a28', '#c9a06a', '#b8442a', '#9a9a9a', '#5b3fa0'].map(s => [s, `<i style="background:${s}"></i>`]), tr('Цвет волос', 'Hair colour'))}
      ${opt('top', ['#2f6157', '#e8743b', '#2a6fc0', '#3a3c42', '#b23b3b', '#7b2cbf', '#f2f2f2'].map(s => [s, `<i style="background:${s}"></i>`]), tr('Форма мастера', 'Uniform'))}
      ${opt('glasses', [[0, tr('Нет', 'No')], [1, '👓']], tr('Очки', 'Glasses'))}${opt('beard', [[0, tr('Нет', 'No')], [1, tr('Борода', 'Beard')]], tr('Борода', 'Beard'))}</div></div>`;
    const ch = { male: !!M.male, look: { skin: M.skin, hc: M.hc, hair: M.hair, top: M.top, glasses: M.glasses, beard: M.beard && M.male ? M.hc : 0, eye: 'round', eyeC: '#3b2a1e', nose: 'line', brow: 5, mouthW: 1, fw: 1, fh: 1, tie: 0 }, cloth: 'shirt', id: 'master' };
    const cv = $('#mCv'), g = cv.getContext('2d'); let t0 = performance.now(); const loop = () => { if (!document.getElementById('mCv')) return; try { drawPortrait(g, ch, 'happy', false, performance.now() - t0); } catch (e) {} requestAnimationFrame(loop); }; loop();
    el.querySelectorAll('[data-mk]').forEach(b => b.onclick = () => { const k = b.dataset.mk, v = b.dataset.mv; M[k] = ['male', 'glasses', 'beard'].includes(k) ? +v : v; save(); WS_T.me(el, W); });
  },
  sign(el, W) {
    const s = W.sign;
    el.innerHTML = `<p class="dim">${tr('Вывеска видна в верхней панели.', 'The sign shows in the top bar.')}</p><div class="chF"><input id="sgT" maxlength="22" value="${esc(s.text || S.name || '')}" placeholder="${tr('Текст вывески', 'Sign text')}"></div>
     <div class="set"><label>${tr('Значок', 'Icon')}</label><div class="thm">${['🔧', '📱', '⚡', '🛠', '🔌', '💡', '🐱', '⭐', '🔥', '🌿'].map(i => `<button class="btn sm ${s.ic === i ? 'pri' : ''}" data-si="${i}">${i}</button>`).join('')}</div></div>
     <div class="set"><label>${tr('Цвет', 'Colour')}</label><div class="thm">${['#e8743b', '#2f6157', '#2a6fc0', '#b23b3b', '#7b2cbf', '#d4a017', '#222'].map(c => `<button class="btn sm ${s.col === c ? 'pri' : ''}" data-sc="${c}"><i style="background:${c}"></i></button>`).join('')}</div></div>
     <div class="signp" style="background:${s.col}">${s.ic} ${esc(s.text || S.name || '')}</div><button class="btn pri" id="sgOk">${tr('Повесить вывеску', 'Hang the sign')}</button>`;
    $('#sgT').onkeydown = e => e.stopPropagation();
    el.querySelectorAll('[data-si]').forEach(b => b.onclick = () => { s.text = $('#sgT').value; s.ic = b.dataset.si; WS_T.sign(el, W); });
    el.querySelectorAll('[data-sc]').forEach(b => b.onclick = () => { s.text = $('#sgT').value; s.col = b.dataset.sc; WS_T.sign(el, W); });
    $('#sgOk').onclick = () => { s.text = $('#sgT').value.trim().slice(0, 22); save(); updSign(); SFX.ding(); toast(tr('Вывеска висит!', 'The sign is up!')); };
  },
};
function cleanGame(g, W, el) {
  g.innerHTML = `<p>${tr('Щёлкай по пятнам и мусору.', 'Click the stains and litter.')}</p><canvas id="clCv" width="520" height="220" style="cursor:pointer"></canvas>`;
  const cv = $('#clCv'), x = cv.getContext('2d'), n = Math.max(3, Math.round(W.dirt / 8)), sp = Array.from({ length: n }, () => ({ x: 30 + R() * 460, y: 30 + R() * 160, r: 10 + R() * 14, k: pick(['🧻', '🥤', '🔩', '', '', '']) }));
  const draw = () => { x.fillStyle = '#c9a77c'; x.fillRect(0, 0, 520, 220); x.strokeStyle = 'rgba(0,0,0,.08)'; for (let i = 0; i < 520; i += 40) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 220); x.stroke(); } sp.forEach(s => { if (s.k) { x.font = s.r * 1.6 + 'px serif'; x.textAlign = 'center'; x.fillText(s.k, s.x, s.y + s.r * .5); } else { x.fillStyle = 'rgba(70,45,20,.45)'; x.beginPath(); x.ellipse(s.x, s.y, s.r * 1.3, s.r, .4, 0, 7); x.fill(); } }); };
  draw();
  cv._sp = sp; cv.onclick = e => { const b = cv.getBoundingClientRect(), mx = (e.clientX - b.left) * 520 / b.width, my = (e.clientY - b.top) * 220 / b.height; const i = sp.findIndex(s => Math.hypot(s.x - mx, s.y - my) < s.r + 8); if (i < 0) return; sp.splice(i, 1); SFX.scrub && SFX.scrub('brush'); draw(); if (!sp.length) { W.dirt = 0; unlock('tidy'); SFX.ding(); save(); WS_T.care(el, W); toast(tr('Чисто!', 'Spotless!')); } };
}
addEventListener('keydown', e => { if (UI.screen !== 'game' || UI.modal || (e.target && e.target.tagName === 'INPUT')) return; if ('wWцЦ'.includes(e.key)) openWorkshop(); });
setInterval(() => { const j = document.getElementById('bJournal'); if (j && !document.getElementById('bWs')) { j.insertAdjacentHTML('beforebegin', '<button class="tb" id="bWs" title="Workshop (W)" style="font-size:19px">🏠</button>'); document.getElementById('bWs').onclick = () => { if (UI.screen === 'game' && !UI.modal) openWorkshop(); }; } }, 900);
