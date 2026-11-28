const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1.5 });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Мастерская'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.level = 4; S.money = 1840; });
  await p.click('#tPlay'); await p.waitForTimeout(500);
  const open = async (m, n, side) => p.evaluate(([m, n, side]) => { S.phones = []; const ph = makePhone(m, ['bat_worn'], { owner: 'me', grime: 1 }); ph.side = side; S.phones.push(ph); S.active = ph.uid; const cs = T_(ph).comps.filter(c => c.side === side).sort((a, b) => b.z - a.z); for (const c of cs.slice(0, n)) { const sl = ph.slots[c.id]; if (!sl.item) continue; sl.screws = sl.screws.map(() => 0); ph.tray.push(sl.item); sl.item = null; } for (const k in ph.conns) if (Math.random() < .4) ph.conns[k] = false; }, [m, n, side]);
  await p.evaluate(() => { S.queue = [genJob()]; callCustomer(0); acceptJob(); });
  await open('s9', 1, 'back'); await p.waitForTimeout(600);
  await p.screenshot({ path: 'site_hero.jpg', quality: 86 });
  await open('a15', 2, 'back'); await p.waitForTimeout(400); await p.screenshot({ path: 'site_aifone.jpg', quality: 86 });
  const lp = await p.evaluate(() => MODELS.find(m => m.fam === 'lp').id); await open(lp, 1, 'back'); await p.waitForTimeout(400); await p.screenshot({ path: 'site_laptop.jpg', quality: 86 });
  await b.close();
})();
