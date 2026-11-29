// v12.4 make it yours
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.set.greet12 = false; S.lang = 'ru'; applyLang(); S.level = 6; S.money = 1200; S.owned.catbed = 1; S.stats.fixed = 12; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => { closeModal(); newDay(); S.queue = []; S.counter = null; refreshPanel(); });
  await p.evaluate(() => openDeco12()); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/v124_hub.png' });
  for (const [k, v] of [['pat12', 'stars'], ['frm12', 'wood'], ['mug12', '1'], ['nb12', '4'], ['pf12', 'gold']]) await p.click(`#modal [data-k="${k}"][data-v="${v}"]`);
  console.log('set', await p.evaluate(() => JSON.stringify([S.set.pat12, S.set.frm12, S.set.mug12, S.set.nb12, S.set.pf12]) + ' ach ' + (S.ach || S.achs ? 'ok' : '')));
  await p.click('#tr12'); console.log('treat', await p.evaluate(() => D12().treats + ' $' + S.money));
  await p.evaluate(() => { closeModal(); S.set.amb12 = 'rain'; for (let d = 0; d < 18; d++) { S.day++; water12(); } }); await p.waitForTimeout(1200);
  console.log('plant', await p.evaluate(() => D12().plant + ' ' + document.getElementById('plant12').textContent + ' gar ' + !!document.getElementById('gar12') + ' rain ' + !!document.getElementById('rain12') + ' frame ' + document.getElementById('pcard').className));
  await p.waitForTimeout(5200); console.log('tro', await p.evaluate(() => JSON.stringify(D12().tro)));
  await p.screenshot({ path: 'shots/v124_desk.png' });
  await p.evaluate(() => { openMenu86(); }); await p.waitForTimeout(200); console.log('menu tile', await p.evaluate(() => !!document.querySelector('.mn12 [data-mn=bDeco12]')));
  await p.evaluate(() => shelf12()); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/v124_shelf.png' });
  console.log(errs.length ? errs.join('\n') : 'no errors'); await b.close(); })();
