// ===== PHONE OS: power on the customer's device and run tests inside its UI =====
const OS_APPS = [
  { id: 'disp', ic: '🎨', n: ['Экран', 'Display'], f: ['screen_crack', 'screen_lines', 'hinge_flex'], fam: '*' },
  { id: 'touch', ic: '👆', n: ['Тачскрин', 'Touch'], f: ['corrosion'], fam: 'phone' },
  { id: 'snd', ic: '🔊', n: ['Динамик', 'Speaker'], f: ['spk_dead', 'spk_dust'], fam: 'phone' },
  { id: 'mic', ic: '🎙️', n: ['Микрофон', 'Microphone'], f: ['flex_torn'], fam: 'phone' },
  { id: 'cam', ic: '📷', n: ['Камера', 'Camera'], f: ['cam_dead'], fam: 'phone' },
  { id: 'vib', ic: '📳', n: ['Вибрация', 'Vibration'], f: ['taptic_dead'], fam: 'phone' },
  { id: 'btn', ic: '🔘', n: ['Кнопки', 'Buttons'], f: ['corrosion', 'keypad_dirty', 'wheel_dead'], fam: '*' },
  { id: 'net', ic: '📶', n: ['Сеть', 'Network'], f: ['no_signal'], fam: 'x' },
  { id: 'cart', ic: '🎮', n: ['Картридж', 'Cartridge'], f: ['cart_dirty'], fam: 'x' },
  { id: 'motor', ic: '💿', n: ['Привод', 'Drive'], f: ['motor_dead'], fam: 'x' },
  { id: 'sens', ic: '🧭', n: ['Датчики', 'Sensors'], f: ['corrosion'], fam: 'phone' },
  { id: 'bat', ic: '🔋', n: ['Батарея', 'Battery'], f: ['bat_worn', 'bat_swollen'], fam: '*' },
  { id: 'chg', ic: '⚡', n: ['Зарядка', 'Charging'], f: ['port_lint', 'port_broken', 'flex_torn'], fam: '*' },
  { id: 'fan', ic: '🌀', n: ['Кулер', 'Fan'], f: ['fan_dust', 'fan_dead'], fam: 'lp' },
  { id: 'disk', ic: '💽', n: ['Диск', 'Disk'], f: ['ssd_dead', 'hdd_click'], fam: 'x' },
  { id: 'ram', ic: '🧮', n: ['Память', 'Memory'], f: ['ram_bad'], fam: 'lp' },
  { id: 'stick', ic: '🕹️', n: ['Стики', 'Sticks'], f: ['stick_drift'], fam: 'cn' },
  { id: 'gal', ic: '🖼️', n: ['Галерея', 'Gallery'], f: [], fam: '*', priv: 1 },
  { id: 'notes', ic: '📝', n: ['Заметки', 'Notes'], f: [], fam: '*', priv: 1 },
];
const OS = { app: null, t: 0, raf: 0, st: {} };
function osApps(ph) {
  const fam = ph.fam, phoneLike = !['lp', 'cn', 'cl'].includes(fam), pool = new Set(faultsFor(MODEL(ph.model)));
  return OS_APPS.filter(a => a.fam === '*' || (a.fam === 'phone' && phoneLike) || a.fam === fam || (a.fam === 'x' && a.f.some(f => pool.has(f))));
}
function osHas(ph, faults) { const af = activeFaults(ph); return faults.filter(f => af.includes(f)); }
function osResult(ph, app, bad, text) {
  ph.os = ph.os || {}; const first = !(app.id in ph.os); ph.os[app.id] = bad.length ? 0 : 1;
  const el = document.getElementById('osRes');
  if (el) { el.className = 'osres ' + (bad.length ? 'bad' : 'ok'); el.textContent = (bad.length ? '✗ ' : '✓ ') + text; }
  if (first) {
    if (bad.length) { SFX.nope && SFX.nope(); toast(tr('Найдено: ', 'Found: ') + bad.map(f => L(FAULTS[f].sym)).join(', ')); addXP(4); }
    S.stats.osTests = (S.stats.osTests || 0) + 1; if (S.stats.osTests >= 50) unlock('tester');
    if (app.id !== 'gal' && app.id !== 'notes' && osApps(ph).filter(a => !a.priv && !SVC_APPS.has(a.id)).every(a => a.id in ph.os)) { toast(tr('Все тесты пройдены ✓', 'All tests done ✓')); addXP(10); }
  }
  osDrawHome(true);
}
function openPhoneOS() {
  const ph = PH(); if (!ph) return;
  if (!ph.powered) { powerTest(); if (!ph.powered) return; }
  const m = MODEL(ph.model);
  UI.onClose = () => { cancelAnimationFrame(OS.raf); OS.app = null; };
  modal(`<h2>📱 ${esc(m.name)} <small>${tr('сервисное меню', 'service menu')}</small></h2>
   <div class="osw"><div class="osph ${['lp', 'cn'].includes(ph.fam) ? 'wide' : ''}" id="osPh"><div class="osbar"><span>${new Date().toTimeString().slice(0, 5)}</span><span id="osBat">▮▮▮</span></div><div class="osscr" id="osScr"></div><div class="oshome" id="osHome"></div></div>
   <div class="osside"><div class="dim">${tr('Открой приложение и проверь, что работает. Найденные поломки попадут в диагностику.', 'Open an app and check what works. Found faults go to diagnostics.')}</div><div id="osList"></div><div id="osRes" class="osres"></div></div></div>`, () => { osDrawHome(); });
}
function osDrawHome(keepApp) {
  const ph = PH(); if (!ph) return; ph.os = ph.os || {};
  const list = document.getElementById('osList'); if (!list) return;
  list.innerHTML = osApps(ph).filter(a => !a.priv && !SVC_APPS.has(a.id)).map(a => `<div class="osli">${a.id in ph.os ? (ph.os[a.id] ? '<b class="ok">✓</b>' : '<b class="bad">✗</b>') : '<b>·</b>'} ${a.ic} ${tr(...a.n)}</div>`).join('');
  if (keepApp && OS.app) return;
  const scr = document.getElementById('osScr');
  scr.innerHTML = `<div class="osgrid">${osApps(ph).map(a => `<button class="osapp" data-app="${a.id}"><span>${a.ic}</span><i>${tr(...a.n)}</i></button>`).join('')}</div>`;
  scr.querySelectorAll('[data-app]').forEach(b => b.onclick = () => osOpen(b.dataset.app));
  document.getElementById('osHome').onclick = () => { cancelAnimationFrame(OS.raf); OS.app = null; osDrawHome(); };
  const af = activeFaults(ph);
  if (af.includes('screen_lines')) scr.insertAdjacentHTML('beforeend', '<div class="oslines"></div>');
  if (af.includes('screen_crack')) scr.insertAdjacentHTML('beforeend', '<div class="oscrack"></div>');
}
function osOpen(id) {
  const ph = PH(), app = OS_APPS.find(a => a.id === id), scr = document.getElementById('osScr'); OS.app = id; OS.st = {}; cancelAnimationFrame(OS.raf);
  SFX.click(); const bad = osHas(ph, app.f), res = document.getElementById('osRes'); res.className = 'osres'; res.textContent = '';
  const head = `<div class="osh">${app.ic} ${tr(...app.n)}</div>`;
  const B = (t, idd) => `<button class="btn sm" id="${idd}">${t}</button>`;
  const fx = () => { const af = activeFaults(ph); if (af.includes('screen_lines')) scr.insertAdjacentHTML('beforeend', '<div class="oslines"></div>'); if (af.includes('screen_crack')) scr.insertAdjacentHTML('beforeend', '<div class="oscrack"></div>'); };
  if (id === 'disp') {
    const cols = ['#ff2d2d', '#1fd14a', '#2b6bff', '#ffffff', '#000000']; let i = 0;
    scr.innerHTML = `<div class="osfill" id="osFill" style="background:${cols[0]}"></div><div class="oshint">${tr('Нажимай на экран', 'Tap the screen')}</div>`; fx();
    scr.onclick = () => { i++; if (i < cols.length) document.getElementById('osFill').style.background = cols[i]; else { scr.onclick = null; osResult(ph, app, bad, bad.length ? tr('Видны дефекты: ', 'Defects visible: ') + bad.map(f => L(FAULTS[f].sym)).join(', ') : tr('Цвета чистые, битых пикселей нет', 'Colors clean, no dead pixels')); } };
    return;
  }
  scr.onclick = null;
  if (id === 'touch') {
    const dead = bad.length ? new Set([3, 8, 9, 14].slice(0, 2 + (ph.seed % 3))) : new Set();
    scr.innerHTML = head + `<div class="ostouch">${Array.from({ length: 24 }, (_, k) => `<div data-k="${k}"></div>`).join('')}</div><div class="oshint">${tr('Закрась все клетки', 'Paint every cell')}</div>`; fx();
    let left = 24 - dead.size, moved = 0;
    const hit = e => { const d = e.target.dataset && e.target.dataset.k; if (d == null) return; moved++; if (dead.has(+d)) { if (moved > 30 && !OS.st.done) { OS.st.done = 1; osResult(ph, app, bad, tr('Мёртвые зоны тачскрина — следы влаги', 'Dead touch zones, signs of moisture')); } return; } if (!e.target.classList.contains('on')) { e.target.classList.add('on'); left--; if (!left && !dead.size) osResult(ph, app, [], tr('Тачскрин отвечает везде', 'Touch responds everywhere')); } };
    scr.querySelector('.ostouch').onmousemove = e => { if (e.buttons) hit(e); }; scr.querySelector('.ostouch').onmousedown = hit;
    return;
  }
  if (id === 'snd') {
    scr.innerHTML = head + `<div class="osbig">🎵</div>${B(tr('▶ Мелодия', '▶ Melody'), 'osPlay')}<div class="oshint">${tr('Слушай, как звучит', 'Listen to it')}</div>`;
    document.getElementById('osPlay').onclick = () => {
      const notes = [523, 659, 784, 1047, 784, 659];
      if (!bad.includes('spk_dead')) notes.forEach((f, k) => { tone(f, .22, 'triangle', bad.includes('spk_dust') ? .05 : .18, 0, k * .2); if (bad.includes('spk_dust')) noiseHit(.18, 2500, .7, .12, 'bandpass', k * .2); });
      setTimeout(() => osResult(ph, app, bad, bad.includes('spk_dead') ? tr('Тишина. Динамик не отвечает', 'Silence. Speaker is dead') : bad.includes('spk_dust') ? tr('Тихо и хрипит — сетка забита', 'Quiet and crackly, mesh is clogged') : tr('Звук чистый и громкий', 'Sound is clean and loud')), 1300);
    };
    return;
  }
  if (id === 'mic') {
    scr.innerHTML = head + `<canvas id="osCv" width="240" height="120"></canvas>${B(tr('● Запись', '● Record'), 'osRec')}<div class="oshint">${tr('Скажи что-нибудь', 'Say something')}</div>`;
    document.getElementById('osRec').onclick = () => {
      const cv = document.getElementById('osCv'), g = cv.getContext('2d'), t0 = performance.now();
      const loop = () => { const t = (performance.now() - t0) / 1000; g.fillStyle = '#0d1117'; g.fillRect(0, 0, 240, 120); g.strokeStyle = '#ff5a5a'; g.lineWidth = 2; g.beginPath();
        for (let x = 0; x < 240; x++) { const a = bad.length ? .6 * Math.sin(x * 1.7 + t * 40) : 38 * Math.sin(x * .09 + t * 9) * Math.sin(x * .021 + t * 3) * (0.5 + .5 * Math.sin(t * 5)); g.lineTo(x, 60 + a); } g.stroke();
        if (t < 2.2 && OS.app === 'mic') OS.raf = requestAnimationFrame(loop); else osResult(ph, app, bad, bad.length ? tr('Микрофон молчит — шлейф зарядки/микрофона', 'Mic is silent, check the charge/mic flex') : tr('Голос записывается чисто', 'Voice records clearly')); };
      if (!bad.length) { tone(180, .5, 'sawtooth', .04, 60); }
      loop();
    };
    return;
  }
  if (id === 'cam') {
    scr.innerHTML = head + `<canvas id="osCv" width="240" height="300" class="oscam"></canvas><div class="oshint">${tr('Камера включается…', 'Starting camera…')}</div>`;
    const cv = document.getElementById('osCv'), g = cv.getContext('2d'), t0 = performance.now();
    const loop = () => { const t = (performance.now() - t0) / 1000;
      if (bad.length) { g.fillStyle = '#000'; g.fillRect(0, 0, 240, 300); g.fillStyle = '#c33'; g.font = '700 14px Nunito'; g.fillText(tr('Камера недоступна', 'Camera unavailable'), 50, 150); }
      else { const gr = g.createLinearGradient(0, 0, 0, 300); gr.addColorStop(0, '#e9c9a3'); gr.addColorStop(.55, '#b9835a'); gr.addColorStop(1, '#6b4a33'); g.fillStyle = gr; g.fillRect(0, 0, 240, 300);
        g.fillStyle = '#f6d9a8'; g.beginPath(); g.arc(70 + Math.sin(t) * 6, 70, 26, 0, 7); g.fill(); g.fillStyle = '#3b2a20'; g.fillRect(140 + Math.sin(t * .8) * 4, 150, 70, 110); g.fillStyle = '#e8743b'; g.fillRect(30, 200, 80, 60);
        g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1; g.strokeRect(80, 110, 80, 80); for (let k = 0; k < 400; k++) { g.fillStyle = 'rgba(255,255,255,.04)'; g.fillRect(Math.random() * 240, Math.random() * 300, 2, 2); } }
      if (t < 2 && OS.app === 'cam') OS.raf = requestAnimationFrame(loop); else if (OS.app === 'cam') { if (!bad.length) { SFX.click(); g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(0, 0, 240, 300); } osResult(ph, app, bad, bad.length ? tr('Чёрный экран — модуль камеры', 'Black screen, camera module') : tr('Фокус и фото в порядке', 'Focus and photo OK')); } };
    loop(); return;
  }
  if (id === 'vib') {
    scr.innerHTML = head + `<div class="osbig">📳</div>${B(tr('Вибро', 'Buzz'), 'osVib')}`;
    document.getElementById('osVib').onclick = () => { const p = document.getElementById('osPh'); if (!bad.length) { p.classList.add('shake'); noiseHit(.5, 140, 2, .25, 'lowpass'); setTimeout(() => p.classList.remove('shake'), 600); } setTimeout(() => osResult(ph, app, bad, bad.length ? tr('Не вибрирует — вибромотор', 'No buzz, vibration motor') : tr('Вибрирует ровно', 'Buzzes evenly')), 700); };
    return;
  }
  if (id === 'btn') {
    const keys = ['fan', 'cn'].includes(ph.fam) ? [] : ph.fam === 'lp' ? ['Esc', 'Q', 'Space', 'Enter'] : [tr('Громк +', 'Vol +'), tr('Громк −', 'Vol −'), tr('Питание', 'Power')];
    const ks = ph.fam === 'cn' ? ['A', 'B', 'X', 'Y', 'L', 'R'] : keys; const dead = bad.length ? ks.length - 1 : -1;
    scr.innerHTML = head + `<div class="oskeys">${ks.map((k, i) => `<button class="btn sm" data-key="${i}">${k}</button>`).join('')}</div><div class="oshint">${tr('Нажми каждую кнопку', 'Press every button')}</div>`;
    let left = new Set(ks.map((_, i) => i));
    scr.querySelectorAll('[data-key]').forEach(b => b.onclick = () => { const i = +b.dataset.key; SFX.click(); if (i === dead) { b.classList.add('dead'); if (!OS.st.d) { OS.st.d = 1; osResult(ph, app, bad, tr('Кнопка «', 'Button "') + ks[i] + tr('» не нажимается — окислы', '" does not register, oxidation')); } return; } b.classList.add('ok'); left.delete(i); if (!left.size || (left.size === 1 && left.has(dead))) if (dead < 0) osResult(ph, app, [], tr('Все кнопки работают', 'All buttons work')); });
    return;
  }
  if (id === 'sens') {
    scr.innerHTML = head + `<div class="ossens"><div>${tr('Гироскоп', 'Gyro')}<div class="osbub"><i id="osBub"></i></div></div><div>${tr('Приближение', 'Proximity')}: <b id="osProx">—</b></div><div>${tr('Компас', 'Compass')}: <b id="osComp">—</b></div></div><div class="oshint">${tr('Поводи мышью над экраном', 'Move the mouse over the screen')}</div>`;
    let n = 0; scr.onmousemove = e => { const r = scr.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; const drift = bad.length ? Math.sin(performance.now() / 300) * 30 : 0;
      document.getElementById('osBub').style.transform = `translate(${x * 60 + drift}px,${y * 60}px)`; document.getElementById('osProx').textContent = y > .3 ? tr('близко', 'near') : tr('далеко', 'far'); document.getElementById('osComp').textContent = Math.round(((x + .5) * 360 + (bad.length ? drift * 3 : 0) + 360) % 360) + '°';
      if (++n === 60) { scr.onmousemove = null; osResult(ph, app, bad, bad.length ? tr('Гироскоп плывёт — плата была в воде', 'Gyro drifts, the board got wet') : tr('Датчики в норме', 'Sensors OK')); } };
    return;
  }
  if (id === 'bat') {
    const hp = bad.includes('bat_worn') ? 58 + ph.seed % 15 : bad.includes('bat_swollen') ? 79 : 91 + ph.seed % 9, cyc = bad.length ? 700 + ph.seed % 400 : 40 + ph.seed % 250;
    scr.innerHTML = head + `<div class="osbat"><div class="osbatf" style="width:${hp}%;background:${hp < 80 ? '#e0a33a' : '#3fbf6a'}"></div></div><div class="osstat">${tr('Здоровье', 'Health')}: <b>${hp}%</b><br>${tr('Циклы', 'Cycles')}: <b>${cyc}</b><br>${tr('Температура', 'Temp')}: <b>${bad.includes('bat_swollen') ? '41°C ⚠' : '29°C'}</b></div>`;
    setTimeout(() => osResult(ph, app, bad, bad.includes('bat_swollen') ? tr('Батарея вздута — менять срочно', 'Battery swollen, replace now') : bad.length ? tr('Батарея изношена', 'Battery worn out') : tr('Батарея здорова', 'Battery healthy')), 600);
    return;
  }
  if (id === 'chg') {
    scr.innerHTML = head + `<div class="osbig" id="osPlug">🔌</div>${B(tr('Подключить кабель', 'Plug in'), 'osCh')}<div class="osstat" id="osChs"></div>`;
    document.getElementById('osCh').onclick = () => { const s = document.getElementById('osChs'); s.innerHTML = tr('Ждём…', 'Waiting…'); SFX.click();
      setTimeout(() => { s.innerHTML = bad.includes('port_broken') || bad.includes('flex_torn') ? tr('Не заряжается', 'Not charging') : bad.includes('port_lint') ? tr('Заряжается… нет… да… (контакт плавает)', 'Charging… no… yes… (loose contact)') : '⚡ ' + tr('Заряжается 2.1 A', 'Charging 2.1 A'); osResult(ph, app, bad, bad.includes('port_lint') ? tr('Разъём забит пылью', 'Port is full of lint') : bad.length ? tr('Нет зарядки — разъём или шлейф', 'No charging, port or flex') : tr('Зарядка в норме', 'Charging OK')); }, 900); };
    return;
  }
  if (id === 'fan') {
    const rpm = bad.includes('fan_dead') ? 0 : bad.includes('fan_dust') ? 5900 : 2400; scr.innerHTML = head + `<div class="osbig ${rpm ? 'spin' : ''}" style="animation-duration:${rpm ? 60000 / rpm * 4 : 0}s">🌀</div><div class="osstat">${rpm} RPM · CPU ${rpm === 0 ? 97 : rpm > 5000 ? 88 : 54}°C</div>`;
    if (rpm) noiseHit(1.2, rpm > 5000 ? 900 : 400, .5, rpm > 5000 ? .18 : .06, 'bandpass');
    setTimeout(() => osResult(ph, app, bad, bad.includes('fan_dead') ? tr('Кулер стоит, перегрев', 'Fan stopped, overheating') : bad.length ? tr('Кулер воет — пыль', 'Fan howls, dust') : tr('Охлаждение в норме', 'Cooling OK')), 1200);
    return;
  }
  if (id === 'net' || id === 'cart' || id === 'motor') {
    const ic = { net: '📶', cart: '🎮', motor: '💿' }[id];
    scr.innerHTML = head + `<div class="osbig" id="osIc">${ic}</div>${B(tr('Проверить', 'Test'), 'osGo')}<div class="osstat" id="osSt"></div>`;
    document.getElementById('osGo').onclick = () => { const st = document.getElementById('osSt'); st.textContent = tr('Проверяю…', 'Testing…'); SFX.click();
      if (id === 'motor' && !bad.length) document.getElementById('osIc').classList.add('spin'), document.getElementById('osIc').style.animationDuration = '.6s';
      if (id === 'motor') noiseHit(1, bad.length ? 120 : 600, bad.length ? 4 : 1, .12, 'bandpass');
      setTimeout(() => { const ok = !bad.length; st.textContent = id === 'net' ? (ok ? '▂▄▆█ ' + tr('4 деления', '4 bars') : tr('Нет сети', 'No service')) : id === 'cart' ? (ok ? tr('Картридж прочитан ✓', 'Cartridge read ✓') : tr('Ошибка чтения', 'Read error')) : (ok ? '600 RPM' : tr('Мотор жужжит, но не крутит', 'Motor buzzes, does not spin'));
        osResult(ph, app, bad, id === 'net' ? (ok ? tr('Сеть ловит', 'Signal OK') : tr('Антенна оторвана', 'Antenna is broken')) : id === 'cart' ? (ok ? tr('Слот чистый', 'Slot is clean') : tr('Контакты слота грязные', 'Slot contacts are dirty')) : (ok ? tr('Привод крутит', 'Drive spins') : tr('Мотор привода мёртв', 'Spindle motor is dead'))); }, 1000); };
    return;
  }
  if (id === 'disk' || id === 'ram') {
    scr.innerHTML = head + `<div class="osterm" id="osT"></div>`; const T = document.getElementById('osT'); const lines = id === 'disk' ? ['SMART…', 'Read 0–25%', 'Read 25–50%', 'Read 50–100%'] : ['Pass 1/4', 'Pass 2/4', 'Pass 3/4', 'Pass 4/4']; let k = 0;
    const step = () => { if (OS.app !== id) return; if (k < lines.length) { const err = bad.length && k === 2; if (err && bad.includes('hdd_click')) { noiseHit(.05, 3000, 1, .3); noiseHit(.05, 3000, 1, .3, 'bandpass', .3); } T.innerHTML += `<div class="${err ? 'bad' : ''}">${lines[k]} ${err ? (id === 'disk' ? (bad.includes('hdd_click') ? 'CLICK… CLICK…' : 'I/O ERROR') : '0x7F3A FAIL') : 'OK'}</div>`; k++; setTimeout(step, 350); } else osResult(ph, app, bad, bad.length ? (id === 'disk' ? tr('Диск сыпется', 'Disk failing') : tr('Ошибки памяти', 'Memory errors')) : tr('Без ошибок', 'No errors')); };
    step(); return;
  }
  if (id === 'stick') {
    scr.innerHTML = head + `<div class="osstick"><i id="osSt"></i></div><div class="oshint">${tr('Отпусти стик и смотри на точку', 'Release the stick and watch the dot')}</div>`;
    const t0 = performance.now(); const loop = () => { const t = (performance.now() - t0) / 1000, d = bad.length ? Math.min(28, t * 14) : Math.sin(t * 30) * .5; document.getElementById('osSt').style.transform = `translate(${d}px,${-d * .4}px)`; if (t < 2.2 && OS.app === 'stick') OS.raf = requestAnimationFrame(loop); else osResult(ph, app, bad, bad.length ? tr('Дрифт стика', 'Stick drift') : tr('Стики в центре', 'Sticks centered')); }; loop();
    return;
  }
  if (id === 'gal' || id === 'notes') {
    const c = S.counter && S.counter.phone === ph.uid ? S.counter : null, ch = c ? CHAR(c.ch) : null;
    scr.innerHTML = head + `<div class="osprivate">🔒 ${tr('Личные данные клиента', "Customer's private data")}<br><small>${tr('Смотреть?', 'Look?')}</small><br>${B(tr('Посмотреть', 'Peek'), 'osPeek')} ${B(tr('Не надо', 'Leave it'), 'osNo')}</div>`;
    document.getElementById('osNo').onclick = () => { S.stats.privacy = (S.stats.privacy || 0) + 1; if (S.stats.privacy >= 10) unlock('privacy'); OS.app = null; osDrawHome(); toast(tr('Уважаешь чужое — клиенты это ценят', 'You respect privacy, customers like that')); if (c) c.mood = (c.mood || 0) + (R() < .3 ? 1 : 0); };
    document.getElementById('osPeek').onclick = () => {
      const pics = ['🐈', '🍕', '🏖️', '🎂', '🐕', '🌅', '🤳', '🍜', '🎄', '🚗', '🧁', '🐟'], sd = ph.seed;
      scr.innerHTML = head + (id === 'gal' ? `<div class="osgal">${Array.from({ length: 12 }, (_, k) => `<div>${pics[(sd + k * 7) % pics.length]}</div>`).join('')}</div>`
        : `<div class="osnotes">${[tr('купить молоко', 'buy milk'), tr('пароль от вайфая на холодильнике', 'wifi password is on the fridge'), tr('не забыть забрать телефон из ремонта!', "don't forget the phone at the repair shop!"), tr('мастеру не говорить, что ронял в суп', "don't tell the repairman it fell in soup")].slice(0, 2 + sd % 3).map(n => '• ' + n).join('<br>')}</div>`);
      if (c && R() < .35) { c.mood = (c.mood || 0) - 1; toast(tr('Клиент заметил, что ты лазил в личном 😒', 'The customer noticed you snooping 😒')); }
      S.stats.peeks = (S.stats.peeks || 0) + 1; refreshPanel();
    };
    return;
  }
}
// panel button + key O
const _refreshPanelOS = refreshPanel;
refreshPanel = function () {
  _refreshPanelOS.apply(this, arguments);
  const ph = PH(), d = document.getElementById('pbtns');
  if (ph && ph.powered && d && !document.getElementById('bOS')) { d.insertAdjacentHTML('afterbegin', `<button class="btn pri" id="bOS">📱 ${tr('Открыть телефон и проверить', 'Open the phone and test')} <span class="k">O</span></button>`); document.getElementById('bOS').onclick = openPhoneOS; }
};
addEventListener('keydown', e => { if (UI.screen !== 'game' || UI.modal || (e.target && e.target.tagName === 'INPUT')) return; if (e.key === 'o' || e.key === 'O' || e.key === 'щ' || e.key === 'Щ') openPhoneOS(); });
