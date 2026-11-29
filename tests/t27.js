const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1600, height: 900 }, acceptDownloads: true }); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { localStorage.removeItem('plMods'); S.name = 'Тест'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.money = 3000; S.level = 4; S.day = 2; });
  await p.click('#tPlay'); await p.waitForTimeout(1500); await p.evaluate(() => { closeModal(); S.camp = S.camp || {}; S.camp.shown = S.day; });
  // undo: accept job, act on phone, ctrl+z
  await p.evaluate(() => { S.queue.unshift(genJob()); callCustomer(0); acceptJob(); });
  await p.waitForTimeout(300);
  const u = await p.evaluate(() => { const ph = PH(); const before = JSON.stringify(ph.shell); save(); ph.shell.front = []; ph.flipped = !ph.flipped; S.money -= 50; save(); const mid = S.money; return [before.length, mid]; });
  await p.keyboard.down('Control'); await p.keyboard.press('z'); await p.keyboard.up('Control');
  console.log('undo', u, await p.evaluate(() => S.money + ' ' + JSON.stringify(PH().shell).length + ' ach ' + !!S.ach.undo));
  // key rebinding: map flip 'f' -> 'g'
  await p.keyboard.press('u'); await p.waitForTimeout(200); await p.click('[data-cft="keys"]'); await p.click('[data-ka="f"]'); await p.keyboard.press('g'); await p.waitForTimeout(100);
  await p.screenshot({ path: 'shots/cf_keys.png' });
  console.log('keys', await p.evaluate(() => JSON.stringify(S.set.keys)));
  await p.evaluate(() => closeModal()); const fl0 = await p.evaluate(() => PH().side);
  await p.keyboard.press('g'); await p.waitForTimeout(500); const fl1 = await p.evaluate(() => PH().side);
  await p.keyboard.press('f'); await p.waitForTimeout(500); const fl2 = await p.evaluate(() => PH().side);
  console.log('flip', fl0, fl1, fl2);
  // difficulty
  await p.keyboard.press('u'); await p.click('[data-cft="diff"]'); await p.click('[data-df="hard"]');
  console.log('diff', await p.evaluate(() => { const a = partPrice ? 1 : 0; S.set.diff = 'easy'; const e = DF().pay; S.set.diff = 'hard'; return S.set.diff + ' ' + e + ' ' + DF().pay; }));
  // phone editor
  await p.click('[data-cft="phone"]'); await p.fill('#peN', 'Мирофон X'); await p.click('[data-pc="#e8743b"]'); await p.fill('#peN', 'Мирофон X'); await p.waitForTimeout(100); await p.screenshot({ path: 'shots/cf_phone.png' }); await p.click('#peOk');
  const mid = await p.evaluate(() => { const m = MODELS.find(x => x.mod); return m && m.id + ' ' + m.name + ' ' + m.col; }); console.log('model', mid);
  // disassemble custom model
  const dis = await p.evaluate(() => { const m = MODELS.find(x => x.mod); const ph = makePhone(m.id, faultsFor(m).slice(0, 1), { owner: 'me' }); return ph.uid ? 'ok ' + Object.keys(ph.slots).length : 'fail'; }); console.log('makePhone', dis);
  // client editor
  await p.click('[data-cft="client"]'); await p.fill('#ceN', 'Мирон'); await p.click('[data-ck="glasses"][data-cv="1"]'); await p.fill('#ceN', 'Мирон'); await p.fill('#ceG', 'Привет, я сам автор этой игры!'); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/cf_client.png' }); await p.click('#ceOk');
  const cj = await p.evaluate(() => { const c = CHARS.find(x => x.modc); let j; for (let i = 0; i < 200; i++) { j = genJob(); if (j.ch === c.id) break; } S.queue.unshift(j); return c.id + ' ' + (j.ch === c.id); }); console.log('client', cj);
  await p.evaluate(() => { closeModal(); S.counter = null; S.phones = S.phones.filter(x => x.owner === 'me'); callCustomer(0); }); await p.waitForTimeout(400); await p.screenshot({ path: 'shots/cf_client_game.png' });
  // mods tab: export + import
  await p.evaluate(() => { S.counter = null; openComfort('mods'); });
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-mx="0"]')]); const fs = require('fs'); const path = await dl.path(); const txt = fs.readFileSync(path, 'utf8'); console.log('export', txt.length, JSON.parse(txt).models.length);
  console.log('import', await p.evaluate(t => importMod(t.replace('Мои творения', 'Мод друга')) + ' ' + MODS.length + ' ' + MODELS.filter(m => m.mod).length, txt));
  await p.evaluate(() => openComfort('mods')); await p.screenshot({ path: 'shots/cf_mods.png' });
  // save slots
  await p.click('[data-cft="saves"]'); await p.click('[data-ss="2"]'); console.log('slot', await p.evaluate(() => JSON.stringify(slotInfo(2))));
  await p.screenshot({ path: 'shots/cf_saves.png' });
  await p.evaluate(() => { S.money = 1; save(true); }); await p.click('[data-sl="2"]'); await p.waitForTimeout(1500);
  console.log('loaded', await p.evaluate(() => S.money + ' ' + S.name + ' mods ' + MODELS.filter(m => m.mod).length + ' ' + CHARS.filter(c => c.modc).length));
  // photo
  await p.click('#tPlay').catch(() => {}); await p.waitForTimeout(800);
  const [ph] = await Promise.all([p.waitForEvent('download', { timeout: 5000 }).catch(() => null), p.keyboard.press('F2')]); console.log('photo', !!ph);
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
