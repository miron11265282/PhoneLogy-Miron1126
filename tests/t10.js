// structural test: every model can be fully disassembled & reassembled through game rules; screenshots of new types
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !m.text().includes('404')) errs.push('CE ' + m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600); await p.evaluate(() => { S.name = S.name || 'Тест'; });
  await p.evaluate(() => { S.started = true; S.tut = 1; S.tutI = 99; S.set.voice = false; });
  await p.click('#tPlay'); await p.waitForTimeout(300);
  const res = await p.evaluate(() => {
    const out = { n: MODELS.length, types: {}, fail: [] , chars: CHARS.length };
    for (const m of MODELS) {
      out.types[m.type] = (out.types[m.type] || 0) + 1;
      const fs = FAM_FAULTS[m.fam].slice(0, 2);
      const ph = makePhone(m.id, fs, {}); S.phones = [ph]; S.active = ph.uid; const T = T_(ph);
      let guard = 0, removed = [];
      while (T.comps.some(c => installed(ph, c.id)) && guard++ < 60) {
        let prog = false;
        for (const side of ['back', 'front']) {
          ph.side = side;
          for (const c of T.comps) { if (!c.screws || !installed(ph, c.id)) continue; c.screws.forEach((s, i) => { if (ph.slots[c.id].screws[i] && screwAccessible(ph, c, i) && (c.side === side || c.edgeScrews)) { ph.slots[c.id].screws[i] = 0; prog = true; } }); }
          const bat = T.conns.filter(cn => cn.link === 'battery'); for (const cn of bat) if (ph.conns[cn.id] && connAccessible(ph, cn) && compDef(ph, cn.host).side === side) { ph.conns[cn.id] = false; prog = true; }
          if (!T.conns.some(cn => cn.link === 'battery' && ph.conns[cn.id])) for (const cn of T.conns) if (ph.conns[cn.id] && connAccessible(ph, cn) && compDef(ph, cn.host).side === side) { ph.conns[cn.id] = false; prog = true; }
          for (const c of T.comps.filter(c => c.side === side).sort((a, b) => b.z - a.z)) {
            if (!installed(ph, c.id)) continue; const sl = ph.slots[c.id];
            if (c.glue && !sl.free && !c.cov.some(k => covering(ph, k)) && screwsOut(ph, c.id)) { sl.free = true; sl.sealed = false; if (c.hinge) { sl.hinged = true; prog = true; } }
            if (!removeBlockers(ph, c.id).length) { ph.tray.push(sl.item); sl.item = null; sl.free = false; removed.push(c.id); prog = true; }
          }
        }
        if (!prog) break;
      }
      const left = T.comps.filter(c => installed(ph, c.id)).map(c => c.id + ':' + removeBlockers(ph, c.id).join('/'));
      if (left.length) { out.fail.push(m.id + ' stuck ' + left.join(';')); continue; }
      // reassemble
      guard = 0;
      while (ph.tray.length && guard++ < 60) {
        let prog = false;
        for (const u of ph.tray.slice().sort((a, b) => !!compDef(ph, ph.items[a].comp).hinge - !!compDef(ph, ph.items[b].comp).hinge)) { const it = ph.items[u], c = compDef(ph, it.comp); ph.side = c.side; if (c.hinge && ph.tray.length > 1) continue; if (!installBlockers(ph, c.id).length) { installItem(ph, it); const sl = ph.slots[c.id]; sl.screws = sl.screws.map(() => 1); sl.free = false; sl.sealed = true; sl.hinged = false; for (const cn of connsOf(ph, c.id)) ph.conns[cn.id] = true; prog = true; } }
        if (!prog) break;
      }
      if (ph.tray.length) out.fail.push(m.id + ' reassembly left ' + ph.tray.map(u => ph.items[u].comp).join(','));
      const iss = assemblyIssues(ph); if (iss.length) out.fail.push(m.id + ' issues ' + iss.join('/'));
    }
    return out;
  });
  console.log(JSON.stringify(res.types), 'models', res.n, 'chars', res.chars); console.log(res.fail.slice(0, 20).map(x => x.slice(0, 160)).join('\n') || 'all models OK', res.fail.length);
  const shots = [['lpmakbukairm1', 'back', 0], ['lpthinkpedt480', 'front', 0], ['cnswich', 'back', 1], ['cnstimdekk', 'front', 0], ['gk', 'front', 0], ['ipc', 'front', 0], ['aws7', 'front', 0], ['ipadair5', 'back', 0], ['gfd5', 'front', 0], ['flrazv3', 'front', 0], ['pgr', 'front', 0], ['tmg', 'front', 0]];
  for (const [id, side, open] of shots) {
    await p.evaluate(([id, side, open]) => { const m = MODEL(id); const ph = makePhone(id, FAM_FAULTS[m.fam].slice(1, 3), { grime: 1 }); ph.side = side; ph.powered = side === 'front'; if (open) { const top = T_(ph).comps.find(c => c.z === 100 && c.side === 'back'); ph.slots[top.id].screws = ph.slots[top.id].screws.map(() => 0); ph.tray.push(ph.slots[top.id].item); ph.slots[top.id].item = null; } S.phones = [ph]; S.active = ph.uid; }, [id, side, open]);
    await p.waitForTimeout(150); await p.screenshot({ path: 'shots/d_' + id + '_' + side + '.png', clip: { x: 110, y: 60, width: 1070, height: 830 } });
  }
  console.log(errs.slice(0, 8).join('\n') || 'no errors'); await b.close();
})();
