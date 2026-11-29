// v13.2 city and workshop
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, serviceWorkers: 'block' })).newPage();
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.level = 6; S.money = 5000; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; });
  await p.click('#tPlay'); await p.waitForTimeout(600); await p.evaluate(() => { closeModal(); S.day++; newDay(); closeModal(); });
  await p.waitForTimeout(300);
  console.log('deal/board', await p.evaluate(() => JSON.stringify([S.t132.deal.kind, S.t132.board.length])));
  const spots = await p.evaluate(() => SPOTS.map(s => s.id));
  for (const s of spots) { await p.evaluate(s => openCity(s), s); await p.waitForTimeout(120); const btn = await p.$('#cityP .btn.pri:not([disabled])'); if (btn) { await btn.click(); await p.waitForTimeout(150); } }
  console.log('seen all', await p.evaluate(() => SPOTS.every(s => S.t132.seen[s.id]) + ' ach ' + (S.ach || {}).city13 + ' sp ' + S.sp + ' queue mail ' + S.queue.some(j => j.mail)));
  await p.evaluate(() => openCity('board')); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/v132_city.png' });
  await p.evaluate(() => openCity('tower')); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/v132_tower.png' });
  // discount works
  console.log('discount', await p.evaluate(() => { const k = S.t132.deal.kind, m = MODELS[0]; const a = partPrice(k, m); S.t132.deal.day = -1; const b2 = partPrice(k, m); S.t132.deal.day = S.day; return a + '<' + b2; }));
  // workshop cosiness tab
  await p.evaluate(() => { const W = WS(); W.inv.rug = 1; W.furn.push({ id: 'rug', x: 1, y: 1 }, { id: 'piano', x: 2, y: 1 }, { id: 'fridge', x: 3, y: 1 }); openWorkshop('cosy'); }); await p.waitForTimeout(300);
  await p.click('[data-rn="0"]'); await p.waitForTimeout(200);
  console.log('cosy', await p.evaluate(() => cosy13() + ' reno ' + S.t132.reno));
  await p.screenshot({ path: 'shots/v132_cosy.png' });
  await p.evaluate(() => openWorkshop('room')); await p.waitForTimeout(200);
  // job return effects
  console.log('return', await p.evaluate(() => { closeModal(); const j = genJob(); j.dist = 0; j.mail = 1; S.queue.push(j); const ph = makePhone(j.model, [], { owner: j.ch, grime: 0 }); S.phones.push(ph); j.phone = ph.uid; const res = { stars: 5, pay: j.price, tip: 10, refund: 0, scrap: 0, notes: [] }; onJobReturn(j, ph, res); return JSON.stringify([S.t132.rep[0], res.extra, res.tip, S.t132.board.map(q => q.got)]); }));
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close();
})();
