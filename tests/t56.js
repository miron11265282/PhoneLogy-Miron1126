// v11.4 co-op: host + helper on a fake Supabase rooms table
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const rooms = {}; let uidN = 0;
  const stub = async r => { const u = new URL(r.request().url()), m = r.request().method(), q = u.searchParams;
    if (u.pathname.startsWith('/auth/v1/')) { const id = 'u' + (++uidN) + '-0000'; return r.fulfill({ json: { access_token: 't' + id, refresh_token: 'r' + id, expires_in: 3600, user: { id } } }); }
    if (u.pathname === '/rest/v1/rooms') { const auth = (r.request().headers().authorization || '').replace('Bearer t', '');
      if (m === 'POST') { const body = JSON.parse(r.request().postData()); rooms[body.id] = { id: body.id, state: body.state, updated_at: body.updated_at }; return r.fulfill({ status: 201, body: '' }); }
      if (m === 'DELETE') { delete rooms[(q.get('id') || '').replace('eq.', '')]; return r.fulfill({ status: 204, body: '' }); }
      let list = Object.values(rooms); for (const [k, v] of q.entries()) { if (k === 'select' || k === 'limit' || k === 'updated_at') continue; const val = v.replace(/^eq\./, ''); if (k === 'id') list = list.filter(x => x.id === val); const mm = k.match(/^state->>(\w+)$/); if (mm) list = list.filter(x => x.state && String(x.state[mm[1]]) === val); }
      return r.fulfill({ json: list }); }
    return r.fulfill({ json: [] }); };
  const mk = async name => { const ctx = await b.newContext({ viewport: { width: 1600, height: 900 } }); await ctx.route('https://zzpppkjjajuexqupcvbw.supabase.co/**', stub); const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.errs = errs;
    await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600); await p.evaluate(n => { S.name = n; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.level = 6; }, name); await p.click('#tPlay'); await p.waitForTimeout(900); await p.evaluate(() => closeModal()); return p; };
  const h = await mk('Хозяин'), g = await mk('Помощник');
  await h.evaluate(() => { const ph = makePhone('k33', [], { owner: 'me', grime: 0 }); S.phones.push(ph); S.active = ph.uid; ph.side = T_(ph).view; resetView(); refreshPanel(); });
  await h.evaluate(() => coopHost11()); await h.waitForTimeout(1500); const code = await h.evaluate(() => CO11.code); console.log('code', code);
  await g.evaluate(c => coopJoin11(c), code); await g.waitForTimeout(1800);
  console.log('guest', await g.evaluate(() => CO11.role + ' ' + (PH() && PH().owner) + ' ' + PH().model));
  // guest unscrews a reachable screw via an action
  const target = await h.evaluate(() => { const ph = PH(); for (const c of T_(ph).comps) { const sl = ph.slots[c.id]; if (sl.item && !c.cov.length && !(c.screws && c.screws.length)) { ph.tray.push(sl.item); sl.item = null; } } for (const c of T_(ph).comps) { const sl = ph.slots[c.id]; if (!sl.item || !c.screws) continue; for (let i = 0; i < c.screws.length; i++) if (sl.screws[i] && screwAccessible(ph, c, i)) return { c: c.id, i }; } return null; });
  console.log('target', JSON.stringify(target));
  if (target) await g.evaluate(t => guestAct11({ t: 'screw', c: t.c, i: t.i, fx: .5, fy: .5 }), target);
  await g.evaluate(() => guestAct11({ t: 'ping', fx: .3, fy: .3 })); await g.waitForTimeout(3500);
  console.log('host screw', await h.evaluate(t => t ? PH().slots[t.c].screws[t.i] : 'none', target), 'helpers', await h.evaluate(() => JSON.stringify(CO11.helpers)));
  await h.screenshot({ path: 'shots/v114_host.png' }); await g.screenshot({ path: 'shots/v114_guest.png' });
  await h.evaluate(() => { S.phones = S.phones.filter(p => p.uid !== S.active); S.active = null; }); await g.waitForTimeout(3500);
  console.log('guest after', await g.evaluate(() => String(CO11.role) + ' ' + S.phones.filter(p => p.owner === 'coop11').length + ' ach ' + !!(S.ach && S.ach.coop11)));
  console.log(h.errs.concat(g.errs).length ? h.errs.concat(g.errs) : 'no errors'); await b.close(); })();
