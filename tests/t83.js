// v15.1 my projects + whitelisted browser
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  let hits = { site: 0, other: 0 };
  await p.route('https://miron11265282.github.io/**', r => { hits.site++; r.fulfill({ contentType: 'text/html', body: '<body style="font:30px sans-serif;background:#f3e6cf"><h1>Miron1126 — мастерская</h1><a id=x href="https://example.com/">bad link</a></body>' }); });
  await p.route('https://example.com/**', r => { hits.other++; r.fulfill({ contentType: 'text/html', body: 'EVIL' }); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.lang = 'ru'; applyLang(); S.started = true; S.tut = 1; S.m9 = 1; S.name = 'Тест'; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; S.set.tips12 = false; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => closeModal());
  console.log('apps on devices', await p.evaluate(() => ['s9', 'g8_tv0', 'p15_mic0', MODELS.find(m => m.fam === 'lp').id].map(id => { const ph = makePhone(id, [], {}); return id + ':' + osApps(ph).filter(a => a.id === 'proj15' || a.id === 'web15').length; }).join(' ')));
  await p.evaluate(() => { const ph = makePhone('s9', [], {}); S.phones = [ph]; S.active = ph.uid; openWeb15(null, ph); }); await p.waitForTimeout(1500);
  console.log('url', await p.inputValue('#wbU15'), 'site hits', hits.site);
  await p.screenshot({ path: 'shots/v151_phone.png' });
  // blocked address
  await p.fill('#wbU15', 'example.com'); await p.press('#wbU15', 'Enter'); await p.waitForTimeout(400);
  console.log('blocked msg', await p.evaluate(() => document.getElementById('wbM15').textContent.slice(0, 60)));
  // link inside the frame to another site must not load (CSP frame-src)
  await p.click('#wbH15'); await p.waitForTimeout(800);
  const f = p.frames().find(fr => fr.url().includes('miron11265282')); if (f) { await f.click('#x').catch(() => {}); } await p.waitForTimeout(800);
  console.log('other hits (must be 0)', hits.other, 'frames', p.frames().map(fr => fr.url().slice(0, 40)).join(' | '));
  await p.evaluate(() => { closeModal(); openWeb15(null, makePhone(MODELS.find(m => m.fam === 'lp').id, [], {})); }); await p.waitForTimeout(1000); await p.screenshot({ path: 'shots/v151_lap.png' });
  await p.evaluate(() => { closeModal(); openProj15(null); }); await p.waitForTimeout(300);
  for (const id of ['phonelogy', 'flashlab', 'techshop', 'mess', 'techverse', 'numerology']) { await p.click(`[data-try=${id}]`); await p.waitForTimeout(150); }
  await p.click('#dmG15'); await p.waitForTimeout(300);
  console.log('num', await p.evaluate(() => document.getElementById('dmO15').textContent));
  await p.screenshot({ path: 'shots/v151_proj.png' });
  console.log('ach', await p.evaluate(() => (S.ach || {}).proj15 || JSON.stringify(Object.keys(S.ach || {}).filter(k => /15/.test(k)))));
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close(); })();
