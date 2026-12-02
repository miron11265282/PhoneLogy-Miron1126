// v16.3: rotation, 3D tilt/flip, cozy light, falling parts, latches, stretching cables
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.lang = 'ru'; applyLang(); S.started = true; S.tut = 1; S.m9 = 1; S.name = 'Тест'; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; S.set.tips12 = false; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => closeModal());
  await p.evaluate(() => { const ph = makePhone('gs20', [], {}); S.phones = [ph]; S.active = ph.uid; ph.side = 'back'; });
  await p.waitForTimeout(400);
  // rotation keeps hit-testing consistent: a screw point maps back to itself
  const r = await p.evaluate(() => { const ph = PH(); VIEW.rot = VIEW.rotT = Math.PI / 2; const c = T_(ph).comps.find(c => c.screws && c.side === 'back'); const sp = screwPos(ph, c, 0); const st = fromPh(sp), back = toPh(st); return { err: Math.hypot(back.x - sp.x, back.y - sp.y).toFixed(3), btn: !!document.getElementById('bRotL16') }; });
  console.log('rot', JSON.stringify(r));
  await p.waitForTimeout(300); await p.screenshot({ path: '/tmp/claude-0/sc/rot16.png' });
  await p.evaluate(() => { VIEW.rot = VIEW.rotT = 0; TILT16.tx = TILT16.ax = .45; TILT16.ty = TILT16.ay = -.5; });
  await p.waitForTimeout(60); await p.screenshot({ path: '/tmp/claude-0/sc/tilt16.png' });
  await p.evaluate(() => { TILT16.tx = TILT16.ty = 0; flipPhone(); }); await p.waitForTimeout(120); await p.screenshot({ path: '/tmp/claude-0/sc/flip16.png' });
  // keyboard rotation + shift wheel
  await p.waitForTimeout(500); await p.keyboard.press(']'); await p.waitForTimeout(400); console.log('key ] rot', await p.evaluate(() => VIEW.rotT.toFixed(2)));
  await p.mouse.move(500, 450); await p.keyboard.down('Shift'); await p.mouse.wheel(0, 100); await p.keyboard.up('Shift'); console.log('shift wheel', await p.evaluate(() => VIEW.rotT.toFixed(2)));
  // loose parts fall out when flipping an open device
  const f = await p.evaluate(async () => { VIEW.rotT = 0; const ph = makePhone('gs20', [], {}); S.phones = [ph]; S.active = ph.uid; ph.side = 'back'; const bg = T_(ph).comps.find(c => c.id === 'backglass'); ph.slots.backglass.free = true; ph.slots.backglass.sealed = false; const n0 = ph.tray.length; flipPhone(); await new Promise(r => setTimeout(r, 400)); return { fell: ph.tray.length - n0, anim: FALL16.length }; });
  console.log('fall', JSON.stringify(f));
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close(); })();
