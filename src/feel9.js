// ===== v9.0 FEEL: closer camera for small devices, hover glow, tactile screws and cables, lid swing, desk surfaces, lamp light, "what next" button =====
// ---- closer camera: small devices are shown bigger automatically ----
const baseZoom9 = ph => { const m = MODEL(ph.model); if (!m) return 1; return clamp(Math.min(700 / (m.h + 80), 640 / m.w), 1, 1.7); };
let _act9 = null;
const _resetView9 = resetView; resetView = function () { _resetView9.apply(this, arguments); const ph = PH(); if (ph && (!S.set || S.set.autoZoom !== false)) VIEW.z = baseZoom9(ph); };
setInterval(() => { const a = S && S.active; if (UI.screen === 'game' && a !== _act9) { _act9 = a; if (PH()) resetView(); } }, 250);
// ---- hover glow with the part name ----
const _drawPhone9 = drawPhone;
drawPhone = function (ph) { _drawPhone9.apply(this, arguments); if (!ph || UI.screen !== 'game' || UI.drag || (S.set && S.set.hoverGlow === false)) return; const h = UI.hover; if (!h || h.type !== 'comp') return;
  const c = compDef(ph, h.id); if (!c) return; const r = compRect(ph, c), t = performance.now(), a = .55 + .25 * Math.sin(t / 260);
  X.save(); X.shadowColor = `rgba(255,214,120,${a})`; X.shadowBlur = 18; X.strokeStyle = `rgba(255,226,150,${a})`; X.lineWidth = 2.5; rr(r.x + 1, r.y + 1, r.w - 2, r.h - 2, 8); X.stroke(); X.restore();
  X.save(); X.globalAlpha = .1 + .05 * Math.sin(t / 260); X.fillStyle = '#fff2c8'; rr(r.x + 1, r.y + 1, r.w - 2, r.h - 2, 8); X.fill(); X.restore(); };
// ---- tactile screws: rumble + a tiny glint when a screw comes out or goes in ----
const SPARK9 = [];
['screwOut', 'screwIn'].forEach(k => { const f = SFX[k]; if (!f) return; SFX[k] = function () { if (typeof rumble === 'function') rumble(k === 'screwOut' ? .25 : .35, 60); const m = UI.mouse; for (let i = 0; i < 6; i++) SPARK9.push({ x: m.x, y: m.y, vx: (Math.random() - .5) * 140, vy: -Math.random() * 120 - 30, l: 1, c: '#ffe8b0' }); return f.apply(this, arguments); }; });
// ---- cables: a flex "spring" arc when unplugged, a snap ring when plugged ----
const CONN9 = []; let _cs9 = null;
function tickConns9() { const ph = PH(); if (!ph || UI.screen !== 'game') { _cs9 = null; return; } const key = ph.uid; const now = {}; for (const cn of T_(ph).conns) now[cn.id] = !!ph.conns[cn.id];
  if (_cs9 && _cs9.key === key) for (const id in now) if (now[id] !== _cs9.s[id]) { const cn = T_(ph).conns.find(x => x.id === id); if (!cn) continue; try { const r = connRect(ph, cn); CONN9.push({ ph, r, on: now[id], t: 0 }); if (typeof rumble === 'function') rumble(.3, 50); } catch (e) {} }
  _cs9 = { key, s: now }; }
const _drawFX9 = drawFX;
drawFX = function (dt) { _drawFX9.apply(this, arguments); tickConns9(); const d = Math.min(.05, dt || .016);
  for (let i = CONN9.length - 1; i >= 0; i--) { const e = CONN9[i]; e.t += d * 2.2; if (e.t >= 1 || PH() !== e.ph) { CONN9.splice(i, 1); continue; } const c0 = fromPh({ x: e.r.x + e.r.w / 2, y: e.r.y + e.r.h / 2 }), k = e.t;
    X.save(); if (e.on) { X.strokeStyle = `rgba(140,255,170,${1 - k})`; X.lineWidth = 3; X.beginPath(); X.arc(c0.x, c0.y, 8 + k * 26, 0, 7); X.stroke(); X.fillStyle = `rgba(140,255,170,${(1 - k) * .9})`; X.font = '900 13px Nunito'; X.textAlign = 'center'; X.fillText(tr('щёлк', 'click'), c0.x, c0.y - 18 - k * 14); }
    else { const lift = Math.sin(Math.min(1, k * 1.6) * Math.PI / 2) * 22 * VIEW.z; X.strokeStyle = `rgba(255,190,90,${1 - k})`; X.lineWidth = 4; X.lineCap = 'round'; X.beginPath(); X.moveTo(c0.x - 12, c0.y); X.quadraticCurveTo(c0.x, c0.y - lift * 1.6, c0.x + 12, c0.y - lift); X.stroke(); }
    X.restore(); }
  for (let i = SPARK9.length - 1; i >= 0; i--) { const s = SPARK9[i]; s.l -= d * 2.6; if (s.l <= 0) { SPARK9.splice(i, 1); continue; } s.x += s.vx * d; s.y += s.vy * d; s.vy += 380 * d; X.fillStyle = `rgba(255,232,176,${s.l})`; X.beginPath(); X.arc(s.x, s.y, 1.6 + s.l, 0, 7); X.fill(); } };
// ---- desk surfaces: silicone mat, wooden board or brushed steel ----
let _sf9 = null;
const _buildDesk9 = buildDesk;
buildDesk = function () { const sf = (S.set && S.set.surface) || 'mat'; if (sf !== _sf9) { _sf9 = sf; deskCache = null; deskKey = ''; } const before = deskCache; _buildDesk9.apply(this, arguments); if (deskCache === before || sf === 'mat') return;
  const g = deskCache.getContext('2d'), M = MAT; g.save(); g.setTransform(2, 0, 0, 2, 0, 0); g.beginPath(); g.roundRect(M.x + 4, M.y + 4, M.w - 8, M.h - 8, 21); g.clip();
  if (sf === 'wood') { const r = rng(5); for (let p = 0; p < 9; p++) { const x0 = M.x + p * (M.w / 9); const lg = g.createLinearGradient(x0, 0, x0 + M.w / 9, 0); const t = r() * .14; lg.addColorStop(0, shade('#b98a5a', -t)); lg.addColorStop(.5, shade('#c99a68', -t * .5)); lg.addColorStop(1, shade('#a87a4c', -t)); g.fillStyle = lg; g.fillRect(x0, M.y, M.w / 9 + 1, M.h);
      for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(70,40,15,${.05 + r() * .08})`; g.lineWidth = .5 + r() * 1.4; g.beginPath(); const xx = x0 + r() * M.w / 9, a = 1 + r() * 4, f = .004 + r() * .01, ph = r() * 9; for (let y = M.y; y <= M.y + M.h; y += 12) g.lineTo(xx + Math.sin(y * f + ph) * a, y); g.stroke(); }
      g.fillStyle = 'rgba(40,20,5,.35)'; g.fillRect(x0, M.y, 1.5, M.h); } }
  else { const lg = g.createLinearGradient(M.x, M.y, M.x + M.w, M.y + M.h); lg.addColorStop(0, '#9aa1a8'); lg.addColorStop(.5, '#c5cbd1'); lg.addColorStop(1, '#8b9299'); g.fillStyle = lg; g.fillRect(M.x, M.y, M.w, M.h); const r = rng(9);
    for (let y = M.y; y < M.y + M.h; y += 1.5) { g.strokeStyle = `rgba(${r() < .5 ? '255,255,255' : '0,0,0'},${.03 + r() * .05})`; g.lineWidth = .7; g.beginPath(); g.moveTo(M.x, y); g.lineTo(M.x + M.w, y + (r() - .5) * 2); g.stroke(); }
    for (const [x, y] of [[M.x + 24, M.y + 24], [M.x + M.w - 24, M.y + 24], [M.x + 24, M.y + M.h - 24], [M.x + M.w - 24, M.y + M.h - 24]]) { const rg = g.createRadialGradient(x - 2, y - 2, 1, x, y, 8); rg.addColorStop(0, '#eef1f4'); rg.addColorStop(1, '#6d747b'); g.fillStyle = rg; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); } }
  const vg = g.createRadialGradient(M.x + M.w * .4, M.y + M.h * .4, 100, M.x + M.w * .5, M.y + M.h * .5, M.w * .75); vg.addColorStop(0, 'rgba(255,240,210,.08)'); vg.addColorStop(1, 'rgba(0,0,0,.25)'); g.fillStyle = vg; g.fillRect(M.x, M.y, M.w, M.h); g.restore(); };
// ---- warm desk lamp: a soft light pool that follows the lamp setting ----
const _drawLights9 = drawLights;
drawLights = function () { _drawLights9.apply(this, arguments); if (S.set && S.set.lampGlow === false) return; const col = (S.decor && S.decor.lamp) || '#ffd9a0', g = X.createRadialGradient(470, 360, 30, 470, 420, 560);
  g.addColorStop(0, hexA(col, .16)); g.addColorStop(.5, hexA(col, .05)); g.addColorStop(1, 'rgba(0,0,0,0)'); X.save(); X.globalCompositeOperation = 'screen'; X.fillStyle = g; X.fillRect(MAT.x, MAT.y, MAT.w, MAT.h); X.restore(); };
// ---- "what next?" button: says the next step and lights up the right part ----
function whatNext9() { const ph = PH(); if (!ph) { toast('👣 ' + tr('Позови клиента из очереди справа', 'Call a customer from the queue on the right')); return; }
  const t = typeof nextStepText === 'function' ? nextStepText(ph) : (assemblyIssues(ph)[0] || tr('Включи устройство (T)', 'Power it on (T)')); toast('👣 ' + t);
  try { const loose = typeof looseItems === 'function' ? looseItems(ph) : []; if (loose.length) UI.flash = { until: performance.now() + 2200, items: loose }; } catch (e) {} }
setInterval(() => { if (document.getElementById('bNext9') || !document.getElementById('bPow')) return; const p = document.getElementById('bPow'); p.insertAdjacentHTML('afterend', `<button class="pbtn" id="bNext9" title="?">💡 <span></span> <kbd>?</kbd></button>`); document.getElementById('bNext9').onclick = whatNext9; }, 800);
setInterval(() => { const b = document.getElementById('bNext9'); if (b) { b.querySelector('span').textContent = tr('Что дальше?', 'What next?'); b.style.display = UI.screen === 'game' ? '' : 'none'; } }, 1000);
addEventListener('keydown', e => { if ((e.key === '?' || e.key === ',') && UI.screen === 'game' && !UI.modal && !(e.target && /INPUT|TEXTAREA/.test(e.target.tagName))) whatNext9(); });
// ---- settings for all of the above ----
function openFeel9() { const s = S.set, row = (k, ic, t, d, def = true) => `<div class="crow"><b>${ic} ${t}</b><span>${d}</span><button class="btn sm ${(s[k] === undefined ? def : s[k]) ? 'pri' : ''}" data-f9="${k}">${(s[k] === undefined ? def : s[k]) ? tr('Вкл', 'On') : tr('Выкл', 'Off')}</button></div>`;
  modal(`<h2>🪵 ${tr('Стол и ощущения', 'Desk & feel')}</h2><h3>${tr('Поверхность', 'Surface')}</h3><div class="flat">${[['mat', '🟩', tr('Коврик', 'Mat')], ['wood', '🪵', tr('Дерево', 'Wood')], ['metal', '🔩', tr('Металл', 'Steel')]].map(x => `<button class="flc ${(s.surface || 'mat') === x[0] ? 'on sel8' : 'on'}" data-sf9="${x[0]}"><b>${x[1]}</b><span>${x[2]}</span></button>`).join('')}</div>`
    + row('autoZoom', '🔍', tr('Крупный план', 'Close-up'), tr('Мелкие устройства показываются крупнее', 'Small devices are shown bigger')) + row('hoverGlow', '✨', tr('Подсветка детали', 'Part glow'), tr('Деталь под мышкой мягко светится', 'The part under the cursor glows softly')) + row('lampGlow', '💡', tr('Свет лампы', 'Lamp light'), tr('Тёплое пятно света на столе', 'A warm pool of light on the desk')) + row('master9', '🙂', tr('Реакции мастера', 'Master reactions'), tr('Мастер радуется и переживает за ремонт', 'Your master cheers and winces')) + row('remind9', '📋', tr('Напоминания после ремонта', 'After-repair reminders'), tr('Перед выдачей игра напомнит про калибровку, клей, проверку и чистку', 'Before handing back, reminds about calibration, glue, testing and cleaning')) + row('quick9', '⚡', tr('Быстрый старт', 'Quick start'), tr('Без заставки, сразу к столу', 'Skip the intro, straight to the desk'), false) + row('autoCloud9', '☁️', tr('Облако каждый день', 'Daily cloud save'), tr('После смены игра сама сохраняется в облако (если ты хоть раз сохранял)', 'After each shift the game saves to the cloud (once you have saved there)')), () => {
    document.querySelectorAll('[data-sf9]').forEach(b => b.onclick = () => { s.surface = b.dataset.sf9; save(); openFeel9(); });
    document.querySelectorAll('[data-f9]').forEach(b => b.onclick = () => { const k = b.dataset.f9; s[k] = !(s[k] === undefined ? true : s[k]); if (k === 'autoZoom') resetView(); save(); openFeel9(); }); }); }
if (typeof MENU86 !== 'undefined') { MENU86[3][2].bFeel9 = ['🪵', 'Стол и ощущения', 'Desk & feel']; }
setInterval(() => { const j = document.getElementById('bJournal'); if (j && !document.getElementById('bFeel9')) { j.insertAdjacentHTML('beforebegin', '<button class="tb" id="bFeel9" title="Desk & feel">🪵</button>'); document.getElementById('bFeel9').onclick = openFeel9; } }, 1000);
document.head.insertAdjacentHTML('beforeend', '<style>#bNext9{left:124px;top:692px;width:194px;justify-content:center;background:#fff3c8}</style>');
