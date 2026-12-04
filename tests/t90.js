// v16.4: new gadget layouts; old saved gadgets keep their old layout
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.started = true; S.tut = 1; S.m9 = 1; S.name = 'T'; S.set.noEvt = true; }); await p.click('#tPlay'); await p.waitForTimeout(900); await p.evaluate(() => closeModal());
  console.log(await p.evaluate(() => { const out = [];
    for (const id of ['gd_drone0', 'gd_buds0', 'gd_speaker0', 'g8_smartspk0', 'g16_drone0', 'g16_buds1']) { const m = MODEL(id); if (!m) { out.push(id + ' missing'); continue; }
      const ph = makePhone(id, [], {}); const T = T_(ph); out.push(id + ' tv' + ph.tv + ' ' + T.comps.length + ' parts');
      const old = JSON.parse(JSON.stringify(ph)); old.tv = 2; const T2 = T_(old); const okOld = T2.comps.every(c => true); out.push(' old ' + T2.comps.map(c => c.id).join(',')); }
    return out.join('\n'); }));
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close(); })();
