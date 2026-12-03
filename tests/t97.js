// v17.5: workshop list, podium, welcome
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.route('**/rest/v1/profiles**', r => { const u = r.request().url(); const rows = [1, 2, 3, 4].map(i => ({ id: 'u' + i, name: 'Мастер' + i, ava: '🧑‍🔧', level: 10 - i, earned: 1000 * i, fixed: 5 * i, tour_pts: 100 - i * 10, shop: {} })); r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(rows) }); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.lang = 'ru'; applyLang(); S.started = true; S.tut = 1; S.m9 = 1; S.name = 'T'; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; S.set.tips12 = false; S.level = 5; });
  await p.click('#tPlay'); await p.waitForTimeout(900); await p.evaluate(() => closeModal());
  const r = await p.evaluate(async () => { const o = {}; o.fn = typeof openWelcome17; openWelcome17(); o.wel = document.querySelectorAll('.wc17').length; closeModal();
    const el = document.createElement('div'); document.body.appendChild(el); try { await ON_T.tour(el); o.pod = el.querySelectorAll('.pod17').length; } catch (e) { o.podErr = String(e); }
    try { await ON_T.visit(el); o.sort = el.querySelectorAll('[data-vs17]').length; o.cards = el.querySelectorAll('.vcard').length; } catch (e) { o.visErr = String(e); } el.remove(); return o; });
  await p.evaluate(() => openWelcome17()); await p.waitForTimeout(500); await p.screenshot({ path: '/tmp/claude-0/sc/u175_wel.png' });
  console.log(JSON.stringify(r)); console.log(errs.length ? errs.join('\n') : 'no errors'); await b.close(); })();
