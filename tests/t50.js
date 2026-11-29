// v10.5 book, collection, tint, vinyl, songs
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404|mp3|media/i.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.level = 5; S.owned.vinyl10 = true; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => { closeModal(); S.queue = []; S.counter = null; P10().rec = { screen_crack: 3, bat_worn: 1, camglass_crack: 1 }; P10().col = { a7: { n: 2, best: 5 }, k33: { n: 1, best: 3 } }; });
  console.log('songs', await p.evaluate(() => BUILTIN.length + ' ' + Radio.list.length));
  await p.evaluate(() => openBook10('rec')); await p.waitForTimeout(400); await p.screenshot({ path: 'shots/v105_book.png' }); await p.evaluate(() => openBook10('col')); await p.waitForTimeout(300);
  await p.evaluate(() => closeModal()); await p.waitForTimeout(1800); await p.screenshot({ path: 'shots/v105_desk.png' });
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
