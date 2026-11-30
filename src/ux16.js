// ===== v16.0: clean start (boot logo instead of a half-drawn frame), a clearer menu, small comforts =====
// ---- boot logo: it is the very first frame, then it fades into the splash or straight into the game ----
function bootOut16(ms) { const b = document.getElementById('boot16'); if (!b || b.dataset.out) return; b.dataset.out = 1; setTimeout(() => { b.classList.add('out'); setTimeout(() => b.remove(), 600); }, ms || 0); }
if (navigator.webdriver && !location.search.includes('splash')) bootOut16(0);
{ const _ss16 = showSplash; showSplash = function () { const quick = S && S.set && S.set.quick9; const r = _ss16.apply(this, arguments); bootOut16(quick ? 1000 : 350); return r; }; }
setTimeout(() => bootOut16(0), 5000);

// ---- menu: names that say what is inside, one line about each section, and a smart first page ----
const REN16 = {
  bSet: ['⚙️', 'Основные настройки', 'Main settings', 'Язык, сложность, сохранение', 'Language, difficulty, saving'],
  bLook: ['🎨', 'Графика и тема', 'Graphics & theme', 'Тема, размер текста, качество, лёгкая графика', 'Theme, text size, quality, light graphics'],
  bFeel9: ['🪵', 'Свет и поверхность стола', 'Desk light & surface', 'Коврик, дерево или металл, лампа', 'Mat, wood or metal, the lamp'],
  bCf: ['🧩', 'Сохранения, клавиши, моды', 'Saves, keys & mods', 'Слоты сохранений, свои клавиши, моды', 'Save slots, your own keys, mods'],
  bEase13: ['🧰', 'Быстрые действия', 'Quick actions', 'Колесо действий, смета, наборы настроек', 'Action wheel, estimate, setting presets'],
  bWs: ['🏠', 'Мастерская', 'Workshop', 'Комнаты, мебель, ученики, вывеска', 'Rooms, furniture, apprentices, sign', 'W'],
  bDeco12: ['🖼️', 'Оформление стола', 'Desk decor', 'Узор коврика, рамки, цветок, кот', 'Mat pattern, frames, a plant, the cat'],
  bDesk15: ['🖥️', 'Мой стол: периферия', 'My desk: peripherals', 'Свои монитор, клавиатура, микрофон дают бонус', 'Your own monitor, keyboard, mic give a bonus'],
  bLife: ['📈', 'Банк и биржа', 'Bank & stocks', 'Вклады, акции, страховка, оптовые закупки', 'Savings, stocks, insurance, bulk buying', 'L'],
  bBiz: ['🏢', 'Бизнес', 'Business', 'Филиалы и реклама', 'Branches and ads', 'G'],
  bProg: ['🏅', 'Трофеи', 'Trophies', 'Трофеи за ремонт и звания', 'Repair trophies and titles', 'R'],
  bExtra10: ['📅', 'Выходной и события', 'Day off & events', 'Отдохнуть день, события месяца', 'Take a day off, monthly events'],
  bCozy12: ['🕯️', 'Уютный уголок', 'Cozy corner', 'Перерыв, заметки, письма, звуки комнаты', 'Break, notes, letters, room sounds'],
  bWn16: ['✨', 'Что нового', "What's new", 'Свежие изменения в игре', 'Latest changes in the game']
};
Object.keys(REN16).forEach(k => { if (k === 'bWn16' || MI12[k]) MI12[k] = REN16[k]; });
const SEC16 = { work: ['Всё для ремонта: детали, свои телефоны, стенд для пайки и диагностика.', 'Everything for repairs: parts, your phones, the soldering bench, diagnostics.'],
  shop: ['Как выглядит и растёт твоя мастерская, и откуда берутся деньги.', 'How your workshop looks and grows, and where the money comes from.'],
  story: ['Соседи, сюжет и всё, что ты уже сделал.', 'Neighbours, the story and everything you have done.'],
  rest: ['Отдохнуть между заказами: мини-игры, радио, браузер, квартира.', 'Rest between jobs: mini-games, radio, browser, your flat.'],
  prog: ['Награды, задания, древо мастера и игра с друзьями онлайн.', 'Awards, quests, the master tree and playing with friends online.'],
  set: ['Как игра выглядит, звучит и управляется.', 'How the game looks, sounds and is controlled.'] };
try { const h = MENU12.find(g => g[0] === 'home'); h[4] = [...h[4].filter(id => id !== 'bTour13'), 'bWn16']; h[2] = ['Главное', 'Start']; h[3] = ['Что сделать сейчас', 'What to do now'];
  const st = MENU12.find(g => g[0] === 'set'); const order = ['bSet', 'bLook', 'bAtmo13', 'bFeel9', 'bEase13', 'bCf', 'bHelp', 'bFull']; st[4] = [...order.filter(id => st[4].includes(id)), ...st[4].filter(id => !order.includes(id))];
  const sh = MENU12.find(g => g[0] === 'shop'); const o2 = ['bWs', 'bDeco12', 'bDesk15', 'bCity', 'bBiz', 'bLife', 'bCareer11']; sh[4] = [...o2.filter(id => sh[4].includes(id)), ...sh[4].filter(id => !o2.includes(id))];
  const pr = MENU12.find(g => g[0] === 'prog'); pr[4] = ['bTree15', ...pr[4].filter(id => id !== 'bTree15')];
  CORE12.splice(0, CORE12.length, 'bTree15', 'bShop', 'bGuide12', 'bQuests13', 'bJournal', 'bRadio', 'bWs', 'bSet', 'bWn16'); } catch (e) {}
// hidden button for the "what's new" tile: only the latest changes, not the whole history
setInterval(() => { const t13 = document.getElementById('bTour13'); if (t13) t13.remove(); const j = document.getElementById('bJournal'); if (j && !document.getElementById('bWn16')) { j.insertAdjacentHTML('beforebegin', '<button class="tb" id="bWn16" title="What\'s new" style="display:none"></button>'); document.getElementById('bWn16').onclick = () => modal(`<h2>✨ ${tr('Что нового', "What's new")} <small>v${GAME_VER}</small></h2><div class="wn">${WHATS_NEW.slice(0, 10).map(w => `<div><span>${w[0]}</span><p>${esc(tr(w[1], w[2]))}</p></div>`).join('')}</div><button class="btn pri" id="wnOk" style="margin-top:14px;width:100%">${tr('Играть', 'Play')}</button>`, () => { $('#wnOk').onclick = closeModal; }); } }, 700);
// "what to do now": up to 3 tips picked from the game state, each one a click away
function now16() { const out = [], ph = typeof PH === 'function' ? PH() : null;
  try { if (typeof T15 === 'function' && typeof pts15 === 'function' && typeof spent15 === 'function') { const t = T15(), free = pts15(mlv15(t.xp).l) - spent15(); if (free > 0) out.push(['bTree15', '🌳', tr('Есть свободные очки навыков: ' + free, 'Free skill points: ' + free)]); } } catch (e) {}
  try { if (!ph && !S.counter && S.queue && S.queue.length) out.push([null, '👋', tr('Клиент ждёт: позови его справа', 'A customer is waiting: call them on the right')]); } catch (e) {}
  try { if (ph && typeof needGlue === 'function' && needGlue(ph).length) out.push([null, '🧴', tr('Деталь стоит без клея: возьми клей (0)', 'A part has no glue: take the glue (0)')]); } catch (e) {}
  try { const C = typeof C12 === 'function' ? C12() : null; if (C && C.mail && C.mail.some(m => m.u)) out.push(['bCozy12', '💌', tr('Новое письмо в уютном уголке', 'A new letter in the cozy corner')]); } catch (e) {}
  try { if (S.money >= 300 && !(S.p15 && S.p15.desk && Object.keys(S.p15.desk).length)) out.push(['bDesk15', '🖥️', tr('Собери свой стол: он даёт бонус к оплате', 'Build your desk: it adds a pay bonus')]); } catch (e) {}
  return out.slice(0, 3); }
{ const _b12 = body12; body12 = function (q) { let h = _b12.apply(this, arguments); if (q && q.trim()) return h; const g = MENU12.find(x => x[0] === TAB12);
  if (TAB12 === 'home') { const n = now16(); if (n.length) h = `<h3>👉 ${tr('Сейчас пригодится', 'Useful right now')}</h3><div class="now16">${n.map(x => `<button class="nw" ${x[0] ? `data-mn="${x[0]}"` : 'data-close="1"'}><span>${x[1]}</span>${esc(x[2])}</button>`).join('')}</div>` + h; }
  else if (SEC16[TAB12]) h = `<p class="sec16">${tr(...SEC16[TAB12])}</p>` + h;
  return h; }; }
{ const _bd12 = bind12; bind12 = function () { _bd12.apply(this, arguments); document.querySelectorAll('.mn12 [data-close]').forEach(b => b.onclick = () => closeModal()); }; }
document.head.insertAdjacentHTML('beforeend', `<style>
.mn12 .sec16{margin:-2px 0 14px;font:600 14px Nunito;color:#6b5a48}
.now16{display:flex;flex-direction:column;gap:8px;margin-bottom:18px}.now16 .nw{display:flex;align-items:center;gap:12px;text-align:left;border:0;border-radius:14px;padding:12px 16px;background:#fff1d6;box-shadow:0 2px 0 #ecd3a3;font:800 15px Nunito;color:#2b2018;cursor:pointer}
.now16 .nw:hover{background:#ffe8bd}.now16 .nw span{font-size:22px}
#fps16{position:fixed;left:8px;bottom:8px;z-index:150;background:rgba(20,12,8,.7);color:#bff0c8;font:800 12px ui-monospace,monospace;padding:3px 8px;border-radius:8px;pointer-events:none}
</style>`);
// ---- small comforts ----
// FPS counter (Settings → Graphics): helps to see whether the game runs smoothly
(function fps16() { let n = 0, t0 = performance.now(); const step = now => { n++; if (now - t0 >= 1000) { const on = S && S.set && S.set.fps16; let el = document.getElementById('fps16'); if (on && !el) { document.body.insertAdjacentHTML('beforeend', '<div id="fps16"></div>'); el = document.getElementById('fps16'); } if (el) { if (!on) el.remove(); else el.textContent = 'FPS ' + Math.round(n * 1000 / (now - t0)); } n = 0; t0 = now; } requestAnimationFrame(step); }; requestAnimationFrame(step); })();
