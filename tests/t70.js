// v13.4 new break-room games
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, serviceWorkers: 'block' })).newPage();
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.level = 8; S.day = 5; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; });
  await p.click('#tPlay'); await p.waitForTimeout(600); await p.evaluate(() => closeModal());
  await p.evaluate(() => openGames10()); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/v134_list.png' });
  const ids = await p.evaluate(() => Object.keys(NEW13G));
  for (const id of ids) {
    await p.evaluate(id => openGames10(id), id); await p.waitForTimeout(300);
    const cv = await p.$('#g10C'); const bb = await cv.boundingBox();
    for (let k = 0; k < 14; k++) { await p.mouse.click(bb.x + bb.width * (0.15 + (k * 0.37) % 0.7), bb.y + bb.height * (0.1 + (k * 0.23) % 0.8)); await p.keyboard.press(['ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown'][k % 4]); await p.waitForTimeout(60); }
    await p.waitForTimeout(400); await p.screenshot({ path: `shots/v134_${id}.png`, clip: { x: bb.x - 10, y: bb.y - 90, width: bb.width + 20, height: bb.height + 150 } });
    console.log(id, await p.evaluate(() => (GS10.s.score || 0) + (GS10.s.over ? ' over: ' + GS10.s.over : '')));
  }
  await p.evaluate(() => { GS10.s.over = 'x'; GS10.s.score = 50; }); await p.waitForTimeout(1300);
  console.log('top/time', await p.evaluate(() => JSON.stringify([S.g13.top[GS10.id], S.g13.time, !!S.ach.arcade13, (document.getElementById('g13top') || {}).textContent])));
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close();
})();
