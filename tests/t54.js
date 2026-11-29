// v11.2 new device types + career
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404|mp3|media/i.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Т'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.level = 6; });
  await p.click('#tPlay'); await p.waitForTimeout(1000); await p.evaluate(() => closeModal());
  const ids = await p.evaluate(() => MODELS.filter(m => /^g11_/.test(m.id)).map(m => m.id));
  console.log('models', ids.join(' '));
  for (const id of ids) { await p.evaluate(id => { S.phones = S.phones.filter(x => x.owner !== 'me'); const ph = makePhone(id, [], { owner: 'me', grime: 0 }); S.phones.push(ph); S.active = ph.uid; ph.side = 'front'; resetView(); refreshPanel(); }, id); await p.waitForTimeout(250); await p.screenshot({ path: `shots/v112_${id}.png`, clip: { x: 300, y: 60, width: 880, height: 820 } }); }
  // disassemble each fully
  const dis = await p.evaluate(ids => ids.map(id => { const ph = makePhone(id, ['bat_worn'], { owner: 'me' }); const T = T_(ph); let n = 0; for (let r = 0; r < 8; r++) for (const c of T.comps.slice().sort((a, b) => b.z - a.z)) { const sl = ph.slots[c.id]; if (!sl.item) continue; if (!c.cov.length || c.cov.every(k => !ph.slots[k] || !ph.slots[k].item)) { sl.screws = sl.screws.map(() => 0); ph.tray.push(sl.item); sl.item = null; n++; } } return id + ':' + n + '/' + T.comps.length; }), ids);
  console.log('disasm', dis.join(' '));
  // career
  const base = await p.evaluate(() => partPrice('battery', MODEL(MODELS[0].id)));
  await p.evaluate(() => { S.stats.fixed = 60; S.level = 6; S.stats.stars = Array(20).fill(4); checkRank11(); }); await p.waitForTimeout(1200);
  console.log('rank', await p.evaluate(() => rank11().id + ' ' + !!document.getElementById('pr11') + ' ' + document.getElementById('rk11').textContent), 'price', base, await p.evaluate(() => partPrice('battery', MODEL(MODELS[0].id))));
  await p.screenshot({ path: 'shots/v112_promo.png' }); await p.evaluate(() => { closeModal(); openCareer11(); }); await p.waitForTimeout(400); await p.screenshot({ path: 'shots/v112_career.png' });
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
