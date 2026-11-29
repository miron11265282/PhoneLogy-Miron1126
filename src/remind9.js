// ===== v9.4c after-repair reminders: a checklist before handing the phone back, and the master nudges about calibration =====
function afterChecks9(ph, c) { const out = [];
  if (!ph) return out; const cal = Object.keys(ph.cal || {});
  if (cal.length) out.push({ ic: 'bench', t: tr('Откалибруй на стенде: ', 'Calibrate on the bench: ') + cal.map(k => CAL_K[k]).join(', '), fix: () => openBench('cal') });
  if (typeof needGlue === 'function') { const g = needGlue(ph); if (g && g.length) out.push({ ic: 'cf', t: tr('Не приклеено: ', 'Not glued: ') + g.map(x => L(KINDS[x.kind])).join(', ') }); }
  if (!ph.tested9) out.push({ ic: 'bulb', t: tr('Включи телефон (T) и проверь, что всё работает', 'Power it on (T) and check it works'), fix: () => { if (S.active !== ph.uid) S.active = ph.uid; powerTest(); } });
  if (c && c.req && c.req.clean && 1 - grimeLeft(ph) < .85) out.push({ ic: 'look', t: tr('Клиент просил почистить корпус: возьми кисть (6) или изопропил (7)', 'They asked for a clean: use the brush (6) or alcohol (7)') });
  if (c && c.req && c.req.color !== undefined && !(ph.custom && ph.custom.wrap === WRAPS[c.req.color][0])) out.push({ ic: 'look', t: tr('Клиент просил плёнку другого цвета', 'They asked for a different wrap colour') });
  if (ph.tray && ph.tray.some(u => ph.items[u] && ph.items[u].isNew)) out.push({ ic: 'shop', t: tr('В лотке осталась новая деталь. Она точно не нужна?', 'A new part is still in the tray. Sure it is not needed?') });
  return out; }
// remember that the phone was switched on after the last change
const _powerTest9 = powerTest; powerTest = function () { const ph = PH(), was = ph && ph.powered; _powerTest9.apply(this, arguments); const p = PH(); if (p && !was && p.powered) { p.tested9 = 1;
  const cal = Object.keys(p.cal || {}); if (cal.length && typeof masterSay9 === 'function' && S.set.remind9 !== false) setTimeout(() => masterSay9('happy', 'Работает! Теперь откалибруй на стенде (B): ' + cal.map(k => CALN[k][0]).join(', ') + '.', 'It works! Now calibrate on the bench (B): ' + cal.map(k => CALN[k][1]).join(', ') + '.'), 900); } };
const _installItem9r = installItem; installItem = function (ph) { _installItem9r.apply(this, arguments); if (ph) ph.tested9 = 0; };
// checklist before handing it back
const _returnJob9 = returnJob; returnJob = function () { const c = S.counter, ph = c && S.phones.find(p => p.uid === c.phone);
  if (!ph || UI.skip9 || S.set.remind9 === false || assemblyIssues(ph).length) { UI.skip9 = 0; return _returnJob9.apply(this, arguments); }
  const list = afterChecks9(ph, c); if (!list.length) return _returnJob9.apply(this, arguments);
  modal(`<h2>${icon9('help', 30)} ${tr('Перед выдачей проверь', 'Before you hand it back')}</h2><div class="rm9">${list.map((x, i) => `<div class="rm9r">${icon9(x.ic, 26)}<span>${esc(x.t)}</span>${x.fix ? `<button class="btn sm pri" data-rm9="${i}">${tr('Сделать', 'Do it')}</button>` : ''}</div>`).join('')}</div>
    <div class="row3"><button class="btn" id="rm9Back">${tr('Вернуться к ремонту', 'Back to the repair')}</button><button class="btn" id="rm9Go">${tr('Всё равно отдать', 'Hand it back anyway')}</button></div><p class="dim">${tr('Напоминания можно выключить: Меню → Стол и ощущения.', 'Turn reminders off in Menu → Desk & feel.')}</p>`, () => {
    $('#rm9Back').onclick = closeModal; $('#rm9Go').onclick = () => { closeModal(); UI.skip9 = 1; returnJob(); };
    document.querySelectorAll('[data-rm9]').forEach(b => b.onclick = () => { closeModal(); list[+b.dataset.rm9].fix(); }); }); };
document.head.insertAdjacentHTML('beforeend', '<style>.rm9{display:grid;gap:8px;margin:10px 0 16px}.rm9r{display:flex;align-items:center;gap:12px;background:#fff;border-radius:14px;padding:10px 14px;box-shadow:0 2px 0 #e6dac4;font-weight:700}.rm9r span{flex:1}</style>');
