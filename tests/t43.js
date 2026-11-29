// v9.4b comfort: chat filter, share card, feel toggles
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 }, acceptDownloads: true });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Мирон'; S.tut = 1; S.started = true; S.m9 = 1; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.level = 7; S.day = 30; });
  await p.click('#tPlay'); await p.waitForTimeout(1500); await p.evaluate(() => closeModal());
  console.log('filter', await p.evaluate(() => clean9('ну ты сука, блядь, fuck это нормально')));
  await p.evaluate(() => openProfile()); await p.waitForTimeout(200); const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#sh9')]); await dl.saveAs('shots/v96_card.png'); console.log('card saved');
  await p.evaluate(() => { closeModal(); openFeel9(); }); await p.waitForTimeout(200); console.log('quick btn', await p.evaluate(() => document.querySelector('[data-f9="quick9"]').textContent));
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
