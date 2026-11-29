// v8.6 clean UI, glue badge, gendered customers
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  console.log('conflicts', await p.evaluate(() => CHARS.filter(c => c.gen && /^g\d/.test(c.id) && ((c.look.kid && c.look.wrink) || (!c.male && (c.look.beard || c.look.mus)) || (!c.male && /Школьник\.|Пенсионер\.|Студент,|Пришёл/.test(c.bio.ru)) || (c.look.kid && /Помнит|Студент/.test(c.bio.ru)))).map(c => c.id + ' ' + c.ru + ' ' + c.bio.ru)));
  console.log('anya', await p.evaluate(() => CHARS.filter(c => c.ru === 'Аня').map(c => c.bio.ru).join(' / ')));
  console.log('gender', await p.evaluate(() => [genderRu('Здрасте! Я сам пришёл! Ну, почти сам.', 0), genderRu('Я забыл(а) пароль', 0), genderRu('Я забыл(а) пароль', 1)].join(' | ')));
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.money = 1500; S.level = 4; S.day = 12; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => { closeModal(); S.queue = [genJob(), genJob()]; callCustomer(0); acceptJob(); });
  await p.waitForTimeout(800); await p.screenshot({ path: 'shots/v86_desk.png' });
  await p.keyboard.press('Tab'); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/v86_menu.png' }); await p.click('[data-mn="bWs"]'); await p.waitForTimeout(300); console.log('menu opens', await p.evaluate(() => !!UI.modal));
  await p.evaluate(() => closeModal());
  // glue: phone with battery placed but not sealed
  await p.evaluate(() => { S.phones = []; const ph = makePhone('s9', [], { owner: 'me' }); S.phones.push(ph); S.active = ph.uid; ph.side = 'back'; const T = T_(ph); for (const c of T.comps.filter(c => c.side === 'back').sort((a, b) => b.z - a.z)) { if (c.kind === 'battery') { ph.slots[c.id].sealed = false; break; } const sl = ph.slots[c.id]; sl.screws = sl.screws.map(() => 0); ph.tray.push(sl.item); sl.item = null; } refreshPanel(); });
  await p.waitForTimeout(600); await p.screenshot({ path: 'shots/v86_glue.png' }); console.log('hint', await p.evaluate(() => document.getElementById('hint').textContent.slice(0, 60)));
  const gb = await p.evaluate(() => { const b = GLUEB[0]; if (!b) return null; const s = document.getElementById('stage').getBoundingClientRect(), k = s.width / 1600; const x = PHC.x + VIEW.px + (b.x + b.w / 2 - PHC.x) * VIEW.z, y = PHC.y + VIEW.py + (b.y + b.h / 2 - PHC.y) * VIEW.z; return { x: s.left + x * k, y: s.top + y * k }; });
  console.log('badge', JSON.stringify(gb)); if (gb) { await p.mouse.click(gb.x, gb.y); await p.waitForTimeout(400); }
  console.log('sealed', await p.evaluate(() => { const ph = PH(), c = T_(ph).comps.find(c => c.kind === 'battery'); return ph.slots[c.id].sealed; }));
  await p.screenshot({ path: 'shots/v86_glued.png' });
  console.log(errs.length ? errs : 'no errors'); await b.close(); })();
