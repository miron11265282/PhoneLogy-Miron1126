const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.level = 3; });
  await p.click('#tPlay'); await p.waitForTimeout(1200);
  await p.click('#bSet'); await p.waitForTimeout(200); await p.click('[data-th="dark"]'); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/theme_dark.png' });
  await p.click('[data-th="neon"]'); await p.waitForTimeout(100); await p.evaluate(() => closeModal());
  await p.keyboard.press('p'); await p.waitForTimeout(200); await p.click('[data-av="🦊"]'); await p.waitForTimeout(100); await p.screenshot({ path: 'shots/profile.png' });
  await p.click('#pTour'); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/tour.png' });
  await p.evaluate(() => openPatchNotes()); await p.waitForTimeout(100); await p.evaluate(() => closeModal());
  console.log('tour', await p.evaluate(() => { const j = genJob(); j.warranty = 0; j.story = 0; onJobReturn(j, makePhone('a13', [], { owner: 'me', grime: 0 }), { stars: 5, pay: 100, tip: 10, notes: [] }); return JSON.stringify([S.tour, S.daily]); }));
  // gamepad sim: patch getGamepads
  await p.evaluate(() => { let t = 0; const btn = i => ({ pressed: false }); window.__gp = { axes: [0, 0, 0, 0], buttons: Array.from({ length: 16 }, btn) }; navigator.getGamepads = () => [window.__gp]; });
  await p.evaluate(() => { __gp.axes[0] = 1; }); await p.waitForTimeout(300); await p.evaluate(() => { __gp.axes[0] = 0; __gp.buttons[5].pressed = true; }); await p.waitForTimeout(100); await p.evaluate(() => { __gp.buttons[5].pressed = false; });
  await p.waitForTimeout(100); console.log('gp', await p.evaluate(() => JSON.stringify({ x: Math.round(GP.x), tool: UI.tool, on: GP.on })));
  await p.evaluate(() => { S.set.theme = 'warm'; applyTheme(); });
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
