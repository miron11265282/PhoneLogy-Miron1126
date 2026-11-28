const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.money = 3000; S.level = 3; });
  await p.click('#tPlay'); await p.waitForTimeout(300);
  const r = await p.evaluate(() => { const out = []; for (let d = 0; d < 8; d++) { S.day++; S.earned += 500; newDay(); out.push(S.queue.length + ':' + (S.city.fx || '-') + ':' + S.city.calls.length); } return out.join(' ') + ' tax ' + S.city.lastTax + ' money ' + S.money; });
  console.log(r);
  await p.waitForTimeout(1000); await p.click('#bCity'); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/city.png' });
  for (const s of ['calls', 'junk', 'rivals', 'ads', 'tv', 'tax']) { await p.evaluate(s => openCity(s), s); await p.waitForTimeout(100);
    if (s === 'calls') { const q0 = await p.evaluate(() => S.queue.length); const bt = await p.$('[data-hc="0"]'); if (bt) await bt.click(); console.log('call', q0, await p.evaluate(() => S.queue.length + ' ' + !!S.queue[0].house)); }
    if (s === 'junk') { await p.click('[data-pl="2"]'); console.log('junk', await p.evaluate(() => document.getElementById('jkT').textContent)); }
    if (s === 'ads') { await p.click('[data-ad="fly"]'); console.log('ads', await p.evaluate(() => JSON.stringify(S.city.ads))); }
    await p.screenshot({ path: 'shots/city_' + s + '.png' }); }
  await p.evaluate(() => closeModal());
  // serve house call
  await p.evaluate(() => { callCustomer(0); }); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/house_ticket.png' });
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
