// v13.6 sound and atmosphere
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, serviceWorkers: 'block' })).newPage();
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.level = 8; S.day = 5; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; });
  await p.click('#tPlay'); await p.waitForTimeout(600); await p.evaluate(() => { closeModal(); Audio0.unlock(); });
  for (const k of ['birds', 'sea', 'night', 'train', 'wind', 'clock', 'auto', 'rain', 'off']) { await p.evaluate(k => { S.set.amb12 = k; amb12(k); }, k); await p.waitForTimeout(700); }
  console.log('amb ok', await p.evaluate(() => AMB12.k));
  console.log('sfx', await p.evaluate(() => ['door', 'printer', 'coins', 'paper', 'morning', 'thunder', 'whoosh', 'close13', 'hover', 'night'].every(k => { SFX[k](); return true; })));
  await p.evaluate(() => openAtmo13()); await p.waitForTimeout(300); await p.click('[data-am13=birds]'); await p.waitForTimeout(300); await p.click('[data-at13=hov13]'); await p.waitForTimeout(200);
  console.log('settings', await p.evaluate(() => [S.set.amb12, S.set.hov13].join(' '))); await p.screenshot({ path: 'shots/v136_settings.png' });
  await p.evaluate(() => { closeModal(); S.wx = 'snow'; }); await p.waitForTimeout(1500); await p.screenshot({ path: 'shots/v136_snow.png' });
  await p.evaluate(() => { S.wx = 'sun'; S.queue = []; S.counter = null; }); await p.waitForTimeout(2000); console.log('evening', await p.evaluate(() => [atmKind13(), !!document.getElementById('glow13')].join(' '))); await p.screenshot({ path: 'shots/v136_evening.png' });
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close();
})();
