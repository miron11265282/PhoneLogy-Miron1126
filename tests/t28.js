const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.money = 3000; S.level = 4; S.day = 2; S.camp = { ch: 0, law: 0, shadow: 0, heat: 0, flags: {}, log: [], ending: null, shown: 2, best: {}, runs: 0 }; });
  await p.click('#tPlay'); await p.waitForTimeout(1500); await p.evaluate(() => { closeModal(); S.counter = null; });
  // pet customer
  await p.evaluate(() => { let j; for (let i = 0; i < 300; i++) { j = genJob(); if (j.pet) break; } j.pet = 'dog'; S.queue.unshift(j); callCustomer(0); acceptJob(); });
  await p.waitForTimeout(1500); await p.screenshot({ path: 'shots/life_pet.png' });
  const g0 = await p.evaluate(() => PH().shell.back.length);
  await p.evaluate(() => { petT = 100; }); await p.waitForTimeout(6000);
  console.log('mischief', g0, await p.evaluate(() => PH().shell.back.length + ' n' + (S.counter.petN || 0) + ' tool ' + UI.tool));
  await p.click('#tPet'); await p.waitForTimeout(300); console.log('calm', await p.evaluate(() => S.counter.petCalm + ' ' + !!S.ach.petcalm));
  await p.screenshot({ path: 'shots/life_pet_calm.png' });
  // stocks
  await p.evaluate(() => { S.counter = null; S.phones = []; S.active = null; });
  await p.keyboard.press('l'); await p.waitForTimeout(200);
  await p.click('[data-sb="blk"][data-n="10"]');
  const r = await p.evaluate(() => { for (let d = 0; d < 12; d++) { S.day++; newDay(); } return JSON.stringify(STK().px) + ' own ' + STK().own.blk; });
  console.log('stocks', r);
  await p.evaluate(() => openLife('stock')); await p.screenshot({ path: 'shots/life_stock.png' }); await p.click('[data-ssl="blk"]'); console.log('profit', await p.evaluate(() => S.life.profit.toFixed(1)));
  // insurance, bulk, bankruptcy
  await p.click('[data-lft="money"]'); await p.click('#lfIns'); await p.click('#lfBulk');
  const pp = await p.evaluate(() => { const m = MODEL('a11'); const a = partPrice('battery', m); S.life.bulk = 0; const b = partPrice('battery', m); return a + '/' + b; }).catch(e => 'err ' + e.message);
  console.log('ins', await p.evaluate(() => S.life.ins + ' bulk ' + S.life.bulk + ' day ' + S.day), 'pp', pp);
  await p.screenshot({ path: 'shots/life_money.png' });
  console.log('bail', await p.evaluate(() => { S.money = -500; S.day++; newDay(); return S.money + ' ' + S.life.insBail; }));
  console.log('bankrupt', await p.evaluate(() => { S.life.ins = 0; S.money = -800; S.day++; newDay(); return S.money + ' ' + S.life.bankrupt + ' ' + !!S.ach.phoenix; }));
  // collections & certificates via onJobReturn
  console.log('col', await p.evaluate(() => { const res = { stars: 5, tip: 5, notes: [] }; const ph = makePhone('a11', [], { owner: 'mih' }); const c = { ch: 'mih', model: 'a11', faults: [] }; for (let i = 0; i < 60; i++) { try { onJobReturn(c, ph, res); } catch (e) { return 'ERR ' + e.message; } } return Object.keys(S.life.col).length + ' cert ' + JSON.stringify(S.life.cert) + ' notes ' + res.notes.length; }));
  await p.evaluate(() => openLife('col')); await p.screenshot({ path: 'shots/life_col.png' });
  await p.click('[data-lft="cert"]'); await p.screenshot({ path: 'shots/life_cert.png' });
  // prestige
  await p.evaluate(() => { S.level = XP_TABLE.length - 1; openLife('prest'); }); await p.click('#lfPr');
  console.log('prest', await p.evaluate(() => S.life.prest + ' lvl ' + S.level + ' $' + S.money));
  console.log('price', await p.evaluate(() => { let a = 0; for (let i = 0; i < 50; i++) a += genJob().price; return Math.round(a / 50); }));
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
