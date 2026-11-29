// v13.5 quests and collections
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, serviceWorkers: 'block' })).newPage();
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.level = 8; S.day = 5; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; });
  await p.click('#tPlay'); await p.waitForTimeout(600); await p.evaluate(() => closeModal());
  const r = await p.evaluate(async () => { const m0 = S.money; for (let i = 0; i < 40; i++) { const j = genJob(); const ph = makePhone(j.model, [], { owner: j.ch, grime: 0 }); S.phones.push(ph); j.phone = ph.uid; const res = { stars: i % 3 ? 5 : 4, pay: j.price, tip: 5, refund: 0, scrap: 0, notes: [] }; onJobReturn(j, ph, res); S.earned += j.price; await new Promise(r => setTimeout(r, 60)); } qCheck13(); return [S.q13.step, S.q13.cnt.rep, S.q13.cnt.five, Object.keys(S.q13.col.brand).length, Object.keys(S.q13.col.type).length, Object.keys(S.q13.col.fault).length, Object.keys(S.q13.col.cust).length, S.money - m0]; });
  console.log('step/rep/five/brands/types/faults/cust/money', JSON.stringify(r));
  await p.evaluate(() => openQuests13()); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/v135_path.png' });
  await p.click('[data-q13=fault]'); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/v135_faults.png' });
  await p.evaluate(() => { closeModal(); openMenu86(); }); await p.waitForTimeout(300); console.log('menu has quests', await p.evaluate(() => !!document.querySelector('[data-mn=bQuests13]')));
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close();
})();
