const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); });
  await p.click('#tPlay'); await p.waitForTimeout(500);
  for (const [m, side, open] of [['s9', 'back', 0], ['s9', 'back', 1], ['a15', 'front', 0], ['n63', 'back', 1]]) {
    await p.evaluate(([m, side, open]) => { S.phones = []; const ph = makePhone(m, ['screen_crack'], { owner: 'me', grime: 2 }); ph.side = side; S.phones.push(ph); S.active = ph.uid; if (open) { for (const c of T_(ph).comps.filter(c => c.side === side).sort((a, b) => b.z - a.z).slice(0, 1)) { const sl = ph.slots[c.id]; sl.screws = sl.screws.map(() => 0); ph.tray.push(sl.item); sl.item = null; } } refreshPanel(); }, [m, side, open]);
    await p.waitForTimeout(400); await p.screenshot({ path: `shots/g7_${m}_${side}${open}.png` });
  }
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
