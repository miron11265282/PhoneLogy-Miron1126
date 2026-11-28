const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.started = true; S.tut = 1; newDay(); const ph = makePhone('s23', ['corrosion'], { owner: 'me' }); S.phones.push(ph); S.active = ph.uid; });
  await p.click('#tPlay'); await p.waitForTimeout(600);
  const n = await p.evaluate(() => new Promise(r => { let c = 0; const t0 = performance.now(); const f = () => { c++; if (performance.now() - t0 < 2000) requestAnimationFrame(f); else r(c / 2); }; requestAnimationFrame(f); }));
  console.log('fps', n); await b.close();
})();
