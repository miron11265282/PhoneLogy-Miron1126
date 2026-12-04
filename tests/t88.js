// v16.2: no-penalty hints, pick vs connectors, bench guide, hand calibration
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.lang = 'ru'; applyLang(); S.started = true; S.tut = 1; S.m9 = 1; S.name = 'Тест'; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; S.set.tips12 = false; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => closeModal());
  const r = await p.evaluate(() => {
    const ph = makePhone('ai12', [], {}); S.phones = [ph]; S.active = ph.uid; const T = T_(ph);
    // open everything except the battery connector, then unplug the display with the battery still on
    for (const c of T.comps) { const sl = ph.slots[c.id]; if (c.screws) sl.screws = sl.screws.map(() => 0); }
    ph.slots.display.hinged = true; ph.slots.display.free = true;
    const bat = T.conns.find(c => c.link === 'battery'), other = T.conns.find(c => c.link !== 'battery' && connAccessible(ph, c));
    if (ph.slots.bracket) { ph.tray.push(ph.slots.bracket.item); ph.slots.bracket.item = null; }
    const m0 = S.stats.mistakes || 0, f0 = JSON.stringify(Object.values(ph.items).map(i => i.faults));
    UI.tool = 'pick'; toggleConn(ph, other.id);
    const out = { other: other.id, mistakes: (S.stats.mistakes || 0) - m0, faultsSame: f0 === JSON.stringify(Object.values(ph.items).map(i => i.faults)), toast: $('#toast').textContent };
    // master no longer talks about the battery on every crack sound
    SFX.crack(); out.master = ($('#m9R span') || {}).textContent || '';
    return out; });
  console.log(JSON.stringify(r));
  // bench guide + calibration
  const c = await p.evaluate(() => { const ph = PH(); ph.cal = { display: 1, battery: 1, joy: 1 }; ph.powered = true; S.owned.scope = 1; openBench('cal'); return { g: $('#g16').textContent.slice(0, 80), rows: document.querySelectorAll('.cal16').length }; });
  console.log(JSON.stringify(c));
  await p.waitForTimeout(500); await p.screenshot({ path: '/tmp/claude-0/sc/bench16.png' });
  // do the display calibration by clicking targets
  const d = await p.evaluate(async () => { const box = document.querySelector('.cal16[data-k="battery"]'); box.querySelector('button').click(); const cv = box.querySelector('canvas'); const b = cv.getBoundingClientRect(); cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: b.left + 50, clientY: b.top + 50 })); await new Promise(r => setTimeout(r, 2200)); cv.dispatchEvent(new PointerEvent('pointerup', {})); await new Promise(r => setTimeout(r, 100)); return Object.keys(PH().cal); });
  console.log('cal left', d.join(','));
  for (const t of ['scope', 'bga', 'sol', 'micro', 'tools']) { const g = await p.evaluate(t => { openBench(t); return ($('#g16') || {}).textContent || 'NONE'; }, t); console.log(t, g.slice(0, 60)); }
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close(); })();
