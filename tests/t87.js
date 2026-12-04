// v15.5 +500 content
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.lang = 'ru'; applyLang(); S.started = true; S.tut = 1; S.m9 = 1; S.name = 'Тест'; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; S.set.tips12 = false; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => closeModal());
  console.log(await p.evaluate(() => JSON.stringify({ c15: MODELS.filter(m => m.id.startsWith('c15_')).length, dupIds: MODELS.length - new Set(MODELS.map(m => m.id)).size, dupNames: MODELS.length - new Set(MODELS.map(m => m.name)).size, chat: CHAT.length, rev: Object.values(REVIEWS).reduce((a, b) => a + b.length, 0), news: NEWS_FLUFF.length, talk: TALK13.length, tips: TIPS13.length, ach15: ACH15.length, achDup: ACH.length - new Set(ACH.map(a => a[0])).size })));
  console.log('build all c15', await p.evaluate(() => MODELS.filter(m => m.id.startsWith('c15_')).map(m => { try { makePhone(m.id, [], {}); return ''; } catch (e) { return m.id + ' ' + e.message; } }).filter(Boolean).join(' ') || 'ok'));
  await p.evaluate(() => { S.p15 = { tests: 30, found: 0, types: {}, desk: { monitor: 2 } }; S.w15 = { visits: 6, tried: {} }; }); await p.waitForTimeout(3500);
  console.log('unlocked', await p.evaluate(() => Object.keys(S.ach || {}).filter(k => /15/.test(k)).join(',')));
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close(); })();
