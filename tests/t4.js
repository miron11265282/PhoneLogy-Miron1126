const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  p.on('pageerror', e => console.log('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.started = true; S.tut = 1; S.level = 4; Object.assign(S.owned, { bit_pl: 1, bit_tri: 1 }); newDay(); const ph = makePhone('a13', [], { owner: 'me' }); S.phones.push(ph); S.active = ph.uid; const sl = ph.slots.display; sl.hinged = true; sl.free = true; ph.slots.bracket.screws=[0,0,0,0]; });
  await p.click('#tPlay'); await p.waitForTimeout(600);
  await p.keyboard.press('2');
  const s = await p.evaluate(() => { const ph = PH(), c = compDef(ph, 'bracket'); return screwPos(ph, c, 0); });
  await p.mouse.move(s.x, s.y);
  console.log(JSON.stringify(s), await p.evaluate(() => JSON.stringify({ h: UI.hover, all: hitAll(UI.mouse), acc: screwAccessible(PH(), compDef(PH(), 'bracket'), 0) })));
  await p.mouse.down(); await p.waitForTimeout(100); console.log(await p.evaluate(() => JSON.stringify(UI.spin)), await p.textContent('#toast'));
  await b.close();
})();
