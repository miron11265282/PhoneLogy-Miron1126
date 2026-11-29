// ===== v11.0 tidy interface: notifications corner + log, checklist in the side panel, radio off the tray, calmer modals, button feel, cursor, auto night theme, bottom tool dock =====
const U11 = () => S.set || {};
document.head.insertAdjacentHTML('beforeend', `<style>
#modal{background:rgba(24,16,10,.42)!important;backdrop-filter:none!important}
#modal .mbox{box-shadow:0 24px 60px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.5) inset}
#toast{left:952px!important;top:124px!important;width:212px!important;text-align:left!important;font-size:13px!important;line-height:1.3;padding:9px 12px!important;border-radius:12px!important;transform:translateX(12px)!important;background:rgba(30,22,16,.92)!important}
#toast.on{transform:none!important}
#chk10{position:static!important;width:auto!important;left:auto!important;top:auto!important;flex:none;display:flex;flex-wrap:wrap;gap:2px 14px;padding:8px 14px!important;border-radius:16px!important;box-shadow:0 6px 18px rgba(0,0,0,.3)!important}
#chk10 b{width:100%;margin-bottom:0!important}
#hint{font-size:15px}#ticket{font-size:15px}
.btn,.tb,.tool,.mn86t,.flc,.qi{transition:transform .12s ease,box-shadow .12s ease,filter .12s}
.btn:hover,.tb:hover,.mn86t:hover,.flc:hover,.qi:hover{transform:translateY(-1px);filter:brightness(1.04)}
.btn:active,.tb:active,.tool:active,.mn86t:active,.flc:active,.qi:active{transform:translateY(1px) scale(.98)}
#stage button,#stage .tool,#stage .mn86t{cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'%3E%3Cpath d='M9 13V5.5a2 2 0 0 1 4 0V12h.5V4a2 2 0 0 1 4 0v8h.5V6a2 2 0 0 1 4 0v10c0 5-3 9-8 9h-1c-3 0-5-2-7-5l-3-5a2 2 0 0 1 3.4-2z' fill='%23fff4e0' stroke='%232e2018' stroke-width='1.6' stroke-linejoin='round'/%3E%3C/svg%3E") 9 2,pointer!important}
#bell11{position:relative;padding:0 12px}#bell11 em{position:absolute;right:-3px;top:-3px;min-width:16px;height:16px;border-radius:8px;background:#e8743b;color:#fff;font:900 10px/16px Nunito;font-style:normal;text-align:center;padding:0 3px}
.nl11{max-height:60vh;overflow:auto;display:flex;flex-direction:column;gap:6px}.nl11 div{background:#fff;border-radius:12px;padding:8px 12px;box-shadow:0 2px 0 #e6dac4;display:flex;gap:10px}.nl11 small{color:#9a8a74;flex:none;min-width:54px}
body.dock11 #rail{left:50%;top:auto;bottom:10px;transform:translateX(-50%);width:auto;flex-direction:row;gap:6px;padding:6px;border-radius:20px;background:rgba(30,22,16,.55)}
body.dock11 #rail .tool{width:66px;height:62px}
body[data-scr=title] #top>*:not(.logo),body[data-scr=title] #rail,body[data-scr=title] #hint,body[data-scr=title] #bFlip,body[data-scr=title] #bPow,body[data-scr=title] #side{visibility:hidden}
#title{background:radial-gradient(ellipse at 30% 45%,rgba(46,32,24,.2),rgba(20,12,8,.8))!important}
</style>`);

// ---- 1. notifications: one tidy corner, small stuff only goes to the log (bell) ----
const NLOG11 = [];
const MINOR11 = /^(☀️|⛅|🌧|❄️|⛈|📻|📅|🚶|🐈|🎵|💬)|Новое письмо|New letter|заходишь|in a row|Слух|Rumou?r/;
const _toast11 = toast; toast = function (msg) { msg = String(msg); NLOG11.unshift({ t: new Date(), m: msg }); if (NLOG11.length > 60) NLOG11.pop();
  if ((U11().toast11 || 'imp') === 'imp' && MINOR11.test(msg)) { NLOG11.unread = (NLOG11.unread || 0) + 1; bell11(); return; } return _toast11.apply(this, arguments); };
function bell11() { const b = document.getElementById('bell11'); if (b) b.innerHTML = (typeof icon9 === 'function' ? '🔔' : '🔔') + (NLOG11.unread ? `<em>${NLOG11.unread}</em>` : ''); }
function openLog11() { NLOG11.unread = 0; bell11(); modal(`<h2>🔔 ${tr('Уведомления', 'Notifications')}</h2><div class="row3" style="margin-bottom:8px"><button class="btn sm ${(U11().toast11 || 'imp') === 'imp' ? 'pri' : ''}" data-n11="imp">${tr('Всплывают только важные', 'Pop up: important only')}</button><button class="btn sm ${U11().toast11 === 'all' ? 'pri' : ''}" data-n11="all">${tr('Всплывают все', 'Pop up: all')}</button></div><div class="nl11">${NLOG11.map(n => `<div><small>${n.t.toTimeString().slice(0, 5)}</small><span>${esc(n.m)}</span></div>`).join('') || `<p class="dim">${tr('Пока тихо', 'All quiet')}</p>`}</div>`, () => document.querySelectorAll('[data-n11]').forEach(b => b.onclick = () => { S.set.toast11 = b.dataset.n11; save(); openLog11(); })); }
setInterval(() => { const m = document.getElementById('bMenu86'); if (m && !document.getElementById('bell11')) { m.insertAdjacentHTML('beforebegin', '<button class="tb86" id="bell11" title="Notifications">🔔</button>'); document.getElementById('bell11').onclick = openLog11; bell11(); } }, 1000);

// ---- 2. order checklist lives in the side panel, under the ticket ----
setInterval(() => { const el = document.getElementById('chk10'), tk = document.getElementById('ticket'); if (el && tk && el.previousElementSibling !== tk) tk.insertAdjacentElement('afterend', el); }, 300);

// ---- 3. radio / record player off the parts tray, into the free corner under the buttons ----
if (typeof DR10 !== 'undefined') { DR10.x = 196; DR10.y = 828; }

// ---- 4. the toolbar icons must not eat the text of real buttons ----
if (typeof icons9 === 'function') { const _ic11 = icons9; icons9 = function () { const keep = [...document.querySelectorAll('#side .btn[id], #pbtns .btn[id]')].filter(b => ID9[b.id]).map(b => [b.id, ID9[b.id]]); keep.forEach(([id]) => delete ID9[id]); try { return _ic11.apply(this, arguments); } finally { keep.forEach(([id, v]) => ID9[id] = v); } }; }

// ---- 5. morning is morning: an empty queue before anyone came is not evening ----
if (typeof dayPhase === 'function') { const _dp11 = dayPhase; dayPhase = function () { if (!S.queue.length && !S.counter && !(S.today && S.today.served) && !S.relax10) return .05; return _dp11.apply(this, arguments); }; }

// ---- 6. soft click on every button ----
addEventListener('pointerdown', e => { if (U11().click11 === false) return; const b = e.target.closest && e.target.closest('button,.tool,.mn86t'); if (!b || typeof Audio0 === 'undefined' || !Audio0.ctx) return; try { tone(1100 + Math.random() * 120, .025, 'triangle', .035); } catch (er) {} }, true);

// ---- 7. dark theme by itself at night (21:00–6:00) if you are on the warm theme ----
const _apT11 = applyTheme; applyTheme = function () { _apT11.apply(this, arguments); const h = new Date().getHours(); if (U11().autoDark11 !== false && (S.set.theme || 'warm') === 'warm' && (h >= 21 || h < 6)) document.body.dataset.theme = 'dark'; };
setInterval(() => { if (window.S && S.set) applyTheme(); }, 60000);

// ---- 8. tools dock at the bottom (like a real bench mat) ----
function dock11() { document.body.classList.toggle('dock11', !!(S.set && S.set.dock11 !== false)); }
setInterval(dock11, 1000);

// ---- settings rows ----
if (typeof openSettings === 'function') { const _os11 = openSettings; openSettings = function () { _os11.apply(this, arguments); const box = document.querySelector('#modal .mbox'); if (!box) return; const row = (id, ru, en, on) => `<div class="set"><label>${tr(ru, en)}</label><button class="btn sm ${on ? 'pri' : ''}" data-s11="${id}">${on ? tr('Вкл', 'On') : tr('Выкл', 'Off')}</button></div>`;
  const anchor = box.querySelector('.set:last-of-type'); const html = row('click11', 'Звук кнопок', 'Button sounds', U11().click11 !== false) + row('autoDark11', 'Тёмная тема ночью сама', 'Dark theme at night', U11().autoDark11 !== false) + row('dock11', 'Инструменты снизу', 'Tools at the bottom', U11().dock11 !== false) + row('toast11', 'Всплывают только важные уведомления', 'Pop up important notifications only', (U11().toast11 || 'imp') === 'imp');
  if (anchor) anchor.insertAdjacentHTML('beforebegin', html); else box.insertAdjacentHTML('beforeend', html);
  box.querySelectorAll('[data-s11]').forEach(b => b.onclick = () => { const k = b.dataset.s11; if (k === 'toast11') S.set.toast11 = (S.set.toast11 || 'imp') === 'imp' ? 'all' : 'imp'; else if (k === 'dock11') S.set.dock11 = S.set.dock11 === false; else S.set[k] = S.set[k] === false; save(); applyTheme(); dock11(); openSettings(); }); }; }

// ---- 9. distinct icons in the menu instead of three identical gamepads ----
Object.assign(IC9, { cup: '<path d="M7 12h15v7a6 6 0 0 1-6 6h-3a6 6 0 0 1-6-6z" fill="#e8b27a"/><path d="M22 14h2a3 3 0 0 1 0 6h-2M11 5c0 2 2 2 2 4M16 5c0 2 2 2 2 4"/>',
  cards: '<rect x="5" y="8" width="13" height="18" rx="2" fill="#fbf6ec" transform="rotate(-10 11 17)"/><rect x="13" y="6" width="13" height="18" rx="2" fill="#e9a3a3"/><path d="M19 12l1.5 3 3 .5-2.2 2 .5 3-2.8-1.5"/>',
  book: '<path d="M6 7c4-1 7 0 10 2 3-2 6-3 10-2v18c-4-1-7 0-10 2-3-2-6-3-10-2z" fill="#a8c7a0"/><path d="M16 9v18"/>',
  diary: '<rect x="8" y="5" width="17" height="22" rx="2" fill="#e8743b"/><path d="M12 5v22M15 11h7M15 15h7"/>' });
if (typeof MENU86 !== 'undefined') { try { const g3 = MENU86[3][2], set = (g, id, k) => { if (g[id]) { g[id][0] = icon9(k, 30); ID9[id] = k; } };
  set(g3, 'bExtra10', 'cup'); if (g3.bExtra10) { g3.bExtra10[1] = 'Выходной и события'; g3.bExtra10[2] = 'Day off & events'; } set(g3, 'bGames10', 'cards'); set(MENU86[4][2], 'bBook10', 'book'); set(MENU86[2][2], 'bDiary10', 'diary'); } catch (e) {} }

setInterval(() => { if (typeof UI !== 'undefined' && document.body.dataset.scr !== UI.screen) document.body.dataset.scr = UI.screen || ''; }, 250);

// ---- 10. money counts up/down smoothly, with a small +$ chip ----
let mon11 = null, monA11 = 0;
const _updTop11 = updTop; updTop = function () { _updTop11.apply(this, arguments); const el = document.getElementById('money'); if (!el) return; const to = S.money;
  if (mon11 === null || UI.screen !== 'game') { mon11 = to; return; } if (to === mon11) { el.textContent = money(to); return; } const from = mon11, d = to - from, t0 = performance.now(); mon11 = to; cancelAnimationFrame(monA11);
  if (Math.abs(d) >= 5) { const chip = document.createElement('span'); chip.className = 'mc11 ' + (d > 0 ? 'up' : 'dn'); chip.textContent = (d > 0 ? '+' : '−') + money(Math.abs(d)); el.appendChild(chip); setTimeout(() => chip.remove(), 1400); }
  const step = now => { const k = Math.min(1, (now - t0) / 500), v = Math.round(from + d * (1 - Math.pow(1 - k, 3))); el.firstChild && el.firstChild.nodeType === 3 ? el.firstChild.textContent = money(v) : el.insertBefore(document.createTextNode(money(v)), el.firstChild); if (k < 1) monA11 = requestAnimationFrame(step); }; monA11 = requestAnimationFrame(step); };
document.head.insertAdjacentHTML('beforeend', `<style>#money{position:relative}.mc11{position:absolute;left:50%;top:100%;transform:translateX(-50%);font:900 13px Nunito;padding:2px 8px;border-radius:10px;pointer-events:none;animation:mc11 1.4s ease-out forwards;white-space:nowrap}.mc11.up{background:#3f9a5e;color:#fff}.mc11.dn{background:#c9472a;color:#fff}@keyframes mc11{from{opacity:0;transform:translate(-50%,-6px)}15%{opacity:1;transform:translate(-50%,4px)}to{opacity:0;transform:translate(-50%,14px)}}</style>`);
