// ===== v8.6 CLEAN UI: one menu instead of 25 icons, quiet desk panels, obvious gluing, gendered lines =====
// ---- gendered speech for generic customers ----
const _say86 = say; say = function (text, ch) { if (typeof text === 'string' && ch && S.lang !== 'en') arguments[0] = genderRu(text, ch.male); return _say86.apply(this, arguments); };
// ---- launcher menu (☰ / Tab) ----
const MENU86 = [
  ['work', ['Работа', 'Work'], { bShop: ['🛒', 'Магазин', 'Shop'], bFlea: ['🧺', 'Барахолка', 'Flea market'], bShelf: ['📱', 'Мои телефоны', 'My phones'], bLab: ['🧪', 'Лаборатория', 'Lab', 'Y'], bBench: ['🛠', 'Стенд', 'Bench', 'B'] }],
  ['shop', ['Мастерская и город', 'Shop & city'], { bWs: ['🏠', 'Мастерская', 'Workshop', 'W'], bCity: ['🗺', 'Город', 'City', 'M'], bBiz: ['🏢', 'Бизнес', 'Business', 'G'], bLife: ['📈', 'Дела и деньги', 'Money', 'L'] }],
  ['story', ['Люди и сюжет', 'People & story'], { bPeople: ['🎭', 'Люди и истории', 'People & stories', 'Q'], bStory: ['📖', 'Сюжет', 'Story', 'K'], bJournal: ['📓', 'Журнал', 'Journal', 'J'] }],
  ['life', ['Отдых и вид', 'Leisure & look'], { bHome: ['🛋', 'После работы', 'After work', 'N'], bLook: ['🎨', 'Вид и звук', 'Look & sound', 'X'], bRadio: ['📻', 'Радио', 'Radio'] }],
  ['prog', ['Прогресс и онлайн', 'Progress & online'], { bModes: ['🎮', 'Режимы и обучение', 'Modes & learning', 'E'], bProg: ['🏅', 'Трофеи', 'Trophies', 'R'], bAch: ['🏆', 'Достижения', 'Achievements'], bBoard: ['🌐', 'Онлайн', 'Online'], bTour: ['🥇', 'Турнир', 'Tournament'], bProf: ['👤', 'Профиль', 'Profile', 'P'] }],
  ['set', ['Настройки', 'Settings'], { bCf: ['🧩', 'Удобство и моды', 'Comfort & mods', 'U'], bSet: ['⚙️', 'Настройки', 'Settings'], bHelp: ['❓', 'Помощь', 'Help', 'H'], bFull: ['⛶', 'Весь экран', 'Fullscreen'] }]];
const KEEP86 = ['bShop', 'bJournal'];
function openMenu86() { const all = [...document.querySelectorAll('#top .tb')].filter(b => b.id && b.id !== 'bMenu86'); const known = new Set(MENU86.flatMap(g => Object.keys(g[2])));
  const tile = (b, d) => `<button class="mn86t" data-mn="${b.id}"><span class="ic">${d ? d[0] : b.innerHTML}</span><b>${esc(d ? tr(d[1], d[2]) : (b.title || b.id).replace(/\s*\(.\)$/, ''))}</b>${d && d[3] ? `<kbd>${d[3]}</kbd>` : ''}</button>`;
  const groups = MENU86.map(g => { const bs = Object.keys(g[2]).map(id => document.getElementById(id)).filter(Boolean); return bs.length ? `<h3>${esc(tr(...g[1]))}</h3><div class="mn86g">${bs.map(b => tile(b, g[2][b.id])).join('')}</div>` : ''; }).join('');
  const extra = all.filter(b => !known.has(b.id));
  modal(`<div class="mn86"><h2>☰ ${tr('Меню', 'Menu')}</h2>${groups}${extra.length ? `<h3>${tr('Ещё', 'More')}</h3><div class="mn86g">${extra.map(b => tile(b)).join('')}</div>` : ''}<p class="dim">${tr('Открыть меню: Tab. Поиск по меню: Ctrl+K.', 'Open the menu: Tab. Menu search: Ctrl+K.')}</p></div>`, () => {
    document.querySelectorAll('[data-mn]').forEach(t => t.onclick = () => { closeModal(); const b = document.getElementById(t.dataset.mn); if (b) b.click(); }); }); }
function tidyTop86() { const top = document.getElementById('top'); if (!top) return; let m = document.getElementById('bMenu86');
  if (!m) { const j = document.getElementById('bJournal'); if (!j) return; j.insertAdjacentHTML('beforebegin', `<button class="tb86 menu" id="bMenu86">☰ <span>${tr('Меню', 'Menu')}</span></button>`); m = document.getElementById('bMenu86'); m.onclick = openMenu86; }
  m.querySelector('span').textContent = tr('Меню', 'Menu');
  for (const b of top.querySelectorAll('.tb')) { const keep = KEEP86.includes(b.id); b.classList.toggle('hid86', !keep); if (keep && !b.dataset.l86) { b.dataset.l86 = 1; b.classList.add('lab86'); b.insertAdjacentHTML('beforeend', `<span class="l86"></span>`); } if (keep) b.querySelector('.l86').textContent = b.id === 'bShop' ? tr('Магазин', 'Shop') : tr('Журнал', 'Journal'); } }
setInterval(tidyTop86, 700); setTimeout(tidyTop86, 50);
addEventListener('keydown', e => { if (e.key !== 'Tab' || UI.screen !== 'game' || (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName))) return; e.preventDefault(); if (UI.modal) closeModal(); else openMenu86(); });
// ---- quiet desk: magnet mat only shows parts with loose screws, tray hides empty cells, multimeter only with the probe tool ----
drawOrganizer = function (ph) { const O = ORG, list = ph ? T_(ph).comps.filter(c => c.screws) : [], loose = c => ph.slots[c.id].screws.some(v => !v);
  if (!list.some(loose)) { X.save(); X.globalAlpha = .55; X.strokeStyle = 'rgba(255,255,255,.35)'; X.setLineDash([6, 6]); X.lineWidth = 1.5; rr(O.x, O.y - 28, O.w, 92, 14); X.stroke(); X.setLineDash([]); X.fillStyle = '#f3ece0'; X.font = '800 13px Nunito'; X.textAlign = 'center'; X.fillText('🧲 ' + tr('Магнитный коврик', 'Magnetic mat'), O.x + O.w / 2, O.y + 4); X.font = '600 11px Nunito'; X.fillText(tr('Сюда лягут винты', 'Screws land here'), O.x + O.w / 2, O.y + 26); X.restore(); return; }
  const cw = (O.w - 24) / 2, chh = (O.h - 20) / 4; let last = 0; list.forEach((c, i) => { if (i < 8 && loose(c)) last = i; }); const H = 4 + (Math.floor(last / 2) + 1) * (chh + 4) + 6;
  X.save(); X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 14; X.shadowOffsetY = 5; const og = X.createLinearGradient(O.x, O.y - 28, O.x, O.y + H); og.addColorStop(0, '#4a4f57'); og.addColorStop(1, '#33373d'); X.fillStyle = og; rr(O.x, O.y - 28, O.w, H + 28, 14); X.fill(); X.restore();
  X.fillStyle = '#e9edf2'; X.font = '800 12px Nunito'; X.textAlign = 'left'; X.fillText('🧲 ' + tr('Магнитный коврик', 'Magnetic mat'), O.x + 12, O.y - 9);
  list.forEach((c, i) => { if (i >= 8 || !loose(c)) return; const cx = O.x + 8 + (i % 2) * (cw + 8), cy = O.y + 4 + Math.floor(i / 2) * (chh + 4);
    X.fillStyle = '#272a30'; rr(cx, cy, cw, chh, 9); X.fill(); X.fillStyle = '#c9d0d8'; X.font = '700 9.5px Nunito'; X.textAlign = 'left'; const nm = L(KINDS[c.kind]); X.fillText(nm.length > 16 ? nm.slice(0, 15) + '…' : nm, cx + 6, cy + 13);
    X.fillStyle = '#7f8892'; X.font = '600 8.5px Nunito'; X.fillText(L(BITS[c.bit]), cx + 6, cy + chh - 6); let k = 0; ph.slots[c.id].screws.forEach((v, j) => { if (!v) { drawScrew(cx + 14 + (k % 4) * 15, cy + 28 + Math.floor(k / 4) * 15, c.bit, 1, false, j); k++; } }); }); };
drawTray = function (ph) { const items = ph ? ph.tray.map((u, i) => [u, i]).filter(([u, i]) => i < 14 && ph.items[u] && !(UI.drag && UI.drag.item === u)) : [];
  X.save(); X.strokeStyle = 'rgba(255,255,255,.3)'; X.setLineDash([8, 7]); X.lineWidth = 2; rr(TRAY.x - 4, TRAY.y, TRAY.w + 4, TRAY.h, 16); X.stroke(); X.setLineDash([]); X.restore();
  X.fillStyle = 'rgba(243,236,224,.85)'; X.textAlign = 'center'; X.font = '800 13px Nunito'; X.fillText('📥 ' + tr('Лоток деталей', 'Parts tray'), TRAY.x + TRAY.w / 2, TRAY.y + 22);
  if (!items.length) { X.font = '600 11.5px Nunito'; X.fillStyle = 'rgba(243,236,224,.7)'; X.fillText(tr('Снятые детали появятся здесь', 'Removed parts appear here'), TRAY.x + TRAY.w / 2, TRAY.y + TRAY.h / 2); return; }
  for (const [u, i] of items) { const c = trayCell(i); X.save(); X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 10; X.shadowOffsetY = 4; X.fillStyle = '#efe5d3'; rr(c.x, c.y, c.w, c.h, 10); X.fill(); X.restore(); drawTrayItem(ph, ph.items[u], c); } };
const _drawMeter86 = drawMeter;
drawMeter = function () { if (UI.tool === 'meter' || UI.meter) return _drawMeter86.apply(this, arguments); };
// ---- obvious gluing: a "Glue" badge on every part that still needs adhesive; one click glues it ----
let GLUEB = [];
const needGlue = ph => T_(ph).comps.filter(c => (c.glue === 'pry' || c.glue === 'tabs') && installed(ph, c.id) && !ph.slots[c.id].sealed && !ph.slots[c.id].hinged && c.side === ph.side && !c.cov.some(k => covering(ph, k)));
const _drawPhone86 = drawPhone;
drawPhone = function (ph) { _drawPhone86.apply(this, arguments); GLUEB = []; if (!ph || UI.screen !== 'game') return;
  const now = performance.now(), pul = .5 + .5 * Math.sin(now / 220);
  for (const c of needGlue(ph)) { const r = compRect(ph, c), w = 112, h = 32, x = r.x + r.w / 2 - w / 2, y = r.y + r.h / 2 - h / 2;
    X.save(); X.strokeStyle = `rgba(255,200,80,${.5 + .4 * pul})`; X.lineWidth = 3; X.setLineDash([9, 6]); X.lineDashOffset = -now / 40; rr(r.x + 2, r.y + 2, r.w - 4, r.h - 4, 8); X.stroke(); X.setLineDash([]);
    X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 10; X.fillStyle = '#f2c14e'; rr(x, y - pul * 2, w, h, 16); X.fill(); X.shadowBlur = 0; X.fillStyle = '#3a2a10'; X.font = '900 14px Nunito'; X.textAlign = 'center'; X.fillText('🧴 ' + tr('Приклеить', 'Glue it'), x + w / 2, y + 21 - pul * 2); X.restore();
    GLUEB.push({ id: c.id, x, y: y - 3, w, h: h + 4 }); } };
function glueNow86(ph, id) { const sl = ph.slots[id]; sl.sealed = true; sl.free = false; SFX.glue(); const c = compDef(ph, id); fxText(UI.mouse.x, UI.mouse.y - 20, tr('Приклеено! ', 'Glued! ') + L(KINDS[c.kind]), '#ffd36a'); if (typeof checkTut === 'function') checkTut(); save(); }
document.addEventListener('mousedown', e => { if (e.button !== 0 || UI.screen !== 'game' || UI.modal || !GLUEB.length) return; const st = document.getElementById('stage'); if (!st || !st.contains(e.target) || e.target.closest('#top,#side,#rail,#modal')) return;
  const pp = toPh(toStage(e)), b = GLUEB.find(b => inR(pp, b)); if (!b) return; const ph = PH(); if (!ph) return; e.stopImmediatePropagation(); e.preventDefault(); glueNow86(ph, b.id); }, true);
// a clear hint when something is not glued
const _hintOf86 = () => { const ph = PH(); if (!ph || UI.screen !== 'game') return null; const g = needGlue(ph); return g.length ? tr('Деталь стоит, но не приклеена. Нажми жёлтую кнопку «Приклеить» на ней или возьми клей (0) и щёлкни по детали.', 'The part is in place but not glued. Press the yellow "Glue it" button on it, or take the glue (0) and click the part.') : null; };
const _refreshHint86 = refreshHint; let _g86 = null;
refreshHint = function () { _refreshHint86.apply(this, arguments); const el = $('#hint'); if (!el || (S.tut === 0 && el.className === 'tut')) return; const t = _hintOf86(); if (t) { el.className = 'glue86'; el.textContent = '🧴 ' + t; } };
setInterval(() => { const t = _hintOf86(); if (t !== _g86) { _g86 = t; refreshHint(); } }, 400);
// ---- styles: calmer top bar, labelled buttons, tidy rail ----
document.head.insertAdjacentHTML('beforeend', `<style>
#top .tb.hid86{display:none!important}#top{gap:12px}#top .pill{background:rgba(255,255,255,.1);border-radius:999px}
.tb86,.tb.lab86{height:42px;border:0;border-radius:14px;padding:0 16px;display:flex!important;align-items:center;gap:8px;font:800 15px Nunito;cursor:pointer;color:#fff;background:rgba(255,255,255,.1);width:auto!important}
.tb.lab86 svg,.tb.lab86 img{width:22px;height:22px}.tb86.menu{background:#e8743b;box-shadow:0 3px 0 #b8541f}.tb86.menu:hover{background:#f08a50}.tb.lab86:hover{background:rgba(255,255,255,.2)}
.mn86 h3{margin:16px 0 8px;font-size:14px;text-transform:uppercase;letter-spacing:1px;color:#8a7a62}.mn86g{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}
.mn86t{position:relative;display:flex;align-items:center;gap:12px;padding:14px 16px;border:0;border-radius:16px;background:#fff;box-shadow:0 2px 0 #e6dac4;font:800 16px Nunito;color:#2e2018;cursor:pointer;text-align:left;transition:transform .12s,box-shadow .12s}
.mn86t:hover{transform:translateY(-2px);box-shadow:0 6px 16px rgba(46,32,24,.15)}.mn86t .ic{font-size:26px;width:34px;display:grid;place-items:center}.mn86t .ic svg{width:28px;height:28px}.mn86t kbd{position:absolute;right:10px;top:8px;font:800 11px ui-monospace,monospace;background:#f3ecdf;border-radius:6px;padding:1px 6px;color:#8a7a62}
#hint.glue86{background:#f2c14e!important;color:#3a2a10!important;font-weight:900}
</style>`);
