// v12.6 how-to-fix card for every fault
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; S.lang = 'ru'; applyLang(); S.level = 8; S.set.steps = true; });
  await p.click('#tPlay'); await p.waitForTimeout(1200);
  await p.evaluate(() => { closeModal(); newDay(); const j = S.queue.find(j => T_(makePhone(j.model, [], {})).comps.some(c => compDef(makePhone(j.model, [], {}), c.id).kind === 'port')) || S.queue[0]; callCustomer(S.queue.indexOf(j)); acceptJob(); closeModal();
    const ph = PH(); for (const c of T_(ph).comps) { const it = itemOf(ph, c.id); if (it) it.faults = []; } const pc = T_(ph).comps.find(c => compDef(ph, c.id).kind === 'port'); const it = itemOf(ph, pc.id); it.faults = ['port_pin']; it.known = 1; });
  await p.waitForTimeout(1600); console.log('hint', await p.evaluate(() => nextStepText(PH())));
  console.log('card', await p.evaluate(() => (document.getElementById('how12') || {}).innerText));
  await p.screenshot({ path: 'shots/v126_how.png' });
  await p.click('#how12g'); await p.waitForTimeout(400); console.log('opened', await p.evaluate(() => (document.querySelector('#modal h2') || {}).textContent + ' | ' + (document.querySelector('#modal .bnT .pri') || {}).textContent));
  // every fault has text
  console.log('all', await p.evaluate(() => { const miss = Object.keys(FAULTS).filter(f => { const h = how12(f); return !h || !h.full; }); const bench = Object.keys(FAULTS).filter(f => ['bench', 'micro10'].includes(FAULTS[f].fix) && !HOW12[f]); return Object.keys(FAULTS).length + ' missing ' + miss.join(',') + ' bench-without-steps ' + bench.join(','); }));
  console.log(errs.length ? errs.join('\n') : 'no errors'); await b.close(); })();
