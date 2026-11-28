const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, serviceWorkers: 'block' })).newPage();
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !m.text().includes('Failed to load')) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.level = 6; });
  await p.click('#tPlay'); await p.waitForTimeout(400);
  const ids = await p.evaluate(() => MODELS.filter(m => GSPEC[m.type]).filter((m, i) => i % 3 === 0).map(m => m.id));
  for (const id of ids) for (const [side, open] of [['front', 0], ['back', 1]]) {
    await p.evaluate(([id, side, open]) => { S.phones = []; const ph = makePhone(id, faultsFor(MODEL(id)).slice(0, 2), { owner: 'me', grime: 0 }); ph.side = side; S.phones.push(ph); S.active = ph.uid; if (open) { const sl = ph.slots.cover; sl.screws = sl.screws.map(() => 0); ph.tray.push(sl.item); sl.item = null; } if (side === 'front') { powerTest(); } }, [id, side, open]);
    await p.waitForTimeout(250); await p.screenshot({ path: `shots/gd_${id}_${side}.png`, clip: { x: 110, y: 64, width: 840, height: 822 } });
  }
  console.log(ids.join(' ')); console.log(errs.length ? errs.slice(0, 5) : 'no errors'); await b.close();
})();
