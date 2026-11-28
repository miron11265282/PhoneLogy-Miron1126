// ===== v6.4 INTERFACE & ONLINE: themes, text size, gamepad, profile, weekly tournament, daily challenge, patch notes =====
ACH.push(['theme', 'Свой стиль', 'Own style', 'Смени тему оформления', 'Change the theme'],
  ['pad', 'Геймер', 'Gamer', 'Поиграй с геймпадом', 'Play with a gamepad'],
  ['tourn', 'Чемпион недели', 'Champion of the week', 'Займи 1 место в турнире недели', 'Take 1st place in the weekly tournament'],
  ['daily', 'Каждый день', 'Every day', 'Выполни ежедневное испытание', 'Complete a daily challenge']);
// ---- themes & text size ----
const THEMES = [['warm', 'Тёплая', 'Warm', '#e8743f'], ['dark', 'Ночная', 'Night', '#7c8cff'], ['neon', 'Неон', 'Neon', '#ff3fa4'], ['pastel', 'Пастель', 'Pastel', '#9fd3c7'], ['forest', 'Лес', 'Forest', '#5b9a5b'], ['mono', 'Контраст', 'Contrast', '#000000']];
function applyTheme() { document.body.dataset.theme = (S.set && S.set.theme) || 'warm'; document.documentElement.style.setProperty('--uiz', (S.set && S.set.uiz) || 1); }
setInterval(() => { if (typeof S !== 'undefined' && S.set && document.body.dataset.theme !== (S.set.theme || 'warm')) applyTheme(); }, 700);
const _openSettings6 = openSettings;
openSettings = function () {
  _openSettings6.apply(this, arguments);
  const box = document.querySelector('.mbox'); if (!box) return;
  const rows = `<div class="set"><label>${tr('Тема', 'Theme')}</label><div class="thm">${THEMES.map(t => `<button class="btn sm ${(S.set.theme || 'warm') === t[0] ? 'pri' : ''}" data-th="${t[0]}"><i style="background:${t[3]}"></i>${tr(t[1], t[2])}</button>`).join('')}</div></div>
   <div class="set"><label>${tr('Размер текста в окнах', 'Window text size')}</label><input type="range" min=".85" max="1.3" step=".05" value="${S.set.uiz || 1}" id="sUiz"></div>
   <div class="set"><label>${tr('Помощь при сборке', 'Assembly assist')}</label><button class="btn sm ${S.set.assist !== false ? 'pri' : ''}" id="sAsm">${S.set.assist !== false ? tr('Вкл', 'On') : tr('Выкл', 'Off')}</button></div>
   <div class="set"><label>${tr('Геймпад', 'Gamepad')}</label><span class="dim">${GP.on ? '🎮 ' + tr('подключён', 'connected') : tr('подключи и нажми любую кнопку', 'connect and press any button')}</span></div>`;
  const anchor = box.querySelector('#instRow') || box.lastElementChild; anchor.insertAdjacentHTML('beforebegin', rows);
  box.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { S.set.theme = b.dataset.th; applyTheme(); unlock('theme'); save(); openSettings(); });
  $('#sUiz').oninput = e => { S.set.uiz = +e.target.value; applyTheme(); save(); };
  $('#sAsm').onclick = () => { S.set.assist = S.set.assist === false; save(); openSettings(); };
};
// ---- gamepad ----
const GP = { on: false, x: 800, y: 450, prev: [], down: false };
addEventListener('gamepadconnected', () => { GP.on = true; unlock('pad'); toast('🎮 ' + tr('Геймпад: стик — курсор, A — клик, B — назад, X — включить, Y — перевернуть, LB/RB — инструменты', 'Gamepad: stick = cursor, A = click, B = back, X = power, Y = flip, LB/RB = tools')); });
addEventListener('gamepaddisconnected', () => { GP.on = false; const c = document.getElementById('gpCur'); if (c) c.remove(); });
function gpClient() { const r = $('#stage').getBoundingClientRect(); return { cx: r.left + GP.x * SCALE, cy: r.top + GP.y * SCALE }; }
function gpFire(type, btn) {
  const { cx, cy } = gpClient(), el = document.elementFromPoint(cx, cy); if (!el) return;
  const o = { clientX: cx, clientY: cy, button: btn || 0, bubbles: true, cancelable: true };
  if (UI.modal || UI.screen !== 'game') { if (type === 'mouseup' && !btn) el.click(); return; }
  el.dispatchEvent(new MouseEvent(type, o)); if (type === 'mousedown' && btn === 2) el.dispatchEvent(new MouseEvent('contextmenu', o));
}
function gpLoop(ts) {
  requestAnimationFrame(gpLoop);
  const pads = navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : []; const g = pads[0]; if (!g) return;
  GP.on = true; const dt = Math.min(.05, (ts - (GP.t || ts)) / 1000); GP.t = ts;
  const dz = v => Math.abs(v) < .15 ? 0 : v, ax = dz(g.axes[0] || 0), ay = dz(g.axes[1] || 0), ry = dz(g.axes[3] || 0);
  if (ax || ay) { GP.x = clamp(GP.x + ax * 900 * dt, 0, 1600); GP.y = clamp(GP.y + ay * 900 * dt, 0, 900); gpFire('mousemove'); }
  if (ry && UI.screen === 'game' && !UI.modal) zoomAt({ x: GP.x, y: GP.y }, ry < 0 ? 1 + .9 * dt : 1 / (1 + .9 * dt));
  let c = document.getElementById('gpCur'); if (!c) { document.body.insertAdjacentHTML('beforeend', '<div id="gpCur"></div>'); c = document.getElementById('gpCur'); }
  const { cx, cy } = gpClient(); c.style.transform = `translate(${cx}px,${cy}px)`; c.style.display = UI.modal || UI.screen !== 'game' ? 'block' : 'none';
  const b = g.buttons.map(x => x.pressed), was = i => GP.prev[i], hit = i => b[i] && !was(i), rel = i => !b[i] && was(i);
  if (hit(0)) gpFire('mousedown'); if (rel(0)) gpFire('mouseup');
  if (hit(1)) { if (UI.modal) closeModal(); else gpFire('mousedown', 2); }
  const key = k => dispatchEvent(new KeyboardEvent('keydown', { key: k }));
  if (hit(2)) key('t'); if (hit(3)) key('f'); if (hit(9)) key('j'); if (hit(8)) key('c');
  if (hit(4) || hit(5)) { const i = TOOLS.findIndex(t => t.id === UI.tool), n = (i + (hit(5) ? 1 : -1) + TOOLS.length) % TOOLS.length; setTool(TOOLS[n].id); }
  if (hit(12)) key('o'); if (hit(13)) key('b'); if (hit(14)) key('i'); if (hit(15)) key('m');
  GP.prev = b;
}
requestAnimationFrame(gpLoop);
// ---- play time ----
setInterval(() => { if (typeof S !== 'undefined' && UI.screen === 'game' && !document.hidden) S.playT = (S.playT || 0) + 10; }, 10000);
// ---- profile ----
const AVAS = ['🧑‍🔧', '👩‍🔧', '🦊', '🐱', '🐼', '🤖', '👾', '🦉', '🐸', '🐧', '🦄', '🐙'];
function openProfile() {
  const st = S.stats, all = ACH.length, got = Object.keys(S.ach || {}).length, five = st.stars.filter(s => s === 5).length, h = Math.floor((S.playT || 0) / 3600), m = Math.floor((S.playT || 0) % 3600 / 60);
  const tiles = [[tr('Уровень', 'Level'), S.level], [tr('День', 'Day'), S.day], [tr('Починено', 'Fixed'), st.fixed], [tr('Заработано', 'Earned'), money(S.earned || 0)], [tr('Оценок 5★', '5★ ratings'), five], [tr('Достижения', 'Achievements'), got + '/' + all], [tr('Карма', 'Karma'), S.karma || 0], [tr('Слава', 'Fame'), S.fame || 0], [tr('Рекордов в мини-играх', 'Mini-game records'), Object.keys(S.mg || {}).length], [tr('В игре', 'Played'), h + tr(' ч ', 'h ') + m + tr(' мин', 'm')]];
  modal(`<h2>👤 ${tr('Профиль мастера', 'Master profile')}</h2><div class="prof"><div class="pava">${S.ava || AVAS[0]}</div><div><h3>${esc(S.name || '—')}</h3><div class="avs">${AVAS.map(a => `<button data-av="${a}" class="${a === S.ava ? 'on' : ''}">${a}</button>`).join('')}</div></div></div>
   <div class="sum prs">${tiles.map(t => `<div><b>${t[1]}</b><span>${t[0]}</span></div>`).join('')}</div>
   <div class="row3"><button class="btn pri" id="pCopy">📋 ${tr('Скопировать карточку', 'Copy profile card')}</button><button class="btn" id="pTour">🏆 ${tr('Турнир недели', 'Weekly tournament')}</button><button class="btn" id="pNotes">📜 ${tr('История версий', 'Patch notes')}</button></div>`, () => {
    document.querySelectorAll('[data-av]').forEach(b => b.onclick = () => { S.ava = b.dataset.av; save(); openProfile(); });
    $('#pCopy').onclick = () => { const t = `${S.ava || AVAS[0]} ${S.name} · PhoneLogy\n` + tiles.map(x => x[0] + ': ' + x[1]).join('\n') + '\nhttps://miron11265282.github.io/PhoneLogy-Miron1126/'; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast(tr('Скопировано!', 'Copied!'))).catch(() => toast(tr('Не удалось скопировать', 'Copy failed'))); };
    $('#pTour').onclick = openTournament; $('#pNotes').onclick = openPatchNotes;
  });
}
// ---- weekly tournament (seeded rivals) + daily challenge ----
const weekNo = () => Math.floor((Date.now() / 864e5 + 3) / 7);
function seeded(s) { return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }; }
const TOUR_NAMES = [['Ашот', 'Ashot'], ['Олег', 'Oleg'], ['Света-паяльник', 'Sveta the Iron'], ['Дед Макар', 'Grandpa Makar'], ['Кибер-Лёша', 'Cyber Lyosha'], ['Мастер Ли', 'Master Li'], ['Зина', 'Zina']];
function tourState() {
  const w = weekNo(); if (!S.tour || S.tour.w !== w) { if (S.tour && S.tour.w === w - 1) tourPrize(S.tour); S.tour = { w, pts: 0, paid: 0 }; }
  return S.tour;
}
function tourTable(T) {
  const rnd = seeded(T.w * 977), prog = clamp(((Date.now() / 864e5 + 3) / 7 - T.w), 0, 1);
  const rows = TOUR_NAMES.map(n => ({ n: tr(n[0], n[1]), p: Math.round((60 + rnd() * 340) * (.15 + .85 * prog)) }));
  rows.push({ n: (S.ava || AVAS[0]) + ' ' + (S.name || tr('Ты', 'You')), p: T.pts, me: 1 });
  return rows.sort((a, b) => b.p - a.p);
}
function tourPrize(T) { const place = tourTable(T).findIndex(r => r.me) + 1; const prize = [0, 500, 250, 120][place] || 0; if (prize) { S.money += prize; S.pendingTour = tr(`Итоги турнира: ${place} место, приз ${money(prize)}!`, `Tournament results: place ${place}, prize ${money(prize)}!`); if (place === 1) unlock('tourn'); } }
const CHALLENGES = [
  { id: 'five3', ru: 'Получи три оценки 5★', en: 'Get three 5★ ratings', n: 3, ev: 'five' },
  { id: 'earn', ru: 'Заработай $400', en: 'Earn $400', n: 400, ev: 'earn' },
  { id: 'clean', ru: 'Верни 2 идеально чистых устройства', en: 'Return 2 spotless devices', n: 2, ev: 'clean' },
  { id: 'serve4', ru: 'Обслужи 4 клиентов', en: 'Serve 4 customers', n: 4, ev: 'serve' },
  { id: 'tests', ru: 'Проведи 10 тестов в сервисном меню', en: 'Run 10 service menu tests', n: 10, ev: 'test' },
];
function dailyCh() { const d = Math.floor(Date.now() / 864e5); if (!S.daily || S.daily.d !== d) S.daily = { d, id: CHALLENGES[d % CHALLENGES.length].id, v: 0, done: 0 }; return S.daily; }
function dailyEv(ev, v) {
  const D = dailyCh(), C = CHALLENGES.find(c => c.id === D.id); if (D.done || C.ev !== ev) return;
  D.v += v || 1; if (D.v >= C.n) { D.done = 1; S.money += 150; addXP(40); unlock('daily'); toast('✅ ' + tr('Испытание дня выполнено! +$150', 'Daily challenge complete! +$150')); SFX.ding(); }
}
const _onRet64 = onJobReturn;
onJobReturn = function (c, ph, res) {
  _onRet64.apply(this, arguments);
  const T = tourState(); T.pts += res.stars * 10 + (res.stars === 5 ? 15 : 0) + Math.max(0, Math.round((res.pay || 0) / 20));
  dailyEv('serve'); if (res.stars === 5) dailyEv('five'); dailyEv('earn', (res.pay || 0) + (res.tip || 0)); if (grimeLeft(ph) < .02) dailyEv('clean');
};
const _osResult6 = typeof osResult === 'function' ? osResult : null;
if (_osResult6) osResult = function () { dailyEv('test'); return _osResult6.apply(this, arguments); };
function openTournament() {
  const T = tourState(), rows = tourTable(T), D = dailyCh(), C = CHALLENGES.find(c => c.id === D.id);
  const left = Math.ceil((1 - clamp(((Date.now() / 864e5 + 3) / 7 - T.w), 0, 1)) * 7);
  modal(`<h2>🏆 ${tr('Турнир недели', 'Weekly tournament')} <small>#${T.w % 1000} · ${tr('осталось', 'left')} ${left} ${tr('дн.', 'd')}</small></h2>
   <p class="dim">${tr('Очки: звёзды ×10, бонус за 5★ и за выручку. Призы: 1 место $500, 2 — $250, 3 — $120.', 'Points: stars ×10, bonus for 5★ and revenue. Prizes: 1st $500, 2nd $250, 3rd $120.')}</p>
   ${rows.map((r, i) => `<div class="crow ${r.me ? 'me' : ''}"><b>${['🥇', '🥈', '🥉'][i] || (i + 1) + '.'}</b><span>${esc(r.n)}</span><b>${r.p}</b></div>`).join('')}
   <h3 style="margin-top:14px">📅 ${tr('Испытание дня', 'Daily challenge')}</h3><div class="crow"><span>${esc(L(C))}</span><b>${D.done ? '✅' : Math.min(D.v, C.n) + ' / ' + C.n}</b><span class="dim">+$150</span></div>`);
}
// ---- patch notes ----
const PATCH = [
  ['6.4', 'Темы оформления, размер текста, геймпад, профиль, турнир недели, испытание дня, история версий, вики на сайте.', 'Themes, text size, gamepad, profile, weekly tournament, daily challenge, patch notes, wiki on the site.'],
  ['6.3', 'Город: выезды, свалка, конкуренты, реклама, налоги, утренние новости, карма.', 'City: house calls, junkyard, rivals, ads, taxes, morning news, karma.'],
  ['6.2', 'Стенд: тепловизор, осциллограф, реболл, пайка, калибровка, копии деталей, износ инструментов.', 'Bench: thermal camera, oscilloscope, reball, soldering, calibration, fake parts, tool wear.'],
  ['6.1', 'Живые лица, одежда, звёзды-пародии, сюжетные клиенты, гарантия.', 'Living faces, clothes, celebrity parodies, story customers, warranty.'],
  ['6.0', 'Проверка сборки, ОС марок, пароль клиента, 22 мини-игры.', 'Assembly check, brand OSes, customer passcode, 22 mini-games.'],
  ['5.3', 'Свои внутренности у каждой модели, 10 новых деталей.', 'Unique internals per model, 10 new parts.'],
  ['5.2', 'Сервисное меню телефона, новые портреты, автообновление.', 'Phone service menu, new portraits, auto-update.'],
  ['5.0', '175 устройств, 245 клиентов, город, погода, питомцы, аукцион, банк.', '175 devices, 245 customers, weather, pets, auction, bank.'],
  ['4.0', 'Вид сверху, разборка по слоям, магазин, взлом, достижения.', 'Top-down view, layered disassembly, shop, hacking, achievements.'],
];
function openPatchNotes() { modal(`<h2>📜 ${tr('История версий', 'Patch notes')}</h2><div class="wn">${PATCH.map(p => `<div><span>v${p[0]}</span><p>${esc(tr(p[1], p[2]))}</p></div>`).join('')}</div>`); }
// ---- top bar buttons + tournament results ----
setInterval(() => {
  const j = document.getElementById('bJournal');
  if (j && !document.getElementById('bProf')) { j.insertAdjacentHTML('beforebegin', '<button class="tb" id="bProf" title="Profile (P)" style="font-size:19px">👤</button><button class="tb" id="bTour" title="Tournament" style="font-size:19px">🏆</button>'); $('#bProf').onclick = () => { if (UI.screen === 'game' && !UI.modal) openProfile(); }; $('#bTour').onclick = () => { if (UI.screen === 'game' && !UI.modal) openTournament(); }; }
  if (typeof S !== 'undefined' && S.name && UI.screen === 'game' && !UI.modal) { tourState(); if (S.pendingTour) { const t = S.pendingTour; S.pendingTour = null; save(); toast('🏆 ' + t); } }
}, 900);
addEventListener('keydown', e => { if (UI.screen !== 'game' || UI.modal || (e.target && e.target.tagName === 'INPUT')) return; if ('pPзЗ'.includes(e.key)) openProfile(); });
