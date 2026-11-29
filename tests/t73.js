// v13.7 convenience
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, serviceWorkers: 'block' })).newPage();
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.level = 8; S.day = 5; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; });
  await p.click('#tPlay'); await p.waitForTimeout(600); await p.evaluate(() => { closeModal(); S.phones = []; S.active = null; S.counter = null; S.queue = [genJob(), genJob(), genJob(), genJob()]; refreshPanel(); });
  await p.waitForTimeout(1000);
  console.log('filters', await p.evaluate(() => document.querySelectorAll('.qf13 button').length), 'title', await p.evaluate(() => document.title));
  const q3 = await p.$$('.queue .qi'); const name3 = await p.evaluate(() => S.queue[2].ch); await q3[2].click({ button: 'right' }); await p.waitForTimeout(300);
  console.log('pinned', await p.evaluate(n => S.queue[0].ch === n, name3));
  await p.mouse.move(500, 450); await p.mouse.down({ button: 'middle' }); await p.mouse.up({ button: 'middle' }); await p.waitForTimeout(300);
  console.log('wheel', await p.evaluate(() => document.querySelectorAll('#wh13 button').length)); await p.screenshot({ path: 'shots/v137_wheel.png' });
  await p.click('#wh13 [data-w13="6"]'); await p.waitForTimeout(300);
  await p.click('#bCall'); await p.waitForTimeout(1500); console.log('estimate', await p.evaluate(() => (document.querySelector('.est13') || {}).textContent)); await p.screenshot({ path: 'shots/v137_ticket.png' });
  await p.evaluate(() => openEase13()); await p.waitForTimeout(300); await p.click('[data-pr13=min]'); await p.waitForTimeout(300); console.log('focus', await p.evaluate(() => document.body.classList.contains('focus13')));
  await p.click('[data-op13=big13]'); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/v137_ease.png' });
  await p.evaluate(() => { closeModal(); openSettings(); }); await p.waitForTimeout(300); await p.fill('#ss13', 'звук'); await p.waitForTimeout(300);
  console.log('search rows', await p.evaluate(() => [...document.querySelectorAll('.set13 section > *')].filter(r => r.offsetParent && r.tagName !== 'H3').length)); await p.screenshot({ path: 'shots/v137_search.png' });
  await p.evaluate(() => { closeModal(); S.set.tdur13 = 2200; toast('💰 test'); }); await p.waitForTimeout(2900); console.log('short toast gone', await p.evaluate(() => !document.querySelector('#ts13 .t:not(.out)')));
  await p.evaluate(() => { S.set.big13 = false; S.set.focus13 = false; });
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close();
})();
