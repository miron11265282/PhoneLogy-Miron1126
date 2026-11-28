const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 0; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); });
  await p.click('#tPlay'); await p.waitForTimeout(300);
  const run = async (model, faults, tag) => {
    await p.evaluate(([m, f]) => { const ph = makePhone(m, f, { owner: 'me', grime: 0 }); S.phones.push(ph); S.active = ph.uid; refreshPanel(); powerTest(); }, [model, faults]);
    await p.waitForTimeout(200);
    const btn = await p.$('#bOS'); if (!btn) { errs.push('no bOS for ' + model + ' ' + await p.evaluate(() => PH().powered)); return; }
    await btn.click(); await p.waitForTimeout(300);
    await p.screenshot({ path: 'shots/os_' + tag + '_home.png' });
    const apps = await p.$$eval('[data-app]', a => a.map(x => x.dataset.app));
    for (const a of apps) {
      await p.evaluate(a => osOpen(a), a); await p.waitForTimeout(150);
      const box = await (await p.$('#osScr')).boundingBox();
      if (a === 'disp') for (let i = 0; i < 6; i++) { await p.mouse.click(box.x + 100, box.y + 100); await p.waitForTimeout(60); }
      if (a === 'touch') { await p.mouse.move(box.x + 10, box.y + 60); await p.mouse.down(); for (let y = 60; y < 380; y += 25) for (let x = 10; x < box.width; x += 30) await p.mouse.move(box.x + x, box.y + y); await p.mouse.up(); }
      for (const id of ['osPlay', 'osRec', 'osVib', 'osCh']) { const e = await p.$('#' + id); if (e) await e.click(); }
      for (const k of await p.$$('[data-key]')) await k.click();
      if (a === 'sens') for (let i = 0; i < 70; i++) await p.mouse.move(box.x + 20 + i * 3, box.y + 50 + i * 3);
      if (a === 'gal' && await p.$('#osPeek')) await p.click('#osPeek');
      if (a === 'notes' && await p.$('#osNo')) await p.click('#osNo');
      await p.waitForTimeout(2600);
      if (['cam', 'snd', 'touch', 'gal', 'bat', 'fan', 'stick'].includes(a)) await p.screenshot({ path: 'shots/os_' + tag + '_' + a + '.png' });
    }
    console.log(tag, await p.evaluate(() => JSON.stringify(PH().os)));
    await p.evaluate(() => closeModal());
  };
  await run('a15', ['spk_dust', 'cam_dead'], 'phone');
  await run('a15', [], 'ok');
  for (const fam of ['lp', 'cn', 'cl']) { const id = await p.evaluate(f => MODELS.find(m => m.fam === f).id, fam); await run(id, fam === 'lp' ? ['fan_dust'] : fam === 'cn' ? ['stick_drift'] : ['bat_worn'], fam); }
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
