const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1280, height: 720 }, hasTouch: true, isMobile: false }); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.money = 3000; S.level = 3; S.day = 2; S.camp = { ch: 0, law: 0, shadow: 0, heat: 0, flags: {}, log: [], ending: null, shown: 2, best: {}, runs: 0 }; });
  await p.evaluate(() => startGame(false)); await p.waitForTimeout(1500); await p.evaluate(() => { closeModal(); S.counter = null; S.queue.unshift(genJob()); callCustomer(0); acceptJob(); });
  await p.waitForTimeout(500);
  const cdp = await ctx.newCDPSession(p);
  const pos = await p.evaluate(() => { const r = document.getElementById('stage').getBoundingClientRect(); return { x: r.left + PHC.x * SCALE, y: r.top + PHC.y * SCALE, s: SCALE }; });
  const T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map((q, i) => ({ x: q[0], y: q[1], id: i })) });
  // long press on phone -> context menu
  await T('touchStart', [[pos.x, pos.y]]); await p.waitForTimeout(800); await T('touchEnd', []);
  await p.waitForTimeout(200); console.log('ctx', await p.evaluate(() => { const c = document.getElementById('ctx'); return c && getComputedStyle(c).display + ' ' + c.innerText.slice(0, 60).replace(/\n/g, '|'); }));
  await p.screenshot({ path: 'shots/touch_ctx.png' });
  await p.evaluate(() => { const c = document.getElementById('ctx'); if (c) c.style.display = 'none'; });
  // tap -> mouse down/up
  await T('touchStart', [[pos.x, pos.y]]); const down = await p.evaluate(() => UI.mouse.down); await T('touchEnd', []); const up = await p.evaluate(() => UI.mouse.down);
  console.log('st', await p.evaluate(() => UI.screen + ' ' + UI.modal + ' ' + JSON.stringify(PHC)));console.log('tap', down, up, await p.evaluate(() => document.body.classList.contains('touch')));
  // pinch zoom
  const z0 = await p.evaluate(() => VIEW.z);
  await T('touchStart', [[pos.x - 40, pos.y], [pos.x + 40, pos.y]]); for (let i = 1; i <= 6; i++) { await T('touchMove', [[pos.x - 40 - i * 15, pos.y], [pos.x + 40 + i * 15, pos.y]]); await p.waitForTimeout(30); } await T('touchEnd', []);
  console.log('zoom', z0, await p.evaluate(() => VIEW.z.toFixed(2)));
  await p.screenshot({ path: 'shots/touch_zoom.png' });
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
