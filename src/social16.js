// ===== v16.5: сюжетные постоянные клиенты, обмен мастерскими по коду, задания недели =====
// ---- 5 new returning customers with their own little stories ----
const ARCS16 = [
  { key: 'lena', name: ['Лена-фотограф', 'Lena the photographer'], male: 0, minDay: 3, price: 1.2, bio: ['Снимает свадьбы с дрона. Вечно в дороге.', 'Shoots weddings from a drone. Always on the road.'],
    look: { skin: '#f1c9a8', hair: 'bob', hc: '#2b1d14', top: '#d17a5a', eye: 'big', eyeC: '#4a3a2a', nose: 'small', blush: 1, brow: 3, mouthW: 1, fw: .95, fh: 1, cloth: 'jacket' }, fam: ['cl'],
    steps: [
      { model: 'g16_drone0', faults: ['rotor_bent'], greet: ['Привет! Мой дрон поцеловался с берёзой прямо на свадьбе. Жених смеялся, я — нет.', 'Hi! My drone kissed a birch tree right at a wedding. The groom laughed, I did not.'], thanks: ['Летит ровно! Пришлю вам лучший кадр со свадьбы.', 'It flies straight! I will send you the best shot from the wedding.'] },
      { model: 'gs20', faults: ['cam_dead'], greet: ['Снова я. Теперь телефон: камера не включается, а мне клиентам превью слать.', 'Me again. Now my phone: the camera is dead and I need to send previews to clients.'], thanks: ['Ура, превью ушли вовремя. Вы меня спасаете.', 'Yay, previews went out on time. You keep saving me.'] },
      { model: 'g16_drone1', faults: ['camglass_crack'], greet: ['Купила дрон побольше — и сразу поцарапала стекло камеры о камень. Классика.', 'I bought a bigger drone and instantly scratched the camera glass on a rock. Classic.'], thanks: ['Кадры снова чистые. Можно повешу вашу визитку в студии?', 'Shots are clean again. Can I pin your card in my studio?'] },
      { model: 'g16_drone1', faults: ['bat_swollen'], bonus: 150, greet: ['У меня выставка! Батарея вздулась, а завтра съёмка с высоты. Помогите!', 'I have an exhibition! The battery swelled and tomorrow I shoot from above. Help!'], thanks: ['Выставка будет! Одна фотография — вашей мастерской сверху. Держите подарок.', 'The show is on! One photo is your shop from above. Here is a gift.'] }] },
  { key: 'misha', name: ['Миша-школьник', 'Misha the schoolkid'], male: 1, minDay: 4, price: .8, bio: ['Шестиклассник. Копит на всё сам.', 'A sixth-grader. Saves up for everything himself.'],
    look: { skin: '#f3d1b5', hair: 'short', hc: '#c48a3a', top: '#3d7bd9', eye: 'big', eyeC: '#3f5f8a', nose: 'small', freck: 1, brow: 2, mouthW: .85, fw: .9, fh: .9, cloth: 'hoodie' }, fam: ['cl'],
    steps: [
      { model: 'g16_buds0', faults: ['spk_rattle'], greet: ['Здрасьте… левый наушник хрипит. Я на них полгода копил.', 'Hi… the left earbud crackles. I saved up for half a year.'], thanks: ['Звучит! Я всем в классе про вас расскажу.', 'It works! I will tell my whole class about you.'] },
      { model: 'g16_buds2', faults: ['bat_worn'], greet: ['Это опять я. Кейс садится за час. Мама говорит, это потому что я ночью слушаю…', 'Me again. The case dies in an hour. Mum says it is because I listen at night…'], thanks: ['Держит весь день! Только маме не говорите, что ночью.', 'Lasts all day! Just do not tell mum about the nights.'] },
      { model: 'ipad10', faults: ['screen_crack'], greet: ['Беда. Уронил школьный планшет. Учительница сказала — сначала к вам, потом к ней.', 'Trouble. I dropped my school tablet. The teacher said: you first, then her.'], thanks: ['Как новый! Можно я буду приходить смотреть, как вы чините?', 'Like new! Can I come and watch you repair stuff?'] },
      { model: 'g16_speaker0', faults: ['spk_dust13'], bonus: 60, greet: ['Я сам разобрал колонку и… собрать не смог. Научите?', 'I took my speaker apart myself and… could not put it back. Teach me?'], thanks: ['Я понял, как шлейфы работают! Когда вырасту — открою мастерскую рядом. Шучу. Наверное.', 'I get how cables work now! When I grow up I will open a shop next door. Kidding. Probably.'] }] },
  { key: 'vera', name: ['Бабушка Вера', 'Grandma Vera'], male: 0, minDay: 5, price: 1, bio: ['Пенсионерка. Внуки подарили умную колонку.', 'Retired. Her grandkids gave her a smart speaker.'],
    look: { skin: '#efd0b8', hair: 'bun', hc: '#d6d6d6', top: '#9a6fb0', eye: 'sleepy', eyeC: '#4a4a4a', nose: 'small', blush: 1, brow: 1, mouthW: .9, fw: 1, fh: 1, glasses: 1, cloth: 'sweater' }, fam: ['cl'],
    steps: [
      { model: 'g16_smartspk0', faults: ['mic_deaf'], greet: ['Милый, колонка меня не слышит. Я ей «погода», а она молчит. Обиделась, что ли?', 'Dear, my speaker cannot hear me. I say "weather" and it stays quiet. Is it offended?'], thanks: ['Слышит! И про погоду рассказала. Пирожков вам в следующий раз принесу.', 'It hears me! Told me the weather too. I will bring you pies next time.'] },
      { model: 'nk3310', faults: ['keypad_dirty'], greet: ['Это мой старенький телефон. Кнопки залипают — варенье, наверное. С пирожками принесла!', 'This is my old phone. The keys stick, jam I suppose. I brought the pies!'], thanks: ['Кнопочки как новенькие. Кушайте пирожки, пока тёплые.', 'The keys are like new. Eat the pies while they are warm.'] },
      { model: 'gtabs8', faults: ['bat_worn'], greet: ['Планшет быстро садится, а я по нему с внуками по видео говорю. Каждый вечер!', 'The tablet dies fast and I video-call my grandkids on it. Every evening!'], thanks: ['Теперь до конца разговора хватает. Внук привет передаёт мастеру!', 'It lasts the whole call now. My grandson says hi to the repair person!'] },
      { model: 'g16_smartspk2', faults: ['no_signal'], bonus: 80, greet: ['Внуки подарили новую колонку побольше, а она к интернету не цепляется. Я уж без вас никуда.', 'The grandkids gave me a bigger speaker and it will not connect. I cannot do without you.'], thanks: ['Играет мою любимую песню! Вы теперь у меня в записной книжке под звёздочкой.', 'It plays my favourite song! You are in my notebook with a star now.'] }] },
  { key: 'tim', name: ['Диджей Тим', 'DJ Tim'], male: 1, minDay: 6, price: 1.3, bio: ['Играет на вечеринках во дворе. Громко.', 'Plays at yard parties. Loudly.'],
    look: { skin: '#a86b4a', hair: 'curly', hc: '#1d1410', top: '#222222', eye: 'narrow', eyeC: '#2a1a10', nose: 'wide', brow: 3, mouthW: 1.1, fw: 1, fh: 1.05, cloth: 'tee' }, fam: ['cl'],
    steps: [
      { model: 'g16_speaker1', faults: ['spk_mesh'], greet: ['Йо! Колонка на басах дребезжит. Сегодня вечеринка, выручай!', 'Yo! The speaker rattles on the bass. Party tonight, help me out!'], thanks: ['Бас чистый! Заходи вечером, поставлю трек для мастерской.', 'Clean bass! Drop by tonight, I will play a track for the shop.'] },
      { model: 'g16_speaker1', faults: ['ant_bent'], greet: ['Блютуз отваливается посреди трека. Народ в шоке, я в шоке.', 'Bluetooth drops mid-track. The crowd is shocked, I am shocked.'], thanks: ['Ни одного обрыва за вечер. Ты легенда.', 'Not a single drop all night. You are a legend.'] },
      { model: 'ai12', faults: ['spk_dead'], greet: ['Телефон, с которого я всё ставлю, замолчал. Без него я просто парень с колонкой.', 'The phone I DJ from went silent. Without it I am just a guy with a speaker.'], thanks: ['Снова в деле! Записал тебе микс, называется «Отвёртка».', 'Back in business! I made you a mix called "Screwdriver".'] },
      { model: 'g16_speaker2', faults: ['bat_worn'], bonus: 120, greet: ['Большой фестиваль в парке! Колонка садится через час. Это мой шанс!', 'A big festival in the park! My speaker dies in an hour. This is my chance!'], thanks: ['Отыграл до утра! Со сцены крикнул название твоей мастерской. Держи гонорар.', 'Played till dawn! I shouted your shop name from the stage. Here is your cut.'] }] },
  { key: 'nika', name: ['Ника-курьер', 'Nika the courier'], male: 0, minDay: 7, price: 1, bio: ['Развозит заказы на самокате. Телефон — её всё.', 'Delivers orders on a scooter. Her phone is everything.'],
    look: { skin: '#e8b996', hair: 'pony', hc: '#5a2a1a', top: '#f2b134', eye: 'big', eyeC: '#3a2a1a', nose: 'small', brow: 3, mouthW: 1, fw: .95, fh: 1, cloth: 'jacket' }, fam: ['cl'],
    steps: [
      { model: 'a13', faults: ['screen_crack'], greet: ['Привет! Уронила телефон на асфальт, а у меня три заказа горят. Можно быстро?', 'Hi! Dropped my phone on the asphalt and I have three orders burning. Can you be quick?'], thanks: ['Успела все три! Кофе за мной.', 'Made all three! Coffee is on me.'] },
      { model: 'a13', faults: ['port_lint'], greet: ['Зарядка не вставляется. В кармане куртки, видимо, целый склад пыли.', 'The charger will not go in. My jacket pocket must be a dust warehouse.'], thanks: ['Заряжается! Сколько там было пыли — жуть.', 'It charges! So much dust in there, scary.'] },
      { model: 'aws7', faults: ['bat_worn'], greet: ['Часы считают шаги и заказы. Сели к обеду. А мне до вечера бегать.', 'My watch counts steps and orders. Dead by lunch, and I run till evening.'], thanks: ['Двадцать тысяч шагов и ещё заряд остался!', 'Twenty thousand steps and still some charge left!'] },
      { model: 'a13', faults: ['bat_swollen'], bonus: 90, greet: ['Задняя крышка приподнялась. Это ведь плохо, да? Меня повысили до старшего курьера, нельзя без телефона!', 'The back is lifting up. That is bad, right? I just got promoted to senior courier, I need my phone!'], thanks: ['Безопасно и работает. Буду всем новеньким советовать вас. Держите премию!', 'Safe and working. I will send every newbie to you. Take a bonus!'] }] },
];
for (const a of ARCS16) {
  a.steps = a.steps.filter(s => MODEL(s.model));
  if (!a.steps.length) continue; ARCS.push(a);
  const tk = 'st_' + a.key; TRAITS[tk] = { ru: a.bio[0], en: a.bio[1], tip: 1.3, pay: a.price || 1 };
  LIKES[tk] = 'warm'; TLINES.greet[tk] = [a.steps[0].greet]; TLINES.thanks[tk] = [a.steps[0].thanks]; TLINES.sad[tk] = [['Эх… я думал(а), вы лучше.', 'Oh… I thought you were better.']]; TLINES.haggle[tk] = TLINES.haggle._ || TLINES.haggle.kind;
  CHARS.push({ id: tk, ru: a.name[0], en: a.name[1], male: a.male, pitch: a.male ? .85 : 1.2, rate: 1, vol: .9, voiceSeed: 500 + a.key.length * 13, look: a.look, fam: a.fam, trait: tk, gen: 1, story: 1, custom: .1, cloth: a.look.cloth, bio: { ru: a.bio[0], en: a.bio[1] } });
}
// faults are checked against the model when the visit happens (models build lazily)
{ const _ns16 = nextStory; nextStory = function () { const s = _ns16.apply(this, arguments); if (s && ARCS16.includes(s.a) && !s.step._ok16) { const ok = faultsFor(MODEL(s.model)); const f = s.step.faults.filter(x => ok.includes(x)); s.step.faults = f.length ? f : [ok[0]]; s.step._ok16 = 1; } return s; }; }
// show the right step count on the ticket (old code always said /3)
{ const _te16 = ticketExtras; ticketExtras = function (c) { let h = _te16.apply(this, arguments); if (c && c.story) { const a = ARCS.find(x => x.key === c.story); if (a) h = h.replace(/📖 ([^<]*?) (\d+)\/3/, (m0, w, n) => `📖 ${w} ${n}/${a.steps.length}`); } return h; }; }

// ---- weekly challenges: same 3 goals for everyone this week ----
const WK16 = [
  ['drone', '🚁', 'Почини дроны', 'Repair drones', 2, j => j.type === 'drone'], ['buds', '🎧', 'Почини наушники', 'Repair earbuds', 2, j => j.type === 'buds'],
  ['spk', '🔊', 'Почини колонки', 'Repair speakers', 3, j => j.type === 'speaker' || j.type === 'smartspk'], ['tab', '📟', 'Почини планшеты', 'Repair tablets', 2, j => j.type === 'tablet'],
  ['five', '⭐', 'Ремонты на 5 звёзд', '5-star repairs', 6, j => j.stars >= 5], ['any', '🔧', 'Любые ремонты', 'Any repairs', 12, j => true],
  ['old', '📞', 'Почини кнопочные и ретро', 'Repair keypad and retro phones', 3, j => j.type === 'classic' || j.type === 'flip' || j.type === 'retro'],
  ['lap', '💻', 'Почини ноутбуки', 'Repair laptops', 2, j => j.type === 'laptop'], ['story', '📖', 'Помоги постоянным клиентам', 'Help regular customers', 2, j => j.story],
  ['cal', '🎯', 'Откалибруй детали', 'Calibrate parts', 4, null], ['money', '💰', 'Заработай', 'Earn', 1500, null],
];
function week16() { const d = new Date(), t = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); return Math.floor((t / 864e5 + 3) / 7); }
function W16() { const w = week16(); if (!S.wk16 || S.wk16.w !== w) { const r = srng(w * 7919), pool = WK16.slice(), goals = []; while (goals.length < 3) goals.push(pool.splice(Math.floor(r() * pool.length), 1)[0][0]); S.wk16 = { w, goals, p: {}, done: {}, all: (S.wk16 && S.wk16.all) || 0 }; } return S.wk16; }
function wkAdd16(id, n) { const W = W16(); if (!W.goals.includes(id) || W.done[id]) return; const g = WK16.find(x => x[0] === id); W.p[id] = (W.p[id] || 0) + n; if (W.p[id] >= g[4]) { W.done[id] = 1; const prize = 150 + 50 * W.goals.indexOf(id); S.money += prize; addXP(40); updTop(); SFX.ding(); toast('🏁 ' + tr('Задание недели выполнено: ', 'Weekly goal done: ') + tr(g[2], g[3]) + ' +' + money(prize)); if (W.goals.every(x => W.done[x])) { W.all++; S.money += 400; unlock16('week16'); toast('🏆 ' + tr('Вся неделя закрыта! Бонус ', 'The whole week is done! Bonus ') + money(400)); } } save(); }
{ const _oj16w = onJobReturn; onJobReturn = function (c, ph, res) { const r = _oj16w.apply(this, arguments);
  try { if (c && !c.tut && res) { const m = MODEL(c.model), j = { type: m.type, stars: res.stars, story: !!c.story }; if (res.stars >= 3) for (const g of WK16) if (g[5] && g[5](j)) wkAdd16(g[0], 1); const earned = (res.pay || c.price || 0) + (res.tip || 0) + (res.extra || 0); if (earned > 0) wkAdd16('money', earned); } } catch (e) {}
  return r; }; }
{ const _cal16 = benchCal; benchCal = function (el, ph) { const n0 = Object.keys(ph.cal || {}).length; _cal16.apply(this, arguments); const iv = setInterval(() => { if (!document.body.contains(el)) return clearInterval(iv); const n = Object.keys(ph.cal || {}).length; if (n < n0) { wkAdd16('cal', n0 - n); clearInterval(iv); } }, 500); }; }
function openWeek16() {
  const W = W16(), left = 7 - ((Math.floor(Date.now() / 864e5) + 3) % 7);
  modal(`<h2>🏁 ${tr('Задания недели', 'Weekly goals')}</h2><p class="dim">${tr('Одни и те же для всех игроков. Новые через ', 'Same for every player. New ones in ')}${left} ${tr('дн.', 'd')} · ${tr('Закрыто недель: ', 'Weeks completed: ')}${W.all}</p>` +
    W.goals.map((id, i) => { const g = WK16.find(x => x[0] === id), p = Math.min(g[4], Math.round(W.p[id] || 0)); return `<div class="cal16"><span style="font-size:28px">${g[1]}</span><div class="ct"><b>${tr(g[2], g[3])}: ${id === 'money' ? money(p) + ' / ' + money(g[4]) : p + ' / ' + g[4]}</b><div class="calb"><i style="width:${p / g[4] * 100}%;background:${W.done[id] ? '#5dbb63' : '#e8a13b'}"></i></div><span class="dim">${W.done[id] ? '✓ ' + tr('Готово', 'Done') : tr('Награда: ', 'Reward: ') + money(150 + 50 * i)}</span></div></div>`; }).join('') +
    `<p class="dim">${tr('Закрой все три — получишь ещё ', 'Finish all three for another ')}${money(400)}.</p>`);
}
// ---- share your workshop by code, visit someone else's ----
function wsCode16() {
  const w = S.ws || {}, d = { v: 1, n: S.name || '', s: w.sign || {}, r: w.rooms || {}, f: (w.furn || []).slice(0, 60), d: S.decor || {}, p: S.set && S.set.pat12, l: S.level, dy: S.day, fx: (S.stats && S.stats.fixed) || 0, a: Object.keys(S.ach || {}).length };
  const raw = unescape(encodeURIComponent(JSON.stringify(d))); return 'PL16-' + btoa(raw).replace(/=+$/, '');
}
function wsRead16(code) { try { const b = String(code).trim().replace(/^PL16-/, ''); const d = JSON.parse(decodeURIComponent(escape(atob(b)))); return d && d.v === 1 ? d : null; } catch (e) { return null; } }
let VISIT16 = null;
function visitWs16(d) {
  if (VISIT16) leaveWs16();
  VISIT16 = { decor: JSON.parse(JSON.stringify(S.decor || {})), ws: JSON.parse(JSON.stringify(S.ws || {})), pat: S.set.pat12 };
  S.decor = Object.assign({}, S.decor, d.d || {}); S.ws = Object.assign({}, S.ws, { sign: d.s || {}, rooms: d.r || {}, furn: d.f || [] }); S.set.pat12 = d.p || S.set.pat12; deskKey = ''; cozyKey16 = '';
  document.body.insertAdjacentHTML('beforeend', `<div id="visit16" style="position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:50;background:#fff6df;border:2px solid #e8cf98;border-radius:14px;padding:8px 14px;box-shadow:0 6px 18px rgba(0,0,0,.3);font-weight:700;color:#4a3626">🏠 ${tr('В гостях у мастера', 'Visiting')} <b>${esc(d.n || '?')}</b> · ${tr('ур.', 'lv')} ${d.l} · ${tr('починено', 'fixed')} ${d.fx} · 🏅 ${d.a} <button class="btn sm pri" id="visit16x" style="margin-left:10px">${tr('Домой', 'Go home')}</button></div>`);
  $('#visit16x').onclick = leaveWs16; unlock16('visit16');
}
function leaveWs16() { if (!VISIT16) return; S.decor = VISIT16.decor; S.ws = VISIT16.ws; S.set.pat12 = VISIT16.pat; VISIT16 = null; deskKey = ''; cozyKey16 = ''; const v = document.getElementById('visit16'); if (v) v.remove(); save(); }
{ const _sv16 = save; save = function () { if (VISIT16) { const keep = { decor: S.decor, ws: S.ws, pat: S.set.pat12 }; S.decor = VISIT16.decor; S.ws = VISIT16.ws; S.set.pat12 = VISIT16.pat; try { return _sv16.apply(this, arguments); } finally { S.decor = keep.decor; S.ws = keep.ws; S.set.pat12 = keep.pat; } } return _sv16.apply(this, arguments); }; }
function openShare16() {
  const code = wsCode16();
  modal(`<h2>🔗 ${tr('Обмен мастерскими', 'Workshop exchange')}</h2>
    <p>${tr('Твой код — отправь другу. Он увидит твой стол, коврик, мебель и вывеску.', 'Your code: send it to a friend. They will see your desk, mat, furniture and sign.')}</p>
    <textarea id="sh16c" readonly style="width:100%;height:70px;font-size:12px">${esc(code)}</textarea><button class="btn pri" id="sh16cp">📋 ${tr('Скопировать код', 'Copy code')}</button>
    <hr><p>${tr('Код друга — вставь и загляни в гости. Твоя мастерская не изменится: кнопка «Домой» вернёт всё как было.', 'A friend\'s code: paste it and pay a visit. Your own shop stays as it is: Go home brings everything back.')}</p>
    <textarea id="sh16i" style="width:100%;height:60px;font-size:12px" placeholder="PL16-…"></textarea><button class="btn pri" id="sh16go">🏠 ${tr('В гости', 'Visit')}</button><p id="sh16e" class="bad"></p>`, () => {
    $('#sh16cp').onclick = () => { const t = $('#sh16c'); t.select(); try { navigator.clipboard.writeText(code); } catch (e) { document.execCommand('copy'); } toast('📋 ' + tr('Код скопирован', 'Code copied')); };
    $('#sh16go').onclick = () => { const d = wsRead16($('#sh16i').value); if (!d) { $('#sh16e').textContent = tr('Код не подходит. Проверь, что он скопирован целиком.', 'This code does not work. Make sure you copied all of it.'); return; } closeModal(); visitWs16(d); };
  });
}
if (typeof MENU86 !== 'undefined') { MENU86[2][2].bWeek16 = ['🏁', 'Задания недели', 'Weekly goals']; MENU86[1][2].bShare16 = ['🔗', 'Обмен мастерскими', 'Workshop exchange']; }
setInterval(() => { const j = document.getElementById('bJournal'); if (!j) return; if (!document.getElementById('bWeek16')) { j.insertAdjacentHTML('beforebegin', '<button class="tb" id="bWeek16" title="Weekly">🏁</button>'); document.getElementById('bWeek16').onclick = openWeek16; } if (!document.getElementById('bShare16')) { j.insertAdjacentHTML('beforebegin', '<button class="tb" id="bShare16" title="Share">🔗</button>'); document.getElementById('bShare16').onclick = openShare16; } }, 1000);
ACH.push(['week16', 'Неделя закрыта', 'Week done', 'Выполни все три задания недели', 'Finish all three weekly goals'], ['visit16', 'В гостях', 'Guest', 'Загляни в чужую мастерскую по коду', 'Visit someone\'s workshop by code'], ['arc16', 'Свой человек', 'One of us', 'Пройди историю нового постоянного клиента', 'Finish a new regular customer\'s story']);
{ const _oj16a = onJobReturn; onJobReturn = function (c) { const r = _oj16a.apply(this, arguments); try { if (c && c.story && ARCS16.some(a => a.key === c.story) && (S.story[c.story] || 0) >= ARCS.find(a => a.key === c.story).steps.length) unlock16('arc16'); } catch (e) {} return r; }; }
