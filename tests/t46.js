// v10.1 feel: checklist, power glow, before/after, timelapse
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.level = 5; S.money = 2000; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => closeModal());
  await p.evaluate(() => { S.queue = []; S.counter = { id: uid(), ch: 'lesha', model: 'a7', faults: ['bat_worn'], req: { clean: 1 }, price: 90, says: { bat_worn: FAULTS.bat_worn.say[0] } }; acceptJob(); closeModal(); refreshPanel(); });
  await p.waitForTimeout(3500); await p.screenshot({ path: 'shots/v101_chk.png' }); console.log('chk', await p.evaluate(() => document.getElementById('chk10').innerText.replace(/\n/g, ' | ')));
  await p.evaluate(() => { const ph = PH(); const it = itemOf(ph, 'battery'); it.faults = []; ph.items[it.uid] = it; }); await p.keyboard.press('t'); await p.waitForTimeout(500); await p.screenshot({ path: 'shots/v101_boot.png' }); console.log('boot', await p.evaluate(() => !!BOOT10));
  await p.waitForTimeout(1500); await p.evaluate(() => { UI.skip9 = 1; returnJob(); }); await p.waitForTimeout(2200); console.log('ba card', await p.evaluate(() => { const e = document.getElementById('ba10'); return !!e && e.classList.contains('on'); })); await p.screenshot({ path: 'shots/v101_ba.png' });
  await p.click('#tl10'); await p.waitForTimeout(600); console.log('timelapse', await p.evaluate(() => document.getElementById('tlN').textContent));
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
