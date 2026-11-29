// v13.9 dark-theme sweep of all v13 windows
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.level = 6; S.money = 900; });
  await p.click('#tPlay'); await p.waitForTimeout(900); await p.evaluate(() => { closeModal(); S.day = 3; newDay(); closeModal(); });
  const th = process.argv[2] || 'dark';
  await p.evaluate(th => { S.set.theme = th; S.set.autoDark11 = false; applyTheme(); }, th);
  const W = { city: "openCity('board')", cosy: "openWorkshop('cosy')", tales: 'openTales13()', games: 'openGames10()', quests: 'openQuests13()', qcol: "openQuests13('fault')", atmo: 'openAtmo13()', ease: 'openEase13()', fr: "openFriends13('me')", guide: "openGuide12 && openGuide12()" };
  for (const [k, f] of Object.entries(W)) { await p.evaluate(f => { if (UI.modal) closeModal(); try { eval(f); } catch (e) { console.log(e.message); } }, f); await p.waitForTimeout(400); await p.screenshot({ path: `shots/v139_${th}_${k}.png` }); console.log(k, await p.evaluate(() => !!UI.modal)); }
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close(); })();
