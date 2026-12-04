// v14.0 graphics: every device type renders front/back/opened without errors; shots for the site
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/404|TUNNEL|fonts/.test(m.text())) errs.push('CE ' + m.text().slice(0, 200)); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.lang = 'ru'; applyLang(); S.started = true; S.tut = 1; S.m9 = 1; S.name = 'Тест'; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; S.set.tips12 = false; });
  await p.click('#tPlay'); await p.waitForTimeout(1000); await p.evaluate(() => closeModal());
  const types = await p.evaluate(() => { const seen = {}; return MODELS.filter(m => !seen[m.type] && (seen[m.type] = 1)).map(m => m.id); });
  let n = 0;
  for (const id of types) {
    for (const side of ['back', 'front']) for (const layers of [0, 1, 2]) {
      await p.evaluate(([m, side, layers]) => { const ph = makePhone(m, FAM_FAULTS[MODEL(m).fam].slice(0, 2), {}); S.phones = [ph]; S.active = ph.uid; ph.side = side; const T = T_(ph);
        for (let k = 0; k < layers; k++) { const cs = T.comps.filter(c => c.side === side && installed(ph, c.id)).sort((a, b) => b.z - a.z); if (!cs.length) break; const z = cs[0].z; for (const c of cs.filter(c => c.z === z)) { const sl = ph.slots[c.id]; sl.screws = sl.screws.map(() => 0); for (const cn of T.conns) ph.conns[cn.id] = false; ph.tray.push(sl.item); sl.item = null; sl.free = false; } }
        render(1 / 60); }, [id, side, layers]); n++;
    }
  }
  console.log('rendered', n, 'states of', types.length, 'types');
  console.log('g14', await p.evaluate(() => G14on() + ' ' + drawFrame.toString().includes('softShadow14') + ' ' + lens.toString().includes('G14on')));
  await p.evaluate(() => { const ph = makePhone('s23', ['screen_crack'], {}); S.phones = [ph]; S.active = ph.uid; ph.side = 'back'; }); await p.waitForTimeout(400);
  await p.screenshot({ path: 'shots/v140_back.png' });
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close(); })();
