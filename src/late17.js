// ===== v17.5: список онлайн-мастерских (сортировка и поиск), пьедестал недели, приветствие v17 =====
// ---- workshops list: sort + search ----
{ const _v17 = ON_T.visit; ON_T.visit = async function (el) {
  const sort = UI.vSort17 || 'updated_at', orig = sbFetch;
  sbFetch = (u, o) => orig(typeof u === 'string' ? u.replace('order=updated_at.desc&limit=24', 'order=' + sort + '.desc&limit=48') : u, o);
  try { await _v17.call(this, el); } finally { sbFetch = orig; }
  const S17 = [['updated_at', tr('Недавние', 'Recent')], ['level', tr('По уровню', 'By level')], ['earned', tr('По доходу', 'By income')], ['fixed', tr('По ремонтам', 'By repairs')]];
  el.insertAdjacentHTML('afterbegin', `<div class="row3" style="margin-bottom:8px;flex-wrap:wrap">${S17.map(s => `<button class="btn sm ${sort === s[0] ? 'pri' : ''}" data-vs17="${s[0]}">${s[1]}</button>`).join('')}<input id="vq17" type="search" autocomplete="off" aria-label="${tr('Поиск мастерской', 'Search a workshop')}" placeholder="${tr('Найти мастерскую…', 'Find a workshop…')}" style="flex:1;min-width:140px;border:0;border-radius:999px;padding:9px 16px;font:700 14px inherit;background:#fff3e0;box-shadow:inset 0 2px 4px rgba(120,50,0,.15)"></div>`);
  el.querySelectorAll('[data-vs17]').forEach(b => b.onclick = () => { UI.vSort17 = b.dataset.vs17; ON_T.visit(el); });
  const q = el.querySelector('#vq17'); q.onkeydown = e => e.stopPropagation(); q.oninput = () => { const v = q.value.trim().toLowerCase(); el.querySelectorAll('.vcard').forEach(c => { c.style.display = !v || c.textContent.toLowerCase().includes(v) ? '' : 'none'; }); }; }; }
// ---- weekly podium ----
{ const _t17 = ON_T.tour; ON_T.tour = async function (el) {
  let rows = null, orig = sbFetch; sbFetch = async (u, o) => { const r = await orig(u, o); if (typeof u === 'string' && /tour_pts/.test(u)) rows = r; return r; };
  try { await _t17.call(this, el); } finally { sbFetch = orig; }
  if (!rows || !rows.length) return; const top = rows.slice(0, 3), d = new Date(), left = (8 - (d.getUTCDay() || 7)) % 7 || 7;
  const pod = [[1, top[1]], [0, top[0]], [2, top[2]]].filter(x => x[1]).map(([i, r]) => `<div class="pod17 p${i}"><span class="pa">${esc(r.ava || '🧑‍🔧')}</span><b>${esc(r.name || '—')}</b><small>${+r.tour_pts || 0} ${tr('очков', 'pts')}</small><div class="pb">${['🥇', '🥈', '🥉'][i]}</div></div>`).join('');
  el.insertAdjacentHTML('afterbegin', `<div class="podium17">${pod}</div><p class="dim" style="text-align:center">${tr('До конца недели: ' + left + ' дн.', 'Days left this week: ' + left)}</p>`); }; }
document.head.insertAdjacentHTML('beforeend', `<style id="late17">.podium17{display:flex;align-items:flex-end;justify-content:center;gap:12px;margin:6px 0}.pod17{width:150px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:2px}.pod17 .pa{font-size:34px}.pod17 b{font-size:14px}.pod17 small{color:var(--dim)}.pod17 .pb{width:100%;border-radius:16px 16px 0 0;font-size:30px;padding:8px 0;color:#fff;background:linear-gradient(#ff9a3c,#ff6a0d)}.pod17.p0 .pb{height:92px}.pod17.p1 .pb{height:66px;filter:saturate(.7)}.pod17.p2 .pb{height:48px;filter:saturate(.5)}
.wel17 .wg{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin:12px 0}.wel17 .wc17{border-radius:20px;padding:14px;background:linear-gradient(#fffdf8,#fff1dc);box-shadow:0 3px 8px rgba(80,35,0,.14)}.wel17 .wc17 b{display:block;font-size:16px;margin-bottom:4px}.wel17 .wc17 span{font-size:14px;color:var(--dim)}</style>`);
// ---- welcome to v17 (once, after the tutorial is finished) ----
function openWelcome17() {
  const c = (ic, t, d) => `<div class="wc17"><b>${(UIC[ic] ? svgUI(ic, 20) : '🛠')} ${t}</b><span>${d}</span></div>`;
  modal(`<div class="wel17"><h2>✨ ${tr('Добро пожаловать в v17!', 'Welcome to v17!')}</h2><p>${tr('Всё стало оранжевее и уютнее. Что попробовать первым:', 'Everything got warmer and cozier. Try these first:')}</p><div class="wg">
   ${c('gear', tr('Тёмная тема', 'Dark theme'), tr('Кнопка-луна наверху или Ctrl+D.', 'The moon button on top or Ctrl+D.'))}
   ${c('wrench', tr('Новые инструменты', 'New tools'), tr('Q — тестер батарей, E — пинцет, G — паяльник.', 'Q battery tester, E tweezers, G soldering iron.'))}
   ${c('wrench', tr('Ученик', 'Apprentice'), tr('Нанимается кнопкой сверху и сам убирает пылинки.', 'Hire him from the top bar; he picks dust off.'))}
   ${c('shop', tr('Мебель мышью', 'Drag furniture'), tr('В мастерской предметы можно перетаскивать.', 'Items can be dragged around in the workshop.'))}
   ${c('flea', tr('Город', 'City'), tr('Четыре новых места и постоянные клиенты с историями.', 'Four new places and regulars with stories.'))}
   ${c('trophy', tr('50 достижений', '50 achievements'), tr('Уровни, дни, заработок, музей и альбом деталей.', 'Levels, days, income, museum and the parts album.'))}
  </div><button class="btn pri" id="w17ok">${tr('Поехали!', "Let's go!")}</button></div>`);
  const b = document.getElementById('w17ok'); if (b) b.onclick = () => { S.set.w17 = 1; save(); closeModal(); };
}
let w17T = 0;
setInterval(() => { try { if (!S || UI.screen !== "game" || UI.modal || S.set.w17 || S.set.noEvt || S.tut !== 1) return; if (++w17T < 3) return; S.set.w17 = 1; save(); openWelcome17(); } catch (e) {} }, 2500);
ACH.push(['pod17', 'На пьедестале', 'On the podium', 'Попади в тройку недельного рейтинга', 'Reach the weekly top three']);
