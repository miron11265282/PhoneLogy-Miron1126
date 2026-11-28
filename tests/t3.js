const { chromium } = require('playwright');
const MODEL_ID = process.argv[2] || 's9', FAULTS = (process.argv[3] || 'back_crack,bat_worn,port_lint').split(',');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !m.text().includes('404')) errs.push('CE ' + m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600); await p.evaluate(() => { S.name = S.name || 'Тест'; });
  await p.evaluate(([mid, fs]) => { S.started = true; S.tut = 1; S.day = 3; S.level = 4; S.money = 2000; Object.assign(S.owned, { bit_pl: 1, bit_tri: 1, vinyl: 1, laptop: 1 }); newDay(); const ph = makePhone(mid, fs, { owner: 'me' }); S.phones.push(ph); S.active = ph.uid; }, [MODEL_ID, FAULTS]);
  await p.click('#tPlay'); await p.waitForTimeout(600);
  const M = p.mouse, tag = MODEL_ID, sh = n => p.screenshot({ path: `shots/${tag}_${n}.png` });
  const g = () => p.evaluate(() => { const ph = PH(), P = phoneRect(ph), T = T_(ph); const o = { P, side: ph.side, comps: {}, screws: [], conns: {}, E: edgeRect(ph), H: hingeRect(ph) };
    for (const c of T.comps) { o.comps[c.id] = compRect(ph, c, P); if (c.screws) c.screws.forEach((s, i) => { if (ph.slots[c.id].screws[i] && screwAccessible(ph, c, i) && (c.side === ph.side || c.edgeScrews)) o.screws.push(Object.assign(screwPos(ph, c, i, P), { c: c.id })); }); }
    for (const cn of T.conns) { const r = connRect(ph, cn, P); o.conns[cn.id] = { x: r.x + r.w / 2, y: r.y + r.h / 2, on: ph.conns[cn.id], acc: connAccessible(ph, cn) }; } return o; });
  const hint = async (l) => console.log(l, '| TOAST:', await p.textContent('#toast'));
  const drag = async (a, b2, n = 14) => { await M.move(a[0], a[1]); await M.down(); for (let i = 1; i <= n; i++) { await M.move(a[0] + (b2[0] - a[0]) * i / n, a[1] + (b2[1] - a[1]) * i / n); } await M.up(); await p.waitForTimeout(150); };
  const unglue = async (r, label) => {
    await p.keyboard.press('3'); await M.move(r.x + 20, r.y + 20); await M.down();
    for (let k = 0; k < 3; k++) for (let y = r.y + 30; y < r.y + r.h; y += 50) for (let x = r.x + 20; x < r.x + r.w; x += 40) { await M.move(x, y); await p.waitForTimeout(16); }
    await M.up(); await hint('heat ' + label);
    await p.keyboard.press('4'); await drag([r.x + r.w / 2, r.y + r.h * .8], [r.x + r.w / 2, r.y + r.h * .8 - 80]); await hint('suction');
    await p.keyboard.press('5'); await M.move(r.x, r.y); await M.down();
    const pts = [[r.x, r.y], [r.x + r.w, r.y], [r.x + r.w, r.y + r.h], [r.x, r.y + r.h], [r.x, r.y]];
    for (let k = 0; k < 4; k++) for (let s = 0; s < 4; s++) for (let i = 0; i <= 20; i++) await M.move(pts[s][0] + (pts[s + 1][0] - pts[s][0]) * i / 20, pts[s][1] + (pts[s + 1][1] - pts[s][1]) * i / 20);
    await M.up(); await hint('pry');
  };
  const unscrewAll = async (filter) => { await p.keyboard.press('2'); for (let k = 0; k < 4; k++) { const o = await g(); const ss = o.screws.filter(s => !filter || filter.includes(s.c)); if (!ss.length) break; for (const s of ss) { await M.move(s.x, s.y); await M.down(); await p.waitForTimeout(1200); await M.up(); } } await hint('screws'); };
  const disc = async (id) => { await p.keyboard.press('5'); const o = await g(); const c = o.conns[id]; await M.click(c.x, c.y); await p.waitForTimeout(100); await hint('disc ' + id); };
  const toTray = async (id, slot) => { await p.keyboard.press('1'); const o = await g(); const r = id === 'hinge' ? o.H : o.comps[id]; await drag([r.x + r.w / 2, r.y + r.h / 2], [1004 + (slot % 2) * 104, 168 + Math.floor(slot / 2) * 106]); await hint('lift ' + id); };
  await sh('a'); let o = await g();
  if (o.side === 'back' && o.comps.backglass) {
    await unglue(o.comps.backglass, 'back'); await toTray('backglass', 0); await sh('b_open');
    await unscrewAll(['plate', 'speaker']); await sh('c_screws');
    await toTray('plate', 1); await toTray('speaker', 2);
    await disc('c_bat'); await disc('c_disp'); await sh('d_inside');
    // battery tabs
    await p.keyboard.press('1'); o = await g(); const br = o.comps.battery; for (const f of [.3, .7]) await drag([br.x + br.w * f, br.y + br.h + 4], [br.x + br.w * f, br.y + br.h + 170], 20);
    await hint('tabs'); await toTray('battery', 3); await sh('e_bat');
  }
  if (o.side === 'front' && o.comps.bracket) {
    await unscrewAll(['display']); await unglue(o.comps.display, 'screen'); await sh('b_hinged');
    await unscrewAll(['bracket']); await toTray('bracket', 0); await disc('c_dsp1'); await disc('c_bat'); await disc('c_dsp1'); await disc('c_dsp2'); await sh('c_conn');
    await toTray('hinge', 1); await sh('d_noscreen');
    await unscrewAll(['taptic', 'speaker', 'camera']); await toTray('taptic', 2); await toTray('speaker', 3); await sh('e_parts');
  }
  console.log(errs.join('\n') || 'no errors'); await b.close();
})();
