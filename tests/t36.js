// v8.4b progress & online v8 (Supabase stubbed)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, serviceWorkers: 'block' })).newPage();
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404|Failed to load/.test(m.text())) errs.push(m.text()); });
  const db = { profiles: [{ id: 'x1', name: 'Ашот', ava: '🦊', level: 7, earned: 9000, fixed: 80, day: 30, updated_at: new Date().toISOString(), shop: { five: 40, ach: 30, title: '🔧 Мастер' } }], friends: [], clans: [{ id: 'FIX', name: 'Фиксики', owner: 'x1' }], clan_members: [{ user_id: 'x1', clan_id: 'FIX' }], mods: [{ id: 1, name: 'Тест-мод', author_name: 'Ашот', data: { models: [], clients: [], rules: [{ on: 'day', money: 10, msg: 'hi' }, { on: 'evil', code: 'alert(1)' }] } }], saves: [], daily: [{ day: new Date().toISOString().slice(0, 10), user_id: 'x1', name: 'Ашот', score: 400 }], global_ev: [{ week: 0, user_id: 'x1', amount: 100 }], bugs: [], events: [], chat: [] };
  await p.route('https://zzpppkjjajuexqupcvbw.supabase.co/**', async r => {
    const u = new URL(r.request().url()), m = r.request().method(), body = r.request().postData() ? JSON.parse(r.request().postData()) : null;
    if (u.pathname.startsWith('/auth/')) return r.fulfill({ json: { access_token: 't', refresh_token: 'r', expires_in: 3600, user: { id: 'me1' } } });
    if (u.pathname.endsWith('/rpc/load_save')) { const s = db.saves.find(x => x.code === body.c); return r.fulfill({ json: s ? s.data : null }); }
    const t = u.pathname.split('/').pop(), tb = db[t];
    if (m === 'POST') { for (const x of (Array.isArray(body) ? body : [body])) { x.user_id = x.user_id || 'me1'; tb.push(x); } return r.fulfill({ status: 201, body: '' }); }
    if (m === 'DELETE') { db[t] = tb.filter(x => x.user_id !== 'me1'); return r.fulfill({ status: 204, body: '' }); }
    let rows = tb.slice(); for (const [k, v] of u.searchParams) { if (['select', 'order', 'limit', 'on_conflict'].includes(k)) continue; const op = v.split('.')[0], val = v.slice(v.indexOf('.') + 1); rows = rows.filter(x => op === 'eq' ? String(x[k]) === val : true); }
    return r.fulfill({ json: rows });
  });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.money = 3000; S.level = 6; S.day = 40; S.stats.fixed = 60; S.stats.screws = 600; S.mastery = { phone: 42, laptop: 7 }; });
  await p.click('#tPlay'); await p.waitForTimeout(2600); await p.evaluate(() => closeModal());
  console.log('streak', await p.evaluate(() => JSON.stringify([S.p8.streak, S.p8.lastLogin])), 'evt', await p.evaluate(() => EVT8() && EVT8().id));
  await p.keyboard.press('r'); await p.waitForTimeout(200); await p.click('[data-ti="screw"]'); await p.screenshot({ path: 'shots/v84_titles.png' });
  for (const t of ['mastery', 'shelf', 'stats', 'decal', 'story', 'rules', 'misc']) { await p.click(`[data-pgt="${t}"]`); await p.waitForTimeout(250); await p.screenshot({ path: `shots/v84_${t}.png` }); }
  // decal
  await p.evaluate(() => { const ph = makePhone('s9', [], { owner: 'me' }); S.phones.push(ph); S.active = ph.uid; ph.side = 'back'; refreshPanel(); });
  await p.click('[data-pgt="decal"]'); for (let i = 0; i < 40; i++) await p.click(`[data-dc="${60 + i * 3}"]`); await p.click('#dcA'); await p.click('#dcS');
  await p.evaluate(() => closeModal()); await p.waitForTimeout(400); await p.screenshot({ path: 'shots/v84_decalphone.png' });
  // story editor + rules
  await p.keyboard.press('r'); await p.click('[data-pgt="story"]'); await p.fill('#soN', 'Бабушка Зина'); await p.fill('#soS', 'Внучок, телефон не звонит!'); await p.click('#soA');
  await p.click('[data-pgt="rules"]'); await p.click('#ruA'); console.log('mods', await p.evaluate(() => MODS.map(m => m.name + ':' + (m.rules || []).length).join(',')), 'rules', await p.evaluate(() => activeRules().length));
  console.log('cust', await p.evaluate(() => { for (let i = 0; i < 200; i++) { const j = genJob(); if (j.nick8) return j.nick8 + ' ' + j.model; } return 'none'; }));
  // rare + mastery bonus
  await p.evaluate(() => { S.p8.rare.push({ id: 'gold', d: 1 }, { id: 'chip', d: 2 }); });
  console.log('mastery lv', await p.evaluate(() => mLevel(42) + ' ' + mLevel(3)));
  // online
  await p.evaluate(() => closeModal()); await p.keyboard.press('r'); await p.click('[data-pgt="online"]'); await p.waitForTimeout(800);
  await p.fill('#frN', 'Ашот'); await p.click('#frA'); await p.waitForTimeout(800); await p.screenshot({ path: 'shots/v84_friends.png' }); console.log('friends', db.friends.length);
  for (const t of ['clans', 'cats', 'daily', 'glob', 'cloud', 'mods']) { await p.click(`[data-o8="${t}"]`); await p.waitForTimeout(700); await p.screenshot({ path: `shots/v84_on_${t}.png` }); }
  await p.click('[data-o8="clans"]'); await p.waitForTimeout(600); await p.click('[data-cj="FIX"]'); await p.waitForTimeout(600); console.log('clan', db.clan_members.length, await p.evaluate(() => S.p8.clan));
  await p.click('[data-o8="cats"]'); await p.waitForTimeout(500); await p.click('[data-ct="shop->five"]'); await p.waitForTimeout(500);
  await p.click('[data-o8="glob"]'); await p.waitForTimeout(500); await p.click('#glS'); await p.waitForTimeout(500); console.log('glob', db.global_ev.length);
  await p.click('[data-o8="cloud"]'); await p.waitForTimeout(500); await p.click('#clU'); await p.waitForTimeout(600); console.log('saves', db.saves.length, db.saves[0] && db.saves[0].code);
  await p.click('[data-o8="mods"]'); await p.waitForTimeout(500); await p.click('[data-mdd="0"]'); await p.click('#mdUp'); await p.waitForTimeout(500); console.log('mods db', db.mods.length, 'installed rules', await p.evaluate(() => MODS.find(m => m.name === 'Тест-мод').rules.length));
  await p.click('[data-o8="daily"]'); await p.waitForTimeout(500); await p.click('#dyGo'); await p.waitForTimeout(300);
  await p.evaluate(() => { const ph = PH(); for (const c of T_(ph).comps) { const it = itemOf(ph, c.id); if (it) it.faults = []; } ph.faults = []; }); await p.waitForTimeout(1500); console.log('daily', db.daily.length, await p.evaluate(() => JSON.stringify(S.p8.dailyT)));
  // eggs + bug
  await p.evaluate(() => closeModal()); await p.keyboard.type('miron'); await p.waitForTimeout(300); for (const k of ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']) await p.keyboard.press(k);
  await p.waitForTimeout(400); await p.screenshot({ path: 'shots/v84_retro.png' }); console.log('eggs', await p.evaluate(() => [S.ach.miron, S.ach.konami].map(Boolean).join()));
  await p.evaluate(() => bugReport()); await p.fill('#bgT', 'Тестовая ошибка'); await p.click('#bgS'); await p.waitForTimeout(500); console.log('bugs', db.bugs.length);
  console.log('profile', await p.evaluate(() => JSON.stringify(myProfile().shop)));
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
