// v13.10 radio: 34 songs, genre chips, EN titles, files exist
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1400, height: 900 }, serviceWorkers: 'block' })).newPage();
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.tour13 = 1; S.set.voice = false; S.lang = 'ru'; applyLang(); S.set.greet12 = true; });
  await p.click('#tPlay'); await p.waitForTimeout(800); await p.evaluate(() => closeModal());
  console.log('builtin', await p.evaluate(() => BUILTIN.length), 'list', await p.evaluate(() => Radio.list.length));
  await p.evaluate(() => openRadio()); await p.waitForTimeout(900);
  console.log('chips', await p.evaluate(() => document.querySelectorAll('[data-rg13]').length));
  await p.click('[data-rg13="jazz"]'); await p.waitForTimeout(200);
  console.log('jazz visible', await p.evaluate(() => [...document.querySelectorAll('#modal .tracks li')].filter(l => l.style.display !== 'none').length));
  await p.screenshot({ path: 'shots/v1310_radio.png' });
  const srcs = await p.evaluate(() => BUILTIN.map(x => x.src));
  let bad = 0; for (const s of srcs) { const r = await p.request.head('http://localhost:8765/' + s); if (r.status() !== 200) { bad++; console.log('missing', s); } } console.log('files bad', bad);
  await p.evaluate(() => { closeModal(); S.lang = 'en'; applyLang(); Radio.rebuild(); }); console.log('en title', await p.evaluate(() => Radio.list.find(x => x.id === 'r13_1').t));
  await p.evaluate(() => { Radio.el.muted = true; Radio.play(Radio.list.findIndex(x => x.id === 'r13_5')); }); await p.waitForTimeout(1500);
  console.log('plays', await p.evaluate(() => [Radio.el.currentTime > 0.3, Radio.el.duration | 0]));
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close(); })();
