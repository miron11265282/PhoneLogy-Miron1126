// v13.1 new devices and faults
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, serviceWorkers: 'block' })).newPage();
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.level = 6; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; });
  await p.click('#tPlay'); await p.waitForTimeout(600); await p.evaluate(() => closeModal());
  console.log('models', await p.evaluate(() => MODELS.filter(m => m.id.startsWith('g13_')).length));
  const ids = await p.evaluate(() => MODELS.filter(m => m.id.startsWith('g13_')).map(m => m.id));
  const nf = await p.evaluate(() => { const set = new Set(); MODELS.filter(m => m.id.startsWith('g13_')).forEach(m => { for (let i = 0; i < 40; i++) faultsFor(m).forEach(f => set.add(f)); }); return ['kp_juice', 'bat_ooze', 'ant_bent', 'disp_px', 'disp_burn', 'cam_fog', 'spk_rattle', 'kp_dead', 'tap_weak', 'bat_dead13', 'ant_dust', 'spk_dust13'].filter(f => !set.has(f)); });
  console.log('faults never rolled', nf.join(',') || 'none');
  for (const id of ids.filter((x, i) => i % 2 === 0)) for (const [side, open] of [['front', 0], ['back', 1]]) {
    const r = await p.evaluate(([id, side, open]) => { S.phones = []; const ph = makePhone(id, faultsFor(MODEL(id)).slice(0, 2), { owner: 'me', grime: 0 }); ph.side = side; S.phones.push(ph); S.active = ph.uid; if (open && ph.slots.cover) { const sl = ph.slots.cover; sl.screws = sl.screws.map(() => 0); ph.tray.push(sl.item); sl.item = null; } if (side === 'front') powerTest(); return ph.faults ? 1 : 1; }, [id, side, open]);
    await p.waitForTimeout(200); await p.screenshot({ path: `shots/d13_${id}_${side}.png`, clip: { x: 110, y: 64, width: 840, height: 822 } });
  }
  // queue badge + first repair bonus
  const q = await p.evaluate(async () => { S.phones = []; S.active = null; S.queue = []; const c = genJob(); if (c) { c.model = 'g13_mp30'; S.queue.push(c); } refreshPanel && refreshPanel(); await new Promise(r => setTimeout(r, 1500)); const badge = [...document.querySelectorAll('.queue .qi span')].some(s => /НОВОЕ/.test(s.textContent));
    const m0 = S.money; const ph = makePhone('g13_mp30', [], { owner: c.ch, grime: 0 }); S.phones.push(ph); c.phone = ph.uid; try { onJobReturn(c, ph, { stars: 5 }); } catch (e) { return 'ERR2 ' + e.message; } return [badge, S.money - m0 >= 25, !!(S.t13 && S.t13.mp3)]; }).catch(e => 'ERR ' + e.message);
  console.log('badge/bonus', JSON.stringify(q));
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close();
})();
