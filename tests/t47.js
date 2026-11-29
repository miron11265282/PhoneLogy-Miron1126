// v10.2 customers
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.level = 5; S.set.people = true; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => { closeModal(); S.queue = []; for (let i = 0; i < 4; i++) S.queue.push(genJob()); refreshPanel(); });
  await p.waitForTimeout(800); await p.screenshot({ path: 'shots/v102_sofa.png', clip: { x: 1180, y: 60, width: 420, height: 300 } });
  console.log('flav', await p.evaluate(() => { let n = 0, ex = []; for (let i = 0; i < 300; i++) { const j = genJob(); if (j.flav9) { n++; if (ex.length < 4 && R() < .1) ex.push(j.flav9.ru); } } return n + ' ' + ex.join(' / '); }));
  await p.evaluate(() => { const c = S.queue.shift(); S.counter = c; c.says = {}; for (const f of c.faults) c.says[f] = FAULTS[f].say[0]; acceptJob(); closeModal(); call10 = 149; }); await p.waitForTimeout(1500); console.log('call', await p.evaluate(() => !!document.getElementById('call10'))); await p.screenshot({ path: 'shots/v102_call.png' });
  await p.click('[data-cl="1"]'); console.log('promise', await p.evaluate(() => !!S.counter.promise10));
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
