const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.money = 3000; S.level = 4; S.day = 2; S.camp = { ch: 0, law: 0, shadow: 0, heat: 0, flags: {}, log: [], ending: null, shown: 2, best: {}, runs: 0 }; S.cust = { kira: { v: 3, stars: 15 }, olga: { v: 1, stars: 5 } }; });
  await p.click('#tPlay'); await p.waitForTimeout(1500); await p.evaluate(() => { closeModal(); S.counter = null; });
  await p.keyboard.press('n'); await p.waitForTimeout(200);
  for (const k of ['guitar', 'kitchen', 'rod', 'arcade', 'lamp']) await p.click(`[data-hb="${k}"]`);
  await p.screenshot({ path: 'shots/home.png' });
  // rhythm autoplay
  await p.click('[data-act="guitar"]'); await p.waitForTimeout(100);
  await p.evaluate(() => { const g = document.getElementById('hmG'); const iv = setInterval(() => { if (!g._notes) return; const t = g._now(); for (const n of g._notes) if (!n.hit && Math.abs(t - n.t) < .05) g._hit(n.l); }, 16); window._iv = iv; });
  await p.waitForTimeout(8000); await p.screenshot({ path: 'shots/home_rhythm.png' }); await p.waitForTimeout(12000);
  console.log('rhythm', await p.evaluate(() => { clearInterval(window._iv); return document.getElementById('rgS').textContent + ' ach ' + !!S.ach.rhythm; }));
  // cooking
  await p.evaluate(() => openHome('home')); await p.click('[data-act="kitchen"]'); await p.waitForTimeout(100);
  const rec = await p.evaluate(() => { const g = document.getElementById('hmG'); g._skip(); return g._recipe; }); for (const i of rec) await p.click(`[data-ing="${i}"]`);
  await p.screenshot({ path: 'shots/home_cook.png' });
  await p.waitForTimeout(300); await p.evaluate(() => document.getElementById('hmG')._setX(68)); await p.click('#ckStop');
  console.log('cook', await p.evaluate(() => document.getElementById('ckS').textContent + ' buff ' + JSON.stringify(S.home.buff)));
  // fishing
  await p.evaluate(() => openHome('home')); await p.click('[data-act="rod"]'); await p.waitForTimeout(100);
  console.log('E', errs); for (let c = 0; c < 3; c++) { await p.evaluate(() => document.getElementById('hmG')._strike()); await p.waitForTimeout(1500); console.log('st', await p.evaluate(() => document.getElementById('hmG')._state() + ' ' + document.getElementById('hmG')._t())); await p.waitForFunction(() => document.getElementById('hmG')._state() === 'bite', null, { timeout: 8000, polling: 50 }); if (c === 0) await p.screenshot({ path: 'shots/home_fish.png' }); await p.evaluate(() => document.getElementById('hmG')._strike()); await p.waitForTimeout(1000); }
  await p.waitForTimeout(1000); console.log('fish', await p.evaluate(() => document.getElementById('fsS').textContent + ' ' + JSON.stringify(S.home.fish)));
  // arcade
  await p.evaluate(() => openHome('home')); await p.click('[data-act="arcade"]'); await p.waitForTimeout(100);
  await p.evaluate(() => { const g = document.getElementById('hmG'); window._iv = setInterval(() => { const good = g._items.filter(o => !o.bad).sort((a, b) => b.y - a.y)[0]; if (good) g._set(good.x); }, 30); });
  await p.waitForTimeout(6000); await p.screenshot({ path: 'shots/home_arcade.png' }); await p.evaluate(() => document.getElementById('hmG')._end()); await p.waitForTimeout(300);
  console.log('arcade', await p.evaluate(() => { clearInterval(window._iv); return document.getElementById('acS').textContent; }));
  // walk
  await p.click('[data-hmt="walk"]'); await p.click('[data-wk="park"]'); console.log('walk', await p.evaluate(() => document.getElementById('wkR').textContent.slice(0, 90)));
  await p.screenshot({ path: 'shots/home_walk.png' });
  // friends
  await p.click('[data-hmt="rel"]'); await p.click('[data-gf="kira"][data-gi="3"]'); console.log('rel', await p.evaluate(() => JSON.stringify(S.home.rel)));
  await p.screenshot({ path: 'shots/home_rel.png' });
  // season
  await p.evaluate(() => { seaXP(450); }); await p.click('[data-hmt="season"]'); for (let i = 0; i < 4; i++) await p.click(`[data-tier="${i}"]`);
  console.log('season', await p.evaluate(() => JSON.stringify(SEA()) + ' title ' + JSON.stringify(S.home.title)));
  await p.screenshot({ path: 'shots/home_season.png' });
  // music
  await p.click('[data-hmt="music"]'); await p.click('#muTod'); await p.fill('#muN', 'Вечер'); await p.check('.mul input[value="b3"]'); await p.check('.mul input[value="b5"]'); await p.click('#muMk');
  console.log('music', await p.evaluate(() => S.set.tod + ' ' + S.set.pl + ' ' + Radio.list.map(t => t.id).join(',')));
  await p.screenshot({ path: 'shots/home_music.png' });
  console.log('newday', await p.evaluate(() => { S.home.rel.kira = { p: 70, lv: 3 }; const q = S.queue.length; S.day++; newDay(); return q + '->' + S.queue.length; }));
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
