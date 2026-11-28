const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, serviceWorkers: 'block' })).newPage();
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !m.text().includes('Failed to load')) errs.push(m.text()); });
  const db = { profiles: [{ id: 'x1', name: 'Ашот', ava: '🦊', level: 7, earned: 9000, fixed: 80, tour_week: 0, tour_pts: 300, shop: { five: 40, ach: 30 } }], chat: [{ id: 1, name: 'Ашот', msg: 'привет', user_id: 'x1' }], trades: [], rooms: [] }; let n = 10;
  await p.route('https://rkoezslxozormipeyutc.supabase.co/**', async r => {
    const u = new URL(r.request().url()), m = r.request().method(), body = r.request().postData() ? JSON.parse(r.request().postData()) : null;
    if (u.pathname.startsWith('/auth/')) return r.fulfill({ json: { access_token: 't', refresh_token: 'r', expires_in: 3600, user: { id: 'me1' } } });
    const t = u.pathname.split('/').pop(); const tb = db[t];
    if (m === 'POST') { const rows = Array.isArray(body) ? body : [body]; for (const x of rows) { const i = tb.findIndex(y => y.id && y.id === x.id); if (i >= 0) Object.assign(tb[i], x); else tb.push(Object.assign({ id: x.id || ++n }, x)); } return r.fulfill({ status: 201, body: '' }); }
    if (m === 'PATCH') { const id = u.searchParams.get('id').slice(3); tb.filter(x => String(x.id) === id).forEach(x => Object.assign(x, body)); return r.fulfill({ status: 204, body: '' }); }
    if (m === 'DELETE') return r.fulfill({ status: 204, body: '' });
    let rows = tb.slice(); for (const [k, v] of u.searchParams) { if (['select', 'order', 'limit'].includes(k)) continue; const [op, val] = [v.split('.')[0], v.slice(v.indexOf('.') + 1)]; rows = rows.filter(x => op === 'eq' ? String(x[k]) === val : true); }
    const o = u.searchParams.get('order'); if (o) { const [k, d] = o.split('.'); rows.sort((a, b) => (d === 'desc' ? -1 : 1) * ((a[k] > b[k]) - (a[k] < b[k]))); }
    return r.fulfill({ json: rows });
  });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.stats.fixed = 3; S.earned = 500; });
  await p.click('#tPlay'); await p.waitForTimeout(800);
  await p.click('#bBoard'); await p.waitForTimeout(800); await p.screenshot({ path: 'shots/on_board.png' });
  console.log('profiles', db.profiles.map(x => x.name).join(','));
  await p.click('[data-ot="chat"]'); await p.waitForTimeout(600); console.log('chatbox', await p.evaluate(() => document.getElementById('onB').textContent.slice(0, 200))); await p.fill('#chI', 'всем привет'); await p.click('#chS'); await p.waitForTimeout(600); await p.screenshot({ path: 'shots/on_chat.png' });
  console.log('chat', db.chat.length);
  await p.evaluate(() => { closeModal(); const ph = makePhone('s9', [], { owner: 'me', grime: 0 }); S.phones.push(ph); S.active = ph.uid; const c = T_(ph).comps.find(c => c.kind === 'battery'); const sl = ph.slots[c.id]; ph.tray.push(sl.item); sl.item = null; openOnline('trade'); });
  await p.waitForTimeout(600); await p.fill('#trN', 'Тест'); await p.click('#trS'); await p.waitForTimeout(800);
  console.log('trades', db.trades.length, await p.evaluate(() => PH().tray.length));
  const tk = await p.$('[data-tk]'); if (tk) { await tk.click(); await p.waitForTimeout(600); } console.log('taken', db.trades[0] && db.trades[0].taken, await p.evaluate(() => PH().tray.length));
  await p.click('[data-ot="visit"]'); await p.waitForTimeout(600); await p.click('[data-vi="0"]'); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/on_visit.png' });
  await p.click('[data-ot="watch"]'); await p.waitForTimeout(600); await p.click('#stB'); await p.waitForTimeout(3500); console.log('rooms', db.rooms.length);
  db.rooms[0].updated_at = new Date().toISOString(); await p.click('[data-ot="watch"]'); await p.waitForTimeout(800); const w = await p.$('[data-wr]'); if (w) await w.click(); await p.waitForTimeout(1500); await p.screenshot({ path: 'shots/on_watch.png' });
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
