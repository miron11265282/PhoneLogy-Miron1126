// v8.0 lab: new appliances, ultrasonic, programmer, NAND, data, USB-C, PSU, video call, returns, station, tools, craft, lost screw
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.money = 5000; S.level = 5; Object.assign(S.owned, { usonic: 1, prog: 1, labpsu: 1, station: 1, bga: 1, magmat: 1 }); });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => { closeModal(); S.counter = null; });
  const put = (id, f) => p.evaluate(([id, f]) => { closeModal(); const ph = makePhone(id, f, { owner: 'me', grime: 0 }); S.phones = [ph]; S.active = ph.uid; refreshPanel(); return ph.uid; }, [id, f]);
  const toTray = kind => p.evaluate(k => { const ph = PH(); const c = T_(ph).comps.find(c => c.kind === k); const sl = ph.slots[c.id]; ph.tray.push(sl.item); sl.item = null; }, kind);
  for (const [id, f] of [['g8_tv0', ['backlight_dead']], ['g8_microwave0', ['magnetron_dead']], ['g8_robovac0', ['vbrush_hair']], ['g8_synth0', ['keybed_dirty']], ['g8_carradio1', ['amp_dead']], ['g8_pedal0', ['pot_crackle']], ['g8_smartspk2', ['mic_deaf']], ['g8_printer1', ['head_clog']]]) {
    await put(id, f); await p.evaluate(() => { PH().side = 'front'; powerTest && powerTest(); }); await p.waitForTimeout(150); await p.screenshot({ path: `shots/v8_${id}_f.png` });
    await p.evaluate(() => { const ph = PH(); ph.side = 'back'; const T = T_(ph); const cv = T.comps.find(c => c.id === 'cover'); if (cv) { ph.slots.cover.screws = ph.slots.cover.screws.map(() => 0); ph.tray.push(ph.slots.cover.item); ph.slots.cover.item = null; } });
    await p.waitForTimeout(150); await p.screenshot({ path: `shots/v8_${id}_b.png` });
  }
  // ultrasonic
  await put('s9', ['corrosion']); await toTray('board'); await p.evaluate(() => openLab('usonic')); await p.click('[data-ti="0"]');
  await p.evaluate(() => document.getElementById('bnG')._go('pro', 6)); await p.waitForTimeout(1900); await p.screenshot({ path: 'shots/v8_usonic.png' });
  console.log('usonic', await p.evaluate(() => $('#usR').textContent));
  // programmer
  await put('g8_tv0', ['bios_corrupt']); await toTray('board'); await p.evaluate(() => openLab('prog')); await p.click('[data-ti="0"]');
  const dot = await p.evaluate(() => document.getElementById('bnG')._dot); await p.click(`[data-dot="${dot}"]`); await p.waitForTimeout(1800);
  const rev = await p.evaluate(() => document.getElementById('bnG')._rev); await p.click(`[data-fw*="_${rev}.bin"]`); await p.waitForTimeout(1800); await p.screenshot({ path: 'shots/v8_prog.png' });
  console.log('prog', await p.evaluate(() => { const ph = PH(); return JSON.stringify(ph.tray.map(u => ph.items[u].faults)); }));
  // NAND
  await put('s9', ['nand_fail']); await toTray('board'); await p.evaluate(() => openLab('nand')); await p.click('[data-ti="0"]');
  for (let i = 0; i < 80; i++) { const t = await p.evaluate(() => +($('#ndT') ? $('#ndT').textContent.replace('°C', '') : 999)); if (t === 999) break; await p.evaluate(v => document.getElementById('bnG')._hold(v), t < 245); if (await p.$('[data-cap]')) break; await p.waitForTimeout(100); }
  const cap = await p.evaluate(() => document.getElementById('bnG')._cap); await p.click(`[data-cap="${cap}"]`); await p.waitForTimeout(1800); await p.screenshot({ path: 'shots/v8_nand.png' });
  console.log('nand', await p.evaluate(() => { const ph = PH(); return JSON.stringify(ph.tray.map(u => ph.items[u].faults)); }));
  // data
  await put('s9', ['nand_fail']); await toTray('board'); await p.evaluate(() => openLab('data')); await p.waitForTimeout(300);
  await p.evaluate(() => { const cv = $('#dtCv'); cv._cells.forEach((c, i) => { if (c.s === 'f') cv._click(i); }); }); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/v8_data.png' });
  console.log('data', await p.evaluate(() => $('#dtR').textContent + ' ' + PH().dataRec));
  // usb-c
  await put('nk3310', []); await toTray('board'); await p.evaluate(() => openLab('usbc')); await p.click('[data-ti="0"]');
  for (let i = 0; i < 30; i++) { const done = await p.evaluate(() => { const cv = $('#sgCv'); if (!cv) return true; cv._hit(cv._lit()); return /Готово/.test($('#sgT').textContent); }); if (done) break; await p.waitForTimeout(20); }
  await p.screenshot({ path: 'shots/v8_usbc.png' }); console.log('usbc', await p.evaluate(() => PH().usbc + ' ' + $('#sgT').textContent));
  // PSU
  await put('s9', ['cap_short']); await toTray('board'); await p.evaluate(() => openLab('psu')); await p.click('[data-ti="0"]'); await p.click('#psGo'); await p.waitForTimeout(900); await p.screenshot({ path: 'shots/v8_psu.png' });
  await p.evaluate(() => { const cv = $('#psCv'); cv._pick(cv._bad); }); console.log('psu', await p.evaluate(() => $('#psR').textContent));
  // video call
  await p.evaluate(() => openLab('call')); await p.waitForTimeout(100); const Q = await p.evaluate(() => REMOTE[LB().callI][1].map((a, i) => a[2] ? i : -1).filter(i => i >= 0));
  for (const i of Q) await p.check(`.vopt input[value="${i}"]`); await p.click('#vcGo'); await p.screenshot({ path: 'shots/v8_call.png' }); console.log('call', await p.evaluate(() => $('#vcR').textContent));
  // returns: buy until defect appears
  await put('s9', ['bat_worn']); const def = await p.evaluate(() => { const ph = PH(); for (let i = 0; i < 60; i++) { buyPart(ph, 'battery'); const it = ph.items[ph.tray[ph.tray.length - 1]]; if (it.defect) return it.uid; ph.tray.pop(); } return null; });
  await p.evaluate(() => openLab('ret')); await p.screenshot({ path: 'shots/v8_ret.png' }); if (def) { await p.click(`[data-rt="${def}"]`); } console.log('ret defect', !!def, await p.evaluate(() => !!S.ach.refund));
  // station, tools, craft
  await p.evaluate(() => { openLab('sta'); }); await p.screenshot({ path: 'shots/v8_station.png' });
  await p.evaluate(() => { openLab('tools'); }); await p.click('[data-br="driver"][data-bv="prem"]'); await p.screenshot({ path: 'shots/v8_tools.png' });
  await p.evaluate(() => { LB().mat = { m: 9, p: 9, c: 9 }; openLab('craft'); }); await p.click('[data-cr="pick"]'); await p.screenshot({ path: 'shots/v8_craft.png' });
  console.log('brand', await p.evaluate(() => JSON.stringify(LB().brand)));
  // lost screw
  await p.evaluate(() => { closeModal(); lostScrew(); }); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/v8_lost.png' });
  const sc = await p.evaluate(() => $('#lsCv')._screw); const bb = await (await p.$('#lsCv')).boundingBox(); await p.mouse.click(bb.x + sc[0] * bb.width / 560, bb.y + sc[1] * bb.height / 300); await p.waitForTimeout(700);
  console.log('lost', await p.evaluate(() => !!S.ach.finder));
  // job extras
  console.log('jobs', await p.evaluate(() => { let u = 0, d = 0, c = 0; for (let i = 0; i < 400; i++) { const j = genJob(); u += !!j.urgent; d += !!j.dataReq; c += !!(j.req && j.req.usbc); } return [u, d, c].join(','); }));
  // key Y opens the lab
  await p.evaluate(() => closeModal()); await p.keyboard.press('y'); console.log('keyY', await p.evaluate(() => !!document.getElementById('lbB')));
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
