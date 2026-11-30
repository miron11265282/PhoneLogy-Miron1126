// v15.2 master tree
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.lang = 'ru'; applyLang(); S.started = true; S.tut = 1; S.m9 = 1; S.name = 'Тест'; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; S.set.tips12 = false; S.xp = 0; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => closeModal());
  console.log('total cost', await p.evaluate(() => TN15.reduce((a, n) => a + n[4] * cost15(n), 0)), 'pts@100', await p.evaluate(() => pts15(100)), 'xp to 100', await p.evaluate(() => { let s = 0; for (let l = 1; l < 100; l++) s += mxp15(l); return s; }));
  await p.evaluate(() => addXP(900)); await p.waitForTimeout(800); await p.screenshot({ path: 'shots/v152_lvup.png' });
  console.log('level', await p.evaluate(() => mlv15(S.t15.xp).l + ' free ' + free15()), 'badge', await p.evaluate(() => document.getElementById('ml15') && document.getElementById('ml15').textContent));
  await p.evaluate(() => { document.querySelectorAll('.lu15').forEach(e => e.remove()); openTree15(); }); await p.waitForTimeout(300);
  for (const id of ['root', 'h1', 'h1', 'u1', 'u2a', 'b1', 'b2a', 'p1', 'e1']) { await p.evaluate(id => { TV15.sel = id; draw15(); }, id); await p.click('#trB15'); await p.waitForTimeout(80); }
  await p.evaluate(() => { TV15.sel = 'u2b'; draw15(); }); await p.waitForTimeout(400);
  await p.screenshot({ path: 'shots/v152_tree.png' });
  console.log('nodes', await p.evaluate(() => JSON.stringify(S.t15.n)), 'fx tip', await p.evaluate(() => fx15('tip')), 'daily', await p.evaluate(() => fx15('daily')));
  const pr = await p.evaluate(() => { const before = S.money; newDay(); return S.money - before; }); console.log('daily paid ≥', pr);
  console.log('part price', await p.evaluate(() => partPrice('battery', MODEL('s9'))));
  const sp = await p.evaluate(() => { S.skills = {}; const ph = makePhone('s9', [], {}); S.phones = [ph]; S.active = ph.uid; tickSpin(.016); return S.skills.hands || 0; }); console.log('hands restored', sp);
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close(); })();
