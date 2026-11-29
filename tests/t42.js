// v9.4 master: first-launch prompt, profile portrait, reaction card
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.level = 4; });
  await p.click('#tPlay'); await p.waitForTimeout(800); for (let i = 0; i < 6 && !(await p.evaluate(() => !!document.getElementById('m9Go'))); i++) { await p.evaluate(() => closeModal()); await p.waitForTimeout(900); }
  console.log('prompt', await p.evaluate(() => !!document.getElementById('m9Go')));
  await p.click('#m9Go'); await p.waitForTimeout(400); await p.evaluate(() => { document.querySelector('[data-mk="male"][data-mv="0"]').click(); }); await p.waitForTimeout(200);
  await p.evaluate(() => { document.querySelector('[data-mk="hair"][data-mv="long"]').click(); }); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/v94_me.png' });
  await p.evaluate(() => { closeModal(); openProfile(); }); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/v94_prof.png' });
  await p.evaluate(() => { closeModal(); masterSay9('happy', 'Чисто сделано!', 'Clean'); }); await p.waitForTimeout(800); await p.screenshot({ path: 'shots/v94_react.png' });
  console.log('react', await p.evaluate(() => document.getElementById('m9R').classList.contains('on')));
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
