// site hero screenshot: an opened phone mid-repair
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.name = 'Мастерская Мирона'; S.tut = 1; S.m9 = 1; S.tour13 = 1; S.started = true; S.set.voice = false; S.set.greet12 = true; S.level = 6; S.money = 1840; S.day = 12; S.lang = 'ru'; applyLang(); });
  await p.click('#tPlay'); await p.waitForTimeout(900); await p.evaluate(() => { if (UI.modal) closeModal(); });
  const fams = await p.evaluate(() => [...new Set(MODELS.map(m => m.fam))]); console.log(fams.join(','));
  for (const fam of ['fr', 'bk']) {
    await p.evaluate(fam => { if (UI.modal) closeModal(); const m = MODELS.find(x => x.fam === fam && x.type === 'phone') || MODELS.find(x => x.fam === fam);
      const ph = makePhone(m.id, [], { owner: 'me', grime: 0 }); S.phones = [ph]; S.active = ph.uid; const T = T_(ph); ph.side = T.view;
      const strip = c => { const sl = ph.slots[c.id]; if (!sl.item) return; sl.screws = sl.screws.map(() => 0); ph.tray.push(sl.item); sl.item = null; };
      for (const c of T.comps) if (c.side === ph.side && !c.cov.length) strip(c);
      for (const k in ph.conns) ph.conns[k] = true; resetView(); refreshPanel(); }, fam);
    await p.waitForTimeout(500); await p.screenshot({ path: 'shots/site_open_' + fam + '.png' }); }
  await b.close(); })();
