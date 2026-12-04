// ===== HACKER TERMINAL (owner-verified unlock) =====
const CODES = ['1C', '55', 'BD', 'E9', '7A', 'FF'];
let HK = null;
function openHack() {
  const ph = S.phones.find(p => p.uid === (S.counter && S.counter.phone)) || PH();
  if (!ph) return;
  if (!S.owned.laptop) { toast(tr('Нужен ноутбук разблокировки (магазин)', 'You need the unlock laptop (shop)')); return; }
  if (!canPower(ph)) { toast(tr('Сначала собери телефон, чтобы он включался', 'Assemble the phone so it powers on')); return; }
  const m = MODEL(ph.model), hard = m.tier >= 4;
  HK = { ph, m, stage: 'boot', log: [], known: {}, pinLen: hard ? 6 : 4, tries: 8 + (S.owned.laptop2 ? 3 : 0), guesses: [], cur: '' };
  UI.modal = 1; const el = $('#hack'); el.classList.add('on');
  el.innerHTML = `<div class="crt"><div class="hh"><b>SHADOW//UNLOCK 2.6</b><span>${esc(m.name)}</span><button class="ib" id="hX">${svgUI('x', 18)}</button></div>
   <div class="hb"><div class="hlog" id="hLog"></div><div class="hmain" id="hMain"></div></div>
   <div class="hf"><span>&gt;</span><input id="hIn" autocomplete="off" spellcheck="false" placeholder="${tr('help — список команд', 'help — command list')}"></div></div>`;
  $('#hX').onclick = closeHack;
  $('#hIn').onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') { cmd(e.target.value.trim()); e.target.value = ''; } else SFX.key(); };
  const lines = [
    '> usb0: device attached [' + m.name + ']',
    '> ' + tr('проверка владельца: чек и коробка… ', 'ownership check: receipt & box… ') + 'OK ✓',
    '> ' + tr('режим восстановления доступа владельца', 'owner access recovery mode'),
    '> ' + tr('шифрование: AES-256, ключ привязан к коду-паролю', 'encryption: AES-256, key bound to passcode'),
    '> ' + tr('этап 1: перехват буфера памяти', 'stage 1: memory buffer breach'),
  ];
  typeLines(lines, () => startBreach());
}
function closeHack() { $('#hack').classList.remove('on'); $('#hack').innerHTML = ''; UI.modal = 0; HK = null; refreshPanel(); }
function hlog(s, cls) { const l = $('#hLog'); if (!l) return; const d = document.createElement('div'); d.textContent = s; if (cls) d.className = cls; l.appendChild(d); l.scrollTop = 1e6; }
function typeLines(lines, done, i = 0) {
  if (!HK) return; if (i >= lines.length) { done && done(); return; }
  const s = lines[i]; let k = 0; const l = $('#hLog'); const d = document.createElement('div'); l.appendChild(d);
  const step = () => { if (!HK) return; d.textContent = s.slice(0, k += 2); SFX.key(); l.scrollTop = 1e6; if (k < s.length) setTimeout(step, 14); else setTimeout(() => typeLines(lines, done, i + 1), 160); };
  step();
}
// ---- stage 1: breach grid ----
function startBreach() {
  const n = HK.m.tier >= 4 ? 6 : 5, buf = n + 2;
  const grid = []; for (let i = 0; i < n * n; i++) grid.push(CODES[Math.floor(R() * CODES.length)]);
  // build a valid path to guarantee solvability
  let row = 0, col = -1, axis = 'row', used = new Set(), path = [];
  for (let s = 0; s < buf; s++) {
    let opts = []; for (let k = 0; k < n; k++) { const idx = axis === 'row' ? row * n + k : k * n + col; if (!used.has(idx)) opts.push(idx); }
    if (!opts.length) break; const idx = opts[Math.floor(R() * opts.length)]; used.add(idx); path.push(grid[idx]);
    if (axis === 'row') { col = idx % n; axis = 'col'; } else { row = Math.floor(idx / n); axis = 'row'; }
  }
  const t1 = path.slice(1, 3), t2 = path.slice(3, 3 + (n >= 6 ? 3 : 2));
  HK.br = { n, grid, used: new Set(), buf: [], max: buf, axis: 'row', line: 0, targets: [t1, t2], solved: [false, false] };
  renderBreach();
}
function renderBreach() {
  const b = HK.br, n = b.n;
  $('#hMain').innerHTML = `<div class="bh">${tr('Выбирай коды: ряд → столбец → ряд… Собери последовательности.', 'Pick codes: row → column → row… Build the sequences.')}</div>
  <div class="bwrap"><div class="bgrid" style="grid-template-columns:repeat(${n},1fr)">${b.grid.map((c, i) => { const r = Math.floor(i / n), cc = i % n; const act = !b.used.has(i) && (b.axis === 'row' ? r === b.line : cc === b.line); return `<button class="bc ${b.used.has(i) ? 'used' : ''} ${act ? 'act' : ''}" data-i="${i}" ${act ? '' : 'disabled'}>${b.used.has(i) ? '[ ]' : c}</button>`; }).join('')}</div>
  <div class="bside"><div class="bt">${tr('Буфер', 'Buffer')}</div><div class="bbuf">${Array.from({ length: b.max }, (_, i) => `<i>${b.buf[i] || ''}</i>`).join('')}</div>
  <div class="bt">${tr('Последовательности', 'Sequences')}</div>${b.targets.map((t, i) => `<div class="bseq ${b.solved[i] ? 'ok' : ''}">${t.join(' ')} <small>${b.solved[i] ? tr('ЗАГРУЖЕНО: цифра кода', 'LOADED: passcode digit') : tr('→ раскроет цифру кода', '→ reveals a digit')}</small></div>`).join('')}
  <button class="btn sm" id="bSkip">${tr('Пропустить к подбору', 'Skip to cracking')}</button></div></div>`;
  document.querySelectorAll('.bc.act').forEach(e => e.onclick = () => breachPick(+e.dataset.i));
  $('#bSkip').onclick = () => startPin();
}
function breachPick(i) {
  const b = HK.br; b.used.add(i); b.buf.push(b.grid[i]); SFX.key();
  if (b.axis === 'row') { b.axis = 'col'; b.line = i % b.n; } else { b.axis = 'row'; b.line = Math.floor(i / b.n); }
  const s = b.buf.join(',');
  b.targets.forEach((t, k) => { if (!b.solved[k] && s.includes(t.join(','))) { b.solved[k] = true; SFX.ding(); hlog('> ' + tr('последовательность ', 'sequence ') + t.join(' ') + ' OK', 'ok'); } });
  const done = b.solved.every(x => x) || b.buf.length >= b.max;
  renderBreach();
  if (done) { const n = b.solved.filter(x => x).length; hlog('> ' + tr('извлечено цифр кода: ', 'passcode digits extracted: ') + n, n ? 'ok' : 'bad'); setTimeout(() => startPin(n), 700); }
}
// ---- stage 2: passcode cracking (mastermind) ----
function startPin(reveal = 0) {
  if (!HK) return;
  const L0 = HK.pinLen; let pin = ''; const pool = '0123456789'.split('');
  for (let i = 0; i < L0; i++) pin += pool.splice(Math.floor(R() * pool.length), 1)[0];
  HK.pin = pin; HK.guesses = []; HK.cur = ''; HK.known = {};
  const pos = [...Array(L0).keys()].sort(() => R() - .5).slice(0, reveal + (S.owned.laptop2 ? 1 : 0));
  for (const p of pos) HK.known[p] = pin[p];
  hlog('> ' + tr('этап 2: подбор кода-пароля, цифры не повторяются', 'stage 2: passcode cracking, digits are unique'));
  renderPin();
}
function renderPin() {
  const L0 = HK.pinLen;
  $('#hMain').innerHTML = `<div class="bh">${tr('Зелёный — цифра на месте, жёлтый — есть, но не там. Попыток: ', 'Green — right place, yellow — wrong place. Tries left: ')}<b>${HK.tries - HK.guesses.length}</b></div>
  <div class="pins">${HK.guesses.map(g => `<div class="prow">${g.split('').map((d, i) => `<i class="${HK.pin[i] === d ? 'g' : HK.pin.includes(d) ? 'y' : ''}">${d}</i>`).join('')}</div>`).join('')}
   <div class="prow cur">${Array.from({ length: L0 }, (_, i) => `<i class="${HK.known[i] !== undefined ? 'k' : ''}">${HK.cur[i] || (HK.known[i] !== undefined ? HK.known[i] : '')}</i>`).join('')}</div></div>
  <div class="kp">${'1234567890'.split('').map(d => `<button data-d="${d}">${d}</button>`).join('')}<button data-d="del">⌫</button><button data-d="ok" class="okk">ENTER</button></div>`;
  document.querySelectorAll('.kp button').forEach(b => b.onclick = () => pinKey(b.dataset.d));
}
function pinKey(d) {
  const L0 = HK.pinLen; SFX.key();
  if (d === 'del') HK.cur = HK.cur.slice(0, -1);
  else if (d === 'ok') {
    if (HK.cur.length < L0) { SFX.err(); return; }
    if (new Set(HK.cur).size < L0) { hlog('> ' + tr('цифры не должны повторяться', 'digits must be unique'), 'bad'); SFX.err(); return; }
    HK.guesses.push(HK.cur);
    if (HK.cur === HK.pin) { hackWin(); return; }
    HK.cur = '';
    if (HK.guesses.length >= HK.tries) { hlog('> ' + tr('устройство перезагружено, код сменился. Ещё раз.', 'device rebooted, passcode rotated. Again.'), 'bad'); SFX.err(); setTimeout(() => startPin(Object.keys(HK.known).length), 900); return; }
  } else if (HK.cur.length < L0) HK.cur += d;
  renderPin();
}
function hackWin() {
  SFX.level(); const ph = HK.ph; ph.locked = false; S.stats.hacks++; unlock('hack'); if (S.stats.hacks >= 5) unlock('hack5'); save();
  $('#hMain').innerHTML = `<div class="win"><div class="big">ACCESS RESTORED</div><p>${tr('Код-пароль сброшен. Данные владельца на месте. Отдай телефон и попроси поставить новый пароль.', 'Passcode reset. Owner data intact. Return the phone and ask them to set a new passcode.')}</p><button class="btn pri" id="hDone">${tr('Отключить кабель', 'Unplug the cable')}</button></div>`;
  hlog('> unlock OK', 'ok'); $('#hDone').onclick = closeHack;
}
function cmd(c) {
  hlog('$ ' + c);
  const lc = c.toLowerCase();
  if (lc === 'help') hlog(tr('команды: help, status, clear, cat, coffee, whoami… и ещё кое-что', 'commands: help, status, clear, cat, coffee, whoami… and something else'));
  else if (lc === 'status') hlog(HK.m.name + (HK.ph.locked ? ' — locked' : ' — unlocked'));
  else if (lc === 'clear') $('#hLog').innerHTML = '';
  else if (lc === 'whoami') hlog(tr('мастер мастерской PhoneLogy', 'the PhoneLogy workshop master'));
  else if (lc === 'cat') hlog(' /\\_/\\\n( o.o )  meow\n > ^ <');
  else if (lc === 'coffee') hlog('404 coffee not found');
  else if (lc === 'sudo') hlog(tr('хорошая попытка', 'nice try'));
  else if (lc === 'miron' || lc === 'miron1126') hlog('Miron1126PhoneLogy — ' + tr('привет создателю мастерской!', 'hello to the workshop creator!'), 'ok');
  else if (lc === 'matrix' || lc === 'neo') { unlock('matrix'); matrixRain(); }
  else hlog(tr('неизвестная команда', 'unknown command'), 'bad');
}
function matrixRain() {
  const c = document.createElement('canvas'); c.className = 'mrain'; c.width = 1400; c.height = 800; $('#hack .crt').appendChild(c); const g = c.getContext('2d');
  const cols = Array(70).fill(0); let n = 0;
  const step = () => { g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, 0, 1400, 800); g.fillStyle = '#4dff88'; g.font = '16px monospace'; cols.forEach((y, i) => { g.fillText(String.fromCharCode(0x30a0 + Math.random() * 96), i * 20, y); cols[i] = y > 800 + Math.random() * 1e4 ? 0 : y + 20; }); if (++n < 200 && HK) requestAnimationFrame(step); else c.remove(); };
  step(); hlog(tr('Проснись… кот уже проснулся.', 'Wake up… the cat already did.'), 'ok');
}
