// v10.6 monthly event, eggs, relax, postcard
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 }, acceptDownloads: true });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404|mp3|media/i.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.level = 5; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => { closeModal(); S.counter = null; refreshPanel(); });
  // relax
  await p.evaluate(() => setRelax10(1)); await p.waitForTimeout(300);
  console.log('relax', await p.evaluate(() => S.queue.length + ' ' + S.rq10.length + ' ' + !!document.getElementById('bOpen10')));
  await p.screenshot({ path: 'shots/v106_relax.png' });
  await p.evaluate(() => setRelax10(0)); console.log('open', await p.evaluate(() => S.queue.length + ' ' + S.relax10));
  // monthly event
  await p.evaluate(() => { S.day = 40; newDay(); }); await p.waitForTimeout(2000);
  console.log('event', await p.evaluate(() => JSON.stringify(S.mev10.cur) + ' ' + !!document.getElementById('mev10ok')));
  await p.screenshot({ path: 'shots/v106_event.png' });
  await p.evaluate(() => { closeModal(); S.mev10.cur.n = 99; const m0 = S.money; S.day = S.mev10.cur.end + 1; newDay(); window._d = S.money - m0; });
  console.log('prize', await p.evaluate(() => _d + ' ' + S.mev10.done.join()));
  // eggs
  await p.keyboard.type('ohm'); await p.waitForTimeout(300); console.log('ohm', await p.evaluate(() => !!S.egg10.ohm)); await p.evaluate(() => closeModal());
  for (const k of ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']) await p.keyboard.press(k);
  console.log('konami', await p.evaluate(() => !!S.egg10.konami));
  // postcard
  await p.evaluate(() => openExtra10()); await p.waitForTimeout(400); await p.screenshot({ path: 'shots/v106_menu.png' });
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#x10c')]); const path = await dl.path(); const fs = require('fs'); const buf = fs.readFileSync(path); fs.copyFileSync(path, 'shots/v106_card.png');
  console.log('card bytes', buf.length);
  const back = await p.evaluate(async arr => { const t = await readCard10(new Uint8Array(arr).buffer); return JSON.parse(t).name; }, [...buf]);
  console.log('card name', back);
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
