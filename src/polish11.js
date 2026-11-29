// ===== v11.5 small comforts (own ideas): tool tooltips, suggested tool glow, buy the missing part, key cheat sheet, menu search + recent, reduce motion, battery saver, clock, weather pill, autosave dot, Tab menu, wheel to switch tools, right click = hand, job notes, close on backdrop, important chime, focus ring =====
const P11 = () => S.set || {};
document.head.insertAdjacentHTML('beforeend', `<style>
.tool[data-tip11]:hover::after{content:attr(data-tip11);position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);white-space:nowrap;background:rgba(30,22,16,.94);color:#fff4e0;font:700 12px Nunito;padding:6px 10px;border-radius:9px;pointer-events:none;z-index:20}
body:not(.dock11) .tool[data-tip11]:hover::after{bottom:auto;left:calc(100% + 8px);top:50%;transform:translateY(-50%)}
.tool.sug11{box-shadow:0 0 0 3px #f2c14e,0 3px 0 #c9b393,0 6px 14px rgba(0,0,0,.3)!important;animation:sug11 1.6s ease-in-out infinite}@keyframes sug11{50%{box-shadow:0 0 0 6px rgba(242,193,78,.35),0 3px 0 #c9b393,0 6px 14px rgba(0,0,0,.3)}}
#buy11{position:absolute;left:124px;top:196px;width:194px;text-align:center;line-height:1.25;z-index:5;border:0;border-radius:12px;background:#3f9a5e;color:#fff;font:800 14px Nunito;padding:8px 14px;box-shadow:0 3px 0 #2d7446;cursor:pointer}
#sv11{position:absolute;right:8px;bottom:6px;width:8px;height:8px;border-radius:50%;background:#7ee08a;opacity:0;transition:opacity .4s;z-index:30;pointer-events:none}#sv11.on{opacity:.9}
#clk11{font-variant-numeric:tabular-nums}
body.calm11 *{animation-duration:.001s!important;transition-duration:.001s!important}
:focus-visible{outline:3px solid #f2c14e!important;outline-offset:2px}
#ms11{width:100%;box-sizing:border-box;margin:0 0 10px;padding:9px 14px;border-radius:12px;border:2px solid #e6dac4;font:700 15px Nunito;background:#fff}
.note11{width:100%;box-sizing:border-box;min-height:44px;margin-top:8px;border-radius:10px;border:2px dashed #e6dac4;padding:6px 10px;font:600 13px Nunito;background:#fffdf8;resize:vertical}
</style>`);
// 1. tooltips on tools
setInterval(() => { document.querySelectorAll('#rail .tool').forEach(b => { const t = TOOLS.find(x => x.id === b.dataset.t); if (!t) return; const s = `${tr(t.ru, t.en)} (${t.key}) — ${tr(t.tip.ru, t.tip.en)}`; if (b.dataset.tip11 !== s) b.dataset.tip11 = s; }); }, 1500);
// 2. the tool the next step needs glows
const SUG11 = [[/приклеен|glued|нагрей|heat/i, 'heat'], [/открут|unscrew|винт|screw/i, 'driver'], [/нагре|heat|фен/i, 'heat'], [/присоск|suction|подними|lift/i, 'suction'], [/подцеп|медиатор|pry|pick|шлейф|connector|отключи|unplug/i, 'pick'], [/почист|кисть|brush|грязь|dust/i, 'brush'], [/коррози|изопропил|corrosion|isopropyl/i, 'ipa'], [/мультиметр|измер|multimeter|measure/i, 'meter'], [/клей|приклей|glue|adhesive/i, 'glue'], [/поставь|установ|install|вставь|собери|assemble/i, 'hand']];
setInterval(() => { if (typeof nextStepText !== 'function' || UI.screen !== 'game') return; let txt = ''; try { const ph = PH(); txt = ph ? nextStepText(ph) || '' : ''; } catch (e) {} const hit = SUG11.find(([r]) => r.test(txt)), id = hit && hit[1];
  document.querySelectorAll('#rail .tool').forEach(b => b.classList.toggle('sug11', P11().sug11 !== false && !!id && b.dataset.t === id && UI.tool !== id)); }, 700);
// 3. buy the missing part right from the desk
setInterval(() => { let b = document.getElementById('buy11'); const ph = UI.screen === 'game' && !UI.modal ? PH() : null; let miss = null;
  if (ph && ph.owner !== 'coop11') { for (const c of T_(ph).comps) { const sl = ph.slots[c.id]; if (sl.item) continue; if (ph.tray.some(u => ph.items[u] && ph.items[u].comp === c.id || (ph.items[u] && ph.items[u].kind === c.kind))) continue; miss = c; break; } }
  if (!miss) { if (b) b.remove(); return; } const pr = partPrice(miss.kind, MODEL(ph.model)), lab = tr('Купить: ', 'Buy: ') + L(KINDS[miss.kind]) + ' · ' + money(pr);
  if (!b) { document.getElementById('stage').insertAdjacentHTML('beforeend', '<button id="buy11"></button>'); b = document.getElementById('buy11'); } if (b.textContent !== lab) b.textContent = lab; b.onclick = () => { buyPart(PH(), miss.kind); refreshPanel(); }; }, 900);
// 4. F1: all keys on one card
function keys11() { const K = [['1–0', 'инструменты', 'tools'], ['F', 'перевернуть', 'flip'], ['T', 'включить', 'power on'], ['?', 'что дальше', 'what next'], ['Z', 'зум', 'zoom'], ['B', 'стенд', 'bench'], ['C', 'помощь при сборке', 'assembly help'], ['O', 'сервисное меню', 'service menu'], ['J', 'журнал', 'journal'], ['D', 'дневник', 'diary'], ['A', 'комната отдыха', 'break room'], ['W', 'мастерская', 'workshop'], ['M', 'город', 'city'], ['K', 'сюжет', 'story'], ['L', 'дела и деньги', 'business'], ['N', 'после работы', 'after work'], ['P', 'профиль', 'profile'], ['U', 'удобство', 'comfort'], ['Tab', 'меню', 'menu'], ['Ctrl+K', 'поиск команд', 'command search'], ['Ctrl+Z', 'отменить', 'undo'], ['F2', 'фото', 'photo'], ['Пробел/Shift', 'замедление на стенде', 'bench slow motion'], ['Esc', 'закрыть окно', 'close window']];
  modal(`<h2>⌨ ${tr('Клавиши', 'Keys')}</h2><div class="bk10">${K.map(k => `<div><b><kbd>${k[0]}</kbd></b> ${tr(k[1], k[2])}</div>`).join('')}</div>`); }
// 5. Tab opens the menu, F1 the keys
addEventListener('keydown', e => { if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; if (UI.screen !== 'game') return;
  if (e.key === 'F1') { e.preventDefault(); UI.modal ? closeModal() : keys11(); } });
// 6. menu: search box and recently used tiles
const REC11 = () => S.rec11 || (S.rec11 = []);
if (typeof openMenu86 === 'function') { const _om11 = openMenu86; openMenu86 = function () { _om11.apply(this, arguments); const box = document.querySelector('#modal .mbox'); if (!box) return; const h2 = box.querySelector('h2'); if (!h2 || box.querySelector('#ms11')) return;
  h2.insertAdjacentHTML('afterend', `<input id="ms11" placeholder="${tr('Поиск: например «радио» или «клей»', 'Search: e.g. "radio" or "glue"')}">`); const inp = box.querySelector('#ms11'); setTimeout(() => inp.focus(), 50);
  const tiles = [...box.querySelectorAll('.mn86t')]; inp.oninput = () => { const q = inp.value.trim().toLowerCase(); tiles.forEach(t => t.style.display = !q || t.textContent.toLowerCase().includes(q) ? '' : 'none'); box.querySelectorAll('.mn86g').forEach(g => { const on = [...g.querySelectorAll('.mn86t')].some(t => t.style.display !== 'none'); g.style.display = on ? '' : 'none'; const h = g.previousElementSibling; if (h && h.tagName === 'H3') h.style.display = on ? '' : 'none'; }); };
  inp.onkeydown = e => { if (e.key === 'Escape') { closeModal(); return; } if (e.key === 'Enter') { const t = tiles.find(t => t.style.display !== 'none'); if (t) t.click(); } e.stopPropagation(); };
  const rec = REC11().map(id => tiles.find(t => t.dataset && Object.values(t.dataset).includes(id))).filter(Boolean).slice(0, 4);
  if (rec.length) { inp.insertAdjacentHTML('afterend', `<h3>${tr('Недавние', 'Recent')}</h3><div class="mn86g" id="rc11"></div>`); const g = box.querySelector('#rc11'); rec.forEach(t => { const c = t.cloneNode(true); c.onclick = () => t.click(); g.appendChild(c); }); }
  tiles.forEach(t => t.addEventListener('click', () => { const id = Object.values(t.dataset || {})[0]; if (!id) return; const r = REC11().filter(x => x !== id); r.unshift(id); S.rec11 = r.slice(0, 6); save(); })); }; }
// 7. calm mode (less motion) and 8. battery saver (30 fps)
setInterval(() => { document.body.classList.toggle('calm11', !!P11().calm11); }, 1000);
if (typeof shake10 === 'function') { const _sh11 = shake10; shake10 = function () { if (P11().calm11) return; return _sh11.apply(this, arguments); }; }
{ const _r11 = render; let k11 = 0, acc11 = 0; render = function (dt) { if (P11().eco11 && UI.screen === 'game') { acc11 += dt; if (++k11 % 2) return; dt = acc11; acc11 = 0; } return _r11.call(this, dt); }; }
// 9. a little clock and the weather in the day pill
setInterval(() => { const d = document.getElementById('day'); if (!d || typeof S === 'undefined' || !S.started) return; const w = typeof WX !== 'undefined' && WX[S.wx || 'sun'], now = new Date(), clk = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  const html = `${w ? w.ic + ' ' : ''}${tr('День ', 'Day ')}${S.day} · <span id="clk11">${clk}</span>`; if (d.dataset.h11 !== html) { d.dataset.h11 = html; d.innerHTML = html; } d.title = tr('Сегодня заработано: ', 'Earned today: ') + money((S.today && S.today.earned) || 0) + ' · ' + tr('клиентов: ', 'customers: ') + ((S.today && S.today.served) || 0); }, 1000);
// 10. autosave dot
{ const _sv11p = save; save = function () { const r = _sv11p.apply(this, arguments); const st = document.getElementById('stage'); if (st) { let d = document.getElementById('sv11'); if (!d) { st.insertAdjacentHTML('beforeend', '<i id="sv11"></i>'); d = document.getElementById('sv11'); } d.classList.add('on'); clearTimeout(d._t); d._t = setTimeout(() => d.classList.remove('on'), 900); } return r; }; }
// 11. mouse wheel over the tool dock switches tools, 12. right click on the desk = hand
addEventListener('wheel', e => { const r = e.target && e.target.closest && e.target.closest('#rail'); if (!r) return; e.preventDefault(); const i = TOOLS.findIndex(t => t.id === UI.tool), n = (i + (e.deltaY > 0 ? 1 : -1) + TOOLS.length) % TOOLS.length; setTool(TOOLS[n].id); }, { passive: false, capture: true });
addEventListener('contextmenu', e => { if (UI.screen !== 'game' || UI.modal || !(e.target && e.target.tagName === 'CANVAS')) return; if (P11().rclick11 === false) return; e.preventDefault(); if (UI.tool !== 'hand') { setTool('hand'); SFX.click && SFX.click(); } });
// 13. a note on every order (your own reminder)
const _rp11p = refreshPanel; refreshPanel = function () { _rp11p.apply(this, arguments); const c = S.counter, tk = document.getElementById('ticket'); if (!c || !tk || !PH() || PH().owner === 'coop11' || tk.querySelector('.note11')) return; tk.insertAdjacentHTML('beforeend', `<textarea class="note11" placeholder="${tr('Заметка для себя: что уже сделал, что заказал…', 'A note to self: what is done, what is ordered…')}">${esc(c.note11 || '')}</textarea>`); const ta = tk.querySelector('.note11'); ta.oninput = () => { c.note11 = ta.value.slice(0, 300); save(); }; ta.onkeydown = e => e.stopPropagation(); };
// 14. click outside a window closes it
document.addEventListener('mousedown', e => { const m = document.getElementById('modal'); if (P11().bdclose11 === false || !m || !m.classList.contains('on') || e.target !== m) return; if (typeof HK !== 'undefined' && HK) return; if (m.querySelector('.stc, .stend, canvas, input[type=range]')) return; closeModal(); });
// 15. a soft chime for important notifications
{ const _t11p = toast; toast = function (msg) { const r = _t11p.apply(this, arguments); if (P11().chime11 !== false && /🏅|🏆|Новое звание|New rank|выполнено|done!|Финал|ending/i.test(String(msg))) { try { tone(880, .12, 'sine', .04); setTimeout(() => tone(1320, .16, 'sine', .035), 120); } catch (e) {} } return r; }; }
// settings rows for the new switches
if (typeof openSettings === 'function') { const _os11p = openSettings; openSettings = function () { _os11p.apply(this, arguments); const box = document.querySelector('#modal .mbox'); if (!box) return; const row = (id, ru, en, on) => `<div class="set"><label>${tr(ru, en)}</label><button class="btn sm ${on ? 'pri' : ''}" data-p11="${id}">${on ? tr('Вкл', 'On') : tr('Выкл', 'Off')}</button></div>`;
  const html = row('sug11', 'Подсвечивать нужный инструмент', 'Glow the tool you need', P11().sug11 !== false) + row('calm11', 'Меньше движения на экране', 'Reduce motion', !!P11().calm11) + row('eco11', 'Экономия батареи (30 кадров)', 'Battery saver (30 fps)', !!P11().eco11) + row('rclick11', 'Правый клик — рука', 'Right click = hand', P11().rclick11 !== false) + row('bdclose11', 'Клик мимо окна закрывает его', 'Click outside closes windows', P11().bdclose11 !== false) + row('chime11', 'Звон на важных событиях', 'Chime on important events', P11().chime11 !== false);
  const anchor = box.querySelector('.set:last-of-type'); anchor ? anchor.insertAdjacentHTML('beforebegin', html) : box.insertAdjacentHTML('beforeend', html);
  box.querySelectorAll('[data-p11]').forEach(b => b.onclick = () => { const k = b.dataset.p11, defOn = ['sug11', 'rclick11', 'bdclose11', 'chime11'].includes(k); S.set[k] = defOn ? S.set[k] === false : !S.set[k]; save(); openSettings(); }); }; }
