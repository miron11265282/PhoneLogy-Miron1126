// v12.5 small comforts
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.set.greet12 = false; S.lang = 'ru'; applyLang(); S.level = 6; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => { closeModal(); newDay(); });
  const m = await p.evaluate(() => MODEL(S.queue[0].model)); const before = await p.evaluate(() => partPrice('battery', MODEL(S.queue[0].model)));
  await p.evaluate(() => { EV12[3][3](); EV12[5][3](); EV12[2][3](); EV12[0][3](); }); const after = await p.evaluate(() => partPrice('battery', MODEL(S.queue[0].model)));
  console.log('disc', before, after, 'rainbow', await p.evaluate(() => season12().includes('🌈')), 'gift', await p.evaluate(() => W12().gifts[0].g));
  await p.waitForTimeout(1700); console.log('tips', await p.evaluate(() => { document.getElementById('bShop').click(); return JSON.stringify(S.set.tips12); }));
  await p.evaluate(() => closeModal()); await p.waitForTimeout(1700); console.log('queue tip', await p.evaluate(() => (document.querySelector('.queue .qi') || {}).title), 'money tip', await p.evaluate(() => document.getElementById('money').title));
  await p.evaluate(() => closeModal()); await p.keyboard.press('Control+s'); await p.waitForTimeout(200); console.log('save toast', await p.evaluate(() => document.getElementById('toast').textContent));
  await p.click('#toast', { force: true }); console.log('toast hidden', await p.evaluate(() => !document.getElementById('toast').classList.contains('on')));
  await p.evaluate(() => openSettings()); console.log('rows', await p.evaluate(() => document.querySelectorAll('[data-e12]').length));
  console.log(errs.length ? errs.join('\n') : 'no errors'); await b.close(); })();
