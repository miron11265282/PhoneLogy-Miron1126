const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600); await p.evaluate(() => { S.name = S.name || 'Тест'; });
  await p.evaluate(() => { S.started = true; S.tut = 1; S.tutI = 99; S.set.voice = false; S.owned.bit_pl = 1; S.owned.bit_tri = 1; });
  await p.click('#tPlay'); await p.waitForTimeout(300);
  await p.evaluate(() => { S.counter = null; const ph = makePhone('s9', ['spk_dead'], { owner: 'me' }); S.phones.push(ph); S.active = ph.uid; const g = ph.slots.backglass; ph.tray.push(g.item); g.item = null; setTool('driver'); refreshPanel(); });
  await p.mouse.move(560, 700); for (let i = 0; i < 4; i++) { await p.mouse.wheel(0, -200); await p.waitForTimeout(50); }
  await p.waitForTimeout(200);
  const pos = await p.evaluate(() => { const ph = PH(); const c = compDef(ph, 'speaker'); return [0,1,2,3].map(i => fromPh(screwPos(ph, c, i))); });
  await p.mouse.move(pos[0].x, pos[0].y); await p.mouse.down(); await p.waitForTimeout(250);
  await p.screenshot({ path: 'shots/z1.png' });
  await p.waitForTimeout(300); await p.mouse.move(pos[1].x, pos[1].y, { steps: 6 }); await p.waitForTimeout(500); await p.mouse.move(pos[3].x, pos[3].y, { steps: 6 }); await p.waitForTimeout(500); await p.mouse.move(pos[2].x, pos[2].y, { steps: 6 }); await p.waitForTimeout(500); await p.mouse.up();
  console.log(await p.evaluate(() => JSON.stringify(PH().slots.speaker.screws)));
  await p.screenshot({ path: 'shots/z2.png' });
  console.log(errs.join('\n') || 'no errors'); await b.close();
})();
