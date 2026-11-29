// v9.0 feel
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.money = 1500; S.level = 4; S.day = 12; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => { closeModal(); const ph = makePhone('s9', [], { owner: 'me' }); S.phones.push(ph); S.active = ph.uid; ph.side = 'back'; const T = T_(ph); for (const c of T.comps.filter(c => c.side === 'back').sort((a, b) => b.z - a.z)) { if (c.kind === 'battery') break; const sl = ph.slots[c.id]; sl.screws = sl.screws.map(() => 0); ph.tray.push(sl.item); sl.item = null; } refreshPanel(); });
  await p.waitForTimeout(500); await p.mouse.move(470, 470); await p.waitForTimeout(400); await p.screenshot({ path: 'shots/v90_hover.png' });
  await p.evaluate(() => { const ph = PH(); const cn = T_(ph).conns[0]; ph.conns[cn.id] = false; }); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/v90_conn.png' });
  await p.click('#bNext9'); await p.waitForTimeout(300); console.log('next', await p.evaluate(() => document.getElementById('toast').textContent));
  for (const sf of ['wood', 'metal']) { await p.evaluate(sf => { S.set.surface = sf; }, sf); await p.waitForTimeout(300); await p.screenshot({ path: `shots/v90_${sf}.png` }); }
  await p.evaluate(() => { S.set.surface = 'mat'; const ph = makePhone('g8_dashcam0', [], { owner: 'me' }); S.phones.push(ph); S.active = ph.uid; refreshPanel(); }); await p.waitForTimeout(500); console.log('zoom dashcam', await p.evaluate(() => VIEW.z.toFixed(2))); await p.screenshot({ path: 'shots/v90_zoom.png' });
  await p.evaluate(() => openFeel9()); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/v90_feel.png' });
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
