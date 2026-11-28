const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600); await p.evaluate(() => { S.name = 'T'; S.set.voice = false; });
  await p.click('#tPlay'); await p.waitForTimeout(500);
  const fps = async () => p.evaluate(() => new Promise(r => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 1500) requestAnimationFrame(f); else r(n / 1.5); }; requestAnimationFrame(f); }));
  console.log('fps title->game', await fps());
  const prof = await p.evaluate(() => { const T = {}; const wrap = n => { const o = window[n]; window[n] = function (...a) { const t = performance.now(); const r = o.apply(this, a); T[n] = (T[n] || 0) + performance.now() - t; return r; }; }; ['drawPortrait', 'drawPhone', 'drawOrganizer', 'drawTray', 'drawDecor', 'drawLamp', 'drawLights', 'buildDesk', 'drawFX'].forEach(wrap); return new Promise(r => setTimeout(() => r(T), 1500)); });
  console.log(JSON.stringify(prof));
  await b.close();
})();
