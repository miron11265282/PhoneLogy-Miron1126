// v9.3 content: new retro/future devices render and disassemble, customer flavours
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.level = 6; S.day = 14; });
  await p.click('#tPlay'); await p.waitForTimeout(1500); await p.evaluate(() => closeModal());
  const ids = await p.evaluate(() => MODELS.filter(m => m.id.startsWith('g9_')).map(m => m.id)); console.log('models', ids.length);
  for (const id of ids) { await p.evaluate(id => { const ph = makePhone(id, [], { owner: 'me' }); ph.powered = true; S.phones.push(ph); S.active = ph.uid; ph.side = 'front'; refreshPanel(); }, id); await p.waitForTimeout(250);
    if (/pet90|tape|robot|holo/.test(id) && id.endsWith('0')) await p.screenshot({ path: `shots/v93_${id}.png`, clip: { x: 120, y: 60, width: 1100, height: 840 } });
    const r = await p.evaluate(() => { const ph = PH(), T = T_(ph); let n = 0; for (const c of T.comps.slice().sort((a, b) => b.z - a.z)) { const sl = ph.slots[c.id]; if (sl.item) { sl.screws = sl.screws.map(() => 0); n++; } } return n + ' parts, faults ' + faultsFor(MODEL(ph.model)).length; }); if (/0$/.test(id)) console.log(id, r); }
  const fl = await p.evaluate(() => { let c = 0, d = 0; S.day = 21; S.dev9 = 0; for (let i = 0; i < 200; i++) { const j = genJob(); if (j.flav9) c++; if (j.dev9) d++; } return c + ' flavoured, dev ' + d; }); console.log(fl);
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
