// v16.7: 30 small comforts
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.lang = 'ru'; applyLang(); S.started = true; S.tut = 1; S.m9 = 1; S.name = 'Тест'; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; S.set.tips12 = false; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => closeModal());
  await p.evaluate(() => { const ph = makePhone('gs20', [], {}); S.phones = [ph]; S.active = ph.uid; ph.side = 'back'; ph.slots.backglass.free = true; ph.slots.backglass.sealed = false; const T = T_(ph); });
  await p.waitForTimeout(400);
  // double-click the loose back glass with the hand → tray
  const r = await p.evaluate(() => { setTool('hand'); const ph = PH(), c = compDef(ph, 'backglass'), q = compRect(ph, c), s = fromPh({ x: q.x + q.w / 2, y: q.y + q.h / 2 }); const st = document.getElementById('stage').getBoundingClientRect(); const ev = new MouseEvent('dblclick', { bubbles: true, clientX: st.left + s.x * SCALE, clientY: st.top + s.y * SCALE }); document.getElementById('cv').dispatchEvent(ev); return { tray: ph.tray.length }; });
  console.log('dbl remove', JSON.stringify(r));
  await p.waitForTimeout(700); await p.screenshot({ path: '/tmp/claude-0/sc/plus16.png' });
  const r2 = await p.evaluate(() => { const ph = PH(), u = ph.tray[0], cell = trayCell(0); const st = document.getElementById('stage').getBoundingClientRect(); document.getElementById('cv').dispatchEvent(new MouseEvent('dblclick', { bubbles: true, clientX: st.left + (cell.x + cell.w / 2) * SCALE, clientY: st.top + (cell.y + cell.h / 2) * SCALE })); return { tray: ph.tray.length, inst: installed(ph, 'backglass') }; });
  console.log('dbl install', JSON.stringify(r2));
  await p.keyboard.press('Control+0'); await p.keyboard.press('`'); console.log('focus', await p.evaluate(() => document.body.classList.contains('focus16')));
  await p.evaluate(() => openSettings()); console.log('settings', await p.evaluate(() => !!document.getElementById('set16b')));
  await p.evaluate(() => { closeModal(); keys16(); }); console.log('keys card', await p.evaluate(() => document.querySelectorAll('#modal li').length));
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close(); })();
