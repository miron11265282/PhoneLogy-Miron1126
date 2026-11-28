const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 0; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); });
  await p.click('#tPlay'); await p.waitForTimeout(300);
  // customer phone, locked
  await p.evaluate(() => { const j = genJob(); j.model = 's9'; j.faults = ['spk_dust']; j.says = { spk_dust: FAULTS.spk_dust.say[0] }; j.offer = null; S.counter = j; refreshPanel(); acceptJob(); const ph = PH(); powerTest(); });
  await p.waitForTimeout(300);
  await p.evaluate(() => openPhoneOS()); await p.waitForTimeout(300);
  await p.screenshot({ path: 'shots/os6_lock.png' });
  await p.click('#osAsk'); await p.waitForTimeout(200);
  const code = await p.evaluate(() => osCode(PH()));
  for (const d of code) await p.click(`[data-pk="${d}"]`);
  await p.waitForTimeout(300); await p.screenshot({ path: 'shots/os6_home.png' });
  for (const a of ['msgs', 'gal', 'wifi', 'gps', 'batg', 'av', 'fw', 'ring']) {
    await p.evaluate(a => osOpen(a), a); await p.waitForTimeout(200);
    if (await p.$('#osPeek')) await p.click('#osPeek');
    if (a === 'msgs') { await p.waitForTimeout(100); const m = await p.$('[data-ci]'); if (m) await m.click(); }
    if (a === 'fw') { const u = await p.$('#osUp'); if (u) await u.click(); }
    await p.waitForTimeout(2600);
    if (['msgs', 'gal', 'gps', 'batg'].includes(a)) await p.screenshot({ path: 'shots/os6_' + a + '.png' });
  }
  // mini games
  await p.evaluate(() => osOpen('games')); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/os6_games.png' });
  const ids = await p.evaluate(() => MG.map(g => g.id));
  for (const id of ids) {
    await p.evaluate(id => { osOpen('games'); osPlay(MG.find(g => g.id === id), document.getElementById('osScr')); }, id);
    const cv = await (await p.$('#mgCv')).boundingBox();
    for (let i = 0; i < 12; i++) { await p.mouse.click(cv.x + 20 + Math.random() * (cv.width - 40), cv.y + 20 + Math.random() * (cv.height - 40)); await p.keyboard.press(['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight'][i % 4]); await p.waitForTimeout(60); }
    if (['snake', '2048', 'brick', 'memo'].includes(id)) await p.screenshot({ path: 'shots/mg_' + id + '.png', clip: { x: cv.x - 20, y: cv.y - 40, width: cv.width + 40, height: cv.height + 60 } });
  }
  await p.evaluate(() => closeModal());
  // assembly assist: reinstall back glass over unplugged connector must be blocked
  const r = await p.evaluate(() => {
    const ph = makePhone('s9', [], { owner: 'me', grime: 0 }); S.phones.push(ph); S.active = ph.uid; ph.side = 'back';
    const take = id => { const sl = ph.slots[id]; sl.screws = sl.screws.map(() => 0); ph.tray.push(sl.item); sl.item = null; };
    take('backglass'); take('plate'); ph.conns.c_bat = false;
    installItem(ph, ph.items[ph.tray.find(u => ph.items[u].comp === 'plate')]); // plate goes back, screws loose
    const before = installed(ph, 'backglass');
    installItem(ph, ph.items[ph.tray.find(u => ph.items[u].comp === 'backglass')]);
    return { before, after: installed(ph, 'backglass'), flash: !!(UI.flash && UI.flash.items.length), n: UI.flash && UI.flash.items.length };
  });
  console.log('assist', JSON.stringify(r));
  await p.waitForTimeout(200); await p.screenshot({ path: 'shots/assist.png' });
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
