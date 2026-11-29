// v13.9 polish: tour, overlays, map dots, games pause, EN sweep of all v13 windows
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, serviceWorkers: 'block' })).newPage();
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.level = 8; S.day = 4; S.money = 900; S.set.greet12 = true; });
  await p.click('#tPlay'); await p.waitForTimeout(800); await p.evaluate(() => closeModal());
  await p.waitForTimeout(4500); console.log('tour', await p.evaluate(() => document.querySelectorAll('[data-tr13]').length)); await p.screenshot({ path: 'shots/v139_tour.png' });
  await p.click('[data-tr13="1"]'); await p.waitForTimeout(500); console.log('tour opens city', await p.evaluate(() => !!document.querySelector('.cmap')), 'dots', await p.evaluate(() => document.querySelectorAll('.dot13').length));
  await p.screenshot({ path: 'shots/v139_map.png' });
  await p.evaluate(() => { closeModal(); S.day++; newDay(); openQuests13(); }); await p.waitForTimeout(600);
  console.log('greet hidden under window', await p.evaluate(() => { const g = document.getElementById('greet12'); return !g || getComputedStyle(g).display === 'none'; }));
  await p.evaluate(() => { closeModal(); openGames10('snake'); }); await p.waitForTimeout(300); await p.keyboard.press(' '); await p.waitForTimeout(400);
  const a = await p.evaluate(() => GS10.s.b[0].join()); await p.waitForTimeout(500); console.log('paused', await p.evaluate(a => GS10.s.pause && GS10.s.b[0].join() === a, a));
  await p.screenshot({ path: 'shots/v139_pause.png' }); await p.keyboard.press('r'); await p.waitForTimeout(300); console.log('restart', await p.evaluate(() => !GS10.s.pause));
  await p.evaluate(() => { closeModal(); openGames10(); }); await p.waitForTimeout(300); console.log('continue btn', await p.evaluate(() => (document.getElementById('cont13') || {}).textContent));
  await p.evaluate(() => { closeModal(); openTales13(); }); await p.waitForTimeout(300); console.log('portraits', await p.evaluate(() => document.querySelectorAll('#modal .crow canvas').length)); await p.screenshot({ path: 'shots/v139_tales.png' });
  // English sweep
  await p.evaluate(() => { closeModal(); S.lang = 'en'; applyLang(); });
  const W = { city: "openCity('board')", tower: "openCity('tower')", market: "openCity('market')", cosy: "openWorkshop('cosy')", tales: 'openTales13()', games: 'openGames10()', memo: "openGames10('memo')", quests: 'openQuests13()', qcol: "openQuests13('type')", atmo: 'openAtmo13()', ease: 'openEase13()', fr: "openFriends13('me')", tour: 'openTour13()', guide: "openGuides12('town13')" };
  for (const [k, f] of Object.entries(W)) { const ru = await p.evaluate(f => { if (UI.modal) closeModal(); try { eval(f); } catch (e) { return 'ERR ' + e.message; } const m = document.getElementById('modal'); const names = new Set([...CHARS.map(c => c.ru), ...MODELS.map(m => m.name)]); return (m.innerText.match(/[А-Яа-яЁё][А-Яа-яЁё .,!?«»-]{3,}/g) || []).filter(s => ![...names].some(n => n && (n.includes(s.trim()) || s.includes(n)))).slice(0, 4).join(' | '); }, f); if (ru) console.log('RU in EN', k, ru); else console.log('EN ok', k, await p.evaluate(() => document.getElementById('modal').innerText.replace(/\s+/g, ' ').slice(0, 70))); }
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close(); })();
