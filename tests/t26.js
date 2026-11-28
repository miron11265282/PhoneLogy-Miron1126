const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.money = 3000; S.level = 3; S.day = 3; });
  await p.click('#tPlay'); await p.waitForTimeout(1500);
  await p.evaluate(() => { closeModal(); S.counter = null; });
  // play all chapters by choosing option idx, solving games via _ans
  const pickOpt = [0, 0, 0, 0, 0, 2, 0, 0];
  for (let k = 0; k < 8; k++) {
    await p.evaluate(k => { S.day = 3 + k * 2 + 1; S.camp.shown = 0; closeModal(); openChapter(); }, k); await p.waitForTimeout(300);
    if (k === 0 || k === 2) await p.screenshot({ path: `shots/story_ch${k + 1}.png` });
    const nOpt = await p.$$eval('[data-sc]', a => a.length); const o = Math.min(pickOpt[k], nOpt - 1);
    await p.click(`[data-sc="${o}"]`); await p.waitForTimeout(200);
    const g = await p.evaluate(() => { const g = document.getElementById('stG'); return g && g.querySelector('.hkh') ? (g.querySelector('[data-p]') ? 'port' : g.querySelector('#hkT') ? 'dec' : 'fire') : null; });
    if (g === 'port') { const a = await p.evaluate(() => document.getElementById('stG')._ans); await p.click(`[data-p="${a}"]`); }
    if (g === 'dec') { await p.evaluate(() => { const g = document.getElementById('stG'); g._set(g._ans); }); await p.screenshot({ path: 'shots/story_dec.png' }); await p.click('#hkOk'); }
    if (g === 'fire') { await p.waitForTimeout(400); await p.screenshot({ path: 'shots/story_fire.png' }); const seq = await p.evaluate(() => document.getElementById('stG')._ans); await p.waitForFunction(() => !document.getElementById('stG')._busy(), null, { timeout: 8000 }); for (const s of seq) await p.click(`[data-n="${s}"]`); }
    await p.waitForTimeout(500);
    if (k === 7) { await p.screenshot({ path: 'shots/story_end.png' }); break; }
    if (k === 2) await p.screenshot({ path: 'shots/story_port.png' });
    const ok = await p.$('#stOk'); if (ok) await ok.click(); else console.log('no ok at', k);
    console.log('ch', k + 1, g || '-', await p.evaluate(() => JSON.stringify([S.camp.ch, S.camp.law, S.camp.shadow, S.camp.heat, S.money])));
  }
  console.log('ending', await p.evaluate(() => S.camp.ending + ' ' + Object.keys(S.ach).filter(a => a.startsWith('end_')).join(',')));
  await p.evaluate(() => closeModal());
  // stolen phone & IMEI
  const st = await p.evaluate(() => { let j; for (let i = 0; i < 300; i++) { j = genJob(); if (j.stolen) break; } S.queue.unshift(j); callCustomer(0); return !!j.stolen; });
  await p.waitForTimeout(300); await p.click('#tImei'); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/story_imei.png' });
  await p.click('#tRep'); await p.waitForTimeout(1600);
  console.log('stolen', st, await p.evaluate(() => (S.counter ? 'still' : 'gone') + ' rep ' + S.camp.flags.rep + ' ach ' + !!S.ach.imei));
  // raid
  console.log('raid', await p.evaluate(() => { S.camp.heat = 10; const m = S.money; S.day++; newDay(); return (m - S.money) + ' raids ' + S.camp.flags.raids; }));
  // journal & practice
  await p.keyboard.press('k'); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/story_journal.png' });
  await p.click('[data-stt="hack"]'); await p.click('[data-hk="port"][data-hd="3"]'); const a = await p.evaluate(() => document.getElementById('stG')._ans); await p.click(`[data-p="${a}"]`); await p.waitForTimeout(400);
  console.log('best', await p.evaluate(() => JSON.stringify(S.camp.best)));
  await p.click('[data-stt="camp"]'); await p.click('#stRe'); console.log('restart', await p.evaluate(() => S.camp.ch + ' ' + S.camp.ending));
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
