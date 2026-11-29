// v8.2 business & life
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.money = 30000; S.level = 8; S.day = 10; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => { closeModal(); S.counter = null; });
  await p.keyboard.press('g'); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/v82_build.png' });
  await p.click('[data-b8="floor"]'); await p.click('[data-sec="alarm"]'); await p.click('[data-b8="stock"]'); await p.click('[data-b8="night"]');
  await p.click('[data-b8="paint"]'); await p.evaluate(() => $('#pnCv')._fill()); await p.waitForTimeout(700);
  console.log('build', await p.evaluate(() => JSON.stringify({ f: BZ().floors, s: BZ().stock, w: BZ().wall, sec: BZ().sec, n: BZ().night })));
  console.log('stockuse', await p.evaluate(() => { const ph = makePhone('s9', ['bat_worn'], {}); S.phones.push(ph); const m = S.money; buyPart(ph, 'battery'); return (m - S.money) + ' left ' + BZ().stock.battery; }));
  await p.click('[data-dist="center"]'); await p.click('[data-city="sea"]');
  await p.evaluate(() => openBiz('grow')); await p.click('[data-g8="courier"]'); await p.click('[data-g8="site"]'); await p.click('[data-ad="tv"]'); await p.click('[data-g8="gift"]'); await p.click('[data-g8="fr"]'); await p.click('[data-g8="brand"]'); await p.click('[data-g8="batch"]');
  await p.screenshot({ path: 'shots/v82_grow.png' });
  await p.click('[data-g8="cont"]'); for (let i = 0; i < 5; i++) { const ok = await p.evaluate(i => $('#g8G')._qs[i].ok, i); await p.click(`[data-qa="${ok.replace(/"/g, '\\"')}"]`); }
  console.log('contest', await p.evaluate(() => $('#g8G').textContent + ' ' + !!S.ach.champ));
  await p.evaluate(() => openBiz('money')); await p.click('[data-ln="500"]'); await p.click('[data-m8="sus"]'); await p.click('[data-m8="cb"]'); await p.click('[data-m8="mort"]'); await p.screenshot({ path: 'shots/v82_money.png' });
  console.log('newdays', await p.evaluate(() => { const r = []; for (let i = 0; i < 8; i++) { S.day++; const q0 = S.money; newDay(); r.push(S.queue.length + '/' + (S.money - q0)); } return r.join(' ') + ' brand ' + JSON.stringify(BZ().brand) + ' hist ' + BZ().hist.length; }));
  await p.evaluate(() => openBiz('books')); await p.screenshot({ path: 'shots/v82_books.png' });
  await p.evaluate(() => { BZ().auditDue = 1; openBiz('money'); }); await p.click('[data-m8="audit"]'); await p.screenshot({ path: 'shots/v82_audit.png' });
  await p.evaluate(() => openBiz('me')); await p.click('[data-cl="suit"]'); await p.click('[data-cl="glasses"]'); await p.click('[data-cl="cap"]'); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/v82_me.png' });
  await p.evaluate(() => openBiz('life')); await p.click('[data-fd="2"]'); await p.click('[data-hs="photo"]'); await p.click('[data-hb8="photo"]'); await p.fill('#fmN', 'Лена'); await p.click('[data-f8="meet"]'); await p.click('[data-car="van"]'); await p.screenshot({ path: 'shots/v82_life.png' });
  console.log('me', await p.evaluate(() => JSON.stringify({ en: ME().en, food: ME().food, fol: ME().fol, car: ME().car, fam: ME().fam.name })));
  await p.evaluate(() => openBiz('phone')); await p.screenshot({ path: 'shots/v82_phone.png' }); await p.click('[data-app="2"]'); await p.screenshot({ path: 'shots/v82_social.png' });
  await p.evaluate(() => openBiz('life')); const d0 = await p.evaluate(() => S.day); await p.click('[data-vac="dacha"]'); console.log('vac', d0, await p.evaluate(() => S.day + ' ' + !!S.ach.vacation));
  console.log('net', await p.evaluate(() => Math.round(netWorth())));
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
