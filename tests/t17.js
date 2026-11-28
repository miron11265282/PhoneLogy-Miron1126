const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 0; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.level = 4; S.dayN = 10; });
  await p.click('#tPlay'); await p.waitForTimeout(300);
  const out = await p.evaluate(() => {
    const r = [];
    // story: force through genJob randomness
    let j = null; for (let i = 0; i < 200 && !(j && j.story); i++) { S.storyDay = 0; j = genJob(); }
    r.push('story ' + (j && j.story) + ' ' + (j && j.model));
    S.queue = [j]; callCustomer(0); r.push('greet ' + document.querySelector('#bubble').textContent.slice(0, 60));
    acceptJob(); const ph = PH(); for (const u in ph.items) { ph.items[u].faults = []; ph.items[u].dirt = []; }
    returnJob(); r.push('ret ' + JSON.stringify(S.story));
    S.counter = null;
    // star
    let s = null; for (let i = 0; i < 500 && !(s && CHAR(s.ch).star); i++) s = genJob(); r.push('star ' + (s && CHAR(s.ch).ru));
    // complaint
    S.complaints = [{ ch: 'g5', model: 's9', faults: ['spk_dead'] }]; let c = null; for (let i = 0; i < 50 && !(c && c.warranty); i++) c = genJob(); r.push('warranty ' + (c && c.warranty) + ' price ' + (c && c.price));
    S.queue = [c]; callCustomer(0); r.push('wgreet ' + document.querySelector('#bubble').textContent.slice(0, 50));
    return r;
  });
  console.log(out.join('\n'));
  await p.waitForTimeout(400); await p.screenshot({ path: 'shots/warranty.png' });
  // stars faces
  await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 760 * 5; c.height = 500 * 2; const g = c.getContext('2d'); STARS.forEach((ch, i) => { const o = document.createElement('canvas'); o.width = 760; o.height = 500; drawPortrait(o.getContext('2d'), ch, 'happy', false, 1000 + i * 300); g.drawImage(o, (i % 5) * 760, Math.floor(i / 5) * 500); }); window._st = c.toDataURL('image/jpeg', .8); });
  const d = await p.evaluate(() => window._st); require('fs').writeFileSync('shots/stars.jpg', Buffer.from(d.split(',')[1], 'base64'));
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
