// v14.1 careful repair: ribbon zone, pick speed, battery heat, care score
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.lang = 'ru'; applyLang(); S.started = true; S.tut = 1; S.m9 = 1; S.name = 'Тест'; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; S.set.tips12 = false; });
  await p.click('#tPlay'); await p.waitForTimeout(1000); await p.evaluate(() => closeModal());
  const r = await p.evaluate(async () => {
    const out = {}; const ph = makePhone('ai12', ['bat_worn'], { grime: 0 }); S.phones = [ph]; S.active = ph.uid; ph.side = 'front';
    S.counter = { id: 'x', ch: CHARS[0].id, model: 'ai12', faults: ['bat_worn'], price: 100, req: {}, phone: ph.uid, accepted: true };
    const c = compDef(ph, 'display'), sl = ph.slots.display; sl.heat.fill(1); sl.gap = true;
    const i = dangerSeg14(ph, c); out.seg = i; const P = phoneRect(ph), rc = compRect(ph, c, P), s = segPoint(rc, i);
    UI.tool = 'pick'; render(1 / 60);
    // fast strokes over the ribbon edge
    let t = 0; for (let k = 0; k < 40 && !itemOf(ph, 'display').faults.includes('screen_lines'); k++) { sl.pry[i] = 0; sl._tore14 = 0; CARE14.lastT = performance.now() - 5; pryMove({ x: s.x + (k % 2 ? 6 : -6), y: s.y + (k % 2 ? 6 : -6) }, 30); }
    out.torn = itemOf(ph, 'display').faults.includes('screen_lines');
    render(1 / 60); out.care = care14(ph);
    // heat over the battery
    const ph2 = makePhone('s9', [], { grime: 0 }); S.phones = [ph2]; S.active = ph2.uid; ph2.side = 'back'; render(1 / 60);
    const b2 = compRect(ph2, compDef(ph2, 'battery')); UI.tool = 'heat'; UI.mouse.down = true; UI.pm = { x: b2.x + b2.w / 2, y: b2.y + b2.h / 2 };
    for (let k = 0; k < 500; k++) tickHeat(1 / 30);
    UI.mouse.down = false; UI.pm = null; out.swollen = itemOf(ph2, 'battery').faults.includes('bat_swollen');
    // clean job bonus
    const res = { stars: 5, tip: 0, pay: 100, notes: [] }; const ph3 = makePhone('s9', [], {}); ph3.care14 = 100; onJobReturn({ id: 'y', ch: CHARS[0].id, model: 's9', faults: [], price: 100, req: {} }, ph3, res); out.bonus = res.tip; out.notes = res.notes.join('|');
    const res2 = { stars: 5, tip: 0, pay: 100, notes: [] }; const ph4 = makePhone('s9', [], {}); ph4.care14 = 40; onJobReturn({ id: 'z', ch: CHARS[0].id, model: 's9', faults: [], price: 100, req: {} }, ph4, res2); out.stars = res2.stars;
    S.phones = [ph]; S.active = ph.uid; UI.tool = 'pick';
    return out; });
  console.log(JSON.stringify(r));
  await p.waitForTimeout(400); await p.screenshot({ path: 'shots/v141_care.png' });
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close(); })();
