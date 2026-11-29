// v11.3 season 2
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404|mp3|media/i.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.level = 6; S.day = 20; });
  await p.click('#tPlay'); await p.waitForTimeout(1000); await p.evaluate(() => closeModal());
  const step = async (pickI, shot) => { await p.evaluate(() => { closeModal(); S2(); S.s2.shown = 0; S.s2.at = -99; openS2(1); }); await p.waitForTimeout(600); if (shot) await p.screenshot({ path: shot }); await p.click(`[data-s2="${pickI}"]`); await p.waitForTimeout(300); };
  await step(0, 'shots/v113_ch1.png');
  await step(0); console.log('task', await p.evaluate(() => JSON.stringify(S.s2.task)));
  await p.evaluate(() => { closeModal(); for (let i = 0; i < 3; i++) onJobReturn(Object.assign(genJob(), { model: 'g11_walkie0', faults: [] }), makePhone('g11_walkie0', []), { stars: 4, tip: 0, pay: 10, notes: [] }); });
  console.log('after radio', await p.evaluate(() => JSON.stringify(S.s2.task) + ' ready ' + !!s2Ready()));
  await step(1); await step(0); await p.evaluate(() => { closeModal(); for (let i = 0; i < 3; i++) onJobReturn(Object.assign(genJob(), { model: MODELS[0].id, faults: [] }), makePhone(MODELS[0].id, []), { stars: 5, tip: 0, pay: 10, notes: [] }); });
  await step(1); const m0 = await p.evaluate(() => S.money); await step(0, 'shots/v113_final_pre.png'); await p.waitForTimeout(400); await p.screenshot({ path: 'shots/v113_final.png' });
  console.log('end', await p.evaluate(() => S.s2.end + ' heart ' + S.s2.heart + ' biz ' + S.s2.biz), 'money', m0, await p.evaluate(() => S.money));
  await p.evaluate(() => { closeModal(); openS2Book(); }); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/v113_book.png' });
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
