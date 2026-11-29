// v9.2 drawn icons
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.money = 1500; S.level = 4; S.day = 12; });
  await p.click('#tPlay'); await p.waitForTimeout(2200); await p.evaluate(() => closeModal()); await p.waitForTimeout(900);
  console.log('top icons', await p.evaluate(() => document.querySelectorAll('#top .ic9').length), 'next', await p.evaluate(() => !!document.querySelector('#bNext9 .ic9')));
  await p.screenshot({ path: 'shots/v92_top.png', clip: { x: 0, y: 0, width: 1600, height: 90 } });
  await p.keyboard.press('Tab'); await p.waitForTimeout(400); console.log('menu icons', await p.evaluate(() => document.querySelectorAll('.mn86 .ic9').length));
  await p.screenshot({ path: 'shots/v92_menu.png' });
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
