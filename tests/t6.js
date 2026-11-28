const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600); await p.evaluate(() => { S.name = S.name || 'Тест'; });
  // fr phone opened: display in tray, bracket in tray, battery disconnected
  await p.evaluate(() => { S.started = true; S.tut = 1; S.level = 4; S.money = 3000; Object.assign(S.owned, { bit_pl: 1, bit_tri: 1, vinyl: 1, laptop: 1, catbed: 1, plant: 1, mug: 1, duck: 1, cactus: 1, photo: 1, lights: 1 }); newDay();
    const ph = makePhone('a13', ['screen_crack'], { owner: 'me' }); S.phones.push(ph); S.active = ph.uid;
    const d = ph.slots.display; d.screws = [0, 0]; ph.tray.push(d.item); d.item = null; ph.slots.bracket.screws = [0,0,0,0]; ph.tray.push(ph.slots.bracket.item); ph.slots.bracket.item = null;
    for (const k in ph.conns) if (k !== 'c_cam' && k !== 'c_port') ph.conns[k] = false; });
  await p.click('#tPlay'); await p.waitForTimeout(500);
  const M = p.mouse; const T = async l => console.log(l, '|', await p.textContent('#toast'));
  const drag = async (a, c, n = 14) => { await M.move(a[0], a[1]); await M.down(); for (let i = 1; i <= n; i++) await M.move(a[0] + (c[0] - a[0]) * i / n, a[1] + (c[1] - a[1]) * i / n); await M.up(); await p.waitForTimeout(200); };
  // buy new display via ctx menu on tray cell 1 (old display is second? tray: [display, bracket])
  await M.click(1004, 168, { button: 'right' }); await p.waitForTimeout(200); await p.click('#ctx button'); await T('buy');
  // new display at cell 2
  await drag([1004, 275], [480, 450]); await T('install display'); await p.screenshot({ path: 'shots/r1.png' });
  const conn = id => p.evaluate(id => { const ph = PH(); const cn = T_(ph).conns.find(c => c.id === id); const r = connRect(ph, cn); return [r.x + r.w / 2, r.y + r.h / 2]; }, id);
  await p.keyboard.press('5'); for (const id of ['c_dsp1', 'c_dsp2', 'c_bat']) { const c = await conn(id); await M.click(c[0], c[1]); await p.waitForTimeout(100); }
  console.log(await p.evaluate(() => JSON.stringify(PH().conns)));
  await drag([1108, 168], [480, 450]); await T('bracket');
  await p.keyboard.press('2'); for (let k = 0; k < 1; k++) { const ss = await p.evaluate(() => { const ph = PH(), c = compDef(ph, 'bracket'); return c.screws.map((s, i) => screwPos(ph, c, i)); }); for (const s of ss) { await M.move(s.x, s.y); await M.down(); await p.waitForTimeout(150); if(k==0) console.log('dbg', JSON.stringify(s), await p.evaluate(() => JSON.stringify({spin: UI.spin, hover: UI.hover, tool: UI.tool, modal: UI.modal, drag: !!UI.drag, pend: UI.pend, side: PH().side}))); await p.waitForTimeout(1000); await M.up(); } }
  console.log('bracket screws', await p.evaluate(() => JSON.stringify(PH().slots.bracket.screws)));
  // glue then close
  await p.keyboard.press('0'); const H = await p.evaluate(() => hingeRect(PH())); await M.click(H.x + H.w / 2, H.y + H.h / 2); await T('glue');
  await p.keyboard.press('1'); await M.click(H.x + H.w / 2, H.y + H.h / 2); await p.waitForTimeout(300); await T('close');
  await p.keyboard.press('2'); for (let k = 0; k < 1; k++) { const ss = await p.evaluate(() => { const ph = PH(), c = compDef(ph, 'display'); return c.screws.map((s, i) => screwPos(ph, c, i)); }); for (const s of ss) { await M.move(s.x, s.y); await M.down(); await p.waitForTimeout(1100); await M.up(); } }
  console.log('issues', await p.evaluate(() => JSON.stringify(assemblyIssues(PH()))));
  await p.keyboard.press('t'); await p.waitForTimeout(600); await p.screenshot({ path: 'shots/r2_power.png' });
  // modals
  for (const [id, n] of [['#bShop', 'm_shop'], ['#bFlea', 'm_flea'], ['#bShelf', 'm_shelf'], ['#bRadio', 'm_radio'], ['#bAch', 'm_ach'], ['#bSet', 'm_set'], ['#bHelp', 'm_help']]) { await p.click(id); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/' + n + '.png' }); await p.keyboard.press('Escape'); await p.waitForTimeout(100); }
  await p.evaluate(() => openCustomize()); await p.waitForTimeout(200); await p.click('[data-w="3"]'); await p.click('[data-s="cat"]'); await p.click('[data-s="star"]'); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/m_custom.png' }); await p.click('#cOk'); await p.waitForTimeout(200);
  await p.keyboard.press('f'); await p.waitForTimeout(500); await p.screenshot({ path: 'shots/r3_back.png' });
  // hack
  await p.evaluate(() => { PH().locked = true; S.counter = null; openHack(); }); await p.waitForTimeout(4500); await p.screenshot({ path: 'shots/h1.png' });
  for (let i = 0; i < 8; i++) { const ok = await p.$('.bc.act'); if (!ok) break; await ok.click(); await p.waitForTimeout(80); }
  await p.waitForTimeout(1200); await p.screenshot({ path: 'shots/h2.png' });
  const pin = await p.evaluate(() => HK.pin); for (const d of '1234') await p.click(`[data-d="${d}"]`); await p.click('[data-d="ok"]');
  for (const d of pin) await p.click(`[data-d="${d}"]`); await p.click('[data-d="ok"]'); await p.waitForTimeout(400); await p.screenshot({ path: 'shots/h3.png' });
  console.log(errs.join('\n') || 'no errors'); await b.close();
})();
