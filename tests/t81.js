// v14.2 current diagnostics
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.lang = 'ru'; applyLang(); S.started = true; S.tut = 1; S.m9 = 1; S.name = 'Тест'; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; S.set.tips12 = false; S.owned.labpsu = 1; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => closeModal());
  console.log('button', await p.evaluate(() => !!document.getElementById('bPsu14')));
  const run = async (faults, mode, prep) => {
    await p.evaluate(([f, mode, prep]) => { closeModal(); const ph = makePhone('s9', f, { grime: 0 }); S.phones = [ph]; S.active = ph.uid; if (prep === 'nobat') for (const c of T_(ph).conns) if (c.link === 'battery') ph.conns[c.id] = false; PSU14.mode = mode; }, [faults, mode, prep]);
    await p.click('#bPsu14'); await p.waitForTimeout(200); await p.click('#psGo14'); await p.waitForTimeout(5200);
    if (prep === 'nobat') { await p.click('[data-e=cam]'); await p.waitForTimeout(800); }
    return await p.evaluate(() => document.getElementById('psW14').textContent.slice(0, 140));
  };
  console.log('usb ok:', await run([], 'usb'));
  console.log('usb port:', await run(['port_broken'], 'usb'));
  console.log('usb bat:', await run(['bat_worn'], 'usb'));
  console.log('psu needs nobat:', await p.evaluate(() => { closeModal(); return 1; }) && await run([], 'psu'));
  console.log('psu cam dead:', await run(['cam_dead'], 'psu', 'nobat'));
  await p.screenshot({ path: 'shots/v142_psu.png' });
  console.log('psu lines:', await run(['screen_lines'], 'psu', 'nobat'));
  console.log('found', await p.evaluate(() => S.p14.found));
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close(); })();
