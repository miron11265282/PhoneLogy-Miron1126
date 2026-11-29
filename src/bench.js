// ===== v6.2 REPAIR BENCH: thermal camera, oscilloscope, reballing, port resolder, calibration, counterfeit parts, tool wear =====
Object.assign(FAULTS, {
  chip_ball: { part: 'board', fix: 'bench', vis: 'power', labor: 70, sym: { ru: 'Отвал чипа: перезагрузки', en: 'Cracked BGA: reboots' },
    say: [{ ru: 'Сам перезагружается каждые пять минут, а иногда вообще не включается.', en: 'It reboots by itself every five minutes, sometimes it will not start at all.' }, { ru: 'Греется и виснет на логотипе.', en: 'It gets hot and freezes on the logo.' }] },
  port_pin: { part: 'port', fix: 'bench', vis: 'meter', labor: 30, sym: { ru: 'Разъём шатается', en: 'Loose charging port' },
    say: [{ ru: 'Зарядка работает, только если держать провод под углом.', en: 'It only charges if I hold the cable at an angle.' }] },
});
NEWK_FAULTS.push('chip_ball', 'port_pin');
ACH.push(['thermal', 'Горячо!', 'Hot spot', 'Найди неисправность тепловизором', 'Find a fault with the thermal camera'],
  ['reball', 'Шарик к шарику', 'Ball by ball', 'Сделай реболл чипа', 'Reball a chip'],
  ['solder', 'Паяльник в руке', 'Iron in hand', 'Перепаяй разъём', 'Resolder a port'],
  ['fakefind', 'Подделка!', 'Counterfeit!', 'Найди копию детали лупой', 'Spot a fake part with the loupe'],
  ['toolcare', 'Береги инструмент', 'Tool care', 'Обслужи инструмент на стенде', 'Service a tool at the bench']);
UPG.splice(UPG.findIndex(u => u.id === 'micro') + 1, 0,
  { id: 'thermal', cat: 'tool', price: 340, lvl: 3, ru: 'Тепловизор', en: 'Thermal camera', d: { ru: 'Клавиша I: горячие точки на включённом устройстве', en: 'Key I: hot spots on a powered device' } },
  { id: 'scope', cat: 'tool', price: 290, lvl: 3, ru: 'Осциллограф', en: 'Oscilloscope', d: { ru: 'Стенд (B): форма сигнала каждой детали', en: 'Bench (B): signal of every part' } },
  { id: 'bga', cat: 'tool', price: 520, lvl: 4, ru: 'Паяльная станция BGA', en: 'BGA rework station', d: { ru: 'Реболл чипов и перепайка разъёмов', en: 'Chip reballing and port resoldering' } });

const HOT = ['bat_worn', 'bat_swollen', 'port_broken', 'port_pin', 'flex_torn', 'spk_dead', 'cam_dead', 'corrosion', 'taptic_dead', 'screen_lines', 'fan_dust', 'fan_dead', 'ssd_dead', 'ram_bad', 'chip_ball', 'no_signal', 'hinge_flex', 'hdd_click', 'motor_dead', 'wheel_dead', 'stick_drift'];
const WEAR_T = { driver: [.25, 25], heat: [.6, 30], suction: [1.2, 15], pick: [.5, 10] }; // [wear per use, service price]
const wearOf = id => { S.wear = S.wear || {}; return S.wear[id] === undefined ? 100 : S.wear[id]; };
function useTool(id) {
  const w = WEAR_T[id]; if (!w) return true;
  S.wear = S.wear || {}; const v = wearOf(id); S.wear[id] = Math.max(0, v - w[0]);
  if (v > 25 && S.wear[id] <= 25) toast('🔧 ' + tr('Инструмент изношен: ', 'Tool is worn: ') + L(TOOLS.find(t => t.id === id)) + tr(' — обслужи на стенде (B)', ' — service it at the bench (B)'));
  updWear();
  if (v <= 0 && R() < .4) { toast(tr('Инструмент сорвался — он совсем стёрся. Стенд (B) → Инструменты', 'The tool slipped, it is worn out. Bench (B) → Tools')); SFX.nope(); return false; }
  return true;
}
function updWear() { document.querySelectorAll('.tool').forEach(b => { if (!WEAR_T[b.dataset.t]) return; let i = b.querySelector('.wear'); if (!i) { b.insertAdjacentHTML('beforeend', '<i class="wear"><b></b></i>'); i = b.querySelector('.wear'); } const v = wearOf(b.dataset.t); i.firstChild.style.width = v + '%'; i.className = 'wear' + (v <= 25 ? ' low' : ''); }); }
setInterval(() => { if (UI.screen === 'game' && !document.querySelector('.tool .wear')) updWear(); }, 1000);
const _startSpinW = startSpin; startSpin = function (ph, cid, i, quiet) { if (!useTool('driver')) return; return _startSpinW.apply(this, arguments); };
const _startPullW = startPull; startPull = function (ph, h, p) { if (h && !useTool('suction')) return; return _startPullW.apply(this, arguments); };
const _pickCompW = pickComp; pickComp = function () { if (!useTool('pick')) return; return _pickCompW.apply(this, arguments); };
let _heatAcc = 0; setInterval(() => { if (UI.screen === 'game' && UI.tool === 'heat' && UI.mouse.down && PH()) { _heatAcc++; if (_heatAcc % 5 === 0) useTool('heat'); } }, 200);

// ---- counterfeit parts ----
function fakeFaultFor(ph, kind) { const fs = faultsFor(MODEL(ph.model)).filter(f => FAULTS[f].fix === 'replace' && faultPartKind(f, ph.fam) === kind); return fs.length ? pick(fs) : null; }
function buyFake(ph, kind) {
  const n0 = ph.tray.length; buyPart(ph, kind, .45); if (ph.tray.length === n0) return;
  const it = ph.items[ph.tray[ph.tray.length - 1]]; it.fake = true;
  if (R() < .3) { const f = fakeFaultFor(ph, kind); if (f) it.faults.push(f); }
  toast(tr('Пришла копия: ', 'A copy arrived: ') + L(KINDS[kind]) + tr(' — дёшево, но кто знает…', ' — cheap, but who knows…'));
}
const _makePhoneF = makePhone;
makePhone = function (modelId, faults, opts = {}) {
  const ph = _makePhoneF.apply(this, arguments);
  if (opts.owner && opts.owner !== 'me' && R() < .12) { const its = Object.values(ph.items).filter(it => ['display', 'battery', 'camera', 'speaker', 'backglass'].includes(it.kind)); if (its.length) pick(its).fake = 'old'; }
  return ph;
};
const _inspectF = inspect;
inspect = function (ph, it) {
  _inspectF.apply(this, arguments);
  if (it && it.fake) { setTimeout(() => toast('🔍 ' + L(KINDS[it.kind]) + ': ' + (it.fake === 'old' ? tr('КОПИЯ — кто-то до тебя поставил подделку', 'COPY — someone before you installed a fake') : tr('копия, без маркировки', 'a copy, no markings'))), 900); if (it.fake === 'old' && !it.spotted) { it.spotted = 1; addXP(10); unlock('fakefind'); } }
};

// ---- calibration ----
const CALN = { display: ['Тачскрин', 'Touch'], battery: ['Контроллер батареи', 'Battery gauge'], joy: ['Стики', 'Sticks'] }, CAL_K = new Proxy({}, { get: (o, k) => CALN[k] && tr(CALN[k][0], CALN[k][1]) });
const _installItemC = installItem;
installItem = function (ph, it) {
  const was = ph.slots[it.comp] && ph.slots[it.comp].item;
  _installItemC.apply(this, arguments);
  if (!was && ph.slots[it.comp].item === it.uid && it.isNew && CALN[it.kind]) { ph.cal = ph.cal || {}; ph.cal[it.kind] = 1; }
};
const _onRetC = onJobReturn;
onJobReturn = function (c, ph, res) {
  _onRetC.apply(this, arguments);
  const need = Object.keys(ph.cal || {});
  if (need.length) { res.stars = Math.max(1, res.stars - 1); res.notes.push(tr('Не откалибровано: ', 'Not calibrated: ') + need.map(k => CAL_K[k]).join(', ')); }
  const fakes = T_(ph).comps.map(cc => itemOf(ph, cc.id)).filter(it => it && it.fake === true);
  if (fakes.length && R() < .5) { res.stars = Math.max(1, res.stars - 1); res.notes.push(tr('Клиент заметил копию детали', 'The customer noticed a copied part')); S.karma = (S.karma || 0) - 1; }
};

// ---- thermal camera (key I) ----
const _drawAssistT = drawAssist;
drawAssist = function (ph, P, side) {
  _drawAssistT.apply(this, arguments);
  if (!UI.thermal || !S.owned.thermal) return;
  X.save(); X.fillStyle = 'rgba(10,10,60,.72)'; rr(P.x - 8, P.y - 8, P.w + 16, P.h + 16, 30); X.fill();
  if (!ph.powered) { X.fillStyle = '#9fb3ff'; X.font = '800 16px Nunito'; X.textAlign = 'center'; X.fillText(tr('Тепловизор: включи устройство (T)', 'Thermal: power the device on (T)'), P.x + P.w / 2, P.y + P.h / 2); X.restore(); return; }
  const now = performance.now();
  for (const c of T_(ph).comps) {
    const it = itemOf(ph, c.id); if (!it) continue;
    const r = compRect(ph, c, P), hot = it.faults.some(f => HOT.includes(f)), fake = it.fake;
    const base = ['board', 'battery', 'subboard', 'ssd', 'ram'].includes(it.kind) ? .35 : .15;
    const t = hot ? .95 + .05 * Math.sin(now / 150) : fake ? .6 : base, rad = Math.max(r.w, r.h) * (hot ? .7 : .5);
    const g = X.createRadialGradient(r.x + r.w / 2, r.y + r.h / 2, 2, r.x + r.w / 2, r.y + r.h / 2, rad);
    const col = t > .8 ? '255,250,200' : t > .5 ? '255,120,40' : t > .3 ? '200,40,120' : '80,40,160';
    X.globalCompositeOperation = 'lighter'; g.addColorStop(0, `rgba(${col},${.35 + t * .65})`); if (hot) g.addColorStop(.35, 'rgba(255,90,20,.75)'); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; X.fillRect(r.x - rad, r.y - rad, r.w + rad * 2, r.h + rad * 2); X.globalCompositeOperation = 'source-over';
    if (hot && !it.known) { it.known = true; unlock('thermal'); fxText(r.x + r.w / 2, r.y, tr('Горячо!', 'Hot!'), '#ffe27a'); }
  }
  X.fillStyle = '#fff'; X.font = '800 13px Nunito'; X.textAlign = 'left'; X.fillText('🌡 ' + tr('Тепловизор · I — выключить', 'Thermal · I to turn off'), P.x, P.y - 14);
  X.restore();
};
function toggleThermal() {
  if (!S.owned.thermal) { toast(tr('Тепловизор продаётся в магазине (с ур. 3)', 'The thermal camera is in the shop (level 3)')); return; }
  UI.thermal = !UI.thermal; SFX.click();
}

// ---- bench modal (key B) ----
function benchItems(ph) { const out = []; for (const c of T_(ph).comps) { const it = itemOf(ph, c.id); if (it) out.push([it, 1]); } for (const u of ph.tray) out.push([ph.items[u], 0]); return out; }
function openBench(tab) {
  const ph = PH(); tab = tab || UI.benchTab || 'scope'; UI.benchTab = tab;
  const T = [['scope', '〰', tr('Осциллограф', 'Oscilloscope')], ['bga', '🔥', tr('Реболл', 'Reball')], ['sol', '🪛', tr('Пайка разъёма', 'Port solder')], ['cal', '🎯', tr('Калибровка', 'Calibration')], ['micro', '🔬', tr('Микропайка', 'Microsolder')], ['tools', '🔧', tr('Инструменты', 'Tools')]];
  modal(`<h2>🛠 ${tr('Стенд мастера', 'Repair bench')}</h2><div class="bnT">${T.map(t => `<button class="btn ${t[0] === tab ? 'pri' : ''}" data-bt="${t[0]}">${t[1]} ${t[2]}</button>`).join('')}</div><div id="bnB" class="bnB"></div>`, () => {
    document.querySelectorAll('[data-bt]').forEach(b => b.onclick = () => openBench(b.dataset.bt));
    const el = $('#bnB');
    if (tab === 'tools') return benchTools(el);
    if (tab === 'micro') return ph ? benchMicro(el, ph) : (el.innerHTML = `<p class="dim">${tr('Положи устройство на стол', 'Put a device on the desk')}</p>`);
    if (!ph) { el.innerHTML = `<p class="dim">${tr('Положи устройство на стол', 'Put a device on the desk')}</p>`; return; }
    if (tab === 'scope') return benchScope(el, ph);
    if (tab === 'bga') return benchBGA(el, ph);
    if (tab === 'sol') return benchSolder(el, ph);
    if (tab === 'cal') return benchCal(el, ph);
  });
}
const needOwn = (el, id) => { if (S.owned[id]) return false; const u = UPG.find(x => x.id === id); el.innerHTML = `<p class="dim">${tr('Нужно купить в магазине: ', 'Buy it in the shop: ')}<b>${esc(L(u))}</b> — ${money(u.price)} (${tr('ур. ', 'lv ')}${u.lvl})</p>`; return true; };
function benchScope(el, ph) {
  if (needOwn(el, 'scope')) return;
  const its = benchItems(ph);
  el.innerHTML = `<div class="bnL">${its.map(([it, ins], i) => `<button class="btn" data-si="${i}">${esc(L(KINDS[it.kind]))}${ins ? '' : ' ⤓'}</button>`).join('')}</div><canvas id="scCv" width="520" height="200"></canvas><p id="scT" class="dim">${tr('Выбери деталь — щуп на контрольную точку', 'Pick a part to probe its test point')}</p>`;
  const cv = $('#scCv'), g = cv.getContext('2d'); let cur = null, t0 = performance.now();
  el.querySelectorAll('[data-si]').forEach(b => b.onclick = () => { cur = its[+b.dataset.si][0]; const bad = cur.faults.some(f => HOT.includes(f)); cur.known = cur.known || bad; $('#scT').innerHTML = esc(L(KINDS[cur.kind])) + ': ' + (bad ? `<b class="bad">${tr('сигнал искажён — неисправна', 'distorted signal — faulty')}</b>` : cur.fake ? tr('сигнал шумный, но рабочий (копия?)', 'noisy but working (a copy?)') : `<b class="good">${tr('сигнал чистый', 'clean signal')}</b>`); SFX.beep(!bad); });
  const draw = () => {
    if (!document.getElementById('scCv')) return; const t = (performance.now() - t0) / 1000;
    g.fillStyle = '#04160c'; g.fillRect(0, 0, 520, 200); g.strokeStyle = 'rgba(80,255,140,.12)'; g.lineWidth = 1;
    for (let x = 0; x <= 520; x += 52) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 200); g.stroke(); } for (let y = 0; y <= 200; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(520, y); g.stroke(); }
    g.strokeStyle = '#5dff9a'; g.lineWidth = 2.5; g.shadowColor = '#5dff9a'; g.shadowBlur = 8; g.beginPath();
    const bad = cur && cur.faults.some(f => HOT.includes(f)), fake = cur && cur.fake, k = cur ? (cur.kind.length * 7) % 5 : 0;
    for (let x = 0; x < 520; x += 2) {
      const ph0 = x / 40 + t * 3; let y = 0;
      if (cur) { y = k % 2 ? Math.sin(ph0) * 55 : (Math.sin(ph0) > 0 ? 50 : -50); if (fake) y += (Math.random() - .5) * 16; if (bad) { y = clamp(y * 1.8, -40, 70) + (Math.random() - .5) * 50; if (Math.sin(ph0 * .37) > .6) y = 0; } }
      x ? g.lineTo(x, 100 - y) : g.moveTo(x, 100 - y);
    }
    g.stroke(); g.shadowBlur = 0; requestAnimationFrame(draw);
  }; draw();
}
function trayPick(el, ph, kinds, faults, label, run) {
  const its = ph.tray.map(u => ph.items[u]).filter(it => kinds.includes(it.kind));
  if (!its.length) { el.innerHTML = `<p class="dim">${label}</p>`; return; }
  el.innerHTML = `<div class="bnL">${its.map((it, i) => `<button class="btn" data-ti="${i}">${esc(L(KINDS[it.kind]))}${it.faults.some(f => faults.includes(f)) && it.known ? ' ⚠' : ''}</button>`).join('')}</div><div id="bnG"></div>`;
  el.querySelectorAll('[data-ti]').forEach(b => b.onclick = () => run(its[+b.dataset.ti], $('#bnG')));
}
function benchBGA(el, ph) {
  if (needOwn(el, 'bga')) return;
  trayPick(el, ph, ['board', 'subboard'], ['chip_ball'], tr('Сними плату и положи в лоток — реболл делается на столе', 'Remove the board to the tray: reballing is done on the bench'), (it, g) => {
    g.innerHTML = `<p>${tr('1) Держи нагрев в зелёной зоне 220–245°C, пока шкала не заполнится. 2) Ставь шарики на пустые площадки.', '1) Hold heat in the green 220–245°C zone until the bar fills. 2) Place balls on empty pads.')}</p><canvas id="bgCv" width="520" height="230" style="cursor:pointer"></canvas><p id="bgT" class="dim"></p>`;
    const cv = $('#bgCv'), x = cv.getContext('2d'); let temp = 25, prog = 0, hold = false, stage = 1, burnt = false;
    const pads = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) pads.push({ x: 190 + i * 28, y: 40 + j * 28, on: R() < .35 });
    cv.onmousedown = e => { const b = cv.getBoundingClientRect(), mx = (e.clientX - b.left) * 520 / b.width, my = (e.clientY - b.top) * 230 / b.height; if (stage === 1) hold = true; else if (stage === 2) { const p = pads.find(p => !p.on && Math.hypot(p.x - mx, p.y - my) < 12); if (p) { p.on = true; tone(1200, .04, 'sine', .05); if (pads.every(p => p.on)) finish(); } } };
    addEventListener('mouseup', () => hold = false);
    const finish = () => { stage = 3; it.faults = it.faults.filter(f => f !== 'chip_ball'); S.money -= 8; updTop(); addXP(25); unlock('reball'); SFX.ding(); $('#bgT').innerHTML = `<b class="good">${tr('Чип перекатан! Расходники −$8. Ставь плату обратно.', 'Chip reballed! Supplies −$8. Put the board back.')}</b>`; save(); };
    const loop = () => {
      if (!document.getElementById('bgCv')) return; cv.dataset.t = Math.round(temp); cv.dataset.s = stage;
      const nw = performance.now(), dt = Math.min(.1, (nw - (loop.l || nw)) / 1000) * (typeof slow11 === 'function' ? slow11('bgCv') : 1); loop.l = nw;
      if (stage === 1) { temp += (hold ? (S.owned.heat2 ? 150 : 105) : -70) * dt; temp = clamp(temp, 25, 300); if (temp >= 220 && temp <= 245) prog += .36 * dt; if (temp > 275 && !burnt) { burnt = true; prog = Math.max(0, prog - .4); toast(tr('Перегрев! Плату чуть не спалил.', 'Overheat! You almost cooked the board.')); unlock('oops'); } if (temp < 260) burnt = false; if (prog >= 1) { stage = 2; SFX.pop(); } }
      x.fillStyle = '#1c3a2a'; x.fillRect(0, 0, 520, 230); x.fillStyle = '#2b2b30'; x.fillRect(175, 25, 170, 170);
      for (const p of pads) { x.fillStyle = p.on ? '#d9dde4' : '#b8862f'; x.beginPath(); x.arc(p.x, p.y, p.on ? 8 : 6, 0, 7); x.fill(); }
      if (stage === 1) { x.fillStyle = `rgba(255,${200 - temp * .5},40,${clamp((temp - 60) / 300, 0, .5)})`; x.fillRect(175, 25, 170, 170); }
      x.fillStyle = '#333'; x.fillRect(30, 30, 24, 170); x.fillStyle = '#3c6'; x.fillRect(30, 200 - 245 / 300 * 170, 24, 25 / 300 * 170);
      x.fillStyle = temp > 260 ? '#f44' : '#ffb84a'; x.fillRect(26, 200 - temp / 300 * 170 - 2, 32, 4);
      x.fillStyle = '#fff'; x.font = '800 14px Nunito'; x.fillText(Math.round(temp) + '°C', 20, 20);
      x.fillStyle = '#333'; x.fillRect(380, 200, 120, 10); x.fillStyle = '#5dff9a'; x.fillRect(380, 200, 120 * clamp(prog, 0, 1), 10);
      if (stage < 3) $('#bgT').textContent = stage === 1 ? tr('Зажми мышь на плате, чтобы греть', 'Hold the mouse on the board to heat') : tr('Кликай по пустым медным площадкам', 'Click the empty copper pads');
      requestAnimationFrame(loop);
    }; loop();
  });
}
function benchSolder(el, ph) {
  if (needOwn(el, 'bga')) return;
  trayPick(el, ph, ['port', 'subboard', 'board'], ['port_broken', 'port_pin'], tr('Сними разъём (или плату с ним) в лоток', 'Remove the port (or its board) to the tray'), (it, g) => {
    if (!it.faults.some(f => f === 'port_broken' || f === 'port_pin')) { g.innerHTML = `<p class="dim">${tr('Разъём на этой детали целый', 'The port on this part is fine')}</p>`; return; }
    g.innerHTML = `<p>${tr('Паяй контакты по порядку: щёлкай по подсвеченному, пока он горит.', 'Solder the pins in order: click the lit one while it glows.')}</p><canvas id="soCv" width="520" height="160" style="cursor:pointer"></canvas><p id="soT" class="dim"></p>`;
    const cv = $('#soCv'), x = cv.getContext('2d'); let n = 0, lit = 0, t = 0, done = false; const N = 10, dn = new Array(N).fill(0);
    const next = () => { lit = Math.floor(R() * N); while (dn[lit] && dn.some(v => !v)) lit = (lit + 1) % N; t = 1.1; };
    next();
    cv.onclick = e => { if (done) return; const b = cv.getBoundingClientRect(), mx = (e.clientX - b.left) * 520 / b.width; const i = Math.floor((mx - 60) / 40); if (i === lit && t > 0) { dn[i] = 1; n++; tone(700, .06, 'square', .04); if (n >= N) { done = true; it.faults = it.faults.filter(f => f !== 'port_broken' && f !== 'port_pin'); S.money -= 3; updTop(); addXP(15); unlock('solder'); SFX.ding(); $('#soT').innerHTML = `<b class="good">${tr('Разъём перепаян! Припой −$3.', 'Port resoldered! Solder −$3.')}</b>`; save(); } else next(); } else { SFX.nope(); } };
    let last = performance.now();
    const loop = () => {
      if (!document.getElementById('soCv')) return; const now = performance.now(); t -= (now - last) / 1000 * (typeof slow11 === 'function' ? slow11('soCv') : 1); last = now; if (t <= 0 && !done) next();
      x.fillStyle = '#1d2b3a'; x.fillRect(0, 0, 520, 160); x.fillStyle = '#c9ccd4'; x.fillRect(50, 40, 420, 70);
      for (let i = 0; i < N; i++) { x.fillStyle = dn[i] ? '#e8eaf0' : i === lit && !done ? `rgba(255,${150 + 100 * Math.max(0, t)},60,1)` : '#b8862f'; x.fillRect(64 + i * 40, 60, 24, 32); }
      $('#soT').textContent = done ? $('#soT').textContent : n + ' / ' + N; requestAnimationFrame(loop);
    }; loop();
  });
}
function benchCal(el, ph) {
  const need = Object.keys(ph.cal || {});
  if (!need.length) { el.innerHTML = `<p class="good">✓ ${tr('Калибровка не нужна. После замены экрана, батареи или стиков сюда нужно зайти.', 'No calibration needed. Come here after replacing a screen, battery or sticks.')}</p>`; return; }
  if (!ph.powered) { el.innerHTML = `<p class="dim">${tr('Нужна калибровка: ', 'Needs calibration: ')}${need.map(k => CAL_K[k]).join(', ')}. ${tr('Собери и включи устройство (T).', 'Assemble and power the device on (T).')}</p>`; return; }
  el.innerHTML = need.map(k => `<div class="calr"><b>${CAL_K[k]}</b><div class="calb"><i id="cb_${k}"></i></div><button class="btn pri" data-ck="${k}">${tr('Калибровать', 'Calibrate')}</button></div>`).join('');
  el.querySelectorAll('[data-ck]').forEach(b => b.onclick = () => { b.disabled = true; const k = b.dataset.ck, bar = $('#cb_' + k); let p = 0; const iv = setInterval(() => { p += 4; if (bar) bar.style.width = p + '%'; if (p >= 100) { clearInterval(iv); delete ph.cal[k]; SFX.ding(); addXP(5); save(); if (document.getElementById('bnB')) openBench('cal'); } }, 60); });
}
function benchTools(el) {
  el.innerHTML = Object.keys(WEAR_T).map(id => { const v = Math.round(wearOf(id)), pr = Math.round(WEAR_T[id][1] * (1 - v / 100)) + 2; return `<div class="calr"><b>${esc(L(TOOLS.find(t => t.id === id)))}</b><div class="calb"><i style="width:${v}%;background:${v <= 25 ? '#e5533d' : '#5dbb63'}"></i></div><span>${v}%</span><button class="btn" data-tw="${id}" ${v >= 100 ? 'disabled' : ''}>${tr('Обслужить', 'Service')} ${money(pr)}</button></div>`; }).join('') + `<p class="dim">${tr('Инструменты стираются от работы. Изношенный инструмент может сорваться.', 'Tools wear out with use. A worn tool may slip.')}</p>`;
  el.querySelectorAll('[data-tw]').forEach(b => b.onclick = () => { const id = b.dataset.tw, pr = Math.round(WEAR_T[id][1] * (1 - wearOf(id) / 100)) + 2; if (S.money < pr) { toast(tr('Не хватает денег', 'Not enough money')); return; } S.money -= pr; S.wear[id] = 100; updTop(); updWear(); unlock('toolcare'); SFX.cash(); save(); benchTools(el); });
}
const _refreshPanelB = refreshPanel;
refreshPanel = function () {
  _refreshPanelB.apply(this, arguments);
  const ph = PH(), d = document.getElementById('pbtns');
  if (ph && d && !document.getElementById('bBench')) { d.insertAdjacentHTML('beforeend', `<button class="btn" id="bBench">🛠 ${tr('Стенд', 'Bench')}${ph.cal && Object.keys(ph.cal).length ? ' · ' + tr('калибровка!', 'calibrate!') : ''} <span class="k">B</span></button>`); document.getElementById('bBench').onclick = () => openBench(); }
};
addEventListener('keydown', e => {
  if (UI.screen !== 'game' || UI.modal || (e.target && e.target.tagName === 'INPUT')) return;
  if ('bBиИ'.includes(e.key)) openBench();
  if ('iIшШ'.includes(e.key)) toggleThermal();
});

// ---- v7.2: repair parts instead of replacing (microsolder) + thermal paste ----
Object.assign(FAULTS, { paste_dry: { part: 'pipe', fix: 'bench', vis: 'power', labor: 30, sym: { ru: 'Высохла термопаста', en: 'Dry thermal paste' }, say: [{ ru: 'Ноутбук горячий, как сковородка, и тормозит.', en: 'The laptop is hot as a frying pan and slow.' }] } });
NEWK_FAULTS.push('paste_dry');
const MICRO_OK = ['spk_dead', 'cam_dead', 'taptic_dead', 'flex_torn', 'port_broken', 'motor_dead', 'wheel_dead', 'fan_dead', 'rotor_bent', 'no_signal', 'hinge_flex'];
function benchMicro(el, ph) {
  if (needOwn(el, 'micro')) return;
  const its = ph.tray.map(u => ph.items[u]).filter(it => it.faults.some(f => MICRO_OK.includes(f) || f === 'paste_dry'));
  if (!its.length) { el.innerHTML = `<p class="dim">${tr('Сними сломанную деталь в лоток. Под микроскопом можно восстановить дорожку вместо покупки новой (динамик, камера, шлейф, разъём, моторы, кулер…). Высохшую термопасту меняют здесь же.', 'Move a broken part to the tray. Under the microscope you can repair a trace instead of buying a new part (speaker, camera, flex, port, motors, fan…). Dry thermal paste is replaced here too.')}</p>`; return; }
  el.innerHTML = `<div class="bnL">${its.map((it, i) => `<button class="btn" data-mi="${i}">${esc(L(KINDS[it.kind]))}</button>`).join('')}</div><div id="miG"></div>`;
  el.querySelectorAll('[data-mi]').forEach(b => b.onclick = () => { const it = its[+b.dataset.mi]; it.faults.includes('paste_dry') ? pasteGame(it, $('#miG')) : traceGame(it, $('#miG')); });
}
function traceGame(it, g) {
  g.innerHTML = `<p>${tr('Зажми мышь в зелёной точке и веди паяльником по разорванной дорожке до красной. Не съезжай!', 'Hold the mouse on the green dot and trace the broken track to the red one. Stay on it!')}</p><canvas id="trCv" width="520" height="240" style="cursor:crosshair"></canvas><p id="trT" class="dim"></p>`;
  const cv = $('#trCv'), x = cv.getContext('2d'), pts = []; cv._pts = pts; let k = 0, on = false, done = false;
  for (let i = 0; i <= 8; i++) pts.push([40 + i * 55, 120 + (i % 2 ? -1 : 1) * (30 + R() * 50) * (i && i < 8 ? 1 : 0)]);
  const pos = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * 520 / b.width, (e.clientY - b.top) * 240 / b.height]; };
  const segD = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy), 0, 1); return [Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy), t]; };
  const draw = mp => {
    x.fillStyle = '#123524'; x.fillRect(0, 0, 520, 240); x.globalAlpha = .25; x.fillStyle = '#fff'; for (let i = 0; i < 60; i++) x.fillRect((i * 97) % 520, (i * 53) % 240, 2, 2); x.globalAlpha = 1;
    x.lineCap = 'round'; x.strokeStyle = '#c8873a'; x.lineWidth = 10; x.setLineDash([26, 14]); x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.stroke(); x.setLineDash([]);
    x.strokeStyle = '#e8eaf0'; x.lineWidth = 7; x.beginPath(); for (let i = 0; i <= k && i < pts.length; i++) i ? x.lineTo(...pts[i]) : x.moveTo(...pts[i]); if (mp && on) x.lineTo(...mp); x.stroke();
    x.fillStyle = '#5dff9a'; x.beginPath(); x.arc(...pts[0], 9, 0, 7); x.fill(); x.fillStyle = '#ff5a4a'; x.beginPath(); x.arc(...pts[pts.length - 1], 9, 0, 7); x.fill();
    const r = x.createRadialGradient(260, 120, 150, 260, 120, 300); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(0,0,0,.85)'); x.fillStyle = r; x.fillRect(0, 0, 520, 240);
  };
  draw();
  cv.onmousedown = e => { const p = pos(e); if (!done && Math.hypot(p[0] - pts[0][0], p[1] - pts[0][1]) < 16) { on = true; k = 0; } };
  cv.onmousemove = e => { if (!on || done) return; const p = pos(e); const [d, t] = segD(p, pts[k], pts[k + 1]); const sl = typeof slow11 === 'function' && slow11('trCv') < 1; if (d > (sl ? 22 : 14)) { on = false; k = 0; SFX.nope(); $('#trT').textContent = tr('Съехал с дорожки, начни заново', 'Slipped off the track, start again'); draw(); return; } if (t > .95) { k++; tone(900 + k * 60, .04, 'sine', .04); if (k >= pts.length - 1) { done = true; on = false; const f = it.faults.find(f => MICRO_OK.includes(f)); it.faults = it.faults.filter(z => z !== f); S.money -= 4; updTop(); addXP(20); unlock('solder'); SFX.ding(); $('#trT').innerHTML = `<b class="good">${tr('Дорожка восстановлена! Деталь снова рабочая. Припой −$4.', 'Track restored! The part works again. Solder −$4.')}</b>`; save(); } } draw(p); };
  addEventListener('mouseup', () => { on = false; });
}
function pasteGame(it, g) {
  g.innerHTML = `<p>${tr('Щёлкай по кристаллу, чтобы нанести пасту. Покрой не меньше 75%, но не заляпай плату вокруг.', 'Click the die to apply paste. Cover at least 75%, do not smear the board around it.')}</p><canvas id="paCv" width="520" height="240" style="cursor:pointer"></canvas><p id="paT" class="dim"></p>`;
  const cv = $('#paCv'), x = cv.getContext('2d'), blobs = [], D = { x: 200, y: 60, w: 120, h: 120 }; let done = false;
  const cover = () => { let n = 0, out = 0, t = 0; for (let i = 0; i < 24; i++) for (let j = 0; j < 24; j++) { const px = D.x - 20 + i * (D.w + 40) / 24, py = D.y - 20 + j * (D.h + 40) / 24, ins = px >= D.x && px <= D.x + D.w && py >= D.y && py <= D.y + D.h, hit = blobs.some(b => Math.hypot(b[0] - px, b[1] - py) < b[2]); if (ins) { t++; if (hit) n++; } else if (hit) out++; } return [n / t, out]; };
  const draw = () => { x.fillStyle = '#1d3b2a'; x.fillRect(0, 0, 520, 240); x.fillStyle = '#2b2d33'; x.fillRect(D.x - 14, D.y - 14, D.w + 28, D.h + 28); x.fillStyle = '#8a8f99'; x.fillRect(D.x, D.y, D.w, D.h); x.fillStyle = 'rgba(200,205,215,.95)'; blobs.forEach(b => { x.beginPath(); x.arc(b[0], b[1], b[2], 0, 7); x.fill(); }); const [c, o] = cover(); x.fillStyle = '#fff'; x.font = '800 14px Nunito'; x.fillText(Math.round(c * 100) + '%', 20, 30); return [c, o]; };
  draw();
  cv.onclick = e => { if (done) return; const b = cv.getBoundingClientRect(); blobs.push([(e.clientX - b.left) * 520 / b.width, (e.clientY - b.top) * 240 / b.height, 22]); tone(300, .05, 'sine', .04); const [c, o] = draw(); if (o > 70) { blobs.length = 0; draw(); $('#paT').textContent = tr('Заляпал плату! Стёр и начинай заново.', 'You smeared the board! Wiped it, try again.'); SFX.nope(); return; } if (c >= .75) { done = true; it.faults = it.faults.filter(f => f !== 'paste_dry'); S.money -= 3; updTop(); addXP(15); SFX.ding(); $('#paT').innerHTML = `<b class="good">${tr('Термопаста нанесена! −$3', 'Thermal paste applied! −$3')}</b>`; save(); } };
}
