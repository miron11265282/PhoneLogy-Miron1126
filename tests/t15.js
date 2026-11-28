const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 0; S.started = true; S.set.voice = false; });
  await p.click('#tPlay'); await p.waitForTimeout(300);
  const ids = await p.evaluate(() => { const f = t => MODELS.find(t).id; return [f(m => m.type === 'classic' && m.id === 'k33'), f(m => m.type === 'flip'), 'gk', 'ipc', 'pgr', 'tmg', 'wlk', f(m => m.type === 'watch'), f(m => m.type === 'tablet'), f(m => m.type === 'fold'), f(m => m.fam === 'lp'), f(m => m.fam === 'cn')]; });
  for (const [i, id] of ids.entries()) {
    await p.evaluate(([id, deep]) => {
      const ph = makePhone(id, [], { owner: 'me', grime: 0 }); S.phones.push(ph); S.active = ph.uid; const T = T_(ph);
      ph.side = T.view;
      const strip = c => { const sl = ph.slots[c.id]; if (!sl.item) return; sl.screws = sl.screws.map(() => 0); ph.tray.push(sl.item); sl.item = null; };
      for (const c of T.comps) if (c.side === ph.side && !c.cov.length) strip(c);
      if (ph.fam === 'cl' && deep) for (const c of T.comps.slice().sort((a, b) => b.z - a.z)) if (c.z > 40 && c.kind !== 'board' && !['cart'].includes(c.kind)) strip(c);
      for (const k in ph.conns) ph.conns[k] = true; resetView(); refreshPanel();
    }, [id, ['k33', 'gk', 'ipc'].includes(id)]);
    await p.waitForTimeout(250);
    await p.screenshot({ path: 'shots/in_' + id + '.png', clip: { x: 320, y: 60, width: 640, height: 820 } });
  }
  console.log(ids.join(' '), errs.length ? errs : 'no errors'); await b.close();
})();
