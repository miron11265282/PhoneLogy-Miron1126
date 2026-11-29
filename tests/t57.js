// v11.5 small comforts
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404|mp3|media/i.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.level = 6; S.money = 900; });
  await p.click('#tPlay'); await p.waitForTimeout(1000); await p.evaluate(() => { closeModal(); S.day = 3; newDay(); callCustomer(0); acceptJob(); closeModal(); });
  await p.waitForTimeout(1800);
  console.log('tip', await p.evaluate(() => document.querySelector('#rail .tool[data-t=driver]').dataset.tip11));
  console.log('sug', await p.evaluate(() => (document.querySelector('.tool.sug11') || {}).dataset?.t + ' | ' + nextStepText(PH())));
  console.log('note', await p.evaluate(() => !!document.querySelector('.note11')), 'day', await p.evaluate(() => document.getElementById('day').textContent));
  // missing part -> buy button
  await p.evaluate(() => { const ph = PH(); const c = T_(ph).comps.find(c => c.kind === 'battery') || T_(ph).comps[1]; const sl = ph.slots[c.id]; if (sl.item) { delete ph.items[sl.item]; sl.item = null; } });
  await p.waitForTimeout(1200); console.log('buy', await p.evaluate(() => (document.getElementById('buy11') || {}).textContent));
  await p.screenshot({ path: 'shots/v115_desk.png' });
  const m0 = await p.evaluate(() => S.money); await p.evaluate(() => document.getElementById('buy11').click()); await p.waitForTimeout(300); console.log('bought', m0, await p.evaluate(() => S.money));
  await p.keyboard.press('F1'); await p.waitForTimeout(300); console.log('keys', await p.evaluate(() => document.querySelectorAll('#modal .bk10 div').length));
  await p.mouse.click(20, 450); await p.waitForTimeout(200); console.log('backdrop closed', await p.evaluate(() => !UI.modal));
  await p.evaluate(() => openMenu86()); await p.waitForTimeout(300); await p.keyboard.type('радио'); await p.waitForTimeout(200);
  console.log('search', await p.evaluate(() => [...document.querySelectorAll('#modal .mn86t')].filter(t => t.style.display !== 'none').map(t => t.textContent.trim().slice(0, 14)).join(',')));
  await p.screenshot({ path: 'shots/v115_menu.png' }); await p.keyboard.press('Escape');
  await p.evaluate(() => { S.set.eco11 = true; }); const f0 = await p.evaluate(() => frame.n); await p.waitForTimeout(1000); console.log('eco ok', await p.evaluate(f0 => frame.n - f0, f0) > 20);
  await p.mouse.move(800, 860); console.log('under', await p.evaluate(() => { const e = document.elementFromPoint(800, 860); return e && (e.id || e.className); })); await p.mouse.wheel(0, 100); await p.waitForTimeout(100); console.log('wheel tool', await p.evaluate(() => UI.tool));
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
