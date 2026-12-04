// ===== v16.2: ошибки = только подсказки, медиатор не трогает шлейфы при вскрытии, понятный стенд и калибровка =====
const HINT16 = {};
function hint16(key, msg, mRu, mEn) {
  const now = performance.now(); if (HINT16[key] != null && now - HINT16[key] < 6000) return; HINT16[key] = now;
  toast('👉 ' + msg); if (SFX.nope) SFX.nope();
  if (mRu && typeof masterSay9 === 'function') masterSay9('sad', mRu, mEn);
}
// pick: while a glued panel is being opened, the pick works on the panel, never on a connector under/near it
{ const _ph16 = primaryHit; primaryHit = function (p) {
  const h = _ph16.apply(this, arguments);
  if (UI.tool !== 'pick' || !h || h.type !== 'conn') return h;
  const ph = PH(); if (!ph) return h;
  const pp = toPh(p), P = phoneRect(ph);
  const busy = T_(ph).comps.find(c => c.side === ph.side && c.glue === 'pry' && installed(ph, c.id) && ph.slots[c.id].gap && !ph.slots[c.id].free && inR(pp, compRect(ph, c, P), 30));
  if (busy) return { type: 'comp', id: busy.id };
  const cn = T_(ph).conns.find(c => c.id === h.id);
  if (cn && !inR(pp, connRect(ph, cn, P), 1)) { const c = hitAll(p).find(x => x.type === 'comp'); if (c) return c; }
  return h;
}; }
// thermal camera: explain once what the colours mean
{ const _tt16 = toggleThermal; toggleThermal = function () { const was = UI.thermal; _tt16.apply(this, arguments);
  if (!was && UI.thermal) { const ph = PH(); toast('🌡 ' + (ph && !ph.powered ? tr('Тепловизор: включи устройство (T) — сломанные детали греются и светятся красным.', 'Thermal: power the device on (T): faulty parts heat up and glow red.') : tr('Тепловизор: красное пятно = горячая, скорее всего сломанная деталь. Синее = холодная, норма.', 'Thermal: a red spot = a hot, probably faulty part. Blue = cool, fine.'))); } }; }

// ---- step-by-step guide at the top of every bench tab ----
function guide16(tab, ph) {
  const tray = ph ? ph.tray.map(u => ph.items[u]) : [], asm = ph ? !assemblyIssues(ph).length : false, on = !!(ph && ph.powered);
  const cal = ph ? Object.keys(ph.cal || {}) : [];
  const G = {
    scope: [tr('Осциллограф показывает, живая ли деталь: по форме сигнала.', 'The oscilloscope shows whether a part is alive, by the shape of its signal.'), [
      [!!ph, tr('Положи устройство на стол', 'Put a device on the desk')],
      [!!(UI.scope16), tr('Нажми на деталь в списке ниже', 'Click a part in the list below')],
      [false, tr('Ровная волна — деталь целая. Рваная, с провалами — сломана: меняй или чини на стенде', 'A smooth wave means fine. Ragged with gaps means broken: replace or fix it on the bench')]]],
    bga: [tr('Реболл чинит плату, если чип «отошёл» (поломка видна на осциллографе).', 'Reballing fixes a board whose chip came loose (the oscilloscope shows it).')],
    sol: [tr('Пайка чинит сломанный разъём зарядки без покупки нового.', 'Soldering fixes a broken charging port without buying a new one.')],
    cal: [tr('После новой детали (экран, батарея, стики) её нужно настроить. Без этого клиент снимет звезду.', 'A new screen, battery or sticks must be set up. Skip it and the customer takes a star.') + ' <b>' + (cal.length ? tr('Нужно: ', 'Needed: ') + cal.map(k => CAL_K[k]).join(', ') : tr('Сейчас ничего не нужно.', 'Nothing needed now.')) + '</b>', cal.length ? [
      [asm, tr('Собери устройство полностью (все винты и шлейфы)', 'Fully assemble the device (all screws and cables)')],
      [on, tr('Включи его: кнопка «Включить» или клавиша T', 'Power it on: the Power button or the T key')],
      [false, tr('Нажми «Начать» у каждой строки и сделай, что написано', 'Press Start on each row and do what it says')]] : []],
    micro: [tr('Под микроскопом чинят мелкую деталь вместо покупки новой.', 'Under the microscope you repair a small part instead of buying one.'), [
      [tray.length > 0, tr('Сними сломанную деталь в лоток (рукой, клавиша 1)', 'Take the broken part to the tray (hand, key 1)')],
      [false, tr('Выбери её ниже и веди паяльником по дорожке', 'Pick it below and trace the track with the iron')]]],
    tools: [tr('Инструменты изнашиваются. Красная полоска — пора обслужить.', 'Tools wear out. A red bar means it needs servicing.')],
  };
  const boards = tray.filter(it => ['board', 'subboard'].includes(it.kind)), ports = tray.filter(it => ['port', 'subboard', 'board'].includes(it.kind));
  G.bga.push([[boards.length > 0, tr('Сними плату и положи в лоток', 'Remove the board to the tray')], [!!document.getElementById('bgCv'), tr('Нажми на плату в списке', 'Click the board in the list')], [false, tr('Зажми мышь на плате: держи температуру в зелёной полосе 220–245°, пока шкала не заполнится', 'Hold the mouse on the board: keep the heat in the green 220–245° band until the bar fills')], [false, tr('Щёлкай по пустым медным площадкам', 'Click the empty copper pads')]]);
  G.sol.push([[ports.length > 0, tr('Сними разъём (или плату с ним) в лоток', 'Remove the port (or its board) to the tray')], [!!document.getElementById('soCv'), tr('Нажми на деталь в списке', 'Click the part in the list')], [false, tr('Щёлкай по контакту, который светится оранжевым, пока он горит', 'Click the pin that glows orange while it is lit')]]);
  const g = G[tab]; if (!g) return '';
  const steps = g[1] || []; let cur = steps.findIndex(s => !s[0]); if (cur < 0) cur = steps.length;
  if (tab === 'bga') { const cv = document.getElementById('bgCv'); if (cv) cur = +cv.dataset.s === 1 ? 2 : +cv.dataset.s === 2 ? 3 : 4; }
  return `<div class="g16"><p class="g16w">ℹ ${g[0]}</p>${steps.length ? '<ol>' + steps.map((s, i) => `<li class="${i < cur ? 'ok' : i === cur ? 'now' : ''}">${i < cur ? '✓ ' : i === cur ? '👉 ' : ''}${s[1]}</li>`).join('') + '</ol>' : ''}</div>`;
}
document.head.insertAdjacentHTML('beforeend', `<style>
.g16{background:#fff6df;border:2px solid #e8cf98;border-radius:12px;padding:8px 12px;margin:6px 0 10px;color:#4a3626}
.g16 .g16w{margin:0 0 4px;font-weight:700}.g16 ol{margin:0;padding-left:20px}.g16 li{margin:2px 0;opacity:.7}
.g16 li.ok{opacity:.55;text-decoration:line-through}.g16 li.now{opacity:1;font-weight:800;color:#b5501c}
.cal16{display:flex;gap:12px;align-items:center;background:#f4ecd9;border-radius:12px;padding:10px;margin:8px 0}
.cal16 canvas{background:#1b2430;border-radius:10px;cursor:crosshair;touch-action:none;width:180px!important;height:120px!important;flex:none}.cal16 .ct{flex:1}
</style>`);
{ const _ob16 = openBench; openBench = function (tab) {
  _ob16.apply(this, arguments);
  const bn = document.getElementById('bnB'); if (!bn) return; const t = UI.benchTab || tab || 'scope';
  bn.insertAdjacentHTML('beforebegin', '<div id="g16"></div>');
  const upd = () => { const g = document.getElementById('g16'); if (!g) return clearInterval(iv); const h = guide16(UI.benchTab || t, PH()); if (g.innerHTML !== h) g.innerHTML = h; };
  const iv = setInterval(upd, 400); upd();
  bn.addEventListener('click', e => { if (e.target.closest('[data-si]')) UI.scope16 = 1; upd(); });
}; }
// ---- calibration you actually do: tap targets / charge cycle / circle the sticks ----
benchCal = function (el, ph) {
  const need = Object.keys(ph.cal || {});
  if (!need.length) { el.innerHTML = `<p class="good">✓ ${tr('Сейчас ничего настраивать не нужно.', 'Nothing to set up right now.')}</p>`; return; }
  if (!ph.powered) {
    const iss = assemblyIssues(ph);
    el.innerHTML = `<p>${iss.length ? tr('Сначала собери устройство: ', 'Assemble the device first: ') + '<b>' + esc(iss.slice(0, 2).map(x => x.t || x).join('; ')) + '</b>' : tr('Устройство собрано. Включи его:', 'The device is assembled. Power it on:')}</p>${iss.length ? '' : `<button class="btn pri" id="cal16on">⏻ ${tr('Включить', 'Power on')}</button>`}`;
    const b = $('#cal16on'); if (b) b.onclick = () => { closeModal(); powerTest(); setTimeout(() => openBench('cal'), 900); };
    return;
  }
  const H = { display: tr('Нажимай на мигающий крестик — 5 раз.', 'Tap the blinking cross — 5 times.'), battery: tr('Зажми кнопку и держи, пока заряд не дойдёт до 100%, потом отпусти.', 'Hold the button until the charge reaches 100%, then let go.'), joy: tr('Обведи мышью круг по краю — все 8 делений.', 'Trace a circle around the edge with the mouse — all 8 marks.') };
  el.innerHTML = need.map(k => `<div class="cal16" data-k="${k}"><canvas width="180" height="120"></canvas><div class="ct"><b>${CAL_K[k]}</b><p class="dim">${H[k] || ''}</p><button class="btn pri">${tr('Начать', 'Start')}</button></div></div>`).join('');
  el.querySelectorAll('.cal16').forEach(box => {
    const k = box.dataset.k, cv = box.querySelector('canvas'), g = cv.getContext('2d'), btn = box.querySelector('button');
    let run = false, n = 0, p = 0, hold = false, sect = new Set(), tg = null;
    const done = () => { run = false; delete ph.cal[k]; SFX.ding(); addXP(5); save(); box.querySelector('.ct').innerHTML = `<b>${CAL_K[k]}</b><p class="good">✓ ${tr('Готово!', 'Done!')}</p>`; if (!Object.keys(ph.cal).length) { unlock16 && unlock16('cal16'); setTimeout(() => document.getElementById('bnB') && openBench('cal'), 900); } };
    const pos = e => { const b = cv.getBoundingClientRect(); return { x: (e.clientX - b.left) * 180 / b.width, y: (e.clientY - b.top) * 120 / b.height }; };
    const newT = () => { tg = { x: 20 + R() * 140, y: 16 + R() * 88 }; };
    btn.onclick = () => { run = true; n = 0; p = 0; sect.clear(); newT(); btn.remove(); };
    cv.onpointerdown = e => { if (!run) return; const q = pos(e); if (k === 'display' && Math.hypot(q.x - tg.x, q.y - tg.y) < 14) { n++; tone(900 + n * 120, .05, 'sine', .06); if (n >= 5) done(); else newT(); } if (k === 'battery') hold = true; };
    cv.onpointerup = () => { if (k === 'battery' && run) { hold = false; if (p >= 1) done(); else if (p > .05) toast(tr('Рано отпустил — держи до 100%', 'Let go too early — hold to 100%')); } };
    cv.onpointermove = e => { if (!run || k !== 'joy') return; const q = pos(e), dx = q.x - 90, dy = q.y - 60, d = Math.hypot(dx, dy); if (d > 34 && d < 58) { const s = Math.floor(((Math.atan2(dy, dx) + Math.PI) / (2 * Math.PI)) * 8) % 8; if (!sect.has(s)) { sect.add(s); tone(500 + sect.size * 60, .04, 'triangle', .05); } if (sect.size >= 8) done(); } };
    if (!(k in H)) btn.onclick = () => { btn.remove(); let q = 0; const iv = setInterval(() => { q += .05; p = q; if (q >= 1) { clearInterval(iv); done(); } }, 60); };
    const draw = () => {
      if (!document.body.contains(cv)) return; const t = performance.now() / 1000;
      g.fillStyle = '#1b2430'; g.fillRect(0, 0, 180, 120); g.fillStyle = '#9fb3c8'; g.font = '700 11px Nunito'; g.textAlign = 'center';
      if (!run && !ph.cal[k]) { g.fillText('✓', 90, 64); return; }
      if (!run) { g.fillText(tr('Нажми «Начать»', 'Press Start'), 90, 64); }
      else if (k === 'display') { const a = .5 + .5 * Math.sin(t * 8); g.strokeStyle = `rgba(255,190,80,${.4 + a * .6})`; g.lineWidth = 2; g.beginPath(); g.moveTo(tg.x - 10, tg.y); g.lineTo(tg.x + 10, tg.y); g.moveTo(tg.x, tg.y - 10); g.lineTo(tg.x, tg.y + 10); g.stroke(); g.beginPath(); g.arc(tg.x, tg.y, 7, 0, 7); g.stroke(); g.fillText(n + ' / 5', 90, 112); }
      else if (k === 'battery') { if (hold) p = Math.min(1, p + .012); g.strokeStyle = '#9fb3c8'; g.lineWidth = 2; g.strokeRect(40, 40, 92, 40); g.fillRect(132, 52, 6, 16); g.fillStyle = p >= 1 ? '#5dff9a' : '#ffb84a'; g.fillRect(43, 43, 86 * p, 34); g.fillStyle = '#fff'; g.fillText(Math.round(p * 100) + '%' + (hold ? ' ⚡' : ''), 86, 102); g.fillStyle = '#9fb3c8'; g.fillText(hold ? tr('держи…', 'hold…') : tr('зажми здесь', 'hold here'), 90, 24); }
      else if (k === 'joy') { for (let s = 0; s < 8; s++) { g.strokeStyle = sect.has(s) ? '#5dff9a' : '#3c4a5c'; g.lineWidth = 8; g.beginPath(); g.arc(90, 60, 46, -Math.PI + s * Math.PI / 4 + .05, -Math.PI + (s + 1) * Math.PI / 4 - .05); g.stroke(); } g.fillStyle = '#9fb3c8'; g.fillText(sect.size + ' / 8', 90, 64); }
      else { g.fillStyle = '#5dff9a'; g.fillRect(20, 56, 140 * p, 8); }
      requestAnimationFrame(draw);
    }; draw();
  });
};
function unlock16(id) { try { unlock(id); } catch (e) {} }
ACH.push(['cal16', 'Точная настройка', 'Fine tuning', 'Откалибруй деталь на стенде вручную', 'Calibrate a part by hand on the bench']);
