// ===== v11.4 online co-op: two masters on one phone. The host streams the phone; the helper sees it live, can unscrew screws, unplug connectors and point at spots. Uses the existing rooms table =====
const CO11 = { role: null, code: '', peer: '', seen: {}, acts: [], n: 0, ph: null, prev: null, pings: [], busy: 0, t: 0 };
ACH.push(['coop11', 'Вдвоём веселее', 'Better together', 'Почини телефон вместе с другом онлайн', 'Fix a phone together with a friend online']);
const coopCode11 = () => Array.from({ length: 6 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('');
const upRoom11 = st => sbFetch('/rest/v1/rooms', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ id: SB.uid, host: SB.uid, state: st, updated_at: new Date().toISOString() }) });
function coopName11() { return ((S.ava || '') + ' ' + (S.name || tr('Мастер', 'Master'))).trim().slice(0, 24); }
// ---- host ----
async function coopHost11() { if (!(await sbOnline())) return toast(tr('Нет связи с сервером', 'No connection to the server')); const ph = PH(); if (!ph) return toast(tr('Сначала положи телефон на стол', 'Put a phone on the desk first'));
  UI.stream = false; CO11.role = 'host'; CO11.code = coopCode11(); CO11.seen = {}; CO11.helpers = {}; coopPanel11(); hostTick11(); }
async function hostTick11() { if (CO11.role !== 'host') return; const ph = PH();
  try { await upRoom11({ coop11: 1, code11: CO11.code, name: coopName11(), ph: ph ? JSON.parse(JSON.stringify(ph)) : null, v: Date.now() });
    const rows = await sbFetch(`/rest/v1/rooms?select=id,state&state->>coopTo=eq.${SB.uid}&updated_at=gt.${new Date(Date.now() - 30000).toISOString()}`);
    for (const r of rows || []) { const s = r.state || {}; CO11.helpers[r.id] = s.name || '?'; const last = CO11.seen[r.id] || 0; for (const a of (s.acts || []).filter(a => a.n > last).sort((a, b) => a.n - b.n)) { applyAct11(a, s.name); CO11.seen[r.id] = a.n; } }
    coopPanel11(); } catch (e) {}
  setTimeout(hostTick11, 1200); }
function applyAct11(a, who) { const ph = PH(); if (!ph || a.uid !== ph.uid) return; who = who || tr('Помощник', 'Helper');
  if (a.t === 'screw') { const c = compDef(ph, a.c), sl = ph.slots[a.c]; if (!c || !sl || !sl.item || !sl.screws[a.i] || !screwAccessible(ph, c, a.i)) return; sl.screws[a.i] = 0; S.stats.screws++; SFX.screwOut(); pingAt11(a.fx != null ? a : { fx: (c.screws[a.i] || [.5, .5])[0], fy: (c.screws[a.i] || [.5, .5])[1] }, '#7fb3d5'); toast('🤝 ' + who + tr(': открутил винт', ': removed a screw')); refreshPanel0(); }
  if (a.t === 'conn') { if (!T_(ph).conns.some(c => c.id === a.id)) return; toggleConn(ph, a.id); toast('🤝 ' + who + tr(': переключил шлейф', ': toggled a connector')); refreshPanel0(); }
  if (a.t === 'ping') { pingAt11(a, '#f2c14e'); SFX.click && SFX.click(); }
  if (a.t === 'say') toast('🤝 ' + who + ': ' + String(a.m || '').slice(0, 60)); save(); }
function pingAt11(a, col) { if (a.fx == null) return; CO11.pings.push({ fx: a.fx, fy: a.fy, t: performance.now(), col }); }
// ---- helper ----
async function coopJoin11(code) { code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (code.length !== 6) return toast(tr('Код из 6 знаков', 'The code has 6 characters')); if (!(await sbOnline())) return toast(tr('Нет связи с сервером', 'No connection to the server'));
  try { const [r] = await sbFetch(`/rest/v1/rooms?select=id,state&state->>code11=eq.${code}&updated_at=gt.${new Date(Date.now() - 60000).toISOString()}&limit=1`); if (!r || !r.state || !r.state.ph) return toast(tr('Мастерская с таким кодом не найдена', 'No workshop with that code'));
    CO11.role = 'guest'; CO11.peer = r.id; CO11.code = code; CO11.acts = []; CO11.n = Date.now(); CO11.prev = S.active; CO11.peerName = r.state.name; guestShow11(r.state.ph); closeModal(); toast('🤝 ' + tr('Ты помогаешь: ', 'You are helping: ') + (r.state.name || '?')); coopPanel11(); guestTick11(); } catch (e) { toast(tr('Не получилось подключиться', 'Could not connect')); } }
function guestShow11(snap) { if (!snap || !MODELS.find(m => m.id === snap.model)) return; S.phones = S.phones.filter(p => p.owner !== 'coop11'); const ph = Object.assign(snap, { owner: 'coop11', job: null }); S.phones.push(ph); S.active = ph.uid; CO11.ph = ph; }
async function guestTick11() { if (CO11.role !== 'guest') return;
  try { await upRoom11({ coopTo: CO11.peer, name: coopName11(), acts: CO11.acts.slice(-20) });
    const [r] = await sbFetch(`/rest/v1/rooms?select=state&id=eq.${encodeURIComponent(CO11.peer)}`); const s = r && r.state;
    if (!s || !s.coop11) { coopEnd11(tr('Хозяин закрыл мастерскую', 'The host closed the session')); return; }
    if (!s.ph || (CO11.ph && s.ph.uid !== CO11.ph.uid)) { coopEnd11(tr('Ремонт закончен! Спасибо за помощь: +25 опыта', 'Repair finished! Thanks for helping: +25 XP'), true); return; }
    guestShow11(s.ph); } catch (e) {}
  setTimeout(guestTick11, 1000); }
function guestAct11(a) { a.n = ++CO11.n; a.uid = CO11.ph && CO11.ph.uid; CO11.acts.push(a); if (CO11.acts.length > 40) CO11.acts.shift(); }
function coopEnd11(msg, ok) { const was = CO11.role; CO11.role = null; S.phones = S.phones.filter(p => p.owner !== 'coop11'); if (was === 'guest') { S.active = S.phones.find(p => p.uid === CO11.prev) ? CO11.prev : (S.phones[0] && S.phones[0].uid) || null; if (ok) { addXP(25); unlock('coop11'); } upRoom11({ coopTo: null, name: coopName11(), acts: [] }).catch(() => {}); }
  if (was === 'host') sbFetch(`/rest/v1/rooms?id=eq.${SB.uid}`, { method: 'DELETE' }).catch(() => {}); if (msg) toast('🤝 ' + msg); save(); refreshPanel(); coopPanel11(); }
// the helper's clicks become actions for the host instead of changing the local copy
const coopDown11 = e => { if (CO11.role !== 'guest' || UI.modal || UI.screen !== 'game') return; if (!(e.target && e.target.tagName === 'CANVAS' && e.target.closest('#stage'))) return; const ph = PH(); if (!ph || ph.owner !== 'coop11') return;
  e.stopImmediatePropagation(); e.preventDefault(); if (e.type !== 'mousedown') return; const p = toPh(toStage(e)), hs = hitAll(p), P = phoneRect(ph), fx = (p.x - P.x) / P.w, fy = (p.y - P.y) / P.h;
  const sc = hs.find(h => h.type === 'screw'), cn = hs.find(h => h.type === 'conn');
  if (sc && UI.tool === 'driver') { guestAct11({ t: 'screw', c: sc.c, i: sc.i, fx, fy }); SFX.tick(); toast(tr('Откручиваю…', 'Unscrewing…')); }
  else if (cn && (UI.tool === 'hand' || UI.tool === 'pick')) { guestAct11({ t: 'conn', id: cn.id }); SFX.click(); }
  else { guestAct11({ t: 'ping', fx, fy }); pingAt11({ fx, fy }, '#f2c14e'); } };
['mousedown', 'pointerdown', 'mousemove', 'mouseup', 'click'].forEach(ev => addEventListener(ev, e => { if (ev === 'mousemove' || ev === 'mouseup') { if (CO11.role === 'guest' && PH() && PH().owner === 'coop11' && e.target && e.target.tagName === 'CANVAS') e.stopImmediatePropagation(); return; } coopDown11(e); }, true));
// pings drawn on both sides
const _drawFX11c = drawFX; drawFX = function () { _drawFX11c.apply(this, arguments); const ph = PH(); if (!ph || !CO11.pings.length) return; const now = performance.now(), P = phoneRect(ph); CO11.pings = CO11.pings.filter(q => now - q.t < 1800);
  for (const q of CO11.pings) { const k = (now - q.t) / 1800, s = fromPh({ x: P.x + q.fx * P.w, y: P.y + q.fy * P.h }); X.save(); X.strokeStyle = q.col; X.globalAlpha = 1 - k; X.lineWidth = 4; X.beginPath(); X.arc(s.x, s.y, 12 + k * 30, 0, 7); X.stroke(); X.beginPath(); X.arc(s.x, s.y, 5, 0, 7); X.fillStyle = q.col; X.fill(); X.restore(); } };
// never keep somebody else's phone in the save
if (typeof save === 'function') { const _sv11 = save; save = function () { if (CO11.role !== 'guest' && S.phones && S.phones.some(p => p.owner === 'coop11')) S.phones = S.phones.filter(p => p.owner !== 'coop11'); return _sv11.apply(this, arguments); }; }
// the helper has no customer: hide hand-back buttons for the borrowed phone
const _rp11c = refreshPanel; refreshPanel = function () { _rp11c.apply(this, arguments); const ph = PH(); if (!ph || ph.owner !== 'coop11') return; const bt = document.getElementById('pbtns'), tk = document.getElementById('ticket'); if (tk) tk.innerHTML = `<div class="tkh">🤝 ${tr('Помогаешь: ', 'Helping: ')}${esc(CO11.peerName || '?')}</div><p class="dim">${tr('Отвёртка (2) по винту — открутить. Рука по шлейфу — отключить. Клик в любое место — показать другу.', 'Screwdriver (2) on a screw: unscrew. Hand on a connector: unplug. Click anywhere: point it out to your friend.')}</p>`; if (bt) { bt.innerHTML = `<button class="btn" id="co11x">${tr('Выйти из совместной игры', 'Leave co-op')}</button>`; document.getElementById('co11x').onclick = () => coopEnd11(''); } };
// small status pill + menu
function coopPanel11() { let el = document.getElementById('co11'); if (!CO11.role) { if (el) el.remove(); return; } const st = document.getElementById('stage'); if (!st) return; if (!el) { st.insertAdjacentHTML('beforeend', '<div id="co11"></div>'); el = document.getElementById('co11'); }
  const hs = Object.values(CO11.helpers || {}); el.innerHTML = CO11.role === 'host' ? `🤝 ${tr('Код для друга: ', 'Code for a friend: ')}<b>${CO11.code}</b> · ${hs.length ? tr('помогают: ', 'helping: ') + esc(hs.join(', ')) : tr('ждём помощника…', 'waiting for a helper…')} <button id="co11s">✕</button>` : `🤝 ${tr('Помогаешь: ', 'Helping: ')}<b>${esc(CO11.peerName || '?')}</b> <button id="co11s">✕</button>`; document.getElementById('co11s').onclick = () => coopEnd11(''); }
document.head.insertAdjacentHTML('beforeend', `<style>#co11{position:absolute;left:124px;top:262px;width:194px;box-sizing:border-box;z-index:6;background:rgba(47,97,87,.95);color:#fff;font:700 14px Nunito;padding:8px 14px;border-radius:12px;box-shadow:0 6px 16px rgba(0,0,0,.3)}#co11 b{letter-spacing:2px;font-weight:900}#co11 button{margin-left:8px;border:0;background:rgba(255,255,255,.2);color:#fff;border-radius:8px;cursor:pointer;padding:2px 8px}</style>`);
function openCoop11() { modal(`<h2>🤝 ${tr('Ремонт вдвоём', 'Repair together')}</h2><p class="dim">${tr('Один мастер кладёт телефон на стол и получает код. Второй вводит код и видит тот же телефон: может откручивать винты, отключать шлейфы и показывать места кликом.', 'One master puts a phone on the desk and gets a code. The other enters the code and sees the same phone: they can remove screws, unplug connectors and point at spots.')}</p>
  <div class="crow"><b>${tr('Позвать друга', 'Invite a friend')}</b><span>${tr('Нужен телефон на столе', 'You need a phone on the desk')}</span><button class="btn sm pri" id="co11h">${tr('Получить код', 'Get a code')}</button></div>
  <div class="crow"><b>${tr('Помочь другу', 'Help a friend')}</b><input id="co11c" maxlength="6" placeholder="ABC123" style="width:110px;text-transform:uppercase;font:800 16px Nunito;letter-spacing:2px;padding:6px 10px;border-radius:10px;border:2px solid #e6dac4"><button class="btn sm" id="co11j">${tr('Подключиться', 'Join')}</button></div>`, () => { $('#co11h').onclick = () => { closeModal(); coopHost11(); }; $('#co11j').onclick = () => coopJoin11($('#co11c').value); }); }
if (typeof MENU86 !== 'undefined') MENU86[4][2].bCoop11 = [typeof icon9 === 'function' ? icon9('people', 30) : '🤝', 'Ремонт вдвоём', 'Repair together'];
setInterval(() => { const j = document.getElementById('bJournal'); if (j && !document.getElementById('bCoop11')) { j.insertAdjacentHTML('beforebegin', '<button class="tb" id="bCoop11" title="Co-op">🤝</button>'); document.getElementById('bCoop11').onclick = openCoop11; } }, 1000);
if (typeof nextStepText === 'function') { const _ns11c = nextStepText; nextStepText = function () { const ph = PH(); if (ph && ph.owner === 'coop11') return tr('Помогай другу: откручивай винты и показывай места кликом', 'Help your friend: remove screws and point at spots'); return _ns11c.apply(this, arguments); }; }
