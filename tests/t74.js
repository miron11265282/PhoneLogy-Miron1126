// v13.8 friends (Supabase stubbed)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, serviceWorkers: 'block' })).newPage();
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  const now = new Date().toISOString(), wk = Math.floor(Date.now() / 604800000);
  const db = { profiles: [{ id: 'a1', name: 'Аня', ava: '🦊', level: 5, earned: 3200, fixed: 80, day: 30, shop: { status13: 'Чиню с любовью', show13: ['five'], wk13: { w: wk, n: 40 } }, updated_at: now }, { id: 'b2', name: 'Борис', ava: '🐻', level: 3, earned: 900, fixed: 20, day: 10, shop: { wk13: { w: wk, n: 60 } }, updated_at: '2020-01-01T00:00:00Z' }],
    trades: [{ id: 1, to_name: '✉Тест', taken: false, item: { t: 'gift13', v: 20, from: 'Аня', ava: '🦊' } }, { id: 2, to_name: '✉Тест', taken: false, item: { t: 'note13', msg: 'Привет, мастер!', from: 'Борис' } }], chat: [{ id: 1, name: 'Вика', msg: 'hi' }, { id: 2, name: 'Аня', msg: 'yo' }], rooms: [] };
  let n = 100;
  await p.route('https://rkoezslxozormipeyutc.supabase.co/**', async r => {
    const u = new URL(r.request().url()), m = r.request().method(), body = r.request().postData() ? JSON.parse(r.request().postData()) : null;
    if (u.pathname.startsWith('/auth/')) return r.fulfill({ json: { access_token: 't', refresh_token: 'r', expires_in: 3600, user: { id: 'me1' } } });
    const tb = db[u.pathname.split('/').pop()];
    if (m === 'POST') { for (const x of (Array.isArray(body) ? body : [body])) { const i = tb.findIndex(y => y.id && y.id === x.id); if (i >= 0) Object.assign(tb[i], x); else tb.push(Object.assign({ id: x.id || ++n, taken: false }, x)); } return r.fulfill({ status: 201, body: '' }); }
    if (m === 'PATCH') { const id = u.searchParams.get('id').slice(3); tb.filter(x => String(x.id) === id).forEach(x => Object.assign(x, body)); return r.fulfill({ status: 204, body: '' }); }
    let rows = tb.slice(); for (const [k, v] of u.searchParams) { if (['select', 'order', 'limit'].includes(k)) continue; const op = v.split('.')[0], val = v.slice(v.indexOf('.') + 1);
      rows = rows.filter(x => op === 'eq' ? String(x[k]) === val : op === 'in' ? val.slice(1, -1).split(',').map(s => s.replace(/"/g, '')).includes(String(x[k])) : op === 'ilike' ? String(x[k]).toLowerCase().includes(val.replace(/\*/g, '').toLowerCase()) : true); }
    return r.fulfill({ json: rows });
  });
  await p.goto('http://localhost:8765/play.html?friend=' + encodeURIComponent('Аня')); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.level = 4; S.earned = 1500; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; S.ach = Object.assign(S.ach || {}, { five: 1 }); });
  await p.click('#tPlay'); await p.waitForTimeout(2500); await p.evaluate(() => closeModal());
  console.log('invite added', await p.evaluate(() => JSON.stringify(S.fr13.list)));
  await p.evaluate(() => openFriends13('find')); await p.waitForTimeout(800); await p.fill('#fq13', 'бор'); await p.click('#fs13'); await p.waitForTimeout(600); await p.click('#fr13r [data-ad13]'); await p.waitForTimeout(200);
  console.log('friends', await p.evaluate(() => JSON.stringify(S.fr13.list)), 'recent chips', await p.evaluate(() => document.querySelectorAll('.hub12 [data-ad13]').length));
  await p.screenshot({ path: 'shots/v138_find.png' });
  await p.click('[data-fr13=friends]'); await p.waitForTimeout(900); await p.screenshot({ path: 'shots/v138_friends.png' });
  const m0 = await p.evaluate(() => S.money); await p.click('[data-gf13="Аня"]'); await p.waitForTimeout(500); console.log('gift sent', await p.evaluate(m0 => m0 - S.money, m0), JSON.stringify(db.trades.slice(-1)[0].item));
  await p.click('[data-fr13=inbox]'); await p.waitForTimeout(800); await p.screenshot({ path: 'shots/v138_inbox.png' });
  const m1 = await p.evaluate(() => S.money); await p.click('[data-tk13="1"]'); await p.waitForTimeout(600); console.log('gift taken', await p.evaluate(m1 => S.money - m1, m1), db.trades[0].taken);
  await p.click('[data-fr13=team]'); await p.waitForTimeout(800); console.log('team', await p.evaluate(() => document.getElementById('fr13b').textContent.match(/\d+\/100/)[0])); await p.click('#tm13'); await p.waitForTimeout(300); console.log('team ach', await p.evaluate(() => !!S.ach.team13));
  await p.click('[data-fr13=me]'); await p.waitForTimeout(400); await p.fill('#st13', 'Чиню всё'); await p.click('#ss13b'); await p.click('[data-av13="🐼"]'); await p.waitForTimeout(500); await p.click('[data-sh13="five"]'); await p.waitForTimeout(1200);
  console.log('profile pushed', JSON.stringify((db.profiles.find(x => x.id === 'me1') || {}).shop && { s: db.profiles.find(x => x.id === 'me1').shop.status13, sh: db.profiles.find(x => x.id === 'me1').shop.show13, ava: db.profiles.find(x => x.id === 'me1').ava }));
  await p.screenshot({ path: 'shots/v138_me.png' });
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close();
})();
