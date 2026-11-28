const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !m.text().includes('404')) errs.push('CE ' + m.text()); });
  const sh = n => p.screenshot({ path: 'shots/v_' + n + '.png' });
  await p.goto('http://localhost:8765/play.html?splash'); await p.waitForTimeout(3200); await sh('splash');
  await p.click('#splash'); await p.waitForTimeout(800); await sh('title');
  await p.evaluate(() => { S.lang = 'ru'; applyLang(); S.set.voice = false; });
  await p.click('#tPlay'); await p.waitForTimeout(500); await sh('name');
  await p.click('#wsDice'); await p.click('#wsOk'); await p.waitForTimeout(1200); await sh('game');
  await p.evaluate(() => { S.level = 6; S.sp = 2; S.money = 3000; S.lot = makeLot(); S.reviews = [{ ch: 'g3', s: 5, t: 'Лучшая мастерская!', d: 1, m: 'k33' }, { ch: 'g9', s: 3, t: 'Нормально.', d: 1, m: 'k33' }]; S.album = [{ m: 'ai14', ch: 'g3', d: 1, cu: null }, { m: 'gk', ch: 'g5', d: 1, cu: null }]; S.coll = { ai14: 5, gk: 5 }; S.owned.parrot = 1; S.owned.dog = 1; S.owned.helper = 1; S.owned.catbed = 1; S.wx = 'snow'; S.ev = 'ny'; });
  for (const t of ['tasks', 'skills', 'reviews', 'coll', 'album', 'enc', 'stats']) { await p.evaluate(t => openJournal(t), t); await p.waitForTimeout(250); await sh('j_' + t); }
  await p.evaluate(() => openAuction()); await p.waitForTimeout(250); await p.click('[data-bid="25"]'); await p.waitForTimeout(250); await sh('auction');
  await p.evaluate(() => openBank()); await p.waitForTimeout(200); await sh('bank');
  await p.evaluate(() => closeModal()); await p.evaluate(() => { S.queue.unshift(genJob()); callCustomer(0); S.today.served = 3; S.dayN = 4; }); await p.waitForTimeout(600); await sh('evening');
  await p.evaluate(() => { const ph = makePhone('lpthinkpedt480', ['fan_dust'], { owner: 'me' }); S.phones.push(ph); S.active = ph.uid; refreshPanel(); });
  await p.waitForTimeout(400); await sh('laptop');
  console.log(errs.join('\n') || 'no errors'); await b.close();
})();
