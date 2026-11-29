// v12.2 the good workday
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404|mp3|media/i.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Мирон'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.set.greet12 = false; S.lang = 'ru'; applyLang(); S.level = 6; S.money = 900; });
  await p.click('#tPlay'); await p.waitForTimeout(1000); await p.evaluate(() => { closeModal(); S.day = 6; newDay(); S.cust = S.cust || {}; S.cust[S.queue[1].ch] = { v: 4, stars: 18 }; refreshPanel(); });
  await p.waitForTimeout(400); console.log('queue', await p.evaluate(() => document.querySelectorAll('.em12').length + ' dif ' + document.querySelectorAll('.dif12').length + ' sort ' + !!document.getElementById('qs12')));
  await p.click('#qs12'); await p.screenshot({ path: 'shots/v122_queue.png' });
  await p.evaluate(() => { callCustomer(0); }); await p.waitForTimeout(300); console.log('visits', await p.evaluate(() => (document.querySelector('.vis12') || {}).textContent));
  await p.evaluate(() => { acceptJob(); closeModal(); });
  await p.waitForTimeout(6500);
  console.log('ret', await p.evaluate(() => { const j = genJob(); j.t12 = Date.now() - 95000; for (let i = 0; i < 10; i++) { j.ch = Object.keys(S.cust)[0] || j.ch; onJobReturn(j, PH(), { stars: 5, pay: 40, tip: 8, notes: [] }); } const W = W12(); return 'n ' + W.n + ' hs ' + W.hs + ' st ' + W.st.length + ' best ' + JSON.stringify(W.best) + ' days ' + JSON.stringify(W.days); }));
  await p.waitForTimeout(300); console.log('rcp', await p.evaluate(() => !!document.getElementById('rcp12'))); await p.screenshot({ path: 'shots/v122_receipt.png' });
  await p.evaluate(() => openStats12()); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/v122_stats.png' });
  await p.evaluate(() => stickers12()); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/v122_stk.png' });
  await p.evaluate(() => { closeModal(); S.day = 14; newDay(); S.day = 15; newDay(); }); await p.waitForTimeout(2000); console.log('week', await p.evaluate(() => (document.querySelector('#modal .mbox h2') || {}).textContent));
  await p.evaluate(() => { closeModal(); openSettings(); }); console.log('set', await p.evaluate(() => !!document.getElementById('w12l')));
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close(); })();
