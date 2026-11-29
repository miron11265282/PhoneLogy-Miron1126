// v11.1 board details, faces, slow motion
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404|mp3|media/i.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.level = 8; S.owned.bga = true; });
  await p.click('#tPlay'); await p.waitForTimeout(1000); await p.evaluate(() => closeModal());
  await p.evaluate(() => { const id = MODELS.find(m => m.fam === 'gl' || m.type === 'phone').id; const ph = makePhone(id, [], { owner: 'me', grime: 0 }); S.phones.push(ph); S.active = ph.uid; const T = T_(ph); ph.side = T.view;
    for (let r = 0; r < 6; r++) for (const c of T.comps.slice().sort((a, b) => b.z - a.z)) { const sl = ph.slots[c.id]; if (!sl.item || c.kind === 'board') continue; if (c.side === ph.side && (!c.cov.length || c.cov.every(k => !ph.slots[k] || !ph.slots[k].item))) { sl.screws = sl.screws.map(() => 0); ph.tray.push(sl.item); sl.item = null; } }
    for (const k in ph.conns) ph.conns[k] = true; resetView(); refreshPanel(); });
  await p.waitForTimeout(800); await p.screenshot({ path: 'shots/v111_board.png' });
  // faces
  const n = await p.evaluate(() => { const cv = document.createElement('canvas'); cv.width = 760 * 3; cv.height = 500; const g = cv.getContext('2d'), o = document.createElement('canvas'); o.width = 760; o.height = 500; const og = o.getContext('2d'); const cs = CHARS.filter(c => c.look).slice(0, 3); cs.forEach((c, i) => { drawPortrait(og, c, 'happy', false, 500); g.drawImage(o, i * 760, 0); }); document.body.insertAdjacentHTML('beforeend', `<img id="fc11" src="${cv.toDataURL()}" style="position:fixed;left:0;top:0;width:1500px;z-index:99">`); return cs.length; });
  await p.waitForTimeout(400); await p.screenshot({ path: 'shots/v111_faces.png', clip: { x: 0, y: 0, width: 1500, height: 330 } }); await p.evaluate(() => document.getElementById('fc11').remove());
  // slow motion in reball
  await p.evaluate(() => { const ph = PH(); const bu = Object.keys(ph.slots).find(k => ph.slots[k].item && ph.items[ph.slots[k].item].kind === 'board'); const sl = ph.slots[bu]; ph.items[sl.item].faults.push('chip_ball'); ph.tray.push(sl.item); sl.item = null; openBench('bga'); });
  await p.waitForTimeout(300); await p.evaluate(() => document.querySelector('[data-ti]').click()); await p.waitForTimeout(300);
  await p.keyboard.down('Shift'); await p.waitForTimeout(600); const sl = await p.evaluate(() => SLOW11.on + ' ' + SLOW11.f.toFixed(2) + ' ' + !!document.querySelector('#sl11.on')); await p.screenshot({ path: 'shots/v111_slow.png' }); await p.keyboard.up('Shift');
  console.log('faces', n, 'slow', sl);
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
