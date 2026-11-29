// v8.4a modes & learning
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.money = 3000; S.level = 5; S.day = 40; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => closeModal());
  await p.keyboard.press('e'); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/v84_modes.png' });
  for (const t of ['scen', 'puz', 'learn', 'enc', 'ctl']) { await p.click(`[data-mdt="${t}"]`); await p.waitForTimeout(300); await p.screenshot({ path: `shots/v84_${t}.png` }); }
  await p.click('[data-mdt="scen"]'); await p.click('[data-sc8]'); console.log('scen', await p.evaluate(() => JSON.stringify(S.mode.scen)));
  await p.click('[data-mdt="puz"]'); await p.click('[data-pz="0"]'); await p.click('#pzOk'); console.log('puz', await p.evaluate(() => S.mode.puz));
  await p.click('[data-mdt="learn"]'); await p.click('[data-ls="0"]'); await p.waitForTimeout(1500); await p.click('#lsN'); await p.click('#lsN'); await p.waitForTimeout(400); await p.screenshot({ path: 'shots/v84_lesson.png' }); console.log('lesson', await p.evaluate(() => document.getElementById('lsT').textContent));
  for (const l of [1, 2, 3]) { await p.evaluate(() => closeModal()); await p.evaluate(i => playLesson(LESSONS[i]), l); await p.waitForTimeout(500); }
  await p.evaluate(() => { closeModal(); S.set.steps = true; S.mode.coop = { names: ['А', 'Б'], sc: [0, 0], cur: 0 }; S.set.cb = 'D'; applyCB(); });
  await p.evaluate(() => { const ph = makePhone('s9', ['bat_worn'], { owner: 'me' }); S.phones.push(ph); S.active = ph.uid; refreshPanel(); }); await p.waitForTimeout(900);
  console.log('step', await p.evaluate(() => document.getElementById('stepH') && document.getElementById('stepH').textContent));
  await p.screenshot({ path: 'shots/v84_cb.png' }); await p.evaluate(() => { S.set.cb = ''; applyCB(); });
  await p.evaluate(() => { const M = S.mode; M.zen = 1; M.endless = 1; M.hard = 1; for (let i = 0; i < 5; i++) genJob(); newDay(); closeModal(); M.hard = 0; M.surv = 1; S.money = -500; newDay(); });
  await p.waitForTimeout(300); await p.screenshot({ path: 'shots/v84_over.png' }); await p.evaluate(() => { closeModal(); S.mode.surv = 0; S.money = 3000; });
  await p.evaluate(() => startSpeed()); await p.waitForTimeout(1200); console.log('spd', await p.evaluate(() => document.getElementById('spdT') && document.getElementById('spdT').textContent));
  await p.keyboard.press('Control+k'); await p.waitForTimeout(200); await p.keyboard.type('суд'); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/v84_pal.png' }); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  console.log('after pal', await p.evaluate(() => document.querySelector('#modal h2') && document.querySelector('#modal h2').textContent));
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
