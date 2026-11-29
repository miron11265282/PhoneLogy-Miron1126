// v10.3 cozy workshop
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404|mp3|media/i.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.level = 5; S.owned.catbed = true; S.owned.mug = true; S.wx = 'rain'; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => { closeModal(); S.queue = []; S.counter = null; const ph = makePhone('a7', [], { owner: 'me' }); S.phones.push(ph); S.active = ph.uid; CATW10 = { x: TRAY.x + TRAY.w / 2, y: TRAY.y + 150 }; refreshPanel(); });
  await p.waitForTimeout(800); await p.screenshot({ path: 'shots/v103_desk.png' });
  await p.evaluate(() => { S.queue = []; S.counter = null; }); await p.waitForTimeout(600); await p.screenshot({ path: 'shots/v103_night.png', clip: { x: 1180, y: 60, width: 420, height: 300 } });
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
