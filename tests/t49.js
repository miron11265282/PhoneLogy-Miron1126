// v10.4 diary, letters, stranger, break-room games
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404|mp3|media/i.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.level = 5; S.day = 5; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => { closeModal(); S.queue = []; S.counter = null; newDay(); closeModal(); });
  await p.waitForTimeout(500); await p.evaluate(() => closeModal());
  console.log('diary', await p.evaluate(() => JSON.stringify({ log: D10().log.length, letters: D10().letters.length, day: S.day })));
  const j = await p.evaluate(() => { S.day = 6; const j = genJob(); return [j.ch, j.myst10, j.flav9 && j.flav9.ru]; }); console.log('stranger', j);
  await p.evaluate(() => openDiary10('mail')); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/v104_mail.png' });
  for (const g of ['sol', 'fall', 'pipe', 'sort', 'pin']) { await p.evaluate(g => { closeModal(); openGames10(g); }, g); await p.waitForTimeout(400);
    if (g === 'sol') await p.click('#g10C', { position: { x: 255 * 640 / 640, y: 350 } }); if (g === 'pipe') for (let i = 0; i < 6; i++) await p.click('#g10C', { position: { x: 170 + i * 30, y: 50 } });
    if (g === 'fall' || g === 'sort' || g === 'pin') { await p.keyboard.down('ArrowLeft'); await p.waitForTimeout(300); await p.keyboard.up('ArrowLeft'); await p.keyboard.press('ArrowRight'); }
    await p.waitForTimeout(800); await p.screenshot({ path: `shots/v104_${g}.png`, clip: { x: 270, y: 100, width: 1060, height: 720 } }); }
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
