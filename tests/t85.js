// v15.3 new tech + animations
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.lang = 'ru'; applyLang(); S.started = true; S.tut = 1; S.m9 = 1; S.name = 'Тест'; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; S.set.tips12 = false; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => closeModal());
  console.log('models', await p.evaluate(() => MODELS.filter(m => m.id.startsWith('t15_')).map(m => { try { const ph = makePhone(m.id, [], {}); return T_(ph).comps.length + '/' + faultsFor(m).length; } catch (e) { return 'ERR ' + e.message; } }).join(' ')));
  const shot = async (id, f, name) => { await p.evaluate(([id, f]) => { closeModal(); const ph = makePhone(id, f, { grime: 0 }); S.phones = [ph]; S.active = ph.uid; ph.powered = true; ph.side = 'front'; }, [id, f]); await p.waitForTimeout(1600); await p.screenshot({ path: 'shots/' + name + '.png' }); };
  await shot('t15_holo0', [], 'v153_holo'); await shot('p15_headset3', [], 'v153_hs'); await shot('p15_mkbd26', [], 'v153_kb'); await shot('t15_robodog9', [], 'v153_dog'); await shot('t15_print3d12', [], 'v153_print'); await shot('t15_arcade14', [], 'v153_arcade'); await shot('t15_roll2', [], 'v153_roll');
  await p.evaluate(() => { S.money += 300; }); await p.waitForTimeout(250); await p.screenshot({ path: 'shots/v153_coins.png' });
  console.log('particles', await p.evaluate(() => AN15.p.length));
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close(); })();
