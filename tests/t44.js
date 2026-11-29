// v9.4c after-repair reminders
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.level = 5; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => closeModal());
  await p.evaluate(() => { S.queue = []; S.counter = { id: uid(), ch: 'lesha', model: 'a7', faults: [], req: { clean: 1 }, price: 60 }; acceptJob(); const ph = PH(); ph.cal = { display: 1 }; refreshPanel(); closeModal(); });
  await p.waitForTimeout(300); await p.click('#bReturn'); await p.waitForTimeout(300);
  console.log('reminders', await p.evaluate(() => [...document.querySelectorAll('.rm9r span')].map(s => s.textContent)));
  await p.screenshot({ path: 'shots/v94_remind.png' });
  await p.click('[data-rm9="0"]'); await p.waitForTimeout(300); console.log('bench open', await p.evaluate(() => !!document.querySelector('.calr, .mbox')));
  await p.evaluate(() => { closeModal(); }); await p.click('#bReturn'); await p.waitForTimeout(200); const m0 = await p.evaluate(() => S.money); await p.click('#rm9Go'); await p.waitForTimeout(500); console.log('paid', await p.evaluate(m0 => S.money - m0, m0));
  console.log('returned', await p.evaluate(() => JSON.stringify({ c: S.counter && S.counter.id, modal: UI.modal, html: (document.querySelector('.mbox h2') || {}).textContent })));
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
