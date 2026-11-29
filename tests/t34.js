// v8.3 look & sound
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.money = 3000; S.level = 5; S.day = 90; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => { closeModal(); S.counter = null; for (let i = 0; i < 4; i++) S.queue.push(genJob()); const ph = makePhone('s9', ['bat_worn'], { owner: 'me' }); S.phones.push(ph); S.active = ph.uid; ph.side = 'back'; refreshPanel(); });
  await p.mouse.move(400, 300); await p.waitForTimeout(500); await p.screenshot({ path: 'shots/v83_desk.png' });
  console.log('season', await p.evaluate(() => SEASON8()));
  await p.keyboard.press('x'); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/v83_look.png' });
  for (const st of ['neon', 'noir', 'pastel']) { await p.click(`[data-st="${st}"]`); await p.evaluate(() => closeModal()); await p.waitForTimeout(200); await p.screenshot({ path: `shots/v83_${st}.png` }); await p.keyboard.press('x'); }
  await p.click('[data-st="cozy"]'); await p.selectOption('[data-gs="res"]', 'ultra'); console.log('dpr', await p.evaluate(() => DPR + ' ' + cv.width)); await p.selectOption('[data-gs="res"]', 'auto');
  await p.evaluate(() => closeModal()); await p.keyboard.press('v'); await p.waitForTimeout(1200); await p.screenshot({ path: 'shots/v83_3d.png' });
  await p.evaluate(() => closeModal()); await p.keyboard.press('F2'); await p.waitForTimeout(300); await p.click('[data-pf="film"]'); await p.check('#pmF'); await p.screenshot({ path: 'shots/v83_photo.png' });
  // lift animation
  await p.evaluate(() => { closeModal(); const ph = PH(); ph.slots.backglass.free = true; }); console.log('lift fn', await p.evaluate(() => typeof pickComp));
  await p.evaluate(() => { S.day = 70; }); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/v83_winter.png' });
  console.log('tracks', await p.evaluate(() => Radio.list.length));
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
