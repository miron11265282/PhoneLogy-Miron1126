// v12.7 live repair plan + guides
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; S.lang = 'ru'; applyLang(); S.level = 8; });
  await p.click('#tPlay'); await p.waitForTimeout(1200);
  const setup = (fam, fault) => p.evaluate(([fam, fault]) => { if (UI.modal) closeModal(); const m = MODELS.find(m => m.fam === fam && m.type === 'phone'); const j = S.queue[0] || genJob(); if (!S.queue.length) S.queue.push(j); j.model = m.id; j.faults = [fault]; callCustomer(S.queue.indexOf(j)); acceptJob(); closeModal(); const ph = PH(); for (const c of T_(ph).comps) { const it = itemOf(ph, c.id); if (it) { it.faults = it.faults.filter(f => f === fault); if (it.faults.length) it.known = 1; } } return m.name + ' side=' + ph.side; }, [fam, fault]);
  await p.evaluate(() => newDay());
  console.log(await setup('bk', 'screen_crack')); await p.waitForTimeout(1300);
  console.log(await p.evaluate(() => curPlan12(PH()).steps.map((s, i) => (s.done() ? '✓' : '·') + (i + 1) + ' ' + s.t).join('\n')));
  console.log('next:', await p.evaluate(() => nextStepText(PH())));
  await p.screenshot({ path: 'shots/v127_plan_bk.png' });
  // simulate: flip to back, remove back glass by state
  console.log(await p.evaluate(() => { const ph = PH(); ph.side = 'back'; ph.slots.backglass.free = true; return 'after glass free: ' + nextStepText(ph); }));
  await p.waitForTimeout(800); console.log('card:', await p.evaluate(() => document.getElementById('plan12').innerText.replace(/\n/g, ' / ')));
  await p.screenshot({ path: 'shots/v127_plan_bk2.png' });
  await p.click('#pl12b'); await p.waitForTimeout(300); console.log('guide', await p.evaluate(() => document.querySelector('#modal h3').textContent)); await p.screenshot({ path: 'shots/v127_guide.png' });
  await p.evaluate(() => { closeModal(); S.queue = []; refreshPanel(); }); await p.evaluate(() => { const ph = PH(); delete ph.owner; }); 
  console.log(errs.length ? errs.join('\n') : 'no errors'); await b.close(); })();
