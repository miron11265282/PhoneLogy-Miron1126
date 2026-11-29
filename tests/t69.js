// v13.3 neighbour stories
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, serviceWorkers: 'block' })).newPage();
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => /THROW|NOADV/.test(m.text()) && console.log(m.text()));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.level = 8; S.day = 5; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; });
  await p.click('#tPlay'); await p.waitForTimeout(600); await p.evaluate(() => { closeModal(); S.queue = []; S.day++; newDay(); closeModal(); });
  await p.waitForTimeout(1500);
  console.log('story job', await p.evaluate(() => { const j = S.queue.find(j => j.st13); return j ? [j.ch, MODEL(j.model).type, j.faults.join('+'), j.price].join(' ') : 'none'; }));
  console.log('random never picks story people', await p.evaluate(() => { let bad = 0; for (let i = 0; i < 300; i++) if (isTale13(genJob().ch)) bad++; return bad; }));
  // play all 18 episodes
  const out = await p.evaluate(async () => { let n = 0; for (let k = 0; k < 20; k++) { S.queue = S.queue.filter(j => !j.st13); S.tl13.next = 0; S.day++; newDay(); closeModal(); const j = S.queue.find(j => j.st13); if (!j) break; onCustomerArrive(j); const ph = makePhone(j.model, [], { owner: j.ch, grime: 0 }); S.phones.push(ph); j.phone = ph.uid; const e0 = JSON.stringify(S.tl13.ep); try { onJobReturn(j, ph, { stars: 4, pay: j.price, tip: 5, refund: 0, scrap: 0, notes: [] }); } catch (e) { console.log('THROW', j.ch, j.model, e.message); } if (e0 === JSON.stringify(S.tl13.ep)) console.log('NOADV', j.ch, j.model); n++; } return n + ' ' + JSON.stringify(S.tl13.ep) + ' ach ' + !!S.ach.tale13; });
  console.log('episodes', out);
  await p.waitForTimeout(1800); console.log('modal', await p.evaluate(() => (document.querySelector('.modal h2') || {}).textContent)); await p.screenshot({ path: 'shots/v133_modal.png' });
  await p.evaluate(() => { PEND13.length = 0; closeModal(); }); await p.waitForTimeout(300);
  await p.evaluate(() => { const j = genJob('zina13'); S.queue.unshift(Object.assign(j, { st13: { ti: 0, ep: 1 } })); refreshPanel(); });
  await p.evaluate(() => openTales13()); await p.waitForTimeout(400); await p.screenshot({ path: 'shots/v133_book.png' });
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close();
})();
