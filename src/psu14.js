// ===== v14.2 CURRENT DIAGNOSTICS: USB tester through the port and a bench supply on the battery socket; every fault draws its own curve =====
ACH.push(['amp14', 'Электрик', 'Electrician', 'Найди поломку по графику тока', 'Find a fault from the current graph'], ['amp14b', 'Осциллограф в голове', 'Scope in the head', 'Найди 10 поломок по току', 'Find 10 faults from the current']);
MI12.bPsu14 = ['⚡', 'Диагностика током', 'Current test', 'USB-тестер и блок питания: поломку видно по графику', 'USB tester and bench supply: the graph shows the fault'];
try { MENU12[1][4].push('bPsu14'); } catch (e) {}
document.head.insertAdjacentHTML('beforeend', `<style>
#bPsu14{left:124px;top:542px;width:194px;justify-content:center}
body[data-scr=title] #bPsu14{visibility:hidden}
.psu14{color:#2b2018}.psu14 .tabs{display:flex;gap:8px;margin:6px 0 10px}.psu14 .tabs button{flex:1}
.psu14 .tabs button.on{background:#e8743b;color:#fff}
.psu14 .lcd{display:flex;gap:14px;align-items:baseline;background:#1b2420;border-radius:12px 12px 0 0;padding:10px 16px;color:#8ff0b0;font:800 30px/1 ui-monospace,monospace}
.psu14 .lcd small{font:700 13px Nunito;color:#9fb8aa}.psu14 canvas{display:block;width:100%;border-radius:0 0 12px 12px;background:#111815}
.psu14 .row{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}.psu14 .why{margin-top:10px;background:#fbf3e1;border-radius:10px;padding:10px 12px;min-height:44px;line-height:1.4}
.psu14 .why b.bad{color:#c0452b}.psu14 .why b.good{color:#2f8a55}.psu14 .dim{color:#7a6a58;font-size:13px}
</style>`);
const PSU14 = { mode: 'usb', run: null };
const P14 = () => { if (!S.p14) S.p14 = { found: 0 }; return S.p14; };
function f14(ph, k) { for (const c of T_(ph).comps) { const it = itemOf(ph, c.id); if (it && it.faults.includes(k)) return it; } return null; }
function connOn14(ph, link) { const cs = T_(ph).conns.filter(c => c.link === link); return !cs.length || cs.some(c => ph.conns[c.id]); }
function learn14(it, msg) { if (it && !it.known) { it.known = true; const P = P14(); P.found++; unlock('amp14'); if (P.found >= 10) unlock('amp14b'); addXP && addXP(8); } return msg; }
// build the scenario for the current device: target current over time + what it means
function plan14(ph, mode) {
  const has = id => installed(ph, id), sc = { pts: [], why: '', lim: mode === 'usb' ? 3 : 1.5, v: mode === 'usb' ? '5.10 V' : '3.80 V', ev: {} };
  const P = (t, a, n) => sc.pts.push([t, a, n || .01]);
  if (mode === 'usb') {
    const port = T_(ph).comps.find(c => c.kind === 'port' || c.kind === 'subboard');
    if (!has('battery')) { P(0, 0); P(8, 0); sc.why = `<b class="bad">${tr('0.00 A', '0.00 A')}</b> — ${tr('нет аккумулятора, заряжать нечего.', 'no battery, nothing to charge.')}`; return sc; }
    const pb = f14(ph, 'port_broken'), pl = f14(ph, 'port_lint'), ft = f14(ph, 'flex_torn'), bw = f14(ph, 'bat_worn') || f14(ph, 'bat_swollen');
    if (port && !has(port.id)) { P(0, 0); P(8, 0); sc.why = tr('Разъём зарядки снят — подключить некуда.', 'The charging port is removed, nowhere to plug in.'); return sc; }
    if (pb) { P(0, 0); P(8, 0); sc.why = learn14(pb, `<b class="bad">0.00 A</b> — ${tr('ток не идёт совсем: разъём не даёт контакта. Меняй разъём.', 'no current at all: the port makes no contact. Replace the port.')}`); return sc; }
    if (ft) { P(0, 0); P(.6, .05, .03); P(8, 0); sc.why = learn14(ft, `<b class="bad">0.05 A → 0</b> — ${tr('разъём живой, но до платы ток не доходит: порван шлейф между платами.', 'the port is alive but current never reaches the board: the ribbon between boards is torn.')}`); return sc; }
    if (pl) { P(0, 0); for (let t = .4; t < 8; t += .35) P(t, (Math.sin(t * 7) > .2 ? .35 : .02), .12); sc.why = learn14(pl, `<b class="bad">0 ↔ 0.4 A</b> — ${tr('ток прыгает: штекер плохо входит, в разъёме грязь. Почисти кистью.', 'the current jumps: the plug does not seat, the port is dirty. Clean it with the brush.')}`); return sc; }
    if (bw) { P(0, 0); P(.5, 2.1, .04); P(2.2, 2, .05); P(3, .08, .02); P(8, .05, .01); sc.why = learn14(bw, `<b class="bad">2.1 A → 0.05 A</b> — ${tr('батарея «зарядилась» за пару секунд: ёмкости почти нет. Меняй аккумулятор.', 'the battery "charged" in two seconds: almost no capacity left. Replace the battery.')}`); return sc; }
    P(0, 0); P(.6, 1.2, .03); P(1.4, 1.9, .04); P(8, 1.85, .04); sc.why = `<b class="good">1.9 A</b> — ${tr('быстрая зарядка идёт ровно. Разъём, шлейф и батарея в порядке.', 'fast charging is steady. Port, ribbon and battery are fine.')}`; return sc;
  }
  // bench supply on the battery socket
  const board = T_(ph).comps.find(c => c.kind === 'board' || c.kind === 'psu');
  if (board && !has(board.id)) { P(0, 0); P(8, 0); sc.why = tr('Плата снята — подключать нечего.', 'The board is out, nothing to connect.'); return sc; }
  const cs = f14(ph, 'cap_short'), co = f14(ph, 'corrosion'), nf = f14(ph, 'nand_fail'), bc = f14(ph, 'bios_corrupt'), cb = f14(ph, 'chip_ball');
  if (cs) { P(0, 1.5, .002); P(8, 1.5, .002); sc.why = learn14(cs, `<b class="bad">${tr('1.50 A — упёрлось в лимит', '1.50 A — hit the limit')}</b>. ${tr('Короткое замыкание на плате ещё до кнопки. Ищи греющийся конденсатор в Лаборатории.', 'A short on the board even before the button. Find the hot capacitor in the Lab.')}`); return sc; }
  const leak = co ? .12 : 0;
  P(0, leak, .01); P(1, leak, .01); P(1.2, leak + .03);
  if (nf) { P(2, .05, .005); P(8, .05, .005); sc.why = learn14(nf, `<b class="bad">${tr('0.05 A и стоит', '0.05 A and stuck')}</b> — ${tr('процессор не видит память (NAND).', 'the CPU cannot see the storage (NAND).')}`); return sc; }
  if (bc) { for (let t = 1.6; t < 8; t += 1.2) { P(t, .2, .02); P(t + .5, .8, .03); } sc.why = learn14(bc, `<b class="bad">0.2 → 0.8 → 0.2 A</b> — ${tr('загрузка начинается и срывается по кругу: прошивка.', 'boot starts and fails in a loop: firmware.')}`); return sc; }
  if (cb) { for (let t = 1.6; t < 8; t += .7) P(t, Math.sin(t * 3) > 0 ? .3 : .02, .05); sc.why = learn14(cb, `<b class="bad">${tr('ток то есть, то нет', 'current comes and goes')}</b> — ${tr('отвал чипа, нужен реболл.', 'a cracked chip, it needs reballing.')}`); return sc; }
  const disp = T_(ph).comps.find(c => c.kind === 'display'), dOk = disp && has(disp.id) && connOn14(ph, disp.id), dl = f14(ph, 'screen_lines');
  P(2, .25, .03); P(3, .32, .03);
  const bl = !dOk ? 0 : dl ? .07 : .16; P(3.6, .32 + bl, dl ? .06 : .02); P(8, .3 + bl, dl ? .06 : .015);
  sc.ev = { cam: 1, spk: 1, vib: 1 };
  const notes = [];
  if (co) notes.push(learn14(co, `<b class="bad">${tr('утечка 0.12 A до кнопки', '0.12 A leak before the button')}</b> — ${tr('коррозия, отмой плату изопропилом.', 'corrosion, clean the board with isopropyl.')}`));
  if (!dOk) notes.push(tr('Нет ступеньки подсветки (+0.16 A): дисплей снят или не подключён.', 'No backlight step (+0.16 A): the display is off or unplugged.'));
  else if (dl) notes.push(learn14(dl, `<b class="bad">${tr('ступенька подсветки маленькая и дрожит', 'the backlight step is small and shaky')}</b> — ${tr('дисплей неисправен.', 'the display is faulty.')}`));
  if (f14(ph, 'bat_worn') || f14(ph, 'bat_swollen')) notes.push(learn14(f14(ph, 'bat_worn') || f14(ph, 'bat_swollen'), `<b class="bad">${tr('от блока питания всё запускается', 'it boots fine from the bench supply')}</b> — ${tr('значит, виноват аккумулятор.', 'so the battery is to blame.')}`));
  sc.why = (notes.length ? notes.join('<br>') : `<b class="good">${tr('Загрузка нормальная: 0.05 → 0.25 → 0.48 A', 'Normal boot: 0.05 → 0.25 → 0.48 A')}</b>.`) + `<br><span class="dim">${tr('Теперь проверь модули кнопками ниже: у живого модуля на графике будет всплеск.', 'Now test the modules with the buttons below: a working module makes a spike on the graph.')}</span>`;
  return sc;
}
function spike14(ph, what) {
  const run = PSU14.run; if (!run || !run.sc.ev[what] || run.t < 3.6) return;
  const kind = { cam: 'camera', spk: 'speaker', vib: 'taptic' }[what], fault = { cam: 'cam_dead', spk: 'spk_dead', vib: 'taptic_dead' }[what];
  const c = T_(ph).comps.find(k => k.kind === kind), ok = c && installed(ph, c.id) && connOn14(ph, c.id), it = c && itemOf(ph, c.id), bad = it && it.faults.includes(fault);
  const amp = { cam: .35, spk: .22, vib: .3 }[what];
  if (ok && !bad) run.spikes.push([run.t, amp]);
  const el = document.getElementById('psW14'); if (!el) return;
  const nm = L(KINDS[kind] || { ru: kind, en: kind });
  const msg = !c ? tr('У этого устройства нет такого модуля.', 'This device has no such module.') : !ok ? `${nm}: ${tr('не подключён(а) — всплеска нет.', 'not connected, no spike.')}` : bad ? learn14(it, `<b class="bad">${nm}: ${tr('всплеска нет', 'no spike')}</b> — ${tr('модуль не потребляет ток, он неисправен.', 'the module draws no current, it is dead.')}`) : `<b class="good">${nm}: +${amp.toFixed(2)} A</b> — ${tr('модуль работает.', 'the module works.')}`;
  (run.mods = run.mods || {})[what] = msg; el.innerHTML = run.sc.why + '<br>' + Object.values(run.mods).join('<br>');
  SFX.click(); save();
}
function openPsu14() {
  const ph = PH();
  modal(`<div class="psu14"><h2>⚡ ${tr('Диагностика током', 'Current test')}</h2>
    <div class="tabs"><button class="btn" data-m="usb">🔌 ${tr('USB-тестер (через разъём)', 'USB tester (through the port)')}</button><button class="btn" data-m="psu">🔋 ${tr('Блок питания (на разъём батареи)', 'Bench supply (on the battery socket)')}</button></div>
    <div class="lcd"><span id="psA14">0.00 A</span><small id="psV14"></small><small id="psS14" style="margin-left:auto"></small></div><canvas id="psC14" width="760" height="230"></canvas>
    <div class="row"><button class="btn pri" id="psGo14">▶ ${tr('Пуск', 'Start')}</button><span id="psEv14" class="row" style="margin:0"></span></div>
    <div class="why" id="psW14">${!ph ? tr('Сначала положи устройство на коврик.', 'Put a device on the mat first.') : tr('Выбери способ и нажми «Пуск». Ток покажет, что внутри не так.', 'Pick a method and press Start. The current shows what is wrong inside.')}</div></div>`, () => {
    const setMode = m => { PSU14.mode = m; PSU14.run = null; document.querySelectorAll('.psu14 .tabs button').forEach(b => b.classList.toggle('on', b.dataset.m === m)); $('#psEv14').innerHTML = ''; hint14(); };
    const hint14 = () => { const w = $('#psW14'); if (!w || !ph) return;
      if (PSU14.mode === 'psu' && !S.owned.labpsu) w.innerHTML = tr('Нужен лабораторный блок питания — он есть в Магазине (инструменты).', 'You need a bench power supply, it is in the Shop (tools).');
      else if (PSU14.mode === 'psu' && installed(ph, 'battery') && connOn14(ph, 'battery')) w.innerHTML = tr('Сначала отключи шлейф батареи медиатором (5): блок питания цепляется вместо неё.', 'Disconnect the battery ribbon with the pick (5) first: the supply clips on in its place.');
      else if (PSU14.mode === 'usb' && ph.slots && Object.keys(ph.slots).length && assemblyIssues(ph).length) w.innerHTML = tr('Для USB-тестера собери устройство: ', 'Assemble the device for the USB tester: ') + assemblyIssues(ph)[0];
      else w.innerHTML = tr('Нажми «Пуск».', 'Press Start.'); };
    document.querySelectorAll('.psu14 .tabs button').forEach(b => b.onclick = () => setMode(b.dataset.m));
    setMode(PSU14.mode);
    $('#psGo14').onclick = () => { if (!ph) return; const m = PSU14.mode;
      if (m === 'psu' && !S.owned.labpsu) return hint14();
      if (m === 'psu' && installed(ph, 'battery') && connOn14(ph, 'battery')) return hint14();
      if (m === 'usb' && assemblyIssues(ph).length) return hint14();
      const sc = plan14(ph, m); PSU14.run = { sc, t: 0, buf: [], spikes: [], shown: false }; $('#psW14').innerHTML = tr('Идёт замер…', 'Measuring…'); SFX.click();
      $('#psEv14').innerHTML = m === 'psu' && Object.keys(sc.ev).length ? `<button class="btn" data-e="cam">📷 ${tr('Камера', 'Camera')}</button><button class="btn" data-e="spk">🔊 ${tr('Звук', 'Sound')}</button><button class="btn" data-e="vib">📳 ${tr('Вибро', 'Vibro')}</button>` : '';
      document.querySelectorAll('#psEv14 button').forEach(b => b.onclick = () => spike14(ph, b.dataset.e)); };
    loop14();
  });
}
function at14(pts, t) { if (!pts.length) return 0; if (t <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const a = pts[i - 1], b = pts[i], k = (t - a[0]) / (b[0] - a[0] || 1); return [a[1] + (b[1] - a[1]) * k, b[2]]; } return pts[pts.length - 1].slice(1); }
function loop14() {
  const cv = document.getElementById('psC14'); if (!cv) { PSU14.run = null; return; }
  const x = cv.getContext('2d'), W = cv.width, H = cv.height, run = PSU14.run, lim = run ? run.sc.lim : (PSU14.mode === 'usb' ? 3 : 1.5);
  if (run && run.t < 8) {
    const now = performance.now(), dt = Math.min(.25, (now - (run.last || now)) / 1000); run.last = now; run.t += dt; const v = at14(run.sc.pts, run.t), val = Array.isArray(v) ? v[0] : v, nz = Array.isArray(v) ? v[1] : .01;
    let a = Math.max(0, val + (Math.random() - .5) * nz * 2); for (const s of run.spikes) { const d = run.t - s[0]; if (d >= 0 && d < .9) a += s[1] * Math.exp(-d * 4) * (d < .08 ? d / .08 : 1); }
    run.buf.push([run.t, Math.min(lim, a)]);
    $('#psA14').textContent = a.toFixed(2) + ' A'; $('#psV14').textContent = run.sc.v; $('#psS14').textContent = (run.t).toFixed(1) + ' s';
    if (run.t >= 3.8 && !run.shown) { run.shown = true; $('#psW14').innerHTML = run.sc.why; save(); refreshPanel && refreshPanel(); }
  }
  x.fillStyle = '#111815'; x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(143,240,176,.08)'; x.lineWidth = 1; for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo(i * W / 8, 0); x.lineTo(i * W / 8, H); x.stroke(); } for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(0, i * H / 5); x.lineTo(W, i * H / 5); x.stroke(); }
  x.fillStyle = 'rgba(159,184,170,.6)'; x.font = '700 11px monospace'; for (let i = 0; i <= 4; i++) x.fillText((lim * (5 - i) / 5).toFixed(1) + 'A', 4, i * H / 5 + 12);
  x.strokeStyle = 'rgba(239,106,76,.45)'; x.setLineDash([6, 6]); x.beginPath(); x.moveTo(0, 4); x.lineTo(W, 4); x.stroke(); x.setLineDash([]);
  if (run && run.buf.length > 1) {
    x.shadowColor = '#8ff0b0'; x.shadowBlur = 8; x.strokeStyle = '#8ff0b0'; x.lineWidth = 2; x.beginPath();
    run.buf.forEach(([tt, a], i) => { const px = tt / 8 * W, py = H - 6 - a / lim * (H - 10); i ? x.lineTo(px, py) : x.moveTo(px, py); }); x.stroke(); x.shadowBlur = 0;
  }
  requestAnimationFrame(loop14);
}
setInterval(() => {
  const ex = document.getElementById('bPsu14'); if (ex) { const t = '⚡ ' + tr('Ток', 'Current'); if (ex.textContent !== t) ex.textContent = t; return; } const f = document.getElementById('bFlip'); if (!f) return;
  f.insertAdjacentHTML('beforebegin', `<button class="pbtn" id="bPsu14">⚡ ${tr('Ток', 'Current')}</button>`);
  document.getElementById('bPsu14').onclick = () => { if (UI.screen === 'game') openPsu14(); };
}, 700);
