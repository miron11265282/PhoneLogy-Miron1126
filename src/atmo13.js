// ===== v13.6 sound and atmosphere: six new room sounds, auto mode, volume, ten new effects, window particles by season and time, radio host, forecast =====
const AT13 = () => (S && S.set) ? S.set : {};
// room sounds: birds, sea, crickets, train, wind, clock; plus auto (by weather and time of day)
const AMB13 = { birds: ['🐦', 'Птицы', 'Birds'], sea: ['🌊', 'Море', 'Sea'], night: ['🦗', 'Сверчки', 'Crickets'], train: ['🚂', 'Поезд', 'Train'], wind: ['🍃', 'Ветер', 'Wind'], clock: ['🕰️', 'Часы', 'Clock'], auto: ['✨', 'Сам подберёт', 'Auto'] };
const ambAuto13 = () => { try { if (S.wx === 'rain' || S.wx === 'storm') return 'rain'; if (S.wx === 'snow') return 'fire'; const p = dayPhase(); return p > .8 ? 'night' : p < .3 ? 'birds' : 'cafe'; } catch (e) { return 'cafe'; } };
{ const _amb13 = amb12; amb12 = function (k) { const real = k === 'auto' ? ambAuto13() : k; if (!AMB13[real] || real === 'auto') { AMB12.base = null; _amb13.call(this, real); AMB12.k = k; AMB12.real = real; return ambVol13(); }
  _amb13.call(this, 'off'); AMB12.k = k; const A = Audio0; if (!A.ctx) return; const c = A.ctx, src = c.createBufferSource(); src.buffer = A.noise(3); src.loop = true; const f = c.createBiquadFilter(), g = c.createGain();
  const P = { birds: ['highpass', 3000, .7, .006], sea: ['lowpass', 600, .7, .09], night: ['bandpass', 4500, 6, .006], train: ['lowpass', 220, 1, .1], wind: ['bandpass', 400, .5, .07], clock: ['lowpass', 200, 1, .004] }[real];
  f.type = P[0]; f.frequency.value = P[1]; f.Q.value = P[2]; g.gain.value = P[3]; src.connect(f); f.connect(g); g.connect(A.master); src.start(); AMB12.n = src; AMB12.g = g; AMB12.real = real; AMB12.base = P[3]; ambVol13(); }; }
function ambVol13() { try { if (AMB12.g) { if (AMB12.base == null) AMB12.base = AMB12.g.gain.value; AMB12.g.gain.value = AMB12.base * ((AT13().ambV13 ?? 100) / 100); } } catch (e) {} }
let tAmb13 = 0, autoK13 = '';
setInterval(() => { if (!S || !S.set || !Audio0.ctx) return; const k = AMB12.k, real = AMB12.real || k, v = (S.set.ambV13 ?? 100) / 100; if (!v) return; tAmb13++;
  try { if (k === 'auto') { const a = ambAuto13(); if (a !== autoK13) { autoK13 = a; AMB12.real = a; amb12('auto'); } }
    if (real === 'birds' && Math.random() < .25) { const f = 2400 + Math.random() * 1600; tone(f, .09, 'sine', .03 * v, 600); tone(f * 1.2, .08, 'sine', .025 * v, -300, .1); }
    if (real === 'night' && Math.random() < .5) for (let i = 0; i < 3; i++) tone(4200, .03, 'sine', .015 * v, 0, i * .06);
    if (real === 'sea' && tAmb13 % 12 === 0) noiseHit(2.2, 500, .4, .08 * v, 'lowpass');
    if (real === 'train' && tAmb13 % 2 === 0) { noiseHit(.08, 300, 2, .06 * v, 'lowpass'); noiseHit(.08, 300, 2, .05 * v, 'lowpass', .18); } if (real === 'train' && Math.random() < .004) { tone(330, 1.2, 'sawtooth', .02 * v); tone(392, 1.2, 'sawtooth', .02 * v); }
    if (real === 'wind' && Math.random() < .05) noiseHit(1.6, 900, 2, .05 * v);
    if (real === 'clock' && tAmb13 % 2 === 0) noiseHit(.02, 3000, 8, .08 * v);
    if (real === 'rain' && S.wx === 'storm' && Math.random() < .01) SFX.thunder(); } catch (e) {} }, 500);
// ten new sound effects
Object.assign(SFX, {
  door() { tone(1760, .5, 'sine', .06); tone(2217, .6, 'sine', .05, 0, .08); tone(2637, .7, 'sine', .04, 0, .16); },
  printer() { for (let i = 0; i < 7; i++) noiseHit(.04, 2600, 3, .07, 'bandpass', i * .06); },
  coins() { [2600, 3100, 2800].forEach((f, i) => tone(f, .12, 'triangle', .05, 0, i * .07)); },
  paper() { noiseHit(.12, 2200, .6, .05, 'highpass'); },
  morning() { [659, 784, 988, 1318].forEach((f, i) => tone(f, .4, 'sine', .06, 0, i * .12)); },
  thunder() { noiseHit(2.5, 120, .4, .3, 'lowpass'); noiseHit(1.2, 300, .4, .12, 'lowpass', .1); },
  whoosh() { noiseHit(.18, 1200, .5, .06, 'bandpass'); },
  close13() { tone(660, .07, 'sine', .04, -200); },
  hover() { tone(2400, .02, 'sine', .015); },
  night() { [784, 659, 523].forEach((f, i) => tone(f, .6, 'sine', .04, 0, i * .25)); } });
const sfxOn13 = k => AT13().sfx13 !== false && AT13()['sx13_' + k] !== false;
{ const _oa13d = onCustomerArrive; onCustomerArrive = function () { _oa13d.apply(this, arguments); try { if (sfxOn13('door')) SFX.door(); } catch (e) {} }; }
{ const _ojr13f = onJobReturn; onJobReturn = function (c, ph, res) { const r = _ojr13f.apply(this, arguments); try { if (sfxOn13('printer')) SFX.printer(); if (res.tip > 0 && sfxOn13('coins')) setTimeout(() => SFX.coins(), 500); } catch (e) {} return r; }; }
{ const _md13 = modal; modal = function () { try { if (sfxOn13('paper') && !UI.modal) SFX.paper(); } catch (e) {} return _md13.apply(this, arguments); }; }
{ const _cm13 = closeModal; closeModal = function () { try { if (UI.modal && sfxOn13('paper')) SFX.close13(); } catch (e) {} return _cm13.apply(this, arguments); }; }
if (typeof openMenu86 === 'function') { const _om13 = openMenu86; openMenu86 = function () { try { if (sfxOn13('whoosh')) SFX.whoosh(); } catch (e) {} return _om13.apply(this, arguments); }; }
{ const _nd13f = newDay; newDay = function () { _nd13f.apply(this, arguments); try { if (sfxOn13('morning')) setTimeout(() => SFX.morning(), 900); fc13(); } catch (e) {} }; }
document.addEventListener('mouseover', e => { if (AT13().hov13 && e.target.closest && e.target.closest('.btn,.tb')) { const b = e.target.closest('.btn,.tb'); if (b !== document._hv13) { document._hv13 = b; try { SFX.hover(); } catch (er) {} } } });
let nightSaid13 = -1; setInterval(() => { try { if (!S || !S.started || UI.screen !== 'game') return; if (dayPhase() >= 1 && nightSaid13 !== S.day && !S.queue.length) { nightSaid13 = S.day; if (sfxOn13('night')) SFX.night(); } } catch (e) {} }, 3000);
// quieter effects late at night (real clock), if enabled
setInterval(() => { try { if (!S || !S.set || !AT13().quiet13 || !Audio0.master) return; const h = new Date().getHours(), q = h >= 23 || h < 7; Audio0.master.gain.value = q ? .6 : 1; } catch (e) {} }, 5000);
// window particles: snow, leaves, petals, sun rays, fireflies, stars
document.head.insertAdjacentHTML('beforeend', '<style>#atm13{position:absolute;left:0;top:0;width:100%;height:265px;z-index:3;pointer-events:none;border-radius:18px 18px 0 0}</style>');
const PT13 = []; let atmK13 = '';
let atmKind13 = () => { if (AT13().atm13 === false) return ''; try { const m = new Date().getMonth(), p = dayPhase(); if (S.wx === 'snow' || ((m === 11 || m < 2) && S.wx !== 'rain')) return 'snow'; if (p > .85) return m >= 5 && m <= 8 && S.wx !== 'rain' && S.wx !== 'storm' ? 'fire' : 'stars'; if (p < .25 && S.wx !== 'rain') return 'rays'; if (m >= 8 && m <= 10) return 'leaves'; if (m >= 2 && m <= 4) return 'petals'; return ''; } catch (e) { return ''; } };
function atmStep13(now) { requestAnimationFrame(atmStep13); if (now - (atmStep13.t || 0) < 15 || (typeof UI !== 'undefined' && UI.modal)) return; atmStep13.t = now; const pc = document.getElementById('pcard'); if (!pc || !S || !S.started) return; let cv = document.getElementById('atm13'); const k = atmKind13();
  if (!k) { if (cv) cv.remove(); return; } if (!cv) { pc.insertAdjacentHTML('beforeend', '<canvas id="atm13" width="400" height="265"></canvas>'); cv = document.getElementById('atm13'); } if (k !== atmK13) { atmK13 = k; PT13.length = 0; }
  const g = cv.getContext('2d'), W = cv.width, H = cv.height, t = performance.now() / 1000; g.clearRect(0, 0, W, H);
  const N = { snow: 40, leaves: 10, petals: 12, fire: 14, stars: 18, rays: 0 }[k]; while (PT13.length < N) PT13.push({ x: Math.random() * W, y: Math.random() * H, s: .5 + Math.random(), p: Math.random() * 7 });
  if (k === 'rays') { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { const a = .05 + .03 * Math.sin(t * .6 + i); g.fillStyle = `rgba(255,220,150,${a})`; g.beginPath(); g.moveTo(W * .1 + i * 60, 0); g.lineTo(W * .1 + i * 60 + 40, 0); g.lineTo(W * .5 + i * 90 + 80, H); g.lineTo(W * .5 + i * 90, H); g.fill(); } g.restore(); return; }
  for (const q of PT13) {
    if (k === 'snow') { q.y += q.s * .6; q.x += Math.sin(t + q.p) * .3; g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(q.x, q.y, 1.2 + q.s * 1.3, 0, 7); g.fill(); }
    if (k === 'leaves' || k === 'petals') { q.y += q.s * .5; q.x += Math.sin(t * 1.3 + q.p) * .7; g.save(); g.translate(q.x, q.y); g.rotate(t * q.s + q.p); g.fillStyle = k === 'leaves' ? ['#d9822b', '#c9472a', '#e0a83a'][Math.floor(q.p) % 3] : '#f6b8c8'; g.beginPath(); g.ellipse(0, 0, 5 * q.s + 2, 2.5 * q.s + 1, 0, 0, 7); g.fill(); g.restore(); }
    if (k === 'fire') { q.x += Math.sin(t * .8 + q.p) * .4; q.y += Math.cos(t * .6 + q.p) * .3; const a = .4 + .6 * Math.abs(Math.sin(t * 2 + q.p)); g.fillStyle = `rgba(250,240,140,${a})`; g.beginPath(); g.arc(q.x, q.y, 2.2, 0, 7); g.fill(); g.fillStyle = `rgba(250,240,140,${a * .25})`; g.beginPath(); g.arc(q.x, q.y, 7, 0, 7); g.fill(); }
    if (k === 'stars') { if (q.y > H * .55) q.y = Math.random() * H * .5; const a = .3 + .7 * Math.abs(Math.sin(t * 1.5 + q.p * 3)); g.fillStyle = `rgba(255,250,220,${a})`; g.fillRect(q.x, q.y, 1.8, 1.8); }
    if (q.y > H + 10) { q.y = -10; q.x = Math.random() * W; } if (q.x < -10) q.x = W + 5; if (q.x > W + 10) q.x = -5; } }
requestAnimationFrame(atmStep13);
// evening lamp glow over the whole room
document.head.insertAdjacentHTML('beforeend', '<style>#glow13{position:fixed;inset:0;pointer-events:none;z-index:2;background:radial-gradient(ellipse at 40% 45%,rgba(255,190,110,.0) 40%,rgba(60,30,10,.28) 100%);transition:opacity 2s}</style>');
setInterval(() => { try { if (!S || !S.started) return; let gl = document.getElementById('glow13'); const on = AT13().glow13 !== false && UI.screen === 'game' && dayPhase() > .8; if (on && !gl) { document.body.insertAdjacentHTML('beforeend', '<div id="glow13"></div>'); } else if (!on && gl) gl.remove(); } catch (e) {} }, 1500);
// radio host between tracks (made-up host, no real people)
const DJ13 = [['Это «Волна Мастерской». Не забывайте делать перерывы!', 'This is Workshop Wave. Don\'t forget to take breaks!'], ['На улице погода — самое то, чтобы паять.', 'Great weather out there for soldering.'], ['Привет всем, кто сейчас держит отвёртку!', 'Hi to everyone holding a screwdriver right now!'], ['Совет дня: перед работой отключи батарею.', 'Tip of the day: disconnect the battery first.'], ['Следующая песня — для тех, у кого сегодня много клиентов.', 'Next song is for everyone with a busy day.'], ['Звонок в студию: «Передайте привет мастеру с нашей улицы!»', 'A caller says: "Say hi to the repair person on our street!"'], ['Пробки в городе девять баллов. Хорошо, что вы в мастерской.', 'Traffic is terrible. Good thing you are in the shop.'], ['Помните: шуруп, который упал, всегда катится под стол.', 'Remember: a dropped screw always rolls under the desk.'], ['Немного музыки для хорошего настроения.', 'A little music for a good mood.'], ['Если вы это слышите — у вас всё получится.', 'If you can hear this, you can do it.']];
if (typeof Radio !== 'undefined') { const _rn13 = Radio.next.bind(Radio); Radio.next = function () { const r = _rn13.apply(this, arguments); try { if (AT13().dj13 !== false && Math.random() < .35 && UI.screen === 'game') toast('📻 ' + tr(...pick(DJ13))); } catch (e) {} return r; }; }
// tomorrow's forecast on the evening
const FC13 = { sun: ['☀️ солнечно', '☀️ sunny'], rain: ['🌧️ дождь', '🌧️ rain'], snow: ['❄️ снег', '❄️ snow'], storm: ['⛈️ гроза', '⛈️ storm'], cloud: ['☁️ облачно', '☁️ cloudy'] };
let fcDay13 = -1; function fc13() { fcDay13 = -1; }
setInterval(() => { try { if (!S || !S.started || UI.screen !== 'game' || AT13().fc13 === false) return; if (dayPhase() >= 1 && fcDay13 !== S.day) { fcDay13 = S.day; const ks = Object.keys(FC13), k = ks[(S.day * 7 + 3) % ks.length]; toast('📺 ' + tr('Прогноз на завтра: ', 'Tomorrow\'s forecast: ') + tr(...FC13[k])); } } catch (e) {} }, 4000);
// settings page: atmosphere
function openAtmo13() { const s = S.set;
  const rows = [['sfx13', '🔔', 'Новые звуки (дверь, чек, монетки, бумага…)', 'New sounds (door, receipt, coins, paper…)', true], ['hov13', '🖱️', 'Тихий щелчок при наведении на кнопки', 'Soft tick when hovering buttons', false], ['quiet13', '🌙', 'Тише ночью (с 23:00 до 7:00)', 'Quieter at night (11 PM–7 AM)', false], ['atm13', '❄️', 'Снег, листья, светлячки в окне', 'Snow, leaves, fireflies in the window', true], ['glow13', '🕯️', 'Тёплый свет вечером', 'Warm evening light', true], ['dj13', '📻', 'Ведущий радио между песнями', 'Radio host between songs', true], ['fc13', '📺', 'Прогноз погоды вечером', 'Evening weather forecast', true]];
  modal(`<h2>🎧 ${tr('Звук и атмосфера', 'Sound & atmosphere')}</h2><h3>${tr('Звуки комнаты', 'Room sounds')}</h3><div class="hub12">${[['off', '🔇', 'Тишина', 'Silence'], ['rain', '🌧️', 'Дождь', 'Rain'], ['fire', '🔥', 'Камин', 'Fireplace'], ['cafe', '☕', 'Кафе', 'Cafe'], ...Object.entries(AMB13).map(([k, v]) => [k, ...v])].map(a => `<button class="btn ${(s.amb12 || 'off') === a[0] ? 'pri' : ''}" data-am13="${a[0]}">${a[1]} ${tr(a[2], a[3])}</button>`).join('')}</div>
    <div class="crow"><b>🔉 ${tr('Громкость звуков комнаты', 'Room sound volume')}</b><input type="range" id="amv13" min="0" max="200" value="${s.ambV13 ?? 100}" style="flex:1"><b id="amv13t">${s.ambV13 ?? 100}%</b></div>
    <h3>${tr('Атмосфера', 'Atmosphere')}</h3>${rows.map(r => `<div class="crow"><b>${r[1]} ${tr(r[2], r[3])}</b><button class="btn ${(s[r[0]] ?? r[4]) ? 'pri' : ''}" data-at13="${r[0]}" data-def="${r[4] ? 1 : 0}">${(s[r[0]] ?? r[4]) ? tr('Вкл', 'On') : tr('Выкл', 'Off')}</button></div>`).join('')}
    <h3>${tr('Попробовать звуки', 'Try the sounds')}</h3><div class="hub12">${['door', 'printer', 'coins', 'paper', 'morning', 'thunder', 'whoosh', 'night'].map(k => `<button class="btn" data-try13="${k}">▶ ${k}</button>`).join('')}</div>`, () => {
    document.querySelectorAll('[data-am13]').forEach(b => b.onclick = () => { S.set.amb12 = b.dataset.am13; autoK13 = ''; amb12(S.set.amb12); save(); openAtmo13(); });
    document.querySelectorAll('[data-at13]').forEach(b => b.onclick = () => { const k = b.dataset.at13, def = b.dataset.def === '1'; S.set[k] = !(S.set[k] ?? def); save(); openAtmo13(); });
    document.querySelectorAll('[data-try13]').forEach(b => b.onclick = () => { try { Audio0.unlock(); SFX[b.dataset.try13](); } catch (e) {} });
    const r = $('#amv13'); r.oninput = () => { S.set.ambV13 = +r.value; $('#amv13t').textContent = r.value + '%'; ambVol13(); }; r.onchange = save; }); }
setInterval(() => { const j = document.getElementById('bJournal'); if (j && !document.getElementById('bAtmo13')) { j.insertAdjacentHTML('beforebegin', '<button class="tb" id="bAtmo13" title="Sound & atmosphere">🎧</button>'); document.getElementById('bAtmo13').onclick = openAtmo13; } }, 1500);
if (typeof MENU12 !== 'undefined') { MENU12.find(g => g[0] === 'set')[4].splice(1, 0, 'bAtmo13'); MI12.bAtmo13 = ['🎧', 'Звук и атмосфера', 'Sound & atmosphere', '10 звуков комнаты, эффекты, снег и светлячки', '10 room sounds, effects, snow and fireflies']; }
if (typeof GUIDE12 !== 'undefined') GUIDE12.atmo13 = ['🎧', 'Звук и атмосфера', 'Sound & atmosphere', ['Меню → Настройки → «Звук и атмосфера».', 'Звуки комнаты: птицы, море, сверчки, поезд, ветер, часы или «Сам подберёт».', 'В окне — снег зимой, листья осенью, светлячки летом вечером.'], ['Menu → Settings → Sound & atmosphere.', 'Room sounds: birds, sea, crickets, train, wind, clock, or Auto.', 'The window shows snow in winter, leaves in autumn, fireflies on summer evenings.']];
