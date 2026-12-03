// v17.4: drag furniture, tree branches, album
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.lang = 'ru'; applyLang(); S.started = true; S.tut = 1; S.m9 = 1; S.name = 'T'; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; S.set.tips12 = false; S.level = 5; S.money = 999; });
  await p.click('#tPlay'); await p.waitForTimeout(900); await p.evaluate(() => closeModal());
  await p.evaluate(() => { const W = WS(); W.furn = [{ id: 'rug', x: 1, y: 1 }]; W.inv = { rug: 0, guitar: 1 }; P8().rare = [{ id: 'gold', d: 3 }]; openWorkshop('room'); });
  await p.waitForTimeout(500);
  const from = await p.locator('.wc[data-c="11"]').boundingBox(), to = await p.locator('.wc[data-c="25"]').boundingBox();
  await p.mouse.move(from.x + 10, from.y + 10); await p.mouse.down(); await p.mouse.move(to.x + 12, to.y + 12, { steps: 8 }); await p.screenshot({ path: '/tmp/claude-0/sc/u174_drag.png' }); await p.mouse.up(); await p.waitForTimeout(300);
  const r1 = await p.evaluate(() => JSON.stringify(WS().furn));
  const gb = await p.locator('[data-fu="guitar"]').boundingBox(), to2 = await p.locator('.wc[data-c="3"]').boundingBox();
  await p.mouse.move(gb.x + 10, gb.y + 10); await p.mouse.down(); await p.mouse.move(to2.x + 12, to2.y + 12, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(300);
  const r2 = await p.evaluate(() => JSON.stringify(WS().furn));
  await p.evaluate(() => openWorkshop('album17')); await p.waitForTimeout(400); await p.screenshot({ path: '/tmp/claude-0/sc/u174_album.png' });
  const r3 = await p.evaluate(() => ({ nodes: TN15.length, br: TB15.length, alb: AL17().seen }));
  await p.evaluate(() => { closeModal(); const f = typeof openTree15 === 'function' ? openTree15 : null; if (f) f(); }); await p.waitForTimeout(600); await p.screenshot({ path: '/tmp/claude-0/sc/u174_tree.png' });
  console.log(r1, r2, JSON.stringify(r3)); console.log(errs.length ? errs.join('\n') : 'no errors'); await b.close(); })();
