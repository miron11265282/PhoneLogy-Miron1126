// v12.3 clear menu
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.set.greet12 = false; S.lang = 'ru'; applyLang(); S.level = 6; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => { closeModal(); newDay(); });
  await p.click('#bMenu86'); await p.waitForTimeout(400); await p.screenshot({ path: 'shots/v123_menu_home.png' });
  console.log('home tiles', await p.evaluate(() => document.querySelectorAll('.mn12 .t').length));
  await p.click('.mn12 [data-tab=prog]'); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/v123_menu_prog.png' });
  console.log('fit', await p.evaluate(() => { const m = document.querySelector('.mn12 main'); return m.scrollHeight <= m.clientHeight + 2; }));
  await p.click('.mn12 [data-pin=bAch]'); console.log('fav', await p.evaluate(() => JSON.stringify(S.set.fav12)));
  await p.fill('#ms12', 'чай'); await p.waitForTimeout(150); console.log('search', await p.evaluate(() => [...document.querySelectorAll('.mn12 .t b')].map(x => x.textContent).join(',')));
  await p.keyboard.press('Enter'); await p.waitForTimeout(400); console.log('opened', await p.evaluate(() => (document.querySelector('#modal h2') || {}).textContent));
  await p.evaluate(() => closeModal()); await p.keyboard.press('Tab'); await p.waitForTimeout(300); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(150); console.log('tab', await p.evaluate(() => TAB12)); await p.screenshot({ path: 'shots/v123_menu_tab.png' });
  let total = 0; for (const t of ['work', 'shop', 'story', 'rest', 'prog', 'set']) { await p.evaluate(t => { TAB12 = t; document.getElementById('ms12').value = ''; fill12(); }, t); total += await p.evaluate(() => document.querySelectorAll('.mn12 .t').length); } console.log('all tiles', total, 'top buttons', await p.evaluate(() => [...document.querySelectorAll('#top .tb')].filter(b => !['bMenu86', 'bell11'].includes(b.id)).length));
  await p.keyboard.press('Escape'); await p.waitForTimeout(200); console.log('closed', await p.evaluate(() => !UI.modal));
  console.log(errs.length ? errs.join('\n') : 'no errors'); await b.close(); })();
