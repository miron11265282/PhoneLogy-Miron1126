// ===== v7.1 ONLINE (Supabase REST): account, live leaderboard, live tournament, chat, part trading, workshop visits, watch a friend's repair =====
const SB = { url: 'https://zzpppkjjajuexqupcvbw.supabase.co', key: 'sb_publishable_tH5659YT99mhzk0edJhu5w_YUxSiD9r', tok: null, uid: null, ok: null };
ACH.push(['online', 'В сети', 'Online', 'Зайди в онлайн', 'Go online'], ['trade', 'Обмен', 'Trade', 'Отправь деталь другу', 'Send a part to a friend'], ['chat', 'Болтун', 'Chatterbox', 'Напиши в общий чат', 'Write in the global chat']);
// v17.6: общий аккаунт всех игр Мирона (src/miron.js, копия MironHub/shared/miron.js). Старый вход plSB переезжает в него сам.
MIRON.init({ game: 'phonelogy', legacy: [{ key: 'plSB', read: d => d && d.ref ? { access_token: d.tok, refresh_token: d.ref, expires_at: Math.floor((d.exp || 0) / 1000), user: d.uid ? { id: d.uid } : null } : null }] });
function sbLoad() { const s = MIRON.user(); if (s) SB.uid = s.id; }
function sbSave() {}
async function sbFetch(path, opt = {}) {
  const h = Object.assign({ apikey: SB.key, 'Content-Type': 'application/json' }, opt.headers || {}); if (SB.tok) h.Authorization = 'Bearer ' + SB.tok;
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 9000);
  try { const r = await fetch(SB.url + path, Object.assign({}, opt, { headers: h, signal: ctl.signal })); clearTimeout(t); const txt = await r.text(); let j = null; try { j = txt ? JSON.parse(txt) : null; } catch (e) {} if (!r.ok) throw new Error((j && (j.message || j.msg || j.error_description)) || r.status); return j; } finally { clearTimeout(t); }
}
function sbTake() {}
async function sbAuth() {
  const ses = await MIRON.session();
  if (!ses) { SB.err = MIRON.error || 'offline'; return false; }
  SB.tok = ses.access_token; SB.uid = ses.user && ses.user.id; SB.exp = ses.expires_at * 1000 - 60000; return true;
}
// достижения уходят в общий профиль (miron_achievements)
{ const _unlock = unlock; unlock = function (id) { const had = S.ach && S.ach[id]; _unlock(id); if (!had && S.ach && S.ach[id]) MIRON.ach('phonelogy', id); }; }
const sbAchSync = () => Object.keys(S.ach || {}).forEach(id => MIRON.ach('phonelogy', id));
async function sbOnline() { if (SB.ok === true && SB.exp > Date.now()) return true; SB.ok = await sbAuth(); if (SB.ok) { unlock('online'); sbAchSync(); } return SB.ok; }
const offMsg = () => `<p class="dim">${tr('Нет связи с сервером. Проверь интернет. Если не помогает, значит, в Supabase не включён анонимный вход.', 'No connection to the server. Check the internet, or anonymous sign-in is off in Supabase.')} ${SB.err ? '(' + esc(SB.err) + ')' : ''}</p>`;
// ---- profile sync (replaces artifact leaderboard) ----
function myProfile() { return { id: SB.uid, name: (S.name || 'Мастер').slice(0, 24), ava: S.ava || '🧑‍🔧', earned: Math.round(S.earned || 0), fixed: S.stats.fixed, level: S.level, day: S.day, tour_week: S.tour ? S.tour.w : 0, tour_pts: S.tour ? S.tour.pts : 0, shop: { decor: S.decor, karma: S.karma || 0, fame: S.fame || 0, ach: Object.keys(S.ach || {}).length, five: S.stats.stars.filter(s => s === 5).length, model: (PH() && PH().model) || null }, updated_at: new Date().toISOString() }; }
let _sbPush = 0;
submitScore = async function () { if (!S.name || Date.now() - _sbPush < 15000) return; _sbPush = Date.now(); if (!(await sbOnline())) return; try { await sbFetch('/rest/v1/profiles', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(myProfile()) }); } catch (e) {} };
setInterval(() => { if (UI.screen === 'game' && S.name && S.stats.fixed > 0) submitScore(); }, 120000);
// ---- online hub ----
function openOnline(tab) {
  tab = tab || 'board'; UI.onTab = tab;
  const T = [['board', '🏅', tr('Рейтинг', 'Leaderboard')], ['tour', '🏆', tr('Турнир', 'Tournament')], ['chat', '💬', tr('Чат', 'Chat')], ['trade', '📦', tr('Обмен', 'Trade')], ['visit', '🏠', tr('Гости', 'Visits')], ['watch', '👀', tr('Смотреть ремонт', 'Watch a repair')], ['all', '🎮', tr('Все игры', 'All games')]];
  modal(`<h2>🌐 ${tr('Онлайн', 'Online')} <small id="onSt">${tr('подключение…', 'connecting…')}</small></h2><div class="bnT">${T.map(t => `<button class="btn ${t[0] === tab ? 'pri' : ''}" data-ot="${t[0]}">${t[1]} ${t[2]}</button>`).join('')}</div><div id="onB" class="bnB"><p class="dim">…</p></div>`, async () => {
    document.querySelectorAll('[data-ot]').forEach(b => b.onclick = () => openOnline(b.dataset.ot));
    const ok = await sbOnline(), el = $('#onB'), st = $('#onSt'); if (!el) return;
    if (st) st.textContent = ok ? '● ' + tr('в сети', 'online') : '○ ' + tr('нет связи', 'offline');
    if (!ok) { el.innerHTML = offMsg(); return; }
    await submitScore(); _sbPush = 0;
    try { await ON_T[tab](el); } catch (e) { el.innerHTML = `<p class="dim">${tr('Ошибка сервера: ', 'Server error: ')}${esc(e.message || e)}</p>`; }
  });
}
const rowsHtml = (rows, val) => rows.map((r, i) => `<div class="crow ${r.id === SB.uid ? 'me' : ''}"><b>${['🥇', '🥈', '🥉'][i] || (i + 1) + '.'}</b><span>${esc(r.ava || '')} ${esc(r.name || '—')}</span><span class="dim">${tr('ур.', 'lv')} ${+r.level || 1}</span><b>${val(r)}</b></div>`).join('') || `<p class="dim">${tr('Пока пусто, будь первым!', 'Empty, be the first!')}</p>`;
const ON_T = {
  // общий зачёт всех игр Мирона и вход в общий аккаунт
  async all(el) {
    const rows = await MIRON.top('all', null, 30) || [];
    el.innerHTML = `<p class="dim">${tr('Один аккаунт на все игры Мирона: PhoneLogy, Signal Lost, CookingMiron1126, Party и Miron Hub. 100 очков за каждую игру и 10 за каждое достижение.', 'One account for all of Miron’s games: PhoneLogy, Signal Lost, CookingMiron1126, Party and Miron Hub. 100 points per game and 10 per achievement.')}</p><p><button class="btn pri" id="onAcc">👤 ${tr('Аккаунт Miron', 'Miron account')}</button></p>` +
      (rows.map(r => `<div class="crow ${r.user_id === SB.uid ? 'me' : ''}"><b>${['🥇', '🥈', '🥉'][r.place - 1] || r.place + '.'}</b><span>${esc(r.name || '—')}</span><span></span><b>${+r.score || 0}</b></div>`).join('') || `<p class="dim">${tr('Пока пусто, будь первым!', 'Empty, be the first!')}</p>`);
    $('#onAcc').onclick = () => MIRON.panel(S.lang);
  },
  async board(el) {
    const by = UI.onBy || 'earned';
    const rows = await sbFetch(`/rest/v1/profiles?select=id,name,ava,level,earned,fixed&order=${by}.desc&limit=50`);
    el.innerHTML = `<div class="row3" style="margin-bottom:8px"><button class="btn sm ${by === 'earned' ? 'pri' : ''}" data-by="earned">💰 ${tr('Заработок', 'Earnings')}</button><button class="btn sm ${by === 'fixed' ? 'pri' : ''}" data-by="fixed">🔧 ${tr('Починено', 'Fixed')}</button><button class="btn sm ${by === 'level' ? 'pri' : ''}" data-by="level">⭐ ${tr('Уровень', 'Level')}</button></div>` + rowsHtml(rows, r => by === 'earned' ? money(r.earned) : by === 'fixed' ? r.fixed : r.level);
    el.querySelectorAll('[data-by]').forEach(b => b.onclick = () => { UI.onBy = b.dataset.by; ON_T.board(el); });
  },
  async tour(el) {
    const T = tourState(); const rows = await sbFetch(`/rest/v1/profiles?select=id,name,ava,level,tour_pts&tour_week=eq.${T.w}&order=tour_pts.desc&limit=50`);
    el.innerHTML = `<p class="dim">${tr('Живой турнир недели: настоящие игроки. Очки дают звёзды, 5★ и выручка.', 'Live weekly tournament with real players. Points come from stars, 5★ and revenue.')}</p>` + rowsHtml(rows, r => r.tour_pts);
  },
  async chat(el) {
    el.innerHTML = `<div id="chL" class="chL"></div><div class="chF"><input id="chI" maxlength="200" placeholder="${tr('Сообщение…', 'Message…')}"><button class="btn pri" id="chS">➤</button></div><p class="dim">${tr('Будь вежлив. Не пиши личные данные.', 'Be kind. Do not share personal info.')}</p>`;
    const draw = async () => { const L0 = $('#chL'); if (!L0) return; const m = await sbFetch('/rest/v1/chat?select=name,msg,created_at,user_id&order=id.desc&limit=50'); if (!$('#chL')) return; L0.innerHTML = m.reverse().map(x => `<div class="${x.user_id === SB.uid ? 'me' : ''}"><b>${esc(x.name)}</b> ${esc(x.msg)}</div>`).join(''); L0.scrollTop = 1e6; };
    const send = async () => { const i = $('#chI'), v = i.value.trim(); if (!v) return; i.value = ''; await sbFetch('/rest/v1/chat', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ name: (S.ava || '') + ' ' + (S.name || 'Мастер').slice(0, 24), msg: v.slice(0, 200), user_id: SB.uid }) }); unlock('chat'); draw(); };
    $('#chS').onclick = send; $('#chI').onkeydown = e => { if (e.key === 'Enter') send(); e.stopPropagation(); };
    await draw(); const iv = setInterval(() => { if (!$('#chL')) return clearInterval(iv); draw().catch(() => {}); }, 4000);
  },
  async trade(el) {
    const ph = PH(); const mine = encodeURIComponent((S.name || '').slice(0, 24));
    const inbox = await sbFetch(`/rest/v1/trades?select=id,item,created_at&to_name=eq.${mine}&taken=eq.false&order=id.desc&limit=20`);
    const parts = ph ? ph.tray.map(u => ph.items[u]).filter(Boolean) : [];
    el.innerHTML = `<h3>📥 ${tr('Тебе прислали', 'Sent to you')}</h3>${inbox.length ? inbox.map(t => `<div class="crow"><span>${esc(t.item.from || '?')}: <b>${esc(L(KINDS[t.item.kind] || KINDS.board))}</b> ${esc(t.item.mname || '')}${t.item.cash ? ' + ' + money(t.item.cash) : ''}</span><button class="btn pri" data-tk="${t.id}">${tr('Забрать', 'Take')}</button></div>`).join('') : `<p class="dim">${tr('Пока ничего', 'Nothing yet')}</p>`}
     <h3 style="margin-top:12px">📤 ${tr('Отправить деталь из лотка', 'Send a part from the tray')}</h3>${parts.length ? `<div class="chF"><select id="trP">${parts.map(it => `<option value="${it.uid}">${esc(L(KINDS[it.kind]))}${it.faults.length && it.known ? ' (брак)' : ''}</option>`).join('')}</select><input id="trN" maxlength="24" placeholder="${tr('Имя мастерской друга', "Friend's workshop name")}"><button class="btn pri" id="trS">${tr('Отправить', 'Send')}</button></div>` : `<p class="dim">${tr('Положи устройство на стол и сними деталь в лоток', 'Put a device on the desk and move a part to the tray')}</p>`}`;
    el.querySelectorAll('[data-tk]').forEach(b => b.onclick = async () => { const t = inbox.find(x => x.id == b.dataset.tk); await sbFetch(`/rest/v1/trades?id=eq.${t.id}`, { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ taken: true }) }); const ph2 = PH(); if (t.item.cash) S.money += t.item.cash; if (ph2 && T_(ph2).comps.some(c => c.kind === t.item.kind) && ph2.tray.length < 14) { const c = T_(ph2).comps.find(c => c.kind === t.item.kind); const it = { uid: uid(), kind: t.item.kind, comp: c.id, faults: (t.item.faults || []).filter(f => FAULTS[f]), dirt: [], isNew: !!t.item.isNew, paid: 0 }; ph2.items[it.uid] = it; ph2.tray.push(it.uid); toast(tr('Деталь в лотке!', 'Part is in the tray!')); } else { S.money += 15; toast(tr('Деталь не подходит к устройству на столе — продана за $15', 'Part does not fit the device on the desk, sold for $15')); } updTop(); save(); ON_T.trade(el); });
    const sb = $('#trS'); if (sb) { $('#trN').onkeydown = e => e.stopPropagation(); sb.onclick = async () => { const n = $('#trN').value.trim(); if (!n) return; const it = ph.items[$('#trP').value]; await sbFetch('/rest/v1/trades', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ from_id: SB.uid, to_name: n, item: { kind: it.kind, faults: it.faults, isNew: !!it.isNew, mname: MODEL(ph.model).name, from: S.name } }) }); ph.tray = ph.tray.filter(u => u !== it.uid); delete ph.items[it.uid]; unlock('trade'); SFX.ding(); toast(tr('Отправлено!', 'Sent!')); save(); ON_T.trade(el); }; }
  },
  async visit(el) {
    const rows = await sbFetch('/rest/v1/profiles?select=id,name,ava,level,earned,fixed,shop,updated_at&order=updated_at.desc&limit=24');
    el.innerHTML = `<p class="dim">${tr('Мастерские, где недавно работали. Загляни в гости!', 'Workshops active recently. Pay a visit!')}</p><div class="vgrid">${rows.map((r, i) => `<button class="vcard" data-vi="${i}"><span class="va">${esc(r.ava || '🧑‍🔧')}</span><b>${esc(r.name)}</b><small>${tr('ур.', 'lv')} ${+r.level || 1} · ${+r.fixed || 0} ${tr('ремонтов', 'repairs')}</small></button>`).join('')}</div><div id="vD"></div>`;
    el.querySelectorAll('[data-vi]').forEach(b => b.onclick = () => { const r = rows[+b.dataset.vi], s = r.shop || {}; $('#vD').innerHTML = `<div class="visit" style="background:${esc((s.decor && s.decor.mat) || '#2f6157')}"><div class="va big">${esc(r.ava || '🧑‍🔧')}</div><div><h3>${esc(r.name)}</h3><p>💰 ${money(r.earned || 0)} · 🔧 ${+r.fixed || 0} · 5★ ${+s.five || 0} · 🏆 ${+s.ach || 0} · ${tr('карма', 'karma')} ${+s.karma || 0}</p>${s.model && MODELS.find(m => m.id === s.model) ? `<p>${tr('Сейчас на столе: ', 'On the desk now: ')}<b>${esc(MODEL(s.model).name)}</b></p>` : ''}<button class="btn pri" id="vGift">🎁 ${tr('Подарить $20', 'Gift $20')}</button></div></div>`; $('#vGift').onclick = async () => { if (S.money < 20) return toast(tr('Не хватает денег', 'Not enough money')); S.money -= 20; updTop(); await sbFetch('/rest/v1/trades', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ from_id: SB.uid, to_name: r.name, item: { kind: 'board', cash: 20, from: S.name, mname: tr('подарок', 'gift') } }) }); toast(tr('Подарок отправлен!', 'Gift sent!')); save(); }; });
  },
  async watch(el) {
    const ph = PH();
    el.innerHTML = `<h3>📡 ${tr('Показать свой ремонт', 'Stream your repair')}</h3><p class="dim">${tr('Друзья увидят твоё устройство и детали в реальном времени.', 'Friends see your device and parts live.')}</p><button class="btn ${UI.stream ? '' : 'pri'}" id="stB">${UI.stream ? tr('Остановить трансляцию', 'Stop streaming') : tr('Начать трансляцию', 'Start streaming')}</button>
     <h3 style="margin-top:12px">👀 ${tr('Сейчас чинят', 'Repairing now')}</h3><div id="wL"><p class="dim">…</p></div><canvas id="wCv" width="520" height="300" style="display:none"></canvas>`;
    $('#stB').onclick = () => { UI.stream = !UI.stream; if (UI.stream) streamTick(); else sbFetch(`/rest/v1/rooms?id=eq.${SB.uid}`, { method: 'DELETE' }).catch(() => {}); ON_T.watch(el); };
    const rooms = await sbFetch(`/rest/v1/rooms?select=id,state,updated_at&updated_at=gt.${new Date(Date.now() - 120000).toISOString()}&limit=20`);
    const wl = $('#wL'); if (!wl) return;
    wl.innerHTML = rooms.filter(r => r.state && r.state.model).map((r, i) => `<div class="crow"><span>${esc(r.state.name || '?')}: <b>${esc((MODELS.find(m => m.id === r.state.model) || { name: '?' }).name)}</b></span><button class="btn" data-wr="${esc(r.id)}">${tr('Смотреть', 'Watch')}</button></div>`).join('') || `<p class="dim">${tr('Сейчас никто не транслирует', 'Nobody is streaming now')}</p>`;
    wl.querySelectorAll('[data-wr]').forEach(b => b.onclick = () => watchRoom(b.dataset.wr));
  },
};
async function streamTick() {
  if (!UI.stream) return; const ph = PH();
  if (ph) { const st = { name: (S.ava || '') + ' ' + S.name, model: ph.model, side: ph.side, inst: T_(ph).comps.filter(c => installed(ph, c.id)).map(c => c.id), tray: ph.tray.map(u => ph.items[u] && ph.items[u].kind), powered: !!ph.powered };
    try { await sbFetch('/rest/v1/rooms', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ id: SB.uid, host: SB.uid, state: st, updated_at: new Date().toISOString() }) }); } catch (e) {} }
  setTimeout(streamTick, 3000);
}
function watchRoom(id) {
  const cv = $('#wCv'); if (!cv) return; cv.style.display = 'block'; const g = cv.getContext('2d');
  const tick = async () => {
    if (!document.getElementById('wCv')) return;
    try {
      const [r] = await sbFetch(`/rest/v1/rooms?select=state&id=eq.${encodeURIComponent(id)}`); const s = r && r.state; if (!s || !MODELS.find(m => m.id === s.model)) return;
      const m = MODEL(s.model); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#2f6157'; g.fillRect(0, 0, 520, 300);
      if (!watchRoom.f || watchRoom.f.model !== s.model) watchRoom.f = makePhone(s.model, [], { owner: 'me', grime: 0 });
      const f = watchRoom.f; f.side = s.side; f.powered = !!s.powered;
      for (const c of T_(f).comps) { const sl = f.slots[c.id]; const want = s.inst.includes(c.id); if (!sl.item && want) { const u = Object.keys(f.items).find(k => f.items[k].comp === c.id); sl.item = u; f.tray = f.tray.filter(x => x !== u); sl.hinged = false; } if (sl.item && !want) { f.tray.push(sl.item); sl.item = null; } }
      const P = phoneRect(f), sc = Math.min(270 / P.h, 240 / P.w); const oldX = X; X = g;
      try { g.save(); g.translate(140 - (P.x + P.w / 2) * sc, 150 - (P.y + P.h / 2) * sc); g.scale(sc, sc); const fl = UI.flash; UI.flash = null; const a0 = f.asm; f.asm = false; drawPhone(f); f.asm = a0; UI.flash = fl; g.restore(); } finally { X = oldX; }
      g.fillStyle = '#fff'; g.font = '800 14px Nunito'; g.fillText(s.name + ' · ' + m.name, 280, 40); g.font = '700 12px Nunito'; g.fillText(tr('Сторона: ', 'Side: ') + s.side + (s.powered ? ' · ⚡' : ''), 280, 62);
      g.fillText(tr('В лотке:', 'In tray:'), 280, 92); (s.tray || []).slice(0, 10).forEach((k, i) => g.fillText('• ' + L(KINDS[k] || KINDS.board), 290, 112 + i * 17));
    } catch (e) {}
    setTimeout(tick, 2500);
  }; tick();
}
// tournament: merge real players
const _openTournamentO = openTournament;
openTournament = function () { _openTournamentO(); const box = document.querySelector('.mbox'); if (box) box.insertAdjacentHTML('beforeend', `<button class="btn pri" id="tLive" style="margin-top:12px">🌐 ${tr('Живой турнир с игроками', 'Live tournament with players')}</button>`); const b = $('#tLive'); if (b) b.onclick = () => openOnline('tour'); };
openBoard = () => openOnline('board');
setInterval(() => { const b = document.getElementById('bBoard'); if (b && b.style.display === 'none') b.style.display = ''; }, 1500);
