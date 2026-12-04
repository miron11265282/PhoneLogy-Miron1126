// v16.6: voice modes and tool sounds run without errors
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.started = true; S.tut = 1; S.m9 = 1; S.name = 'T'; S.set.noEvt = true; }); await p.click('#tPlay'); await p.waitForTimeout(900); await p.evaluate(() => closeModal());
  await p.mouse.click(700, 400);
  console.log(await p.evaluate(async () => { S.set.voice = true; S.set.vmode16 = 'babble'; let done = false; speak('Привет! Почините, пожалуйста?', CHARS[3], () => done = true); await new Promise(r => setTimeout(r, 4000));
    for (const t of ['hand', 'driver', 'heat', 'suction', 'pick', 'brush', 'ipa', 'meter', 'loupe', 'glue']) setTool(t); SFX.scrub('ipa'); SFX.scrub('brush'); SFX.screwOut(); humSet16(true); humSet16(false);
    openSettings(); const s = !!document.getElementById('set16'); return 'mode ' + vmode16() + ' babble done ' + done + ' settings ' + s; }));
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close(); })();
