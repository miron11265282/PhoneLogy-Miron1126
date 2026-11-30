// ===== v15.2 MASTER TREE: an endless master level (fed by all XP) gives points for a big radial skill tree with 7 branches and 57 nodes =====
const TB15 = [ // branch: id, icon, colour, ru, en
  ['hand', '✋', '#e8743b', 'Руки', 'Hands'], ['eye', '🔍', '#2a6fc0', 'Диагностика', 'Diagnostics'], ['volt', '⚡', '#e9b03b', 'Электрика', 'Electrics'], ['peri', '🔌', '#1aa0a0', 'Периферия', 'Peripherals'],
  ['ppl', '🙂', '#c0508a', 'Люди', 'People'], ['biz', '💰', '#3a8a5a', 'Бизнес', 'Business'], ['cozy', '☕', '#8a5ac0', 'Уют', 'Coziness']];
// node: [id, branch, ring, side(-1/0/1), max, effect, per rank, icon, ru, en]
const TN15 = [
  ['root', null, 0, 0, 1, 'xp', 0, '🔧', 'Начало пути', 'The first step'],
  ['h1', 'hand', 1, 0, 3, 'hands', .5, '🪛', 'Быстрая отвёртка', 'Quick driver'], ['h2a', 'hand', 2, -1, 3, 'heat', .5, '🔥', 'Тёплые руки', 'Warm hands'], ['h2b', 'hand', 2, 1, 3, 'clean', .5, '🧽', 'Чистые руки', 'Clean hands'],
  ['h3a', 'hand', 3, -1, 2, 'hands', .5, '⚙️', 'Мышечная память', 'Muscle memory'], ['h3b', 'hand', 3, 1, 2, 'pay', .02, '🧰', 'Аккуратист', 'Neat worker'], ['h4a', 'hand', 4, -1, 3, 'heat', .5, '♨️', 'Фен-мастер', 'Heat-gun master'], ['h4b', 'hand', 4, 1, 3, 'clean', .5, '✨', 'Как новый', 'Like new'], ['h5', 'hand', 5, 0, 1, 'pay', .06, '🏅', 'Золотые руки', 'Golden hands'],
  ['e1', 'eye', 1, 0, 3, 'hidden', .08, '👁', 'Намётанный взгляд', 'Trained eye'], ['e2a', 'eye', 2, -1, 3, 'learn', 2, '🧪', 'Лаборант', 'Lab tech'], ['e2b', 'eye', 2, 1, 3, 'xp', .03, '📓', 'Конспект', 'Notebook'],
  ['e3a', 'eye', 3, -1, 2, 'hidden', .08, '🔦', 'Фонарик', 'Flashlight'], ['e3b', 'eye', 3, 1, 2, 'tip', .03, '🗣', 'Объясняю понятно', 'Clear explainer'], ['e4a', 'eye', 4, -1, 3, 'learn', 2, '🧠', 'Шерлок', 'Sherlock'], ['e4b', 'eye', 4, 1, 3, 'xp', .03, '📚', 'Вечный студент', 'Lifelong learner'], ['e5', 'eye', 5, 0, 1, 'hidden', .2, '🔮', 'Рентген', 'X-ray'],
  ['v1', 'volt', 1, 0, 3, 'learn', 2, '🔋', 'Чувство тока', 'Current sense'], ['v2a', 'volt', 2, -1, 3, 'pay', .015, '🔩', 'Паяльщик', 'Solderer'], ['v2b', 'volt', 2, 1, 3, 'xp', .03, '📈', 'Осциллограф', 'Oscilloscope'],
  ['v3a', 'volt', 3, -1, 2, 'learn', 3, '🧯', 'Без коротких', 'No shorts'], ['v3b', 'volt', 3, 1, 2, 'disc', .03, '🧲', 'Свой припой', 'Own solder'], ['v4a', 'volt', 4, -1, 3, 'pay', .015, '💡', 'Схемотехник', 'Circuit whiz'], ['v4b', 'volt', 4, 1, 3, 'disc', .03, '🔌', 'Склад деталей', 'Parts stock'], ['v5', 'volt', 5, 0, 1, 'learn', 10, '⚡', 'Повелитель тока', 'Lord of current'],
  ['p1', 'peri', 1, 0, 3, 'test', .03, '🖥', 'Тестовый стенд', 'Test bench'], ['p2a', 'peri', 2, -1, 3, 'test', .02, '🎙', 'Звукарь', 'Sound tech'], ['p2b', 'peri', 2, 1, 3, 'pay', .015, '⌨', 'Клавишник', 'Key whisperer'],
  ['p3a', 'peri', 3, -1, 2, 'learn', 2, '🎧', 'Слух', 'Good ears'], ['p3b', 'peri', 3, 1, 2, 'tip', .03, '📷', 'Стример', 'Streamer'], ['p4a', 'peri', 4, -1, 3, 'test', .02, '🕹', 'Геймер', 'Gamer'], ['p4b', 'peri', 4, 1, 3, 'daily', 6, '🖨', 'Офисный мастер', 'Office fixer'], ['p5', 'peri', 5, 0, 1, 'test', .1, '🛰', 'Всё подключено', 'All connected'],
  ['u1', 'ppl', 1, 0, 3, 'tip', .04, '😊', 'Улыбка', 'Smile'], ['u2a', 'ppl', 2, -1, 3, 'mood', .1, '🍪', 'Печеньки', 'Cookies'], ['u2b', 'ppl', 2, 1, 3, 'tip', .03, '🤝', 'Рукопожатие', 'Handshake'],
  ['u3a', 'ppl', 3, -1, 2, 'mood', .1, '🍪', 'Печенье для гостей', 'Cookies for guests'], ['u3b', 'ppl', 3, 1, 2, 'pay', .02, '⭐', 'Отзывы', 'Reviews'], ['u4a', 'ppl', 4, -1, 3, 'mood', .08, '🎁', 'Подарки', 'Gifts'], ['u4b', 'ppl', 4, 1, 3, 'tip', .03, '💬', 'Душа компании', 'Life of the party'], ['u5', 'ppl', 5, 0, 1, 'tip', .15, '❤️', 'Любимый мастер', 'Beloved repairer'],
  ['b1', 'biz', 1, 0, 3, 'disc', .03, '📦', 'Оптом дешевле', 'Bulk discount'], ['b2a', 'biz', 2, -1, 3, 'daily', 5, '🏪', 'Витрина', 'Shop window'], ['b2b', 'biz', 2, 1, 3, 'pay', .015, '🧾', 'Прайс', 'Price list'],
  ['b3a', 'biz', 3, -1, 2, 'daily', 8, '📣', 'Реклама', 'Ads'], ['b3b', 'biz', 3, 1, 2, 'disc', .04, '🚚', 'Поставщик', 'Supplier'], ['b4a', 'biz', 4, -1, 3, 'daily', 8, '🏦', 'Вклад', 'Deposit'], ['b4b', 'biz', 4, 1, 3, 'pay', .02, '📊', 'Бухгалтер', 'Accountant'], ['b5', 'biz', 5, 0, 1, 'daily', 60, '🏢', 'Сеть мастерских', 'Workshop chain'],
  ['c1', 'cozy', 1, 0, 3, 'xp', .03, '🕯', 'Свеча', 'Candle'], ['c2a', 'cozy', 2, -1, 3, 'mood', .06, '🪴', 'Растения', 'Plants'], ['c2b', 'cozy', 2, 1, 3, 'daily', 4, '📻', 'Радио', 'Radio'],
  ['c3a', 'cozy', 3, -1, 2, 'xp', .04, '🐈', 'Кот на столе', 'Cat on the desk'], ['c3b', 'cozy', 3, 1, 2, 'tip', .02, '🎶', 'Плейлист', 'Playlist'], ['c4a', 'cozy', 4, -1, 3, 'mood', .06, '🛋', 'Диванчик', 'Sofa'], ['c4b', 'cozy', 4, 1, 3, 'xp', .04, '🌙', 'Ночная смена', 'Night shift'], ['c5', 'cozy', 5, 0, 1, 'xp', .15, '🏡', 'Дом, милый дом', 'Home sweet home']];
const EFX15 = { hands: ['винты быстрее', 'faster screws', v => '+' + Math.round(v * 30) + '%'], heat: ['клей греется быстрее', 'glue heats faster', v => '+' + Math.round(v * 40) + '%'], clean: ['чистка сильнее', 'stronger cleaning', v => '+' + Math.round(v * 40) + '%'],
  pay: ['к оплате', 'to pay', v => '+' + (v * 100).toFixed(1).replace('.0', '') + '%'], tip: ['к чаевым', 'to tips', v => '+' + Math.round(v * 100) + '%'], xp: ['к опыту', 'to XP', v => '+' + Math.round(v * 100) + '%'], disc: ['скидка на детали', 'parts discount', v => '−' + Math.round(v * 100) + '%'],
  daily: ['каждый день', 'every day', v => '+$' + v], hidden: ['шанс сразу увидеть скрытую поломку', 'chance to spot a hidden fault at once', v => Math.round(v * 100) + '%'], learn: ['за каждую найденную поломку', 'per fault found', v => '+$' + v],
  test: ['за проверку на тест-ПК', 'for testing on the test PC', v => '+' + Math.round(v * 100) + '%'], mood: ['шанс, что клиент придёт в хорошем настроении', 'chance a customer arrives cheerful', v => Math.round(v * 100) + '%'] };
const T15 = () => { if (!S.t15) S.t15 = { xp: Math.max(0, S.xp || 0), sp: 0, n: {}, lv: 0, resp: 0 }; return S.t15; };
const mxp15 = l => 60 + l * 12; // xp needed from level l to l+1
function mlv15(xp) { let l = 1, need = mxp15(1); while (xp >= need && l < 100) { xp -= need; l++; need = mxp15(l); } return { l, cur: xp, need }; }
const pts15 = l => 1 + (l - 1) * 2 + Math.floor(l / 10) * 3; // two points per level, +3 bonus every 10 levels
const spent15 = () => { const T = T15(); return TN15.reduce((a, n) => a + (T.n[n[0]] || 0) * (n[2] >= 5 ? 3 : n[2] >= 3 ? 2 : 1), 0); };
const cost15 = n => n[2] >= 5 ? 3 : n[2] >= 3 ? 2 : 1;
const free15 = () => pts15(mlv15(T15().xp).l) - spent15();
function fx15(k) { const T = T15(); let v = 0; for (const n of TN15) if (n[5] === k) v += (T.n[n[0]] || 0) * n[6]; return v; }
const parents15 = n => { const [id, b, ring, side] = n; if (ring === 0) return []; if (ring === 1) return ['root']; const pre = id[0]; if (ring === 2) return [pre + '1']; if (ring === 5) return [pre + '4a', pre + '4b']; return [pre + (ring - 1) + (side < 0 ? 'a' : 'b')]; };
const open15 = n => { const T = T15(); const ps = parents15(n); return !ps.length || ps.some(p => (T.n[p] || 0) > 0); };
// ---- effects ----
{ const _ax15 = addXP; addXP = function (n) { if (n > 0) { n = Math.round(n * (1 + fx15('xp'))); const T = T15(), before = mlv15(T.xp).l; T.xp += n; const after = mlv15(T.xp).l; if (after > before) setTimeout(() => lvUp15(after), 400); } return _ax15.call(this, n); }; }
for (const [fn, key] of [['tickSpin', 'hands'], ['tickHeat', 'heat']]) { const orig = window[fn]; if (typeof orig !== 'function') continue; const sk = { tickSpin: 'hands', tickHeat: 'heat' }[fn];
  window[fn] = function () { const add = fx15(key); if (!add) return orig.apply(this, arguments); S.skills = S.skills || {}; const h = S.skills[sk] || 0; S.skills[sk] = h + add; try { return orig.apply(this, arguments); } finally { S.skills[sk] = h; } }; }
{ const _sc15 = scrub; scrub = function () { const add = fx15('clean'); if (!add) return _sc15.apply(this, arguments); S.skills = S.skills || {}; const h = S.skills.clean || 0; S.skills.clean = h + add; try { return _sc15.apply(this, arguments); } finally { S.skills.clean = h; } }; }
{ const _pp15 = partPrice; partPrice = function () { return Math.max(1, Math.round(_pp15.apply(this, arguments) * (1 - Math.min(.4, fx15('disc'))))); }; }
{ const _oj = onJobReturn; onJobReturn = function (c, ph, res) { const r = _oj.apply(this, arguments); try { if (res && res.stars >= 3) { const p = fx15('pay'), t = fx15('tip'), te = ph && ph.test15 ? fx15('test') : 0; const add = Math.round((res.pay || 0) * (p + te)); if (add) { res.extra = (res.extra || 0) + add; res.notes && res.notes.push('🌳 ' + tr('Древо мастера: +', 'Master tree: +') + money(add)); } if (t && res.tip) res.tip = Math.round(res.tip * (1 + t)); } } catch (e) {} return r; }; }
{ const _oa = onCustomerArrive; onCustomerArrive = function (j) { _oa.apply(this, arguments); try { if (j && Math.random() < fx15('mood')) j.mood = Math.max(1, (j.mood || 0) + 1); } catch (e) {} }; }
{ const _nd = newDay; newDay = function () { const r = _nd.apply(this, arguments); try { const d = fx15('daily'); if (d) { S.money += d; setTimeout(() => toast('🌳 ' + tr('Древо мастера: доход за день +', 'Master tree: daily income +') + money(d)), 3200); } } catch (e) {} return r; }; }
const learnPay15 = () => { const v = fx15('learn'); if (v) { S.money += v; updTop && updTop(); } };
if (typeof learn14 === 'function') { const _l14 = learn14; learn14 = function (it, msg) { const was = it && it.known; const r = _l14.apply(this, arguments); if (it && !was && it.known) learnPay15(); return r; }; }
if (typeof learn15 === 'function') { const _l15 = learn15; learn15 = function (it) { const r = _l15.apply(this, arguments); if (r) learnPay15(); return r; }; }
setInterval(() => { try { const ph = PH(); if (!ph || ph.h15) return; ph.h15 = 1; const ch = fx15('hidden'); if (!ch || Math.random() > ch) return; for (const id in ph.items) { const it = ph.items[id]; if (it.faults.length && !it.known) { it.known = true; toast('🔮 ' + tr('Чутьё мастера: ', 'Master\'s hunch: ') + L(FAULTS[it.faults[0]].sym)); refreshPanel && refreshPanel(); break; } } } catch (e) {} }, 1500);
// ---- level up banner ----
function lvUp15(l) { const T = T15(); T.lv = l; SFX.level && SFX.level(); const bonus = l % 10 === 0;
  document.body.insertAdjacentHTML('beforeend', `<div class="lu15"><div class="rays"></div><div class="card"><small>${tr('Уровень мастера', 'Master level')}</small><b>${l}</b><span>+${2 + (bonus ? 3 : 0)} ${tr('очка древа', 'tree points')}${bonus ? ' 🎉' : ''}</span><button class="btn pri">🌳 ${tr('Открыть древо', 'Open the tree')}</button></div>${Array.from({ length: 26 }, (_, i) => `<i style="--x:${Math.round(Math.random() * 100)}vw;--d:${(Math.random() * .8).toFixed(2)}s;--c:${TB15[i % 7][2]}"></i>`).join('')}</div>`);
  const el = document.body.lastElementChild; el.querySelector('button').onclick = () => { el.remove(); openTree15(); }; setTimeout(() => el.classList.add('out'), 3600); setTimeout(() => el.remove(), 4200);
  if (l >= 10) unlock('tree15b'); if (l >= 50) unlock('tree15c'); save(); }
ACH.push(['tree15', 'Первая ветка', 'First branch', 'Изучи первый навык древа мастера', 'Learn your first master tree skill'], ['tree15b', 'Десятка', 'Ten', 'Достигни 10-го уровня мастера', 'Reach master level 10'], ['tree15c', 'Полтинник', 'Fifty', 'Достигни 50-го уровня мастера', 'Reach master level 50'], ['tree15d', 'Вершина', 'Summit', 'Изучи любой навык-вершину ветки', 'Learn any branch capstone'], ['tree15e', 'Великое древо', 'The great tree', 'Изучи все 57 узлов древа', 'Learn all 57 tree nodes']);
// ---- the tree screen ----
const TV15 = { sel: 'root', s: 1.04, x: 0, y: 16 };
function pos15(n) { const [, b, ring, side] = n; if (!b) return [0, 0]; const bi = TB15.findIndex(t => t[0] === b), a = bi / TB15.length * Math.PI * 2 - Math.PI / 2 + side * (.2 - ring * .012), r = 70 + ring * 78; return [Math.cos(a) * r, Math.sin(a) * r]; }
function openTree15() {
  const T = T15(); T15();
  modal(`<div class="tr15"><div class="hd"><div><h2>🌳 ${tr('Древо мастера', 'Master tree')}</h2><div class="lv"><b id="trL15"></b><div class="xb"><i id="trX15"></i></div><small id="trXs15"></small></div></div><div class="pt"><span id="trP15"></span><button class="btn sm" id="trR15">↺ ${tr('Сбросить', 'Reset')}</button></div></div>
    <div class="bd"><svg id="trS15" viewBox="-560 -548 1120 1096"></svg><div class="side" id="trI15"></div></div><p class="dim">${tr('Колёсико — масштаб, тяни мышью — двигать. Опыт за любые дела качает уровень мастера, каждый уровень — 2 очка древа.', 'Wheel to zoom, drag to pan. XP from anything raises your master level, each level gives 2 tree points.')}</p></div>`, () => { draw15(); bindPan15(); });
}
function draw15() {
  const svg = $('#trS15'); if (!svg) return; const T = T15(), M = mlv15(T.xp), fr = free15();
  $('#trL15').textContent = tr('Уровень ', 'Level ') + M.l; $('#trX15').style.width = (M.cur / M.need * 100).toFixed(1) + '%'; $('#trXs15').textContent = M.cur + ' / ' + M.need + ' XP'; $('#trP15').innerHTML = `${tr('Очки', 'Points')}: <b>${fr}</b>`;
  let h = '<defs><radialGradient id="g15"><stop offset="0" stop-color="#fff7e6"/><stop offset="1" stop-color="#f1e2c4"/></radialGradient><filter id="gl15"><feGaussianBlur stdDeviation="4"/></filter></defs>';
  h += `<g transform="translate(${TV15.x} ${TV15.y}) scale(${TV15.s})">`;
  h += [1, 2, 3, 4, 5].map(r => `<circle r="${70 + r * 78}" class="ring"/>`).join('');
  TB15.forEach((b, i) => { const a = i / TB15.length * Math.PI * 2 - Math.PI / 2, x = Math.cos(a) * 500, y = Math.sin(a) * 500; h += `<text x="${x.toFixed(0)}" y="${(y + 6).toFixed(0)}" class="bn" fill="${b[2]}">${b[1]} ${tr(b[3], b[4])}</text>`; });
  for (const n of TN15) for (const p of parents15(n)) { const pn = TN15.find(q => q[0] === p), [x1, y1] = pos15(pn), [x2, y2] = pos15(n), on = (T.n[p] || 0) > 0 && (T.n[n[0]] || 0) > 0, col = n[1] ? TB15.find(b => b[0] === n[1])[2] : '#e8743b'; h += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="ed ${on ? 'on' : (T.n[p] || 0) > 0 ? 'av' : ''}" style="--c:${col}"/>`; }
  for (const n of TN15) { const [x, y] = pos15(n), r = n[2] === 0 ? 34 : n[2] === 5 ? 30 : 22, k = T.n[n[0]] || 0, col = n[1] ? TB15.find(b => b[0] === n[1])[2] : '#e8743b', can = open15(n) && k < n[4] && fr >= cost15(n);
    h += `<g class="nd ${k ? 'on' : ''} ${can ? 'can' : ''} ${open15(n) ? '' : 'lock'} ${TV15.sel === n[0] ? 'sel' : ''}" data-n="${n[0]}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" style="--c:${col}">${k ? `<circle r="${r + 6}" class="glow" filter="url(#gl15)"/>` : ''}<circle r="${r}" class="bg"/><text class="ic" y="${r * .32}" font-size="${r * .95}">${n[7]}</text>${n[4] > 1 ? `<text class="rk" y="${r + 15}">${k}/${n[4]}</text>` : ''}</g>`; }
  svg.innerHTML = h + '</g>';
  svg.querySelectorAll('.nd').forEach(g => g.onclick = e => { e.stopPropagation(); TV15.sel = g.dataset.n; draw15(); SFX.click(); });
  info15();
}
function info15() {
  const el = $('#trI15'); if (!el) return; const T = T15(), n = TN15.find(q => q[0] === TV15.sel), k = T.n[n[0]] || 0, br = n[1] ? TB15.find(b => b[0] === n[1]) : null, e = EFX15[n[5]], fr = free15(), can = open15(n) && k < n[4] && fr >= cost15(n);
  el.innerHTML = `<div class="ic" style="--c:${br ? br[2] : '#e8743b'}">${n[7]}</div><h3>${tr(n[8], n[9])}</h3><small>${br ? br[1] + ' ' + tr(br[3], br[4]) : tr('Корень', 'Root')} · ${tr('ранг', 'rank')} ${k}/${n[4]}</small>
    ${n[0] === 'root' ? `<p>${tr('С этого всё начинается. Открывает все 7 веток.', 'Where it all begins. Opens all 7 branches.')}</p>` : `<p><b>${e[2](n[6])}</b> ${tr(e[0], e[1])} ${tr('за ранг', 'per rank')}</p><p class="dim">${tr('Сейчас всего от древа:', 'Total from the tree now:')} <b>${e[2](fx15(n[5]))}</b> ${tr(e[0], e[1])}</p>`}
    <p class="dim">${tr('Стоимость', 'Cost')}: ${cost15(n)} ${tr('очк.', 'pt')}${open15(n) ? '' : ' · ' + tr('сначала изучи соседний узел ближе к центру', 'learn the neighbouring node closer to the centre first')}</p>
    <button class="btn pri" id="trB15" ${can ? '' : 'disabled'}>${k >= n[4] ? '✔ ' + tr('Изучено', 'Learned') : tr('Изучить', 'Learn')}</button>
    <div class="bon15"><h4>${tr('Твои бонусы', 'Your bonuses')}</h4>${Object.keys(EFX15).map(kk => { const v = fx15(kk); return v ? `<div><span>${tr(EFX15[kk][0], EFX15[kk][1])}</span><b>${EFX15[kk][2](v)}</b></div>` : ''; }).join('') || `<div class="dim">${tr('Пока пусто', 'Nothing yet')}</div>`}</div>`;
  $('#trB15').onclick = () => { if (!can) return; T.n[n[0]] = k + 1; unlock('tree15'); if (n[2] === 5) unlock('tree15d'); if (TN15.every(q => (T.n[q[0]] || 0) >= q[4])) unlock('tree15e'); SFX.level && SFX.level(); save(); draw15(); const g = document.querySelector(`.nd[data-n="${n[0]}"]`); g && g.classList.add('pop'); };
  $('#trR15').onclick = () => { const price = T.resp ? 500 : 0; if (price && S.money < price) { toast(tr('Сброс стоит $500', 'A reset costs $500')); return; } if (!spent15()) return; S.money -= price; T.resp++; T.n = {}; toast(tr('Очки возвращены', 'Points refunded') + (price ? ' · −$500' : tr(' · первый сброс бесплатно', ' · first reset is free'))); save(); draw15(); };
}
function bindPan15() {
  const svg = $('#trS15'); let drag = null;
  svg.onwheel = e => { e.preventDefault(); TV15.s = clamp(TV15.s * (e.deltaY < 0 ? 1.12 : .89), .6, 2.4); draw15(); };
  svg.onmousedown = e => { drag = [e.clientX, e.clientY, TV15.x, TV15.y]; };
  window.addEventListener('mousemove', e => { if (!drag || !$('#trS15')) return; const k = 1120 / svg.clientWidth; TV15.x = drag[2] + (e.clientX - drag[0]) * k; TV15.y = drag[3] + (e.clientY - drag[1]) * k; svg.querySelector('g').setAttribute('transform', `translate(${TV15.x} ${TV15.y}) scale(${TV15.s})`); });
  window.addEventListener('mouseup', () => { drag = null; });
}
// top bar badge with the master level
setInterval(() => { if (!S || !S.started) return; const T = T15(), M = mlv15(T.xp), fr = free15(); let b = document.getElementById('ml15');
  if (!b) { const lv = document.getElementById('lvl'); const host = lv && lv.parentElement; if (!host) return; host.insertAdjacentHTML('afterend', `<button id="ml15" title="${tr('Древо мастера', 'Master tree')}"></button>`); b = document.getElementById('ml15'); b.onclick = () => openTree15(); }
  const t = `🌳 ${M.l}${fr > 0 ? ` <i>${fr}</i>` : ''}`; if (b.innerHTML !== t) b.innerHTML = t; }, 1000);
MI12.bTree15 = ['🌳', 'Древо мастера', 'Master tree', '57 навыков в 7 ветках, уровни мастера', '57 skills in 7 branches, master levels'];
try { MENU12[0][4].push('bTree15'); MENU12[5][4].push('bTree15'); CORE12.unshift('bTree15'); } catch (e) {}
document.body.insertAdjacentHTML('beforeend', '<button class="tb" id="bTree15" style="display:none">🌳</button>');
document.getElementById('bTree15').onclick = () => openTree15();
document.head.insertAdjacentHTML('beforeend', `<style>
#ml15{height:34px;border:0;border-radius:17px;background:rgba(255,255,255,.1);color:#f3ead8;font:900 14px Nunito;padding:0 12px;margin-left:8px;cursor:pointer;display:inline-flex;align-items:center;gap:6px}
#ml15:hover{background:rgba(255,255,255,.2)}#ml15 i{font-style:normal;background:#e8743b;color:#fff;border-radius:9px;padding:0 6px;font-size:12px;animation:pl15 1.4s infinite}
@keyframes pl15{50%{box-shadow:0 0 0 5px rgba(232,116,59,.25)}}
#modal .mbox:has(.tr15){width:1240px;max-width:96vw;padding:18px 22px}
.tr15{color:#2b2018}.tr15 .hd{display:flex;justify-content:space-between;align-items:flex-end;gap:20px}.tr15 h2{margin:0 0 6px}
.tr15 .lv{display:flex;align-items:center;gap:10px}.tr15 .lv b{font:900 18px Nunito}.tr15 .xb{width:260px;height:12px;border-radius:6px;background:#efe2c8;overflow:hidden}.tr15 .xb i{display:block;height:100%;background:linear-gradient(90deg,#e8743b,#e9b03b);transition:width .4s}
.tr15 .pt{display:flex;gap:10px;align-items:center;font:800 16px Nunito;margin-right:40px}.tr15 .pt b{color:#e8743b;font-size:22px}
.tr15 .bd{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:14px;margin-top:10px}
#trS15{display:block;width:100%;height:min(600px,64vh);background:radial-gradient(circle,#fff8ea,#efdfbf);border-radius:18px;cursor:grab;user-select:none}
#trS15 .ring{fill:none;stroke:rgba(120,90,60,.12);stroke-width:1.5;stroke-dasharray:4 8}
#trS15 .bn{font:900 23px Nunito;text-anchor:middle;paint-order:stroke;stroke:#fbf1dd;stroke-width:5px}
#trS15 .ed{stroke:rgba(120,90,60,.22);stroke-width:4;stroke-linecap:round}#trS15 .ed.av{stroke:rgba(120,90,60,.45);stroke-dasharray:6 7}
#trS15 .ed.on{stroke:var(--c);stroke-width:6;stroke-dasharray:14 10;animation:fl15 1.2s linear infinite}
@keyframes fl15{to{stroke-dashoffset:-24}}
#trS15 .nd{cursor:pointer;transition:transform .2s}#trS15 .nd .bg{fill:#fffaf0;stroke:rgba(120,90,60,.4);stroke-width:3}
#trS15 .nd.lock{opacity:.45}#trS15 .nd.on .bg{fill:var(--c);stroke:#fff}#trS15 .nd .glow{fill:var(--c);opacity:.55}
#trS15 .nd.can .bg{stroke:var(--c);stroke-width:4;animation:cn15 1.3s ease-in-out infinite}
@keyframes cn15{50%{stroke-width:8}}
#trS15 .nd.sel .bg{stroke:#2b2018;stroke-width:5}#trS15 .nd .ic{text-anchor:middle}#trS15 .nd .rk{text-anchor:middle;font:900 12px Nunito;fill:#5a4a38}
#trS15 .nd.pop{animation:pp15 .5s}@keyframes pp15{40%{transform:scale(1.25)}}
.tr15 .side{overflow:auto;max-height:min(600px,64vh);background:#fbf3e1;border-radius:16px;padding:16px}.tr15 .side .ic{width:64px;height:64px;border-radius:18px;background:var(--c);display:grid;place-items:center;font-size:34px;box-shadow:0 4px 0 rgba(0,0,0,.18)}
.tr15 .side h3{margin:10px 0 2px}.tr15 .side small{color:#7a6a58;font-weight:800}.tr15 .side .btn{width:100%;margin-top:6px}.tr15 .side .btn[disabled]{opacity:.5}
.tr15 .bon15{margin-top:14px;border-top:2px dashed #e3d2b2;padding-top:10px}.tr15 .bon15 h4{margin:0 0 6px}.tr15 .bon15>div{display:flex;justify-content:space-between;font-size:13px;padding:2px 0}.tr15 .dim{color:#7a6a58;font-size:13px}
.lu15{position:fixed;inset:0;z-index:60;display:grid;place-items:center;pointer-events:none;transition:opacity .5s}.lu15.out{opacity:0}
.lu15 .rays{position:absolute;width:900px;height:900px;background:repeating-conic-gradient(rgba(255,214,140,.22) 0 10deg,transparent 10deg 20deg);border-radius:50%;animation:ry15 6s linear infinite;mask:radial-gradient(circle,#000 20%,transparent 65%)}
@keyframes ry15{to{transform:rotate(360deg)}}
.lu15 .card{position:relative;pointer-events:auto;background:#fffaf0;border-radius:26px;padding:26px 44px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.4);animation:lc15 .6s cubic-bezier(.2,1.6,.4,1)}
@keyframes lc15{from{transform:scale(.3) rotate(-8deg);opacity:0}}
.lu15 .card small{display:block;font:800 15px Nunito;color:#7a6a58}.lu15 .card b{display:block;font:900 84px/1 Nunito;color:#e8743b;text-shadow:0 4px 0 #f1d4b8}.lu15 .card span{display:block;font:800 16px Nunito;margin:8px 0 14px;color:#2b2018}
.lu15 i{position:absolute;top:-20px;left:var(--x);width:10px;height:16px;background:var(--c);border-radius:3px;animation:cf15 2.6s var(--d) ease-in forwards}
@keyframes cf15{to{transform:translateY(110vh) rotate(720deg)}}
</style>`);
if (typeof GUIDE12 !== 'undefined') GUIDE12.tree15 = ['🌳', 'Древо мастера', 'Master tree', ['Весь опыт качает уровень мастера (до 100), значок 🌳 вверху.', 'Каждый уровень — 2 очка древа, каждый 10-й — ещё +3.', '7 веток: руки, диагностика, электрика, периферия, люди, бизнес, уют.', 'Первый сброс очков бесплатный, потом $500.'], ['All XP raises your master level (up to 100), the 🌳 badge on top.', 'Every level gives 2 tree points, every 10th gives +3 more.', '7 branches: hands, diagnostics, electrics, peripherals, people, business, coziness.', 'The first reset is free, then $500.']];
