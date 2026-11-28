const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(800); await p.evaluate(() => { S.name = S.name || 'Тест'; });
  const shot = n => p.screenshot({ path: 'site/img/' + n + '.jpg', type: 'jpeg', quality: 84 });
  await p.evaluate(() => {
    S.lang = 'ru'; applyLang(); S.started = true; S.tut = 1; S.day = 6; S.level = 5; S.money = 1840; S.xp = 1500; S.set.voice = false; S.stats.stars = [5, 5, 4, 5, 5];
    Object.assign(S.owned, { bit_pl: 1, bit_tri: 1, vinyl: 1, laptop: 1, catbed: 1, plant: 1, mug: 1, duck: 1, cactus: 1, photo: 1, lights: 1 });
    newDay();
    const ph = makePhone('p6', ['back_crack', 'corrosion'], { owner: 'kira' }); S.phones.push(ph); S.active = ph.uid;
    const g = ph.slots.backglass; ph.tray.push(g.item); g.item = null; ph.slots.plate.screws = ph.slots.plate.screws.map(() => 0);
    ph.tray.push(ph.slots.plate.item); ph.slots.plate.item = null; ph.slots.speaker.screws = [0, 0, 1, 1];
    ph.conns.c_bat = false;
    const j = genJob('kira'); j.model = 'p6'; j.faults = ['back_crack', 'corrosion']; j.req = { color: 4 }; j.says = { back_crack: FAULTS.back_crack.say[0], corrosion: FAULTS.corrosion.say[0] }; j.accepted = true; j.phone = ph.uid; S.counter = j;
  });
  await p.click('#tPlay'); await p.waitForTimeout(300);
  await p.evaluate(() => { say(tr('Приве-е-ет! Он упал в лужу, а потом ещё и на плитку… И можно плёнку «Пудра»?', 'Hiii! It fell in a puddle and then on the tiles… And can I get a "Blush" wrap?'), CHAR('kira'), 'happy'); setTool('ipa'); });
  await p.mouse.move(470, 300); await p.waitForTimeout(700); await shot('hero');
  // aiFone hinged
  await p.evaluate(() => { const ph = makePhone('a15', ['screen_crack', 'bat_swollen'], { owner: 'me' }); S.phones.push(ph); S.active = ph.uid; const d = ph.slots.display; d.screws = [0, 0]; d.hinged = true; d.free = true; ph.slots.bracket.screws = [0, 0, 0, 0]; ph.tray.push(ph.slots.bracket.item); ph.slots.bracket.item = null; ph.conns.c_bat = false; S.counter = null; refreshPanel(); setTool('pick'); });
  await p.mouse.move(560, 230); await p.waitForTimeout(500); await shot('aifone');
  // classic lit
  await p.evaluate(() => { const ph = makePhone('se75', [], { owner: 'me', grime: 0 }); ph.shell.front = []; S.phones.push(ph); S.active = ph.uid; ph.side = 'front'; ph.powered = true; setTool('hand'); });
  await p.mouse.move(800, 500); await p.waitForTimeout(400); await shot('classic');
  // customization
  await p.evaluate(() => { const ph = makePhone('a13', [], { owner: 'me', grime: 0 }); S.phones.push(ph); S.active = ph.uid; ph.side = 'back'; openCustomize(); });
  await p.waitForTimeout(200); await p.click('[data-w="12"]'); await p.click('[data-s="cat"]'); await p.click('[data-s="heart"]'); await p.click('[data-s="star"]'); await p.waitForTimeout(200); await shot('custom');
  await p.keyboard.press('Escape');
  // hack
  await p.evaluate(() => { PH().locked = true; openHack(); }); await p.waitForTimeout(4200);
  for (let i = 0; i < 3; i++) { const e = await p.$('.bc.act'); if (e) await e.click(); await p.waitForTimeout(60); }
  await shot('hack');
  console.log(errs.join('\n') || 'no errors'); await b.close();
})();
