const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); }); await p.click('#tPlay'); await p.waitForTimeout(1200);
  console.log('models', await p.evaluate(() => MODELS.length));
  await p.evaluate(() => { closeModal(); showCredits(); }); await p.waitForTimeout(6000); await p.screenshot({ path: 'shots/v85_credits.png' });
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
