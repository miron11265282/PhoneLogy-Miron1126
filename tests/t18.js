const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 0; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.money = 5000; Object.assign(S.owned, { thermal: 1, scope: 1, bga: 1 }); });
  await p.click('#tPlay'); await p.waitForTimeout(300);
  // thermal
  await p.evaluate(() => { const ph = makePhone('s9', ['chip_ball', 'bat_worn'], { owner: 'me', grime: 0 }); S.phones.push(ph); S.active = ph.uid; refreshPanel(); powerTest(); UI.thermal = true; });
  await p.waitForTimeout(500); await p.screenshot({ path: 'shots/thermal.png' });
  const known = await p.evaluate(() => Object.values(PH().items).filter(i => i.known).map(i => i.kind));
  console.log('thermal known', known, 'diag', await p.evaluate(() => JSON.stringify(UI.diag.filter(d => !d.ok).map(d => d.name))));
  await p.evaluate(() => { UI.thermal = false; powerTest(); });
  // scope
  await p.keyboard.press('b'); await p.waitForTimeout(200);
  await p.click('[data-si="0"]'); await p.waitForTimeout(400); await p.screenshot({ path: 'shots/scope.png' });
  // reball: move board to tray
  const r = await p.evaluate(() => { const ph = PH(); const c = T_(ph).comps.find(c => c.kind === 'board'); const sl = ph.slots[c.id]; ph.tray.push(sl.item); sl.item = null; openBench('bga'); return c.id; });
  await p.click('[data-ti="0"]'); await p.waitForTimeout(100);
  const cv = await (await p.$('#bgCv')).boundingBox();
  await p.mouse.move(cv.x + cv.width / 2, cv.y + cv.height / 2);
  // keep temp in zone by pulsing
  let held = false; for (let i = 0; i < 600; i++) { const [t, st] = await p.evaluate(() => { const c = document.getElementById('bgCv'); return [+c.dataset.t, +c.dataset.s]; }); if (st > 1) break; if (t < 232 && !held) { await p.mouse.down(); held = true; } else if (t >= 232 && held) { await p.mouse.up(); held = false; } await p.waitForTimeout(20); } if (held) await p.mouse.up();
  await p.screenshot({ path: 'shots/reball1.png' });
  // place balls
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { await p.mouse.click(cv.x + (190 + i * 28) * cv.width / 520, cv.y + (40 + j * 28) * cv.height / 230); }
  await p.waitForTimeout(200); await p.screenshot({ path: 'shots/reball2.png' });
  console.log('reball', await p.evaluate(id => { const ph = PH(); return JSON.stringify(ph.tray.map(u => ph.items[u]).filter(i => i.kind === 'board').map(i => i.faults)); }, r), await p.evaluate(() => document.getElementById('bgT').textContent));
  // solder
  await p.evaluate(() => { closeModal(); const ph = makePhone('n63', ['port_pin'], { owner: 'me', grime: 0 }); S.phones.push(ph); S.active = ph.uid; const it = Object.values(ph.items).find(i => i.faults.includes('port_pin')); const sl = ph.slots[it.comp]; ph.tray.push(sl.item); sl.item = null; openBench('sol'); });
  await p.click('[data-ti="0"]'); await p.waitForTimeout(100);
  const sv = await (await p.$('#soCv')).boundingBox();
  for (let k = 0; k < 60; k++) { const st = await p.evaluate(() => { const t = document.getElementById('soT').textContent; return t; }); if (st.includes('!')) break; const lit = await p.evaluate(() => { const cv = document.getElementById('soCv'), g = cv.getContext('2d'); for (let i = 0; i < 10; i++) { const d = g.getImageData(64 + i * 40 + 12, 76, 1, 1).data; if (d[0] > 240 && d[1] > 140 && d[2] < 100) return i; } return -1; }); if (lit >= 0) await p.mouse.click(sv.x + (64 + lit * 40 + 12) * sv.width / 520, sv.y + 76 * sv.height / 160); await p.waitForTimeout(80); }
  console.log('solder', await p.evaluate(() => document.getElementById('soT').textContent));
  await p.screenshot({ path: 'shots/solder.png' });
  // calibration + fake
  const c = await p.evaluate(() => { closeModal(); const ph = makePhone('a13', [], { owner: 'me', grime: 0 }); S.phones.push(ph); S.active = ph.uid; buyFake(ph, 'battery'); const it = ph.items[ph.tray[ph.tray.length - 1]]; return { fake: it.fake, price: it.paid, w: wearOf('driver') }; });
  console.log('fake', JSON.stringify(c));
  await p.evaluate(() => { const ph = PH(); ph.cal = { display: 1 }; powerTest(); openBench('cal'); });
  await p.click('[data-ck="display"]'); await p.waitForTimeout(2000);
  console.log('cal', await p.evaluate(() => JSON.stringify(PH().cal)));
  await p.evaluate(() => { S.wear = { driver: 10, pick: 60 }; openBench('tools'); }); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/tools.png' });
  await p.click('[data-tw="driver"]'); console.log('wear', await p.evaluate(() => wearOf('driver')));
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
