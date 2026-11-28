const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600); await p.evaluate(() => { S.name = S.name || 'Тест'; });
  await p.evaluate(() => { S.lang = 'ru'; S.started = true; S.tut = 1; S.tutI = 99; S.set.voice = false; S.level = 4; newDay(); });
  await p.click('#tPlay'); await p.waitForTimeout(300);
  await p.evaluate(() => { const ch = CHARS.find(c => c.trait === 'haggler'); const j = genJob(ch.id); S.queue.unshift(j); callCustomer(0); });
  await p.waitForTimeout(400); await p.screenshot({ path: 'shots/s1.png' });
  await p.click('#bFirm').catch(() => {}); await p.waitForTimeout(1600);
  await p.evaluate(() => { const ch = CHARS.find(c => c.trait === 'funny'); const j = genJob(ch.id); S.counter = null; S.queue.unshift(j); callCustomer(0); });
  await p.waitForTimeout(300); await p.click('#bChat'); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/s2.png' });
  // portrait grid
  const data = await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 760 * 4; c.height = 500 * 3; const g = c.getContext('2d'); const gens = CHARS.filter(x => x.gen); for (let i = 0; i < 12; i++) { const o = document.createElement('canvas'); o.width = 760; o.height = 500; drawPortrait(o.getContext('2d'), gens[i * 17], i % 3 ? 'happy' : 'sad', false, 1000); g.drawImage(o, (i % 4) * 760, Math.floor(i / 4) * 500); } return c.toDataURL('image/jpeg', .7); });
  require('fs').writeFileSync('shots/faces.jpg', Buffer.from(data.split(',')[1], 'base64'));
  console.log(errs.join('\n') || 'no errors'); await b.close();
})();
