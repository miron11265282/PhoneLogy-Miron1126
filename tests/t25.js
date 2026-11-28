const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.money = 20000; S.level = 6; });
  await p.click('#tPlay'); await p.waitForTimeout(2000);
  console.log('btn', !!(await p.$('#bWs')));
  await p.keyboard.press('w'); await p.waitForTimeout(200); console.log('modal', await p.evaluate(() => !!UI.modal));
  // furniture
  for (const [f, c] of [['plant', 0], ['cactus', 1], ['sofa', 12], ['plant', 23]]) { await p.click(`[data-fu="${f}"]`); await p.click(`[data-c="${c}"]`); }
  console.log('furn', await p.evaluate(() => JSON.stringify(S.ws.furn)));
  await p.screenshot({ path: 'shots/ws_room.png' });
  await p.click('[data-wt="rooms"]'); for (const r of ['storage', 'rest', 'desk2', 'class']) { const x = await p.$(`[data-rm="${r}"]`); if (x) await x.click(); }
  console.log('rooms', await p.evaluate(() => Object.keys(S.ws.rooms).join(',')));
  await p.click('[data-wt="room"]'); for (const [f, c] of [['fish', 30], ['coffee', 31]]) { await p.click(`[data-fu="${f}"]`); await p.click(`[data-c="${c}"]`); }
  await p.click('[data-wt="care"]'); await p.screenshot({ path: 'shots/ws_care.png' });
  await p.evaluate(()=>{S.ws.dry=3;openWorkshop('care')}); await p.click('#wcWater'); await p.click('#wcFeed'); await p.click('#wcCoffee');
  await p.click('#wcClean'); await p.waitForTimeout(100);
  for (let k = 0; k < 40; k++) { const pt = await p.evaluate(() => { const c = document.getElementById('clCv'); if (!c || !c._sp || !c._sp.length) return null; const r = c.getBoundingClientRect(), s = c._sp[0]; return [r.left + s.x * r.width / 520, r.top + s.y * r.height / 220]; }); if (!pt) break; await p.mouse.click(pt[0], pt[1]); }
  console.log('dirt', await p.evaluate(() => S.ws.dirt));
  console.log('care', await p.evaluate(() => [S.ws.dry, S.ws.fed, S.ws.coffee, S.day].join(',')));
  await p.click('[data-wt="staff"]'); await p.click('#wsHire'); await p.click('#wsAppr'); await p.click('#wsHire');
  console.log('staff', await p.evaluate(() => S.ws.staff.map(s => s.kind).join(',')));
  await p.screenshot({ path: 'shots/ws_staff.png' });
  await p.click('[data-wt="branch"]'); await p.click('#wsBr'); console.log('branch', await p.evaluate(() => JSON.stringify(S.ws.branches)));
  const up = await p.$('[data-up="0"]'); if (up) await up.click();
  await p.screenshot({ path: 'shots/ws_branch.png' });
  await p.click('[data-wt="me"]'); await p.click('[data-mk="beard"][data-mv="1"]'); await p.click('[data-mk="glasses"][data-mv="1"]'); await p.waitForTimeout(400);
  await p.screenshot({ path: 'shots/ws_me.png' });
  await p.click('[data-wt="sign"]'); await p.fill('#sgT', 'Мастерская Мирона'); await p.click('[data-sc="#2a6fc0"]'); await p.click('#sgOk');
  console.log('sign', await p.evaluate(() => document.getElementById('wsSign') && document.getElementById('wsSign').textContent));
  await p.click('[data-wt="care"]'); await p.click('#wcOff'); await p.waitForTimeout(300);
  console.log('dayoff', await p.evaluate(() => S.day + ' ' + S.queue.length + ' ' + (UI.modal ? 1 : 0)));
  const r = await p.evaluate(() => { const out = []; for (let d = 0; d < 8; d++) { const m = S.money; S.day++; newDay(); out.push(S.money - m); } return out.join(' ') + ' | ' + S.ws.staff.map(s => s.kind + s.lvl).join(',') + ' dirt ' + S.ws.dirt; });
  console.log('days', r);
  await p.evaluate(() => closeModal()); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/ws_top.png' });
  console.log('ach', await p.evaluate(() => ['hire', 'teacher', 'branch', 'barista', 'dayoff'].map(a => a + ':' + !!(S.ach && S.ach[a])).join(' ')));
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
