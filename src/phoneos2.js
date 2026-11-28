// ===== PHONE OS v2: brand skins, lock screen, private data, more tests, 22 mini-games =====
OS_APPS.push(
  { id: 'wifi', ic: '📡', n: ['Wi-Fi и BT', 'Wi-Fi & BT'], f: ['no_signal'], fam: 'phone' },
  { id: 'gps', ic: '🗺️', n: ['GPS', 'GPS'], f: [], fam: 'phone' },
  { id: 'bio', ic: '🔐', n: ['Отпечаток', 'Fingerprint'], f: [], fam: 'phone' },
  { id: 'batg', ic: '📈', n: ['График АКБ', 'Battery graph'], f: ['bat_worn', 'bat_swollen'], fam: '*' },
  { id: 'cable', ic: '🔌', n: ['Кабели', 'Cables'], f: ['port_lint', 'port_broken', 'flex_torn'], fam: '*' },
  { id: 'call', ic: '📞', n: ['Звонок', 'Test call'], f: ['spk_dead', 'spk_dust', 'flex_torn'], fam: 'phone' },
  { id: 'av', ic: '🛡️', n: ['Антивирус', 'Antivirus'], f: [], fam: 'svc' },
  { id: 'fw', ic: '⬆️', n: ['Прошивка', 'Firmware'], f: [], fam: 'svc' },
  { id: 'reset', ic: '♻️', n: ['Сброс', 'Reset'], f: [], fam: 'svc' },
  { id: 'ring', ic: '🎵', n: ['Мелодии', 'Ringtones'], f: [], fam: 'svc' },
  { id: 'games', ic: '🎮', n: ['Игры', 'Games'], f: [], fam: 'svc' },
  { id: 'msgs', ic: '💬', n: ['Сообщения', 'Messages'], f: [], fam: '*', priv: 1 },
);
const SVC_APPS = new Set(['av', 'fw', 'reset', 'ring', 'games']);
const _osApps2 = osApps;
osApps = function (ph) {
  let a = _osApps2(ph).concat(OS_APPS.filter(x => x.fam === 'svc'));
  if (ph.osSvc) a = a.filter(x => !x.priv && x.id !== 'reset');
  return a;
};
// ---- skins ----
function osSkin(ph) {
  const m = MODEL(ph.model), b = m.name.split(' ')[0];
  if (m.type === 'watch') return 'watch'; if (ph.fam === 'lp') return 'desk'; if (ph.fam === 'cn') return 'tiles';
  if (ph.fam === 'cl') return m.front === 'game' ? 'gk' : 'mono';
  return { aiFone: 'ios', aiPad: 'ios', Samsong: 'one', Pixl: 'mat', Xiaomy: 'miu', Huawai: 'emo', OnePlas: 'oxy', Motorolla: 'mat', Sonik: 'one', Lenova: 'mat' }[b] || 'mat';
}
const OS_NAME = { ios: 'aiOS 18', one: 'One YI 6', mat: 'Andro 15', miu: 'MIYU 14', emo: 'HarmoniOS 4', oxy: 'OksygenOS 14', watch: 'watchOS', desk: 'Окна 11', tiles: 'GameOS', gk: 'KID BIOS', mono: 'S40' };
function osCode(ph) { return String(1000 + (ph.seed * 7919) % 9000).slice(0, 4); }
const _openOS2 = openPhoneOS;
openPhoneOS = function () {
  _openOS2.apply(this, arguments);
  const ph = PH(), el = document.getElementById('osPh'); if (!ph || !el) return;
  const sk = osSkin(ph); el.classList.add('sk-' + sk);
  const h = document.querySelector('.mbox h2 small'); if (h) h.textContent = OS_NAME[sk] + ' · ' + tr('сервис', 'service');
};
const _osHome2 = osDrawHome;
osDrawHome = function (keepApp) {
  const ph = PH(); if (!ph) return;
  const c = S.counter && S.counter.phone === ph.uid ? S.counter : null;
  if (c && !ph.osOpen && !ph.osSvc && document.getElementById('osScr') && !OS.app) return osLock(ph, c);
  _osHome2(keepApp);
};
function osLock(ph, c) {
  const scr = document.getElementById('osScr'), ch = CHAR(c.ch), code = osCode(ph); let typed = '';
  scr.innerHTML = `<div class="oslock"><div class="osclock">${new Date().toTimeString().slice(0, 5)}</div><div>🔒 ${tr('Введите код', 'Enter passcode')}</div><div class="osdots" id="osDots">○○○○</div>
    <div class="ospad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '*', 0, '#'].map(k => `<button data-pk="${k}">${k}</button>`).join('')}</div>
    <button class="btn sm" id="osAsk">💬 ${tr('Спросить пароль', 'Ask the passcode')}</button></div>`;
  const dots = () => document.getElementById('osDots').textContent = '●'.repeat(Math.min(4, typed.length)) + '○'.repeat(Math.max(0, 4 - typed.length));
  scr.querySelectorAll('[data-pk]').forEach(b => b.onclick = () => {
    typed += b.dataset.pk; SFX.click(); dots();
    if (typed === '*#0*#') { ph.osSvc = 1; toast(tr('Сервисный режим: только проверка железа', 'Service mode: hardware tests only')); return osDrawHome(); }
    if (typed.length >= 4 && /^\d+$/.test(typed)) { if (typed === code) { ph.osOpen = 1; SFX.ding(); osDrawHome(); } else { typed = ''; dots(); document.getElementById('osPh').classList.add('shake'); setTimeout(() => document.getElementById('osPh').classList.remove('shake'), 500); } }
    if (typed.length > 6) { typed = ''; dots(); }
  });
  document.getElementById('osAsk').onclick = () => {
    const refuse = (ch.trait === 'tricky' || ch.trait === 'grump' || ch.trait === 'shy') && (ph.seed % 3 === 0);
    if (refuse) { say(tr('Пароль не скажу! Проверяйте как хотите.', 'I will not tell you my passcode! Test it some other way.'), ch, 'angry'); toast(tr('Подсказка: сервисный код *#0*# открывает только тесты', 'Hint: service code *#0*# opens tests only')); }
    else { say(tr('Код ', 'The code is ') + code.split('').join(' ') + tr('. Только в фотки не лезьте!', '. Just stay out of my photos!'), ch, 'happy'); }
  };
}
// ---- private content ----
const CHATS = [
  [['Мама', 'Mom'], [['Ты покушал(а)?', 'Did you eat?', 0], ['Да мам', 'Yes mom', 1], ['А шапку надел(а)?', 'Are you wearing a hat?', 0], ['Мам, июль', 'Mom, it is July', 1]]],
  [['Начальник', 'Boss'], [['Где отчёт?', 'Where is the report?', 0], ['Телефон в ремонте, не вижу сообщений', 'My phone is in repair, cannot see messages', 1], ['Ты сейчас мне с него пишешь', 'You are texting me from it right now', 0]]],
  [['Сосед Гена', 'Neighbor Gena'], [['Твой кот опять у меня', 'Your cat is at my place again', 0], ['Он сам пришёл', 'He came by himself', 1], ['Он съел мою котлету', 'He ate my cutlet', 0]]],
  [['Бабушка', 'Grandma'], [['ВНУЧОК КАК ВЫКЛЮЧИТЬ БОЛЬШИЕ БУКВЫ', 'GRANDCHILD HOW DO I TURN OFF CAPS', 0], ['Кнопка со стрелочкой', 'The arrow key', 1], ['СПАСИБО ВСЁ ПОЛУЧИЛОСЬ', 'THANK YOU IT WORKED', 0]]],
  [['Доставка', 'Delivery'], [['Курьер у двери', 'Courier is at the door', 0], ['Я не заказывал(а)', 'I did not order anything', 1], ['Тут 40 пицц', 'There are 40 pizzas', 0]]],
  [['Лучший друг', 'Best friend'], [['Ну что, починили?', 'So, fixed yet?', 0], ['Отдал(а) мастеру, надеюсь, он не смотрит переписку', 'Gave it to a repairman, hope he does not read my chats', 1]]],
];
const PICS = [['🐈', 'Кот спит на клавиатуре', 'Cat asleep on the keyboard'], ['🍕', 'Ужин чемпиона', "Champion's dinner"], ['🏖️', 'Отпуск 2019', 'Vacation 2019'], ['🤳', 'Селфи №4812', 'Selfie #4812'], ['🐕', 'Собака соседа', "Neighbor's dog"], ['🎂', 'Торт не удался', 'The cake failed'], ['🌅', 'Закат с балкона', 'Sunset from the balcony'], ['🧾', 'Скрин чека', 'Receipt screenshot'], ['🦆', 'Утка в парке', 'Duck in the park'], ['🚗', 'Где я припарковался', 'Where I parked'], ['📄', 'Скрин мема', 'Meme screenshot'], ['🍜', 'Доширак-гурмэ', 'Gourmet noodles']];
function osPrivate(ph, id, scr, head) {
  const c = S.counter && S.counter.phone === ph.uid ? S.counter : null;
  const show = () => {
    const sd = ph.seed;
    if (id === 'gal') scr.innerHTML = head + `<div class="osgal2">${Array.from({ length: 9 }, (_, k) => { const p = PICS[(sd + k * 5) % PICS.length]; return `<div title="${esc(tr(p[1], p[2]))}"><b>${p[0]}</b><i>${esc(tr(p[1], p[2]))}</i></div>`; }).join('')}</div>`;
    else if (id === 'msgs') { const chs = [0, 1, 2].map(k => CHATS[(sd + k * 2) % CHATS.length]); scr.innerHTML = head + `<div class="osmsgs">${chs.map((ch2, k) => `<button class="osmsg" data-ci="${k}"><b>${esc(tr(...ch2[0]))}</b><span>${esc(tr(ch2[1][ch2[1].length - 1][0], ch2[1][ch2[1].length - 1][1]))}</span></button>`).join('')}</div>`;
      scr.querySelectorAll('[data-ci]').forEach(b => b.onclick = () => { const ch2 = chs[+b.dataset.ci]; scr.innerHTML = head + `<div class="osh2">${esc(tr(...ch2[0]))}</div><div class="oschat">${ch2[1].map(m => `<div class="${m[2] ? 'me' : 'them'}">${esc(tr(m[0], m[1]))}</div>`).join('')}</div>`; }); }
    else scr.innerHTML = head + `<div class="osnotes">${[tr('купить молоко', 'buy milk'), tr('пароль от вайфая на холодильнике', 'wifi password is on the fridge'), tr('не забыть забрать телефон из ремонта!', "don't forget the phone at the repair shop!"), tr('мастеру не говорить, что ронял в суп', "don't tell the repairman it fell in soup"), tr('день рождения кота — 3 марта', "cat's birthday: March 3")].slice(0, 2 + sd % 4).map(n => '• ' + n).join('<br>')}</div>`;
  };
  if (!c) return show();
  scr.innerHTML = head + `<div class="osprivate">🔒 ${tr('Личные данные клиента', "Customer's private data")}<br><small>${tr('Смотреть?', 'Look?')}</small><br><button class="btn sm" id="osPeek">${tr('Посмотреть', 'Peek')}</button> <button class="btn sm" id="osNo">${tr('Не надо', 'Leave it')}</button></div>`;
  document.getElementById('osNo').onclick = () => { S.stats.privacy = (S.stats.privacy || 0) + 1; if (S.stats.privacy >= 10) unlock('privacy'); S.karma = (S.karma || 0) + 1; OS.app = null; osDrawHome(); toast(tr('Уважаешь чужое — клиенты это ценят', 'You respect privacy, customers like that')); };
  document.getElementById('osPeek').onclick = () => { show(); S.stats.peeks = (S.stats.peeks || 0) + 1; S.karma = (S.karma || 0) - 1; if (R() < .35) { c.mood = (c.mood || 0) - 1; toast(tr('Клиент заметил, что ты лазил в личном 😒', 'The customer noticed you snooping 😒')); refreshPanel(); } };
}
// ---- extra apps ----
const _osOpen2 = osOpen;
osOpen = function (id) {
  const ph = PH(), app = OS_APPS.find(a => a.id === id), scr = document.getElementById('osScr');
  if (!['gal', 'notes', 'msgs', 'wifi', 'gps', 'bio', 'batg', 'cable', 'call', 'av', 'fw', 'reset', 'ring', 'games'].includes(id)) return _osOpen2(id);
  OS.app = id; OS.st = {}; cancelAnimationFrame(OS.raf); SFX.click(); scr.onclick = null; scr.onmousemove = null;
  const bad = osHas(ph, app.f), res = document.getElementById('osRes'); res.className = 'osres'; res.textContent = '';
  const head = `<div class="osh">${app.ic} ${tr(...app.n)}</div>`, B = (t, i) => `<button class="btn sm" id="${i}">${t}</button>`, done = (b, t) => osResult(ph, app, b, t);
  if (id === 'gal' || id === 'notes' || id === 'msgs') return osPrivate(ph, id, scr, head);
  if (id === 'wifi') { scr.innerHTML = head + `<div class="oslist" id="osL"><i>${tr('Поиск сетей…', 'Scanning…')}</i></div>`;
    setTimeout(() => { const L0 = document.getElementById('osL'); if (!L0) return; L0.innerHTML = bad.length ? `<i>${tr('Ничего не найдено', 'Nothing found')}</i>` : ['Masterskaya_5G 📶', 'TP-Link_42 📶', 'Gena_WiFi 🔒', 'BT: ' + tr('Наушники кота', "Cat's headphones") + ' 🎧', 'BT: JBL Box 🔊'].map(n => `<div>${n}</div>`).join(''); done(bad, bad.length ? tr('Антенна не ловит сети', 'Antenna finds nothing') : tr('Wi-Fi и Bluetooth работают', 'Wi-Fi and Bluetooth work')); }, 1200); return; }
  if (id === 'gps') { scr.innerHTML = head + `<canvas id="osCv" width="240" height="280"></canvas>`; const g = document.getElementById('osCv').getContext('2d'), t0 = performance.now(), cor = activeFaults(ph).includes('corrosion');
    const loop = () => { const t = (performance.now() - t0) / 1000; g.fillStyle = '#e8e0cc'; g.fillRect(0, 0, 240, 280); g.strokeStyle = '#fff'; g.lineWidth = 10; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(0, 30 + i * 60); g.lineTo(240, 50 + i * 55); g.stroke(); g.beginPath(); g.moveTo(30 + i * 55, 0); g.lineTo(20 + i * 50, 280); g.stroke(); }
      g.fillStyle = '#9fd28c'; g.fillRect(150, 160, 70, 60); g.fillStyle = '#7fb7d8'; g.beginPath(); g.ellipse(60, 220, 40, 22, 0, 0, 7); g.fill();
      const acc = cor ? 60 : Math.max(8, 60 - t * 30), x = 120 + (cor ? Math.sin(t * 3) * 40 : 0), y = 140 + (cor ? Math.cos(t * 2) * 30 : 0);
      g.fillStyle = 'rgba(66,133,244,.2)'; g.beginPath(); g.arc(x, y, acc, 0, 7); g.fill(); g.fillStyle = '#4285f4'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#3b2a20'; g.font = '700 11px Nunito'; g.fillText(tr('Спутники: ', 'Satellites: ') + (cor ? 2 : Math.min(14, Math.floor(t * 6))), 8, 270);
      if (t < 2.4 && OS.app === 'gps') OS.raf = requestAnimationFrame(loop); else if (OS.app === 'gps') done(cor ? ['corrosion'] : [], cor ? tr('Точку носит — GPS сбоит после воды', 'The dot wanders, GPS glitches after water') : tr('GPS точный', 'GPS is accurate')); }; loop(); return; }
  if (id === 'bio') { scr.innerHTML = head + `<div class="osfp" id="osFp">👆</div><div class="oshint">${tr('Зажми палец на датчике', 'Hold your finger on the sensor')}</div>`; const fp = document.getElementById('osFp'); let tm;
    fp.onmousedown = () => { fp.classList.add('on'); tm = setTimeout(() => { fp.classList.remove('on'); const crack = activeFaults(ph).includes('screen_crack') && ph.fam === 'fr'; done(crack ? ['screen_crack'] : [], crack ? tr('Датчик под трещиной не читает палец', 'The sensor under the crack cannot read') : tr('Отпечаток распознан ✓', 'Fingerprint recognized ✓')); }, 1200); };
    fp.onmouseup = fp.onmouseleave = () => { clearTimeout(tm); fp.classList.remove('on'); }; return; }
  if (id === 'batg') { scr.innerHTML = head + `<canvas id="osCv" width="240" height="200"></canvas><div class="osstat" id="osBs"></div>`; const g = document.getElementById('osCv').getContext('2d');
    const worn = bad.includes('bat_worn'), sw = bad.includes('bat_swollen'); g.fillStyle = '#10151c'; g.fillRect(0, 0, 240, 200); g.strokeStyle = 'rgba(255,255,255,.1)'; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(0, 20 + i * 40); g.lineTo(240, 20 + i * 40); g.stroke(); }
    g.strokeStyle = worn || sw ? '#e0a33a' : '#3fbf6a'; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= 240; x += 4) { const h = worn ? 100 - x * .55 - (x > 120 ? (x - 120) * .5 : 0) : 100 - x * .3; const y = 180 - Math.max(0, h) * 1.6; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    g.fillStyle = '#9aa'; g.font = '10px Nunito'; g.fillText('100%', 4, 24); g.fillText('0%', 4, 178); g.fillText(tr('часы', 'hours'), 200, 196);
    document.getElementById('osBs').innerHTML = worn ? tr('Падает до 0 за 6 часов', 'Drops to 0 in 6 hours') : sw ? tr('Нагрев 41°C, вздутие!', 'Heat 41°C, swelling!') : tr('Ровный разряд, ~1.5 дня', 'Smooth discharge, ~1.5 days');
    done(bad, worn ? tr('Резкие провалы — батарея изношена', 'Sharp drops: battery worn') : sw ? tr('Батарея вздута', 'Battery swollen') : tr('График ровный', 'Smooth curve')); return; }
  if (id === 'cable') { scr.innerHTML = head + `<div class="oskeys">${[tr('Оригинал', 'Original'), tr('Дешёвый', 'Cheap'), tr('Быстрый 65W', 'Fast 65W')].map((n, i) => `<button class="btn sm" data-cb="${i}">🔌 ${n}</button>`).join('')}</div><div class="osstat" id="osCs"></div>`; let n = 0;
    scr.querySelectorAll('[data-cb]').forEach(b => b.onclick = () => { const i = +b.dataset.cb, el = document.getElementById('osCs'); SFX.click(); const dead = bad.includes('port_broken') || bad.includes('flex_torn'), lint = bad.includes('port_lint');
      el.innerHTML = dead ? tr('Не заряжается ни с одним', 'Not charging with any') : lint ? tr('Отваливается… контакт плохой', 'Keeps dropping… bad contact') : ['⚡ 1.9 A', '⚡ 0.5 A ' + tr('(кабель плохой)', '(bad cable)'), '⚡ 3.2 A ' + tr('быстрая', 'fast')][i];
      if (++n >= 2) done(bad, dead ? tr('Разъём или шлейф мёртв', 'Port or flex is dead') : lint ? tr('Разъём забит', 'Port is clogged') : tr('Зарядка в норме, дешёвый кабель слабый', 'Charging fine, the cheap cable is weak')); }); return; }
  if (id === 'call') { scr.innerHTML = head + `<div class="osdial">+7 900 000-00-00</div>${B('📞 ' + tr('Позвонить', 'Call'), 'osDial')}<div class="osstat" id="osCl"></div>`;
    document.getElementById('osDial').onclick = () => { const el = document.getElementById('osCl'); el.textContent = tr('Гудки…', 'Ringing…'); if (!bad.includes('spk_dead')) { for (let i = 0; i < 2; i++) tone(425, .8, 'sine', bad.includes('spk_dust') ? .03 : .1, 0, i * 1.2); }
      setTimeout(() => { el.textContent = bad.length ? tr('Собеседник: «Вас не слышно!»', 'Other side: "I cannot hear you!"') : tr('«Тестовый номер. Связь отличная!»', '"Test line. Connection is great!"'); if (!bad.length) speak(tr('Тестовый номер. Связь отличная!', 'Test line. Connection is great!'), { pitch: 1, rate: 1, vol: .8, male: 0, voiceSeed: 3 });
        done(bad, bad.includes('flex_torn') ? tr('Микрофон не передаёт голос', 'The mic does not pass voice') : bad.length ? tr('В трубке плохо слышно', 'Hard to hear in the earpiece') : tr('Звонок чистый', 'Call is clear')); }, 2600); }; return; }
  if (id === 'av') { scr.innerHTML = head + `<div class="osbatt"><i id="osAvb"></i></div><div class="osstat" id="osAv">${tr('Сканирую…', 'Scanning…')}</div>`; const vir = ph.virus == null ? (ph.virus = R() < .3 ? 1 + Math.floor(R() * 3) : 0) : ph.virus; let p = 0;
    const st = () => { if (OS.app !== 'av') return; p += 4; const b = document.getElementById('osAvb'); if (b) b.style.width = Math.min(100, p) + '%'; if (p < 100) return setTimeout(st, 40);
      const el = document.getElementById('osAv'); if (!vir) { el.textContent = tr('Угроз нет ✓', 'No threats ✓'); done([], tr('Чисто', 'Clean')); return; }
      el.innerHTML = tr('Найдено: ', 'Found: ') + vir + ' — ' + ['«Майнер-котик»', '«Бесплатный-iPhone.apk»', '«Тетрис-шпион»'].slice(0, vir).join(', ') + `<br><button class="btn sm" id="osClean">${tr('Удалить', 'Remove')}</button>`;
      document.getElementById('osClean').onclick = () => { ph.virus = 0; S.stats.viruses = (S.stats.viruses || 0) + vir; const c = S.counter && S.counter.phone === ph.uid ? S.counter : null; if (c) { c.mood = (c.mood || 0) + 1; c.price += 10 * vir; refreshPanel(); } toast(tr('Вирусы удалены: +$', 'Viruses removed: +$') + 10 * vir); done([], tr('Вирусы удалены', 'Viruses removed')); }; }; st(); return; }
  if (id === 'fw') { const cur = '1.' + (ph.seed % 9) + '.' + (ph.seed % 5), nw = '2.0.1'; scr.innerHTML = head + `<div class="osstat">${tr('Версия', 'Version')} ${ph.fw ? nw : cur}${ph.fw ? '' : '<br>' + tr('Доступно', 'Available') + ' ' + nw}</div>${ph.fw ? '' : B(tr('Обновить', 'Update'), 'osUp')}<div class="osbatt"><i id="osFwb"></i></div><div class="oshint">${tr('Не отключай питание!', 'Do not cut the power!')}</div>`;
    if (!ph.fw) document.getElementById('osUp').onclick = () => { if (activeFaults(ph).includes('bat_worn') || activeFaults(ph).includes('bat_swollen')) { toast(tr('Батарея слабая — сначала поменяй её', 'Battery is weak, replace it first')); return; } let p = 0; const st = () => { p += 2; const b = document.getElementById('osFwb'); if (b) b.style.width = p + '%'; if (p < 100) return setTimeout(st, 50); ph.fw = 1; const c = S.counter && S.counter.phone === ph.uid ? S.counter : null; if (c) { c.mood = (c.mood || 0) + 1; refreshPanel(); } done([], tr('Прошивка обновлена до ', 'Firmware updated to ') + nw); }; st(); }; return; }
  if (id === 'reset') { scr.innerHTML = head + `<div class="osprivate">⚠ ${tr('Стереть всё?', 'Erase everything?')}<br><small>${tr('Фото и переписки клиента пропадут', "Customer's photos and chats will be gone")}</small><br>${B(tr('Стереть', 'Erase'), 'osWipe')}</div>`;
    document.getElementById('osWipe').onclick = () => { let p = 0; const st = () => { p += 3; scr.querySelector('.osprivate').innerHTML = '♻️ ' + Math.min(100, p) + '%'; if (p < 100) return setTimeout(st, 40); ph.wiped = 1; ph.virus = 0; const c = S.counter && S.counter.phone === ph.uid ? S.counter : null; if (c) { c.mood = (c.mood || 0) - 2; toast(tr('Клиент не просил сброс… он будет недоволен 😠', 'The customer did not ask for a reset… they will be upset 😠')); refreshPanel(); } done([], tr('Сброшено до заводских', 'Factory reset done')); }; st(); }; return; }
  if (id === 'ring') { const sets = { ios: [[659, 784, 988, 784], [523, 659, 523, 784]], one: [[784, 659, 523, 659, 784], [440, 554, 659, 554]], mono: [[1319, 1175, 740, 831, 1109, 988, 587, 659], [880, 880, 1047]], gk: [[523, 784, 1047]] }[osSkin(ph)] || [[660, 880, 990], [523, 587, 659, 784]];
    scr.innerHTML = head + `<div class="oskeys">${sets.map((s, i) => `<button class="btn sm" data-rg="${i}">🎵 ${tr('Мелодия', 'Tone')} ${i + 1}</button>`).join('')}</div>`;
    scr.querySelectorAll('[data-rg]').forEach(b => b.onclick = () => { const spk = activeFaults(ph); if (spk.includes('spk_dead')) return toast(tr('Тишина…', 'Silence…')); sets[+b.dataset.rg].forEach((f, k) => tone(f, .16, osSkin(ph) === 'mono' ? 'square' : 'triangle', spk.includes('spk_dust') ? .04 : .14, 0, k * .17)); }); return; }
  if (id === 'games') return osGames(ph, scr, head);
};
// ---- mini-games ----
const MG = [];
const mg = (id, ic, ru, en, o) => MG.push(Object.assign({ id, ic, n: [ru, en] }, o));
const rnd = n => Math.floor(Math.random() * n);
mg('snake', '🐍', 'Змейка', 'Snake', { init: s => { s.sn = [[6, 6]]; s.d = [1, 0]; s.f = [10, 8]; s.t = 0; }, tick: (s, dt) => { s.t += dt; if (s.t < .13) return; s.t = 0; const h = [s.sn[0][0] + s.d[0], s.sn[0][1] + s.d[1]]; if (h[0] < 0 || h[1] < 0 || h[0] > 11 || h[1] > 13 || s.sn.some(p => p[0] === h[0] && p[1] === h[1])) return s.over = 1; s.sn.unshift(h); if (h[0] === s.f[0] && h[1] === s.f[1]) { s.sc++; s.f = [rnd(12), rnd(14)]; } else s.sn.pop(); },
  draw: (s, g) => { g.fillStyle = '#9bbc0f'; g.fillRect(0, 0, 240, 280); g.fillStyle = '#306230'; s.sn.forEach(p => g.fillRect(p[0] * 20 + 1, p[1] * 20 + 1, 18, 18)); g.fillStyle = '#c0392b'; g.fillRect(s.f[0] * 20 + 4, s.f[1] * 20 + 4, 12, 12); }, key: (s, k) => { const m = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[k]; if (m && (m[0] !== -s.d[0] || m[1] !== -s.d[1])) s.d = m; },
  click: (s, x, y) => { const h = s.sn[0], dx = x / 20 - h[0], dy = y / 20 - h[1]; const m = Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]; if (m[0] !== -s.d[0] || m[1] !== -s.d[1]) s.d = m; } });
mg('flap', '🐤', 'Птичка', 'Flappy', { init: s => { s.y = 140; s.v = 0; s.p = [{ x: 260, g: 120 }]; }, tick: (s, dt) => { s.v += 600 * dt; s.y += s.v * dt; for (const p of s.p) { p.x -= 100 * dt; if (!p.ok && p.x < 60) { p.ok = 1; s.sc++; } if (p.x < 80 && p.x > 30 && (s.y < p.g - 45 || s.y > p.g + 45)) s.over = 1; } if (s.p[s.p.length - 1].x < 120) s.p.push({ x: 260, g: 70 + rnd(140) }); s.p = s.p.filter(p => p.x > -40); if (s.y > 280 || s.y < 0) s.over = 1; },
  draw: (s, g) => { g.fillStyle = '#7fd3f7'; g.fillRect(0, 0, 240, 280); g.fillStyle = '#5cb85c'; s.p.forEach(p => { g.fillRect(p.x - 20, 0, 40, p.g - 45); g.fillRect(p.x - 20, p.g + 45, 40, 280); }); g.font = '26px serif'; g.fillText('🐤', 40, s.y + 10); }, click: s => { s.v = -220; } });
mg('brick', '🧱', 'Арканоид', 'Breakout', { init: s => { s.px = 120; s.b = { x: 120, y: 200, vx: 110, vy: -150 }; s.br = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) s.br.push({ x: 8 + i * 38, y: 20 + j * 16 }); }, tick: (s, dt) => { const b = s.b; b.x += b.vx * dt; b.y += b.vy * dt; if (b.x < 5 || b.x > 235) b.vx *= -1; if (b.y < 5) b.vy *= -1; if (b.y > 260 && b.y < 270 && Math.abs(b.x - s.px) < 30) { b.vy = -Math.abs(b.vy) * 1.03; b.vx += (b.x - s.px) * 3; } if (b.y > 280) s.over = 1; for (const k of s.br) if (!k.d && b.x > k.x && b.x < k.x + 34 && b.y > k.y && b.y < k.y + 12) { k.d = 1; b.vy *= -1; s.sc++; } if (s.br.every(k => k.d)) s.init2 = 1, MG[2].init(s); },
  draw: (s, g) => { g.fillStyle = '#1b1b2f'; g.fillRect(0, 0, 240, 280); s.br.forEach((k, i) => { if (!k.d) { g.fillStyle = ['#e74c3c', '#f39c12', '#2ecc71', '#3498db'][Math.floor(i / 6)]; g.fillRect(k.x, k.y, 34, 12); } }); g.fillStyle = '#fff'; g.fillRect(s.px - 30, 265, 60, 7); g.beginPath(); g.arc(s.b.x, s.b.y, 5, 0, 7); g.fill(); }, move: (s, x) => { s.px = x; } });
mg('pong', '🏓', 'Понг', 'Pong', { init: s => { s.py = 140; s.ay = 140; s.b = { x: 120, y: 140, vx: 140, vy: 90 }; s.ai = 0; }, tick: (s, dt) => { const b = s.b; b.x += b.vx * dt; b.y += b.vy * dt; if (b.y < 5 || b.y > 275) b.vy *= -1; s.ay += Math.sign(b.y - s.ay) * Math.min(Math.abs(b.y - s.ay), 120 * dt); if (b.x < 18 && Math.abs(b.y - s.py) < 30) { b.vx = Math.abs(b.vx) * 1.05; s.sc++; } if (b.x > 222 && Math.abs(b.y - s.ay) < 30) b.vx = -Math.abs(b.vx); if (b.x < 0) s.over = 1; if (b.x > 240) { b.x = 120; s.sc += 3; } },
  draw: (s, g) => { g.fillStyle = '#000'; g.fillRect(0, 0, 240, 280); g.fillStyle = '#fff'; g.fillRect(8, s.py - 30, 8, 60); g.fillRect(224, s.ay - 30, 8, 60); g.fillRect(s.b.x - 4, s.b.y - 4, 8, 8); for (let y = 0; y < 280; y += 20) g.fillRect(119, y, 2, 10); }, move: (s, x, y) => { s.py = y; } });
mg('memo', '🃏', 'Мемори', 'Memory', { init: s => { const e = '🍎🍌🍇🍒🍋🥝🍉🍑'.match(/./gu); s.c = e.concat(e).sort(() => Math.random() - .5).map(v => ({ v })); s.o = []; s.mv = 0; }, draw: (s, g) => { g.fillStyle = '#2c3e50'; g.fillRect(0, 0, 240, 280); s.c.forEach((c, i) => { const x = 8 + (i % 4) * 58, y = 12 + Math.floor(i / 4) * 66; g.fillStyle = c.ok || s.o.includes(i) ? '#ecf0f1' : '#e67e22'; g.fillRect(x, y, 52, 60); if (c.ok || s.o.includes(i)) { g.font = '28px serif'; g.fillText(c.v, x + 10, y + 40); } }); },
  click: (s, x, y) => { const i = Math.floor((x - 8) / 58) + 4 * Math.floor((y - 12) / 66); if (i < 0 || i > 15 || s.c[i].ok || s.o.includes(i) || s.o.length === 2) return; s.o.push(i); if (s.o.length === 2) { s.mv++; const [a, b] = s.o; setTimeout(() => { if (s.c[a].v === s.c[b].v) { s.c[a].ok = s.c[b].ok = 1; s.sc += 10; } s.o = []; if (s.c.every(c => c.ok)) s.win = 1; }, 500); } } });
mg('mole', '🐹', 'Крот', 'Whack-a-mole', { init: s => { s.m = -1; s.t = 0; s.tl = 25; }, tick: (s, dt) => { s.t += dt; s.tl -= dt; if (s.t > .8) { s.t = 0; s.m = rnd(9); } if (s.tl <= 0) s.over = 1; }, draw: (s, g) => { g.fillStyle = '#6ab04c'; g.fillRect(0, 0, 240, 280); for (let i = 0; i < 9; i++) { const x = 40 + (i % 3) * 80, y = 60 + Math.floor(i / 3) * 80; g.fillStyle = '#4a3220'; g.beginPath(); g.ellipse(x, y + 20, 30, 12, 0, 0, 7); g.fill(); if (i === s.m) { g.font = '34px serif'; g.fillText('🐹', x - 18, y + 16); } } g.fillStyle = '#fff'; g.font = '700 12px Nunito'; g.fillText(Math.ceil(s.tl) + 's', 200, 16); },
  click: (s, x, y) => { const i = Math.floor(x / 80) + 3 * Math.floor((y - 20) / 80); if (i === s.m) { s.sc++; s.m = -1; } } });
mg('ttt', '❌', 'Крестики', 'Tic-tac-toe', { init: s => { s.b = Array(9).fill(''); }, draw: (s, g) => { g.fillStyle = '#fdf6e3'; g.fillRect(0, 0, 240, 280); g.strokeStyle = '#333'; g.lineWidth = 4; for (let i = 1; i < 3; i++) { g.beginPath(); g.moveTo(i * 80, 20); g.lineTo(i * 80, 260); g.stroke(); g.beginPath(); g.moveTo(0, 20 + i * 80); g.lineTo(240, 20 + i * 80); g.stroke(); } g.font = '50px Nunito'; s.b.forEach((v, i) => { g.fillStyle = v === 'X' ? '#c0392b' : '#2980b9'; g.fillText(v, (i % 3) * 80 + 22, Math.floor(i / 3) * 80 + 80); }); },
  click: (s, x, y) => { const i = Math.floor(x / 80) + 3 * Math.floor((y - 20) / 80); if (i < 0 || i > 8 || s.b[i]) return; s.b[i] = 'X'; const W = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]], win = p => W.some(l => l.every(k => s.b[k] === p));
    if (win('X')) { s.sc = 10; return s.win = 1; } const fr = s.b.map((v, k) => v ? -1 : k).filter(k => k >= 0); if (!fr.length) return s.over = 1; let mv = fr.find(k => { s.b[k] = 'O'; const w = win('O'); s.b[k] = ''; return w; }); if (mv == null) mv = fr.find(k => { s.b[k] = 'X'; const w = win('X'); s.b[k] = ''; return w; }); if (mv == null) mv = fr.includes(4) ? 4 : fr[rnd(fr.length)]; s.b[mv] = 'O'; if (win('O')) s.over = 1; } });
mg('mines', '💣', 'Сапёр', 'Minesweeper', { init: s => { s.g = Array.from({ length: 64 }, () => ({ m: Math.random() < .14, o: 0 })); }, draw: (s, g) => { g.fillStyle = '#bdc3c7'; g.fillRect(0, 0, 240, 280); s.g.forEach((c, i) => { const x = (i % 8) * 30, y = 20 + Math.floor(i / 8) * 30; g.fillStyle = c.o ? '#ecf0f1' : '#95a5a6'; g.fillRect(x + 1, y + 1, 28, 28); if (c.o) { const n = s.n(i); g.fillStyle = '#2c3e50'; g.font = '700 14px Nunito'; if (c.m) g.fillText('💣', x + 6, y + 20); else if (n) g.fillText(n, x + 11, y + 20); } }); },
  click: (s, x, y) => { s.n = s.n || (i => [-9, -8, -7, -1, 1, 7, 8, 9].filter(d => { const j = i + d; return j >= 0 && j < 64 && Math.abs((j % 8) - (i % 8)) <= 1 && s.g[j].m; }).length); const i = Math.floor(x / 30) + 8 * Math.floor((y - 20) / 30); if (i < 0 || i > 63) return; const open = k => { if (s.g[k].o) return; s.g[k].o = 1; s.sc++; if (!s.n(k) && !s.g[k].m) [-9, -8, -7, -1, 1, 7, 8, 9].forEach(d => { const j = k + d; if (j >= 0 && j < 64 && Math.abs((j % 8) - (k % 8)) <= 1) open(j); }); }; if (s.g[i].m) { s.g.forEach(c => { if (c.m) c.o = 1; }); return s.over = 1; } open(i); if (s.g.every(c => c.o || c.m)) s.win = 1; } });
mg('2048', '🔢', '2048', '2048', { init: s => { s.b = Array(16).fill(0); s.add = () => { const e = s.b.map((v, i) => v ? -1 : i).filter(i => i >= 0); if (e.length) s.b[e[rnd(e.length)]] = Math.random() < .9 ? 2 : 4; }; s.add(); s.add(); },
  draw: (s, g) => { g.fillStyle = '#bbada0'; g.fillRect(0, 0, 240, 280); s.b.forEach((v, i) => { const x = 8 + (i % 4) * 58, y = 30 + Math.floor(i / 4) * 58; g.fillStyle = v ? `hsl(${40 - Math.log2(v) * 4},80%,${80 - Math.log2(v) * 4}%)` : '#cdc1b4'; g.fillRect(x, y, 52, 52); if (v) { g.fillStyle = '#333'; g.font = '700 18px Nunito'; g.textAlign = 'center'; g.fillText(v, x + 26, y + 33); g.textAlign = 'left'; } }); },
  key: (s, k) => { const d = { ArrowLeft: [0, 1], ArrowRight: [3, -1], ArrowUp: [0, 4], ArrowDown: [12, -4] }[k]; if (!d) return; const horiz = k === 'ArrowLeft' || k === 'ArrowRight'; let moved = 0;
    for (let l = 0; l < 4; l++) { const idx = [0, 1, 2, 3].map(j => horiz ? l * 4 + d[0] + j * d[1] : l + d[0] + j * d[1]); let row = idx.map(i => s.b[i]).filter(v => v); for (let j = 0; j < row.length - 1; j++) if (row[j] === row[j + 1]) { row[j] *= 2; s.sc += row[j]; row.splice(j + 1, 1); } while (row.length < 4) row.push(0); idx.forEach((i, j) => { if (s.b[i] !== row[j]) moved = 1; s.b[i] = row[j]; }); }
    if (moved) s.add(); if (!s.b.includes(0) && !s.b.some((v, i) => (i % 4 < 3 && v === s.b[i + 1]) || (i < 12 && v === s.b[i + 4]))) s.over = 1; },
  click: (s, x, y) => { const dx = x - 120, dy = y - 140; MG.find(m => m.id === '2048').key(s, Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'ArrowRight' : 'ArrowLeft') : (dy > 0 ? 'ArrowDown' : 'ArrowUp')); } });
mg('simon', '🔴', 'Саймон', 'Simon', { init: s => { s.q = [rnd(4)]; s.i = 0; s.show = 1; s.t = 0; s.lit = -1; }, tick: (s, dt) => { if (!s.show) return; s.t += dt; const k = Math.floor(s.t / .6); s.lit = s.t % .6 < .4 && k < s.q.length ? s.q[k] : -1; if (s.lit >= 0 && s.lp !== k) { s.lp = k; tone([330, 392, 494, 587][s.lit], .3); } if (k >= s.q.length) { s.show = 0; s.i = 0; s.lp = -1; } },
  draw: (s, g) => { g.fillStyle = '#222'; g.fillRect(0, 0, 240, 280); ['#c0392b', '#27ae60', '#2980b9', '#f1c40f'].forEach((c, i) => { g.fillStyle = c; g.globalAlpha = s.lit === i ? 1 : .45; g.fillRect(10 + (i % 2) * 115, 30 + Math.floor(i / 2) * 115, 105, 105); }); g.globalAlpha = 1; },
  click: (s, x, y) => { if (s.show) return; const i = (x > 120 ? 1 : 0) + (y > 145 ? 2 : 0); tone([330, 392, 494, 587][i], .2); s.lit = i; setTimeout(() => s.lit = -1, 150); if (i !== s.q[s.i]) return s.over = 1; if (++s.i === s.q.length) { s.sc++; s.q.push(rnd(4)); s.show = 1; s.t = -.5; } } });
mg('react', '⚡', 'Реакция', 'Reaction', { init: s => { s.st = 0; s.t = 1 + Math.random() * 2.5; }, tick: (s, dt) => { if (s.st === 0) { s.t -= dt; if (s.t <= 0) { s.st = 1; s.t0 = performance.now(); } } }, draw: (s, g) => { g.fillStyle = s.st === 1 ? '#2ecc71' : s.st === 2 ? '#3498db' : '#c0392b'; g.fillRect(0, 0, 240, 280); g.fillStyle = '#fff'; g.font = '700 18px Nunito'; g.textAlign = 'center'; g.fillText(s.st === 0 ? tr('Жди зелёный…', 'Wait for green…') : s.st === 1 ? tr('ЖМИ!', 'CLICK!') : s.ms + ' ms', 120, 145); g.textAlign = 'left'; },
  click: s => { if (s.st === 0) { s.over = 1; s.sc = 0; } else if (s.st === 1) { s.ms = Math.round(performance.now() - s.t0); s.sc = Math.max(1, 500 - s.ms); s.st = 2; setTimeout(() => s.win = 1, 900); } } });
mg('catch', '🧺', 'Ловец', 'Catcher', { init: s => { s.px = 120; s.it = []; s.t = 0; s.lv = 3; }, tick: (s, dt) => { s.t += dt; if (s.t > .7) { s.t = 0; s.it.push({ x: 15 + rnd(210), y: 0, b: Math.random() < .2 }); } for (const i of s.it) { i.y += (110 + s.sc * 3) * dt; if (i.y > 250 && i.y < 270 && Math.abs(i.x - s.px) < 30) { i.d = 1; if (i.b) s.lv--; else s.sc++; } if (i.y > 290 && !i.b && !i.d) { i.d = 1; s.lv--; } } s.it = s.it.filter(i => !i.d && i.y < 300); if (s.lv <= 0) s.over = 1; },
  draw: (s, g) => { g.fillStyle = '#fbeee0'; g.fillRect(0, 0, 240, 280); g.font = '22px serif'; s.it.forEach(i => g.fillText(i.b ? '💣' : '🍎', i.x - 11, i.y)); g.fillText('🧺', s.px - 14, 272); g.fillStyle = '#c0392b'; g.fillText('❤'.repeat(Math.max(0, s.lv)), 4, 22); }, move: (s, x) => { s.px = x; } });
mg('dodge', '🚀', 'Уклонись', 'Dodge', { init: s => { s.px = 120; s.r = []; s.t = 0; }, tick: (s, dt) => { s.t += dt; s.sc = Math.floor(s.t * 10); if (Math.random() < dt * (2 + s.t / 8)) s.r.push({ x: rnd(240), y: -10, v: 90 + rnd(120) }); for (const r of s.r) { r.y += r.v * dt; if (Math.abs(r.x - s.px) < 18 && Math.abs(r.y - 250) < 16) s.over = 1; } s.r = s.r.filter(r => r.y < 300); },
  draw: (s, g) => { g.fillStyle = '#0b0c2a'; g.fillRect(0, 0, 240, 280); g.font = '22px serif'; s.r.forEach(r => g.fillText('☄️', r.x - 11, r.y)); g.fillText('🚀', s.px - 12, 260); }, move: (s, x) => { s.px = x; } });
mg('stack', '🏗️', 'Башня', 'Stack', { init: s => { s.bl = [{ x: 60, w: 120 }]; s.cur = { x: 0, w: 120, v: 120 }; }, tick: (s, dt) => { const c = s.cur; c.x += c.v * dt; if (c.x < 0 || c.x + c.w > 240) c.v *= -1; },
  draw: (s, g) => { g.fillStyle = '#87ceeb'; g.fillRect(0, 0, 240, 280); const off = Math.max(0, s.bl.length - 12) * 20; s.bl.forEach((b, i) => { g.fillStyle = `hsl(${i * 25},70%,55%)`; g.fillRect(b.x, 260 - i * 20 + off, b.w, 18); }); g.fillStyle = `hsl(${s.bl.length * 25},70%,55%)`; g.fillRect(s.cur.x, 260 - s.bl.length * 20 + off, s.cur.w, 18); },
  click: s => { const t = s.bl[s.bl.length - 1], c = s.cur, l = Math.max(t.x, c.x), r = Math.min(t.x + t.w, c.x + c.w); if (r <= l) return s.over = 1; s.bl.push({ x: l, w: r - l }); s.sc++; s.cur = { x: 0, w: r - l, v: (120 + s.sc * 8) * (s.sc % 2 ? -1 : 1) }; if (s.cur.v < 0) s.cur.x = 240 - s.cur.w; } });
mg('click', '🍪', 'Кликер', 'Clicker', { init: s => { s.pw = 1; s.tl = 20; }, tick: (s, dt) => { s.tl -= dt; if (s.tl <= 0) s.win = 1; }, draw: (s, g) => { g.fillStyle = '#f6e3c5'; g.fillRect(0, 0, 240, 280); g.font = (s.pop ? 96 : 90) + 'px serif'; g.fillText('🍪', 70, 170); s.pop = 0; g.fillStyle = '#3b2a20'; g.font = '700 14px Nunito'; g.fillText(tr('Сила: ', 'Power: ') + s.pw + '  ·  ' + Math.ceil(s.tl) + 's', 10, 20); g.fillText(tr('Клик сверху: +сила за 10', 'Tap top: +power for 10'), 10, 270); },
  click: (s, x, y) => { if (y < 40 && s.sc >= 10) { s.sc -= 10; s.pw++; return; } s.sc += s.pw; s.pop = 1; } });
mg('math', '➗', 'Счёт', 'Math', { init: s => { s.tl = 30; s.nq = () => { const a = 2 + rnd(12), b = 2 + rnd(12), op = rnd(3); s.q = op === 0 ? [a + ' + ' + b, a + b] : op === 1 ? [a + b + ' − ' + b, a] : [a + ' × ' + b, a * b]; s.ch = [s.q[1], s.q[1] + 1 + rnd(4), s.q[1] - 1 - rnd(4)].sort(() => Math.random() - .5); }; s.nq(); }, tick: (s, dt) => { s.tl -= dt; if (s.tl <= 0) s.win = 1; },
  draw: (s, g) => { g.fillStyle = '#2d3436'; g.fillRect(0, 0, 240, 280); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '700 30px Nunito'; g.fillText(s.q[0], 120, 90); s.ch.forEach((c, i) => { g.fillStyle = '#0984e3'; g.fillRect(20, 120 + i * 50, 200, 40); g.fillStyle = '#fff'; g.font = '700 20px Nunito'; g.fillText(c, 120, 147 + i * 50); }); g.font = '12px Nunito'; g.fillText(Math.ceil(s.tl) + 's', 220, 16); g.textAlign = 'left'; },
  click: (s, x, y) => { const i = Math.floor((y - 120) / 50); if (i < 0 || i > 2) return; if (s.ch[i] === s.q[1]) s.sc++; else s.tl -= 3; s.nq(); } });
mg('stroop', '🎨', 'Цвета', 'Colors', { init: s => { s.tl = 25; s.nq = () => { const C0 = [['КРАСНЫЙ', 'RED', '#e74c3c'], ['СИНИЙ', 'BLUE', '#3498db'], ['ЗЕЛЁНЫЙ', 'GREEN', '#2ecc71'], ['ЖЁЛТЫЙ', 'YELLOW', '#f1c40f']]; s.w = C0[rnd(4)]; s.c = Math.random() < .5 ? s.w : C0[rnd(4)]; }; s.nq(); }, tick: (s, dt) => { s.tl -= dt; if (s.tl <= 0) s.win = 1; },
  draw: (s, g) => { g.fillStyle = '#111'; g.fillRect(0, 0, 240, 280); g.textAlign = 'center'; g.font = '900 30px Nunito'; g.fillStyle = s.c[2]; g.fillText(tr(s.w[0], s.w[1]), 120, 110); g.font = '700 14px Nunito'; g.fillStyle = '#aaa'; g.fillText(tr('Слово = цвет?', 'Word = color?'), 120, 150); g.fillStyle = '#27ae60'; g.fillRect(20, 190, 90, 50); g.fillStyle = '#c0392b'; g.fillRect(130, 190, 90, 50); g.fillStyle = '#fff'; g.fillText(tr('ДА', 'YES'), 65, 220); g.fillText(tr('НЕТ', 'NO'), 175, 220); g.fillText(Math.ceil(s.tl) + 's', 220, 16); g.textAlign = 'left'; },
  click: (s, x, y) => { if (y < 190) return; const yes = x < 120, same = s.w === s.c; if (yes === same) s.sc++; else s.tl -= 3; s.nq(); } });
mg('maze', '🌀', 'Лабиринт', 'Maze', { init: s => { const W = 12, H = 14, g = Array.from({ length: W * H }, () => 15), vis = new Set([0]), st = [0]; while (st.length) { const c = st[st.length - 1], x = c % W, y = Math.floor(c / W); const n = [[0, -1, 1, 4], [1, 0, 2, 8], [0, 1, 4, 1], [-1, 0, 8, 2]].filter(([dx, dy]) => { const nx = x + dx, ny = y + dy; return nx >= 0 && ny >= 0 && nx < W && ny < H && !vis.has(ny * W + nx); }); if (!n.length) { st.pop(); continue; } const [dx, dy, a, b] = n[rnd(n.length)], j = (y + dy) * W + x + dx; g[c] &= ~a; g[j] &= ~b; vis.add(j); st.push(j); } s.g = g; s.p = 0; },
  draw: (s, g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 240, 280); g.strokeStyle = '#2c3e50'; g.lineWidth = 2; s.g.forEach((w, i) => { const x = (i % 12) * 20, y = Math.floor(i / 12) * 20; g.beginPath(); if (w & 1) { g.moveTo(x, y); g.lineTo(x + 20, y); } if (w & 2) { g.moveTo(x + 20, y); g.lineTo(x + 20, y + 20); } if (w & 4) { g.moveTo(x, y + 20); g.lineTo(x + 20, y + 20); } if (w & 8) { g.moveTo(x, y); g.lineTo(x, y + 20); } g.stroke(); }); g.fillStyle = '#27ae60'; g.fillRect(222, 262, 16, 16); g.fillStyle = '#e74c3c'; g.beginPath(); g.arc((s.p % 12) * 20 + 10, Math.floor(s.p / 12) * 20 + 10, 6, 0, 7); g.fill(); },
  key: (s, k) => { const m = { ArrowUp: [-12, 1], ArrowRight: [1, 2], ArrowDown: [12, 4], ArrowLeft: [-1, 8] }[k]; if (!m || s.g[s.p] & m[1]) return; s.p += m[0]; s.sc++; if (s.p === 167) { s.sc = Math.max(10, 300 - s.sc); s.win = 1; } },
  click: (s, x, y) => { const px = (s.p % 12) * 20 + 10, py = Math.floor(s.p / 12) * 20 + 10, dx = x - px, dy = y - py; MG.find(m => m.id === 'maze').key(s, Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'ArrowRight' : 'ArrowLeft') : (dy > 0 ? 'ArrowDown' : 'ArrowUp')); } });
mg('bubble', '🫧', 'Пузыри', 'Bubbles', { init: s => { s.b = []; s.lv = 5; s.t = 0; }, tick: (s, dt) => { s.t += dt; if (Math.random() < dt * (1.5 + s.t / 10)) s.b.push({ x: 20 + rnd(200), y: 300, r: 12 + rnd(14), c: rnd(360) }); for (const b of s.b) { b.y -= (40 + s.t * 2) * dt; if (b.y < -20 && !b.d) { b.d = 1; s.lv--; } } s.b = s.b.filter(b => !b.d); if (s.lv <= 0) s.over = 1; },
  draw: (s, g) => { g.fillStyle = '#d6f0ff'; g.fillRect(0, 0, 240, 280); s.b.forEach(b => { g.fillStyle = `hsla(${b.c},70%,60%,.6)`; g.beginPath(); g.arc(b.x, b.y, b.r, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(b.x - b.r * .3, b.y - b.r * .3, b.r * .25, 0, 7); g.fill(); }); g.fillStyle = '#2980b9'; g.font = '700 12px Nunito'; g.fillText('♥ ' + s.lv, 8, 16); },
  click: (s, x, y) => { for (const b of s.b) if (Math.hypot(b.x - x, b.y - y) < b.r) { b.d = 1; s.sc++; noiseHit(.05, 2000, 2, .1); break; } } });
mg('jump', '🦘', 'Прыгун', 'Jumper', { init: s => { s.x = 120; s.y = 200; s.v = -300; s.pl = Array.from({ length: 8 }, (_, i) => ({ x: rnd(190), y: 270 - i * 38 })); s.tx = 120; }, tick: (s, dt) => { s.x += (s.tx - s.x) * Math.min(1, dt * 8); s.v += 700 * dt; s.y += s.v * dt; if (s.v > 0) for (const p of s.pl) if (s.x > p.x - 5 && s.x < p.x + 55 && s.y > p.y - 6 && s.y < p.y + 6) s.v = -380; if (s.y < 120) { const d = 120 - s.y; s.y = 120; s.sc += Math.round(d); s.pl.forEach(p => p.y += d); } s.pl = s.pl.filter(p => p.y < 290); while (s.pl.length < 8) s.pl.push({ x: rnd(190), y: Math.min(...s.pl.map(p => p.y)) - 34 - rnd(14) }); if (s.y > 300) s.over = 1; },
  draw: (s, g) => { g.fillStyle = '#fef9e7'; g.fillRect(0, 0, 240, 280); g.fillStyle = '#6ab04c'; s.pl.forEach(p => g.fillRect(p.x, p.y, 50, 8)); g.font = '22px serif'; g.fillText('🦘', s.x - 11, s.y); }, move: (s, x) => { s.tx = x; } });
mg('shoot', '🎯', 'Тир', 'Shooting', { init: s => { s.t = []; s.tl = 25; }, tick: (s, dt) => { s.tl -= dt; if (s.tl <= 0) s.win = 1; if (s.t.length < 3 && Math.random() < dt * 2) s.t.push({ x: 30 + rnd(180), y: 40 + rnd(200), r: 4, g: 1 }); for (const t of s.t) { t.r += t.g * 30 * dt; if (t.r > 26) t.g = -1; } s.t = s.t.filter(t => t.r > 0); },
  draw: (s, g) => { g.fillStyle = '#34495e'; g.fillRect(0, 0, 240, 280); s.t.forEach(t => { ['#fff', '#e74c3c', '#fff', '#e74c3c'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(t.x, t.y, Math.max(0, t.r * (1 - i * .25)), 0, 7); g.fill(); }); }); g.fillStyle = '#fff'; g.font = '700 12px Nunito'; g.fillText(Math.ceil(s.tl) + 's', 205, 16); },
  click: (s, x, y) => { noiseHit(.08, 800, 1, .15); for (const t of s.t) if (Math.hypot(t.x - x, t.y - y) < t.r) { s.sc += Math.round(30 - t.r); t.r = 0; break; } } });
mg('puzzle', '🧩', 'Пятнашки', '8-puzzle', { init: s => { s.b = [1, 2, 3, 4, 5, 6, 7, 8, 0]; for (let i = 0; i < 200; i++) { const e = s.b.indexOf(0), n = [e - 3, e + 3, e % 3 ? e - 1 : -1, e % 3 < 2 ? e + 1 : -1].filter(k => k >= 0 && k < 9), k = n[rnd(n.length)]; [s.b[e], s.b[k]] = [s.b[k], s.b[e]]; } s.mv = 0; },
  draw: (s, g) => { g.fillStyle = '#5d4037'; g.fillRect(0, 0, 240, 280); s.b.forEach((v, i) => { if (!v) return; const x = 15 + (i % 3) * 72, y = 35 + Math.floor(i / 3) * 72; g.fillStyle = '#ffcc80'; g.fillRect(x, y, 66, 66); g.fillStyle = '#4e342e'; g.font = '900 28px Nunito'; g.textAlign = 'center'; g.fillText(v, x + 33, y + 44); g.textAlign = 'left'; }); },
  click: (s, x, y) => { const i = Math.floor((x - 15) / 72) + 3 * Math.floor((y - 35) / 72), e = s.b.indexOf(0); if (i < 0 || i > 8) return; if ((Math.abs(i - e) === 3) || (Math.abs(i - e) === 1 && Math.floor(i / 3) === Math.floor(e / 3))) { [s.b[e], s.b[i]] = [s.b[i], s.b[e]]; s.mv++; if (s.b.join() === '1,2,3,4,5,6,7,8,0') { s.sc = Math.max(10, 200 - s.mv); s.win = 1; } } } });
function osGames(ph, scr, head) {
  scr.innerHTML = head + `<div class="osgrid mg">${MG.map(g => `<button class="osapp" data-mg="${g.id}"><span>${g.ic}</span><i>${tr(...g.n)}</i></button>`).join('')}</div>`;
  scr.querySelectorAll('[data-mg]').forEach(b => b.onclick = () => osPlay(MG.find(g => g.id === b.dataset.mg), scr));
}
function osPlay(G, scr) {
  OS.app = 'mg'; cancelAnimationFrame(OS.raf);
  scr.innerHTML = `<div class="osh">${G.ic} ${tr(...G.n)} <b id="mgSc">0</b></div><canvas id="mgCv" width="240" height="280" class="mgcv"></canvas><div class="oshint" id="mgH">${tr('Рекорд', 'Best')}: ${(S.mg && S.mg[G.id]) || 0}</div>`;
  const cv = document.getElementById('mgCv'), g = cv.getContext('2d'), s = { sc: 0 }; G.init(s); let last = performance.now(), ended = 0;
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 240 / r.width, (e.clientY - r.top) * 280 / r.height]; };
  cv.onmousedown = e => { if (ended) { G.init(s); s.sc = 0; s.over = s.win = 0; ended = 0; last = performance.now(); loop(); return; } G.click && G.click(s, ...pos(e)); };
  cv.onmousemove = e => G.move && G.move(s, ...pos(e));
  OS.key = k => G.key && G.key(s, k);
  const loop = () => {
    if (OS.app !== 'mg' || !document.getElementById('mgCv')) { OS.key = null; return; }
    const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; if (G.tick) G.tick(s, dt); G.draw(s, g);
    const el = document.getElementById('mgSc'); if (el) el.textContent = s.sc;
    if (s.over || s.win) { ended = 1; S.mg = S.mg || {}; if (s.sc > (S.mg[G.id] || 0)) S.mg[G.id] = s.sc; S.stats.mgPlayed = (S.stats.mgPlayed || 0) + 1; if (S.stats.mgPlayed >= 10) unlock('mgames');
      g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, 100, 240, 80); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 20px Nunito'; g.fillText((s.win ? tr('Победа! ', 'Win! ') : tr('Конец! ', 'Game over! ')) + s.sc, 120, 135); g.font = '12px Nunito'; g.fillText(tr('Клик — ещё раз', 'Click to retry'), 120, 160); g.textAlign = 'left';
      const h = document.getElementById('mgH'); if (h) h.textContent = tr('Рекорд', 'Best') + ': ' + S.mg[G.id]; save(); return; }
    OS.raf = requestAnimationFrame(loop);
  };
  loop();
}
addEventListener('keydown', e => { if (OS.key && UI.modal && e.key.startsWith('Arrow')) { OS.key(e.key); e.preventDefault(); } }, true);
