// ===== v10.0 deeper phone repair: heating pad, tape on cracked glass, flex tears, glue types, snapped battery tabs + alcohol, small-part fixes on the bench, Face ID transfer =====
UPG.push({ id: 'pad10', cat: 'tool', price: 180, lvl: 2, ru: 'Нагревательная подушка', en: 'Heating pad', d: { ru: 'Кладёшь телефон, ставишь таймер — клей прогревается ровно, без перегрева', en: 'Lay the phone on it and set a timer: even heat, no overheating' } });
Object.assign(FAULTS, {
  camglass_crack: { part: 'camera', fix: 'micro10', vis: 'look', labor: 30, sym: { ru: 'Разбито стекло камеры', en: 'Cracked camera glass' }, say: [{ ru: 'На фото какая-то паутина, а стёклышко на камере в трещинах.', en: 'Photos have a web on them and the camera glass is cracked.' }, { ru: 'Уронил на асфальт, теперь все снимки мутные.', en: 'Dropped it on asphalt, all photos are blurry now.' }] },
  spk_mesh: { part: 'speaker', fix: 'micro10', vis: 'open', labor: 20, sym: { ru: 'Порвана сетка динамика', en: 'Torn speaker mesh' }, say: [{ ru: 'Звук дребезжит, будто внутри песок.', en: 'The sound rattles like there is sand inside.' }] },
  btn_stuck: { part: 'flex', fix: 'micro10', vis: 'look', labor: 25, sym: { ru: 'Залипает кнопка', en: 'Sticky button' }, say: [{ ru: 'Кнопка громкости нажимается через раз.', en: 'The volume button works every other time.' }, { ru: 'Кнопка включения провалилась.', en: 'The power button sank in.' }] },
});
NEWK_FAULTS.push('camglass_crack', 'spk_mesh', 'btn_stuck');
const MICRO10 = { camglass_crack: ['Заменить стекло камеры', 'Replace camera glass', 6], spk_mesh: ['Поменять сетку динамика', 'Replace speaker mesh', 3], btn_stuck: ['Поменять мембрану кнопки', 'Replace button membrane', 4] };
const S10 = () => S.r10 || (S.r10 = { hand: 0, glue: null });
// ---- heating pad ----
let PAD10 = null;
const padTargets10 = ph => T_(ph).comps.filter(c => c.glue === 'pry' && c.side === ph.side && installed(ph, c.id) && !ph.slots[c.id].free && !ph.slots[c.id].gap);
function padStart10() { const ph = PH(); if (!ph || PAD10) return; if (!padTargets10(ph).length) { toast(tr('Тут нечего прогревать: клеевые детали уже сняты', 'Nothing to heat: the glued parts are already off')); return; } PAD10 = { uid: ph.uid, t: 0, dur: 8, t0: performance.now(), h0: {} }; for (const c of padTargets10(ph)) PAD10.h0[c.id] = ph.slots[c.id].heat.slice(); SFX.hiss(true); toast(tr('Подушка греет. Можно пока прибрать стол.', 'The pad is heating. Time to tidy the desk.')); }
setInterval(() => { const b = document.getElementById('bPad10'), ph = PH(), own = S.owned && S.owned.pad10, show = own && UI.screen === 'game' && ph && (PAD10 || padTargets10(ph).length);
  if (b) { b.style.display = show ? '' : 'none'; const sp = b.querySelector('span'); if (sp) sp.textContent = PAD10 ? tr('Греет… ', 'Heating… ') + Math.ceil(PAD10.dur - PAD10.t) + tr(' с', 's') : tr('Подушка', 'Heating pad'); }
  if (!PAD10) return; const p = S.phones.find(x => x.uid === PAD10.uid); if (!p) { PAD10 = null; return; } PAD10.t = Math.min(PAD10.dur, (performance.now() - PAD10.t0) / 1000); const k = PAD10.t / PAD10.dur;
  for (const c of padTargets10(p)) { const sl = p.slots[c.id], h0 = PAD10.h0[c.id] || sl.heat; sl._idle = 0; for (let i = 0; i < 18; i++) sl.heat[i] = Math.max(sl.heat[i], Math.min(.9, h0[i] + (.9 - h0[i]) * k)); }
  if (PAD10.t >= PAD10.dur) { PAD10 = null; SFX.ding(); toast(tr('Готово! Клей мягкий. Бери присоску (4)', 'Done! The adhesive is soft. Take the suction cup (4)')); for (const c of T_(p).comps) if (p.slots[c.id]) p.slots[c.id]._warmed = 1; } }, 100);
setInterval(() => { if (document.getElementById('bPad10') || !document.getElementById('bNext9')) return; document.getElementById('bNext9').insertAdjacentHTML('afterend', `<button class="pbtn" id="bPad10" style="display:none">${typeof icon9 === 'function' ? icon9('feel', 20) : ''} <span></span></button>`); document.getElementById('bPad10').onclick = padStart10; }, 1000);
document.head.insertAdjacentHTML('beforeend', '<style>#bPad10{left:124px;top:742px;width:194px;justify-content:center;background:#ffe1cc}</style>');
// ---- tape on cracked glass before the suction cup ----
const crackOf10 = (ph, c) => { const it = itemOf(ph, c.id); return it && (it.faults.includes('screen_crack') || it.faults.includes('back_crack')); };
const needTape10 = ph => T_(ph).comps.filter(c => (c.kind === 'display' || c.kind === 'backglass') && c.side === ph.side && installed(ph, c.id) && crackOf10(ph, c) && !ph.slots[c.id].tape10 && !ph.slots[c.id].free && !ph.slots[c.id].gap && !c.cov.some(k => covering(ph, k)));
let TAPEB10 = [];
const _drawPhone10 = drawPhone; drawPhone = function (ph) { _drawPhone10.apply(this, arguments); TAPEB10 = []; if (!ph || UI.screen !== 'game') return;
  for (const c of T_(ph).comps) { if (c.side !== ph.side || !installed(ph, c.id)) continue; const sl = ph.slots[c.id], it = itemOf(ph, c.id), r = compRect(ph, c);
    if (it && it.crk10 && !c.cov.some(k => covering(ph, k))) for (let k = 0; k < it.crk10; k++) drawCracks(r.x, r.y, r.w, r.h, ph.seed + 40 + k * 7, .8);
    if (sl.tape10 && !sl.free) { X.save(); X.fillStyle = 'rgba(255,248,220,.28)'; X.strokeStyle = 'rgba(255,255,255,.35)'; for (let k = 0; k < 4; k++) { const y = r.y + r.h * (.12 + k * .22); X.fillRect(r.x - 6, y, r.w + 12, r.h * .14); X.strokeRect(r.x - 6, y, r.w + 12, r.h * .14); } X.restore(); } }
  if (UI.tool !== 'suction' && UI.tool !== 'heat' && UI.tool !== 'hand') return; const now = performance.now(), pul = .5 + .5 * Math.sin(now / 220);
  for (const c of needTape10(ph)) { const r = compRect(ph, c), w = 168, h = 32, x = r.x + r.w / 2 - w / 2, y = r.y + r.h * .3; X.save(); X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowBlur = 10; X.fillStyle = '#cfe7f5'; rr(x, y - pul * 2, w, h, 16); X.fill(); X.shadowBlur = 0; X.fillStyle = '#1d3a4a'; X.font = '900 14px Nunito'; X.textAlign = 'center'; X.fillText(tr('Заклеить скотчем', 'Tape the glass'), x + w / 2, y + 21 - pul * 2); X.restore(); TAPEB10.push({ id: c.id, x, y: y - 3, w, h: h + 4 }); } };
document.addEventListener('mousedown', e => { if (e.button !== 0 || UI.screen !== 'game' || UI.modal || !TAPEB10.length) return; const st = document.getElementById('stage'); if (!st || !st.contains(e.target) || e.target.closest('#top,#side,#rail,#modal')) return;
  const pp = toPh(toStage(e)), b = TAPEB10.find(b => inR(pp, b)); if (!b) return; const ph = PH(); if (!ph) return; e.stopImmediatePropagation(); e.preventDefault(); ph.slots[b.id].tape10 = 1; SFX.peel(); fxText(UI.mouse.x, UI.mouse.y - 20, tr('Скотч держит осколки', 'Tape holds the shards'), '#cfe7f5'); save(); }, true);
const _startPull10 = startPull; startPull = function (ph, h, p) { const c = glueTarget(ph, p);
  if (c && crackOf10(ph, c) && !ph.slots[c.id].tape10 && !ph.tut) { const it = itemOf(ph, c.id); it.crk10 = Math.min(3, (it.crk10 || 0) + 1); SFX.crack(); if (typeof rumble === 'function') rumble(.4, 120);
    if (it.crk10 >= 3 && c.kind === 'display' && !it.faults.includes('screen_lines')) { it.faults.push('screen_lines'); toast(tr('Трещина дошла до матрицы: пошли полосы. Сначала заклеивай разбитое стекло скотчем!', 'The crack reached the panel: lines appeared. Tape cracked glass first!')); }
    else toast(tr('Присоска не держит на разбитом стекле, и трещина ползёт дальше. Заклей стекло скотчем.', 'The cup slips on broken glass and the crack spreads. Tape the glass first.')); save(); return; }
  return _startPull10.apply(this, arguments); };
// ---- suction pulled too fast tears the panel corner ----
let pullT10 = 0; const _finishPull10 = finishPull; finishPull = function () { const ph = PH(), id = UI.pull && UI.pull.c, fast = UI.pull && UI.pull.t0 && performance.now() - UI.pull.t0 < 140; _finishPull10.apply(this, arguments);
  if (fast && ph && id && !ph.tut) { const it = itemOf(ph, id); if (it && R() < .5 && !it.faults.includes('flex_torn')) { toast(tr('Рванул присоску слишком резко. Тяни плавно, иначе можно повредить шлейф.', 'You yanked the cup. Pull smoothly or you may damage a cable.')); if (typeof masterSay9 === 'function') masterSay9('sad', 'Плавнее, плавнее…', 'Gently, gently…'); } } };
const _startPull10b = startPull; startPull = function () { const r = _startPull10b.apply(this, arguments); if (UI.pull && !UI.pull.t0) UI.pull.t0 = performance.now(); return r; };
// ---- tearing a flex by unplugging it with fingers ----
const FLEXF10 = { display: 'screen_lines', camera: 'cam_dead', flex: 'flex_torn' };
const _toggleConn10 = toggleConn; toggleConn = function (ph, id) { const cn = T_(ph).conns.find(c => c.id === id), was = ph.conns[id]; _toggleConn10.apply(this, arguments);
  if (!cn || !was || ph.conns[id] || UI.tool !== 'hand' || ph.tut || (S.set && S.set.easy10)) return; const it = itemOf(ph, cn.link), f = it && FLEXF10[it.kind]; if (!f) return; const s = S10(); s.hand++;
  if (s.hand <= 2) { toast(tr('Совет: тонкие шлейфы отщёлкивают медиатором (5). Пальцами можно порвать.', 'Tip: unclip thin cables with the pick (5). Fingers can tear them.')); return; }
  if (R() < .06 && !it.faults.includes(f)) { it.faults.push(f); SFX.crack(); toast(tr('Хрусть! Шлейф надорвался. Медиатором (5) было бы безопаснее.', 'Rip! The cable tore. The pick (5) would have been safer.')); if (typeof masterSay9 === 'function') masterSay9('sad', 'Эх, шлейф…', 'Oh no, the cable…'); save(); } };
// ---- glue types ----
const GLUE10 = { frame: ['Клейкая рамка', 'Adhesive frame', 'Ровно и надёжно, для экранов и крышек'], b7000: ['Клей B-7000', 'B-7000 glue', 'Подходит везде, но сохнет 10 секунд'], hot: ['Термоклей', 'Hot glue', 'Для игрушек и старой техники, на телефоне смотрится неаккуратно'] };
function bestGlue10(ph, c) { return ph.fam === 'cl' ? 'hot' : (c.kind === 'battery' ? 'b7000' : 'frame'); }
const _glueNow10 = glueNow86; glueNow86 = function (ph, id) { const s = S10(); if (s.glue && !UI.glueAsk10) return applyGlue10(ph, id, s.glue);
  const c = compDef(ph, id), best = bestGlue10(ph, c);
  modal(`<h2>${typeof icon9 === 'function' ? icon9('cf', 30) : ''} ${tr('Чем приклеить?', 'Which glue?')} · ${esc(L(KINDS[c.kind]))}</h2><div class="rm9">${Object.keys(GLUE10).map(k => `<div class="rm9r"><span><b>${tr(GLUE10[k][0], GLUE10[k][1])}</b>${k === best ? ' · <b style="color:#2f8a57">' + tr('лучше всего сюда', 'best here') + '</b>' : ''}<br><small>${GLUE10[k][2]}</small></span><button class="btn sm ${k === best ? 'pri' : ''}" data-g10="${k}">${tr('Клеить', 'Glue')}</button></div>`).join('')}</div><label class="dim"><input type="checkbox" id="g10m"> ${tr('Больше не спрашивать, клеить лучшим вариантом', 'Do not ask again, use the best option')}</label>`, () => {
    document.querySelectorAll('[data-g10]').forEach(b => b.onclick = () => { if ($('#g10m').checked) s.glue = 'auto'; closeModal(); applyGlue10(ph, id, b.dataset.g10); }); }); };
function applyGlue10(ph, id, k) { const c = compDef(ph, id); if (k === 'auto') k = bestGlue10(ph, c); _glueNow10(ph, id); const sl = ph.slots[id]; sl.glueT10 = k; if (k === 'b7000') { sl.dry10 = Date.now() + 10000; toast(tr('B-7000 сохнет 10 секунд. Пока не включай и не отдавай.', 'B-7000 dries for 10 seconds. Do not power on or hand back yet.')); } }
// ---- snapped battery tab and isopropyl ----
const _tabMove10 = tabMove; tabMove = function (p) { const tp = UI.tabPull; if (!tp) return; const ph = PH(), now = performance.now(); if (tp._t && !ph.tut && (S.set && !S.set.easy10)) { const v = (clamp((p.y - tp.y0) / 130, 0, 1) - (tp._p || 0)) / Math.max(1, now - tp._t) * 1000;
    if (v > 7.5 && (tp._p || 0) > .2) { const sl = ph.slots.battery; sl.tabs[tp.i] = 3; UI.tabPull = null; SFX.crack(); toast(tr('Язычок порвался! Капни изопропил (7) на батарею и подожди: клей отпустит.', 'The tab snapped! Drip isopropyl (7) on the battery and wait for the glue to let go.')); save(); return; } }
  tp._t = now; tp._p = clamp((p.y - tp.y0) / 130, 0, 1); return _tabMove10.apply(this, arguments); };
let SOAK10 = null;
document.addEventListener('mousedown', e => { if (e.button !== 0 || UI.screen !== 'game' || UI.modal || UI.tool !== 'ipa') return; const ph = PH(); if (!ph || !ph.slots.battery || !ph.slots.battery.tabs || !ph.slots.battery.tabs.includes(3)) return; const c = compDef(ph, 'battery'); if (!c || c.side !== ph.side) return;
  const pp = toPh(toStage(e)), r = compRect(ph, c); if (!inR(pp, r)) return; e.stopImmediatePropagation(); SOAK10 = { uid: ph.uid, t0: performance.now() }; SFX.hiss(true); toast(tr('Спирт затекает под батарею…', 'Alcohol seeps under the battery…'));
  setTimeout(() => { const p = S.phones.find(x => x.uid === SOAK10.uid); SOAK10 = null; if (!p) return; const sl = p.slots.battery; sl.tabs = [2, 2]; sl.free = true; sl.sealed = false; SFX.ding(); toast(tr('Клей отпустил. Снимай батарею рукой (1).', 'The glue let go. Lift the battery by hand (1).')); save(); }, 3000); }, true);
const _drawFX10 = drawFX; drawFX = function () { _drawFX10.apply(this, arguments); if (!SOAK10) return; const ph = PH(); if (!ph || ph.uid !== SOAK10.uid) return; const c = compDef(ph, 'battery'), r = compRect(ph, c), k = Math.min(1, (performance.now() - SOAK10.t0) / 3000), a = fromPh({ x: r.x + r.w / 2, y: r.y + r.h / 2 });
  X.save(); X.globalAlpha = .45; X.fillStyle = '#9fd8ff'; X.beginPath(); X.ellipse(a.x, a.y, 30 + 90 * k, 20 + 60 * k, 0, 0, 7); X.fill(); X.restore(); };
// ---- Face ID / fingerprint transfer ----
const _installItem10 = installItem; installItem = function (ph, it) { const before = ph.slots[it.comp] && ph.slots[it.comp].item; _installItem10.apply(this, arguments); const m = MODEL(ph.model);
  if (!before && ph.slots[it.comp].item === it.uid && it.isNew && it.kind === 'display' && m && m.fam !== 'cl' && m.tier >= 3 && ph.job && !ph.fid10) { ph.fid10 = 1; toast(tr('Новый экран стоит. Не забудь перенести датчик Face ID со старого экрана на стенде (B).', 'New screen in. Move the Face ID sensor from the old screen at the bench (B).')); } };
// ---- bench tab: small parts ----
const _openBench10 = openBench; openBench = function (tab) { tab = tab || UI.benchTab; const mine = tab === 'parts10'; _openBench10.call(this, mine ? 'cal' : tab); const bt = document.querySelector('.bnT'); if (!bt) return;
  bt.insertAdjacentHTML('beforeend', `<button class="btn ${mine ? 'pri' : ''}" data-bt10="1">🔬 ${tr('Мелкие детали', 'Small parts')}</button>`); bt.querySelector('[data-bt10]').onclick = () => openBench('parts10');
  if (!mine) return; UI.benchTab = 'parts10'; bt.querySelectorAll('[data-bt]').forEach(b => b.classList.remove('pri')); benchParts10($('#bnB'), PH()); };
function benchParts10(el, ph) { if (!ph) { el.innerHTML = `<p class="dim">${tr('Положи устройство на стол', 'Put a device on the desk')}</p>`; return; }
  const rows = []; for (const u of ph.tray) { const it = ph.items[u]; if (!it) continue; for (const f of it.faults) if (MICRO10[f]) rows.push({ u, f, t: tr(MICRO10[f][0], MICRO10[f][1]) + ' · ' + L(KINDS[it.kind]), cost: MICRO10[f][2] }); }
  if (ph.fid10 === 1) rows.push({ fid: 1, t: tr('Перенести датчик Face ID со старого экрана', 'Move the Face ID sensor from the old screen'), cost: 0 });
  el.innerHTML = `<p class="dim">${tr('Здесь чинят мелочи, не меняя весь модуль: стекло камеры, сетку динамика, мембрану кнопки, датчик Face ID. Сначала сними деталь в лоток.', 'Fix small bits here without swapping a whole module: camera glass, speaker mesh, button membrane, Face ID. Take the part out to the tray first.')}</p>`
    + (rows.length ? rows.map((r, i) => `<div class="calr"><b>${esc(r.t)}</b><div class="calb"><i id="m10_${i}"></i></div><button class="btn pri" data-m10="${i}">${r.cost ? money(r.cost) : tr('Перенести', 'Move')}</button></div>`).join('') : `<p class="good">✓ ${tr('Мелких поломок на снятых деталях нет', 'No small faults on the removed parts')}</p>`);
  el.querySelectorAll('[data-m10]').forEach(b => b.onclick = () => { const r = rows[+b.dataset.m10]; if (r.cost && !buy(r.cost)) return; b.disabled = true; const bar = $('#m10_' + b.dataset.m10); let p = 0; const iv = setInterval(() => { p += 5; if (bar) bar.style.width = p + '%'; if (p >= 100) { clearInterval(iv); if (r.fid) ph.fid10 = 2; else { const it = ph.items[r.u]; it.faults = it.faults.filter(x => x !== r.f); } SFX.ding(); toast(tr('Готово!', 'Done!')); save(); benchParts10(el, ph); } }, 60); }); }
// ---- grading at hand-back ----
const _onRet10 = onJobReturn; onJobReturn = function (c, ph, res) { _onRet10.apply(this, arguments); if (!res || !ph) return;
  if (ph.fid10 === 1) { res.stars = Math.max(1, res.stars - 2); res.notes.push(tr('Face ID не работает: датчик не перенесли со старого экрана', 'Face ID is dead: the sensor was not moved from the old screen')); }
  const hot = T_(ph).comps.some(k => ph.slots[k.id] && ph.slots[k.id].glueT10 === 'hot') && ph.fam !== 'cl'; if (hot) { res.stars = Math.max(1, res.stars - 1); res.notes.push(tr('Термоклей на телефоне: неаккуратно', 'Hot glue on a phone looks sloppy')); }
  if (T_(ph).comps.some(k => ph.slots[k.id] && ph.slots[k.id].dry10 > Date.now())) { res.stars = Math.max(1, res.stars - 1); res.notes.push(tr('Клей не успел высохнуть', 'The glue was still wet')); } };
// reminders before hand-back
if (typeof afterChecks9 === 'function') { const _ac10 = afterChecks9; afterChecks9 = function (ph, c) { const out = _ac10.apply(this, arguments); if (!ph) return out;
  if (ph.fid10 === 1) out.unshift({ ic: 'bench', t: tr('Перенеси датчик Face ID со старого экрана', 'Move the Face ID sensor from the old screen'), fix: () => openBench('parts10') });
  const wet = T_(ph).comps.filter(k => ph.slots[k.id] && ph.slots[k.id].dry10 > Date.now()); if (wet.length) out.push({ ic: 'cf', t: tr('Клей B-7000 ещё сохнет, подожди пару секунд', 'B-7000 is still drying, wait a few seconds') });
  return out; }; }
