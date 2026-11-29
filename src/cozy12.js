// ===== v12.1 cozy corner: tea break, ambience, sticky notes, thank-you letters, polaroid wall, morning card, day tint, gentle comforts =====
function C12() { if (!S) return {}; return S.c12 = S.c12 || { tea: 0, mail: [], wall: [], notes: [], streak: 0, last: '', dayCall: 0, dayFix: 0, dayTea: 0, warm: 0, goal: 3, goalDone: 0 }; }
document.head.insertAdjacentHTML('beforeend', `<style>
.mbox,#ticket,#hint{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 .45 0 0 0 0 .32 0 0 0 0 .2 0 0 0 .05 0'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E")}
#modal.on .mbox{animation:pop12 .22s cubic-bezier(.2,1.4,.5,1)}
@keyframes pop12{from{transform:scale(.94);opacity:0}to{transform:none;opacity:1}}
.btn{transition:transform .12s,box-shadow .12s,filter .12s}.btn:hover{transform:translateY(-1px);filter:brightness(1.03)}.btn:active{transform:translateY(1px)}
*::-webkit-scrollbar{width:10px;height:10px}*::-webkit-scrollbar-thumb{background:#d9c4a0;border-radius:8px;border:2px solid #f4ead6}*::-webkit-scrollbar-track{background:transparent}
::selection{background:#f2c79a;color:#2b2018}
:focus-visible{outline:3px solid #e0a05a!important;outline-offset:2px}
#stage::before{content:'';position:absolute;inset:0;pointer-events:none;z-index:1;background:var(--tint12,transparent);transition:background 4s}
.empty12{text-align:center;padding:18px 6px;color:#5a4636}.empty12 .big{font-size:44px;line-height:1.2}.empty12 p{margin:6px 0 12px;font-weight:700}
#greet12{position:absolute;left:560px;top:300px;transform:translateX(-50%);z-index:40;background:#fffaf0;color:#2b2018;border:2px solid #ead9bb;border-radius:16px;padding:14px 22px;font:700 16px Nunito;box-shadow:0 10px 30px rgba(0,0,0,.25);text-align:center;transition:opacity .8s;pointer-events:none}
#greet12 b{font-size:20px;display:block;margin-bottom:4px}
.note12{position:absolute;z-index:30;width:170px;min-height:110px;background:#fff3a8;color:#3a2a1e;border-radius:4px 4px 14px 4px;box-shadow:0 6px 14px rgba(0,0,0,.25);padding:22px 10px 10px;font:600 15px "Comic Sans MS",Nunito;transform:rotate(var(--r,-2deg));cursor:grab}
.note12 textarea{width:100%;min-height:80px;border:0;background:transparent;resize:none;font:inherit;color:inherit;outline:none!important}
.note12 .x{position:absolute;right:6px;top:2px;border:0;background:none;color:#8a6a3a;font-size:16px;cursor:pointer}
.note12::before{content:'';position:absolute;left:50%;top:-8px;width:60px;height:18px;margin-left:-30px;background:rgba(255,255,255,.55);transform:rotate(-3deg)}
.pol12{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;max-height:420px;overflow:auto;padding:6px}
.pol12 div{background:#fff;padding:8px 8px 12px;box-shadow:0 4px 10px rgba(0,0,0,.18);transform:rotate(var(--r));color:#2b2018;font:700 13px Nunito;text-align:center}
.pol12 i{display:block;height:80px;border-radius:2px;margin-bottom:6px;font-style:normal;font-size:40px;line-height:80px}
.mail12{max-height:420px;overflow:auto}.mail12 div{background:#fffaf0;border:1px solid #ead9bb;border-radius:10px;padding:10px 14px;margin:8px 0;color:#2b2018;font:600 15px "Comic Sans MS",Nunito}.mail12 small{display:block;color:#7a6a58;font:700 12px Nunito;margin-top:4px}
.hub12{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:10px}.hub12 .btn{padding:14px 8px;font-size:15px}
.heart12{position:absolute;bottom:30%;font-size:26px;pointer-events:none;z-index:3;animation:up12 2.2s ease-out forwards}
@keyframes up12{to{transform:translateY(-180px) scale(1.4);opacity:0}}
</style>`);
// sticky notes on the desk
function notes12() { document.querySelectorAll('.note12').forEach(n => n.remove()); const st = document.getElementById('stage'); if (!st || !S || !S.started) return;
  (C12().notes || []).forEach((n, i) => { st.insertAdjacentHTML('beforeend', `<div class="note12" data-i="${i}" style="left:${n.x}px;top:${n.y}px;--r:${n.r || -2}deg"><button class="x" title="✕">✕</button><textarea maxlength="140" placeholder="${tr('Запиши что-нибудь…', 'Write something…')}">${esc(n.t || '')}</textarea></div>`); });
  document.querySelectorAll('.note12').forEach(el => { const i = +el.dataset.i, n = C12().notes[i];
    el.querySelector('textarea').oninput = e => { n.t = e.target.value; save(); };
    el.querySelector('.x').onclick = () => { C12().notes.splice(i, 1); save(); notes12(); };
    el.onmousedown = e => { if (e.target.tagName !== 'DIV') return; const sc = st.getBoundingClientRect().width / 1600, ox = e.clientX, oy = e.clientY, nx = n.x, ny = n.y; el.style.cursor = 'grabbing';
      const mv = ev => { n.x = Math.max(0, Math.min(1430, nx + (ev.clientX - ox) / sc)); n.y = Math.max(60, Math.min(780, ny + (ev.clientY - oy) / sc)); el.style.left = n.x + 'px'; el.style.top = n.y + 'px'; };
      const up = () => { removeEventListener('mousemove', mv); removeEventListener('mouseup', up); el.style.cursor = ''; save(); }; addEventListener('mousemove', mv); addEventListener('mouseup', up); e.preventDefault(); }; }); }
function addNote12() { const c = C12(); if (c.notes.length >= 6) { toast(tr('На столе уже 6 заметок', 'Already 6 notes on the desk')); return; } c.notes.push({ x: 420 + c.notes.length * 30, y: 140 + c.notes.length * 24, t: '', r: Math.round(Math.random() * 6 - 3) }); save(); if (UI.modal) closeModal(); notes12(); setTimeout(() => { const t = document.querySelectorAll('.note12 textarea'); t.length && t[t.length - 1].focus(); }, 50); }
// tea break
const TEA12 = [['🍵', 'Зелёный чай', 'Green tea'], ['☕', 'Кофе с корицей', 'Cinnamon coffee'], ['🍫', 'Какао с зефиром', 'Cocoa with marshmallows'], ['🫖', 'Чай с чабрецом', 'Thyme tea']];
const QUOTE12 = [['Не спеши. Винтики никуда не убегут.', 'No rush. The screws are not going anywhere.'], ['Хороший мастер сначала смотрит, потом крутит.', 'A good fixer looks first, then turns.'], ['Каждый починенный телефон — чья-то спасённая переписка с бабушкой.', 'Every fixed phone saves someone\'s chats with grandma.'], ['Тёплый свет, тихое радио, паяльник греется. Хорошо.', 'Warm light, quiet radio, the iron is heating. Nice.'], ['Ошибся — не беда. Ctrl+Z тоже инструмент.', 'Made a mistake? Ctrl+Z is a tool too.'], ['Кот одобряет твою работу. Наверное.', 'The cat approves of your work. Probably.']];
function openTea12() { modal(`<h2>☕ ${tr('Чайная пауза', 'Tea break')}</h2><p class="dim">${tr('Выпей что-нибудь тёплое. Следующий клиент будет добрее (+10% к чаевым).', 'Drink something warm. The next customer will be kinder (+10% tips).')}</p><div class="hub12">${TEA12.map((t, i) => `<button class="btn" data-tea="${i}">${t[0]} ${tr(t[1], t[2])}</button>`).join('')}</div>`, () => {
  document.querySelectorAll('[data-tea]').forEach(b => b.onclick = () => { const c = C12(), t = TEA12[+b.dataset.tea]; c.tea++; c.dayTea = 1; c.warm = 1; if (c.tea === 10) unlock('tea12'); try { tone(520, .25, 'sine', .08); tone(780, .3, 'sine', .06, 0, .12); } catch (e) {} save(); closeModal(); toast(t[0] + ' ' + tr(...pick(QUOTE12))); }); }); }
// ambience: rain / fireplace / cafe murmur, synthesized
const AMB12 = { n: null, g: null, k: '' };
function amb12(k) { const A = Audio0; if (!A.ctx) { try { A.unlock(); } catch (e) {} } if (!A.ctx) return; if (AMB12.n) { try { AMB12.n.stop(); } catch (e) {} AMB12.n = null; } AMB12.k = k; if (!k || k === 'off') return;
  const c = A.ctx, src = c.createBufferSource(); src.buffer = A.noise(3); src.loop = true; const f = c.createBiquadFilter(), g = c.createGain();
  if (k === 'rain') { f.type = 'lowpass'; f.frequency.value = 1400; g.gain.value = .05; } else if (k === 'fire') { f.type = 'lowpass'; f.frequency.value = 500; g.gain.value = .07; } else { f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = .8; g.gain.value = .04; }
  src.connect(f); f.connect(g); g.connect(A.master); src.start(); AMB12.n = src; AMB12.g = g; }
setInterval(() => { if (!S || !S.set) return; const k = S.set.amb12 || 'off'; if (k !== AMB12.k && Audio0.ctx) amb12(k);
  if (AMB12.k === 'fire' && Audio0.ctx && Math.random() < .5) try { tone(1800 + Math.random() * 2000, .03, 'square', .015); } catch (e) {}
  if (AMB12.k === 'cafe' && Audio0.ctx && Math.random() < .08) try { tone(2400, .4, 'sine', .02); } catch (e) {} }, 400);
// letters and polaroid wall after happy repairs
const LET12 = [['Спасибо! {m} снова как новый. Внук не верит, что это тот же телефон.', 'Thank you! The {m} is like new. My grandson cannot believe it.'], ['Вы вернули мне все фото с моря. Я плакала. Спасибо!', 'You saved all my sea photos. I cried. Thank you!'], ['Работает идеально. Приду ещё и друзей приведу!', 'Works perfectly. I will come back and bring friends!'], ['Мой {m} пережил уже три ремонта, но ваш — лучший.', 'My {m} survived three repairs, yours is the best.'], ['Рисунок от дочки прилагаю. Это вы и паяльник.', 'Attaching a drawing from my daughter. That is you and the iron.']];
const POLC12 = ['#f4b6a6', '#a6d4f4', '#b8e6b0', '#f4e2a6', '#d8b8f4', '#f4c6e0'];
{ const _ojr12 = onJobReturn; onJobReturn = function (c, ph, res) { const C = C12(); if (C.warm && res.tip) { res.tip = Math.round(res.tip * 1.1); } C.warm = 0; const r = _ojr12.apply(this, arguments);
  try { C.dayFix++; if (C.dayFix === C.goal && !C.goalDone) { C.goalDone = 1; S.money += 20; toast('🎯 ' + tr('Цель дня выполнена! +$20', 'Daily goal done! +$20')); }
    if (res.stars >= 5) { const cc = CHAR(c.ch), m = MODEL(c.model).name; C.wall.unshift({ n: L(cc), m, d: S.day, e: (typeof EMO12 !== 'undefined' && EMO12[MODEL(c.model).type]) || '📱' }); C.wall.length = Math.min(C.wall.length, 24);
      if (Math.random() < .35) { C.mail.unshift({ f: L(cc), t: tr(...pick(LET12)).replace('{m}', m), d: S.day, u: 1 }); C.mail.length = Math.min(C.mail.length, 30); if (C.mail.length >= 5) unlock('mail12'); setTimeout(() => toast('💌 ' + tr('Пришло письмо благодарности', 'A thank-you letter arrived')), 2500); }
      hearts12(); } } catch (e) {}
  return r; }; }
function hearts12() { const pc = document.getElementById('pcard'); if (!pc) return; for (let i = 0; i < 6; i++) setTimeout(() => { const h = document.createElement('span'); h.className = 'heart12'; h.textContent = ['💛', '🧡', '❤️'][i % 3]; h.style.left = (20 + Math.random() * 60) + '%'; pc.appendChild(h); setTimeout(() => h.remove(), 2300); }, i * 160); }
function openMail12() { const C = C12(); C.mail.forEach(m => m.u = 0); save(); modal(`<h2>💌 ${tr('Письма', 'Letters')}</h2><div class="mail12">${C.mail.map(m => `<div>${esc(m.t)}<small>— ${esc(m.f)}, ${tr('день', 'day')} ${m.d}</small></div>`).join('') || `<p class="dim">${tr('Пока писем нет. Чини на 5 звёзд, и тебе напишут.', 'No letters yet. Get 5 stars and people will write.')}</p>`}</div>`); }
function openWall12() { const C = C12(); modal(`<h2>📸 ${tr('Стена довольных клиентов', 'Happy customers wall')}</h2><div class="pol12">${C.wall.map((w, i) => `<div style="--r:${(i * 37 % 7) - 3}deg"><i style="background:${POLC12[i % POLC12.length]}">${w.e}</i>${esc(w.n)}<br><span class="dim">${esc(w.m)} · ${tr('д.', 'd.')}${w.d}</span></div>`).join('') || `<p class="dim">${tr('Здесь появятся фото клиентов, которым ты поставил 5 звёзд.', 'Photos of your 5-star customers will appear here.')}</p>`}</div>`); }
// cozy hub
function openCozy12() { const C = C12(), unread = C.mail.filter(m => m.u).length; modal(`<h2>🕯️ ${tr('Уютный уголок', 'Cozy corner')}</h2><p class="dim">${tr('Чашек чая', 'Cups of tea')}: ${C.tea} · ${tr('серия дней', 'day streak')}: ${C.streak} · ${tr('цель дня', 'daily goal')}: ${Math.min(C.dayFix, C.goal)}/${C.goal}</p>
  <div class="hub12"><button class="btn" id="cz1">☕ ${tr('Чайная пауза', 'Tea break')}</button><button class="btn" id="cz2">📝 ${tr('Заметка на стол', 'Desk note')}</button><button class="btn" id="cz3">💌 ${tr('Письма', 'Letters')}${unread ? ' (' + unread + ')' : ''}</button><button class="btn" id="cz4">📸 ${tr('Стена фото', 'Photo wall')}</button></div>
  <h3 style="margin-top:16px">${tr('Звуки комнаты', 'Room sounds')}</h3><div class="hub12">${[['off', '🔇', 'Тишина', 'Silence'], ['rain', '🌧️', 'Дождь', 'Rain'], ['fire', '🔥', 'Камин', 'Fireplace'], ['cafe', '☕', 'Кафе', 'Cafe']].map(a => `<button class="btn ${(S.set.amb12 || 'off') === a[0] ? 'pri' : ''}" data-amb="${a[0]}">${a[1]} ${tr(a[2], a[3])}</button>`).join('')}</div>`, () => {
  $('#cz1').onclick = openTea12; $('#cz2').onclick = addNote12; $('#cz3').onclick = openMail12; $('#cz4').onclick = openWall12;
  document.querySelectorAll('[data-amb]').forEach(b => b.onclick = () => { S.set.amb12 = b.dataset.amb; amb12(S.set.amb12); save(); openCozy12(); }); }); }
setInterval(() => { const j = document.getElementById('bJournal'); if (j && !document.getElementById('bCozy12')) { j.insertAdjacentHTML('beforebegin', '<button class="tb" id="bCozy12" title="Cozy corner">🕯️</button>'); document.getElementById('bCozy12').onclick = openCozy12; } }, 700);
if (typeof MENU86 !== 'undefined') MENU86[3][2].bCozy12 = ['🕯️', 'Уютный уголок: чай, заметки, письма', 'Cozy corner: tea, notes, letters'];
ACH.push(['tea12', 'Чайный мастер', 'Tea master', 'Выпей 10 чашек в чайную паузу', 'Have 10 tea breaks'], ['mail12', 'Почтальон', 'Postman', 'Получи 5 писем благодарности', 'Get 5 thank-you letters']);
// empty queue: a cozy picture with a tea button
{ const _rp12 = refreshPanel; refreshPanel = function () { const r = _rp12.apply(this, arguments); try { const q = document.querySelector('.queue .dim'); if (q && !S.counter && !S.queue.length) { q.outerHTML = `<div class="empty12"><div class="big">🛋️☕🐈</div><p>${tr('Тишина. Все разошлись довольные.', 'Quiet. Everyone left happy.')}</p><button class="btn" id="tea12b">☕ ${tr('Налить чаю', 'Pour some tea')}</button> <button class="btn" id="note12b">📝 ${tr('Заметка', 'Note')}</button></div>`; $('#tea12b').onclick = openTea12; $('#note12b').onclick = addNote12; } } catch (e) {} return r; }; }
{ const _cc12 = callCustomer; callCustomer = function () { C12().dayCall = 1; return _cc12.apply(this, arguments); }; }
// morning card, streak, grandma's weekly parcel
function greet12() { if (!S || S.set.greet12 === false) return; const old = document.getElementById('greet12'); old && old.remove(); const st = document.getElementById('stage'); if (!st) return; const C = C12(), h = gameClock12 ? +gameClock12().slice(0, 2) : 9;
  const hi = h < 12 ? tr('Доброе утро', 'Good morning') : h < 18 ? tr('Добрый день', 'Good afternoon') : tr('Добрый вечер', 'Good evening');
  st.insertAdjacentHTML('beforeend', `<div id="greet12"><b>${hi}${S.name ? ', ' + esc(S.name) : ''}!</b>${tr('День', 'Day')} ${S.day} · ${tr('в очереди', 'in queue')}: ${S.queue.length} · ${tr('цель', 'goal')}: ${C.goal} ${tr('ремонта', 'repairs')}${C.streak > 1 ? ' · 🔥 ' + C.streak + ' ' + tr('дн. подряд', 'days in a row') : ''}</div>`);
  const g = document.getElementById('greet12'); setTimeout(() => g && (g.style.opacity = 0), 3800); setTimeout(() => g && g.remove(), 4800); }
{ const _nd12 = newDay; newDay = function () { const r = _nd12.apply(this, arguments); try { const C = C12(); C.dayCall = C.dayFix = C.dayTea = C.goalDone = 0; C.goal = 2 + Math.min(4, Math.floor(S.level / 3));
  const today = new Date().toDateString(); if (C.last !== today) { const y = new Date(Date.now() - 864e5).toDateString(); C.streak = C.last === y ? C.streak + 1 : 1; C.last = today; }
  if (S.day % 7 === 0) { S.money += 30; C.mail.unshift({ f: tr('Бабушка Нина', 'Grandma Nina'), t: tr('Внучок, держи на чай и пирожки. Не забывай обедать! Целую.', 'Here is a little for tea and pies. Do not forget to eat lunch! Hugs.') + ' (+$30)', d: S.day, u: 1 }); toast('📦 ' + tr('Посылка от бабушки: +$30 и пирожки', 'A parcel from grandma: +$30 and pies')); }
  setTimeout(greet12, 700); } catch (e) {} return r; }; }
// soft light changes through the day
setInterval(() => { if (!S || !S.set) return; let ph = .1; try { ph = dayPhase(); } catch (e) {} const st = document.getElementById('stage'); if (!st) return;
  const t = S.set.tint12 === false ? 'transparent' : ph < .25 ? 'linear-gradient(120deg,rgba(255,230,170,.07),transparent 60%)' : ph < .7 ? 'transparent' : 'linear-gradient(120deg,rgba(255,150,60,.10),rgba(60,30,80,.08))'; if (st.style.getPropertyValue('--tint12') !== t) st.style.setProperty('--tint12', t); }, 3000);
// gentle break reminder every 45 minutes of play
{ let t0 = Date.now(); setInterval(() => { if (!S || !S.started || S.set.rest12 === false) return; if (Date.now() - t0 > 45 * 60e3) { t0 = Date.now(); toast('🌿 ' + tr('Ты играешь уже 45 минут. Потянись и посмотри в окно.', 'You have played for 45 minutes. Stretch and look out the window.')); } }, 60e3); }
// soft page sound when a window opens
{ const _m12 = modal; modal = function () { if (S && S.set && S.set.click11 !== false) try { tone(300, .06, 'triangle', .03, 120); } catch (e) {} return _m12.apply(this, arguments); }; }
// settings rows
{ const _os12 = openSettings; openSettings = function () { _os12.apply(this, arguments); const box = document.querySelector('#modal .mbox'); if (!box) return; const row = (id, ru, en) => { const on = S.set[id] !== false; return `<div class="set"><label>${tr(ru, en)}</label><button class="btn sm ${on ? 'pri' : ''}" data-c12="${id}">${on ? tr('Вкл', 'On') : tr('Выкл', 'Off')}</button></div>`; };
  box.insertAdjacentHTML('beforeend', `<h3>🕯️ ${tr('Уют', 'Cozy')}</h3>` + row('greet12', 'Утреннее приветствие', 'Morning greeting') + row('tint12', 'Свет меняется за день', 'Light changes through the day') + row('rest12', 'Напоминать о перерыве', 'Break reminders'));
  box.querySelectorAll('[data-c12]').forEach(b => b.onclick = () => { const k = b.dataset.c12; S.set[k] = S.set[k] === false; save(); openSettings(); }); }; }
setInterval(() => { if (S && S.started && !document.querySelector('.note12') && (C12().notes || []).length) notes12(); if (S && !S.started) document.querySelectorAll('.note12').forEach(n => n.remove()); }, 1000);
