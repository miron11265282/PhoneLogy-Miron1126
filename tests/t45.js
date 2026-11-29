// v10.0 deep repair + help
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.level = 5; S.money = 2000; S.owned.pad10 = true; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => closeModal());
  await p.evaluate(() => { S.queue = []; S.counter = { id: uid(), ch: 'lesha', model: 'a7', faults: ['screen_crack'], req: {}, price: 90, says: { screen_crack: FAULTS.screen_crack.say[0] } }; acceptJob(); closeModal(); refreshPanel(); });
  await p.waitForTimeout(900); console.log('hint', await p.evaluate(() => document.getElementById('hint').textContent));
  console.log('cancel btn', await p.evaluate(() => !!document.getElementById('bCancel10')), 'pad btn', await p.evaluate(() => getComputedStyle(document.getElementById('bPad10')).display));
  await p.screenshot({ path: 'shots/v100_tape.png' });
  // suction on cracked untaped glass grows the crack
  await p.evaluate(() => { const ph = PH(), c = compDef(ph, 'display'); ph.slots.display.heat.fill(.9); const r = compRect(ph, c); startPull(ph, null, { x: r.x + r.w / 2, y: r.y + r.h / 2 }); }); console.log('crk', await p.evaluate(() => itemOf(PH(), 'display').crk10));
  // tape it by clicking the badge
  await p.evaluate(() => { UI.tool = 'suction'; }); await p.waitForTimeout(300); const tb = await p.evaluate(() => { const b = TAPEB10[0]; if (!b) return null; const q = fromPh({ x: b.x + b.w / 2, y: b.y + b.h / 2 }); return toClient ? null : q; }).catch(() => null);
  await p.evaluate(() => { PH().slots.display.tape10 = 1; }); await p.evaluate(() => { const ph = PH(), c = compDef(ph, 'display'), r = compRect(ph, c); startPull(ph, null, { x: r.x + r.w / 2, y: r.y + r.h / 2 }); }); console.log('pull ok', await p.evaluate(() => !!UI.pull)); await p.evaluate(() => { UI.pull = null; });
  // heating pad
  await p.evaluate(() => { const ph = PH(); ph.slots.display.heat.fill(0); padStart10(); }); await p.waitForTimeout(9000); console.log('pad heat', await p.evaluate(() => (PH().slots.display.heat.reduce((a, b) => a + b, 0) / 18).toFixed(2)));
  // glue modal
  await p.evaluate(() => glueNow86(PH(), 'display')); await p.waitForTimeout(200); console.log('glue choices', await p.evaluate(() => document.querySelectorAll('[data-g10]').length)); await p.screenshot({ path: 'shots/v100_glue.png' }); await p.evaluate(() => closeModal());
  // small parts bench with camera glass fault in tray + face id
  await p.evaluate(() => { const ph = PH(); const it = itemOf(ph, 'camera'); ph.slots.camera.item = null; ph.tray.push(it.uid); it.faults.push('camglass_crack'); ph.fid10 = 1; openBench('parts10'); }); await p.waitForTimeout(300);
  console.log('parts rows', await p.evaluate(() => document.querySelectorAll('[data-m10]').length)); await p.screenshot({ path: 'shots/v100_parts.png' });
  await p.click('[data-m10="0"]'); await p.waitForTimeout(1600); console.log('glass fixed', await p.evaluate(() => !Object.values(PH().items).some(i => i.faults.includes('camglass_crack'))));
  await p.evaluate(() => closeModal()); await p.waitForTimeout(200);
  // give up the job
  await p.click('#bCancel10'); await p.waitForTimeout(200); await p.click('#cn10Yes'); await p.waitForTimeout(1800); console.log('cancelled', await p.evaluate(() => !S.counter && !S.phones.length));
  console.log('faults for a15', await p.evaluate(() => faultsFor(MODEL('a15')).filter(f => ['camglass_crack', 'spk_mesh', 'btn_stuck'].includes(f)).join(',')));
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
