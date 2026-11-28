const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('CE ' + m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(1500);
  await p.screenshot({ path: 'shots/01title.png' });
  await p.click('#tPlay'); await p.waitForTimeout(1500);
  await p.screenshot({ path: 'shots/02game.png' });
  await p.click('#btnAccept'); await p.waitForTimeout(800);
  await p.screenshot({ path: 'shots/03accepted.png' });
  console.log(errs.join('\n') || 'no errors');
  await b.close();
})();
