// ===== v16.7: 30 полезных мелочей =====
const P16 = { dis: 0, lastAsm: null, rotMem: {}, flash: [] };
// 1–3: order badges on connectors (battery = 1, the rest wait) and a label on the hovered one
{ const _post16 = post16; post16 = function (ph, dt) { _post16.apply(this, arguments);
  if (UI.screen !== 'game' || (S.set && S.set.badge16 === false)) return; const P = phoneRect(ph), T = T_(ph), batOn = T.conns.some(c => c.link === 'battery' && ph.conns[c.id]);
  for (const cn of T.conns) { const host = compDef(ph, cn.host); if (host.side !== ph.side || !installed(ph, cn.host) || !connAccessible(ph, cn) || !ph.conns[cn.id] || !installed(ph, cn.link)) continue;
    const r = connRect(ph, cn, P), bat = cn.link === 'battery'; if (!bat && !batOn) continue; const x = r.x + r.w + 8, y = r.y - 6;
    X.fillStyle = bat ? '#e8743b' : 'rgba(90,90,96,.85)'; X.beginPath(); X.arc(x, y, 8, 0, 7); X.fill(); X.fillStyle = '#fff'; X.font = '900 10px Nunito'; X.textAlign = 'center'; X.fillText(bat ? '1' : '2', x, y + 3.5);
    if (UI.hover && UI.hover.type === 'conn' && UI.hover.id === cn.id) { const t = bat ? tr('Батарея — отключай первой', 'Battery: unplug it first') : tr('После батареи: ', 'After the battery: ') + L(KINDS[compDef(ph, cn.link).kind]); X.font = '800 12px Nunito'; const w = X.measureText(t).width + 16; X.fillStyle = 'rgba(40,28,20,.9)'; rr(x + 12, y - 11, w, 22, 11); X.fill(); X.fillStyle = '#fff6df'; X.textAlign = 'left'; X.fillText(t, x + 20, y + 4); } }
  // 22–23: flash screws / glued edges of a part you tried to lift too early
  for (let i = P16.flash.length - 1; i >= 0; i--) { const f = P16.flash[i]; f.t -= dt; if (f.t <= 0 || f.ph !== ph) { P16.flash.splice(i, 1); continue; } const c = compDef(ph, f.id); if (!c) continue; const a = .5 + .5 * Math.sin(tNow / 80);
    if (f.k === 'screw') (c.screws || []).forEach((s, j) => { if (!ph.slots[c.id].screws[j]) return; const q = screwPos(ph, c, j, P); X.strokeStyle = `rgba(255,200,80,${a})`; X.lineWidth = 3; X.beginPath(); X.arc(q.x, q.y, 16, 0, 7); X.stroke(); });
    else { const q = compRect(ph, c, P); X.strokeStyle = `rgba(255,140,60,${a})`; X.lineWidth = 4; X.setLineDash([10, 6]); rr(q.x, q.y, q.w, q.h, 10); X.stroke(); X.setLineDash([]); } }
  // 13: a powered drone hovers a little, 12: a powered speaker thumps
  const m = MODEL(ph.model); if (ph.powered && m.type === 'speaker' && ph.tv === 3) { const n = performance.now(); if (n - (P16.beat || 0) > 520) { P16.beat = n; if (S.set.tools16 !== false) tone(62, .18, 'sine', .12, -20); } }
}; }
{ const _pre16 = pre16; pre16 = function (ph, dt) { const m = MODEL(ph.model); if (ph.powered && ph.tv === 3 && UI.screen === 'game') { const P = phoneRect(ph), cx = P.x + P.w / 2, cy = P.y + P.h / 2, k = m.type === 'drone' ? 1 + .012 * Math.sin(tNow / 260) : m.type === 'speaker' ? 1 + .01 * Math.max(0, Math.sin(tNow / 83)) : 1; if (k !== 1) { X.translate(cx, cy); X.scale(k, k); X.translate(-cx, -cy); } } return _pre16.apply(this, arguments); }; }
// 4–6: progress pills (parts removed, screws out, tray fill) under the hint
{ const _fx16p = drawFX; drawFX = function (dt) { _fx16p.apply(this, arguments);
  const ph = UI.screen === 'game' ? PH() : null; if (!ph || UI.modal || (S.set && S.set.pills16 === false)) return; const T = T_(ph), tot = T.comps.length, out = T.comps.filter(c => !installed(ph, c.id)).length;
  let sAll = 0, sOut = 0; for (const c of T.comps) if (c.screws && installed(ph, c.id)) { sAll += c.screws.length; sOut += ph.slots[c.id].screws.filter(s => !s).length; }
  const pills = [['🧩', out + '/' + tot, tr('снято', 'removed')], ['🔩', sOut + '/' + sAll, tr('винтов', 'screws')], ['📥', Math.min(14, ph.tray.length) + '/14', tr('лоток', 'tray')]];
  let x = CLIP.x + CLIP.w / 2 - 170; let y = CLIP.y + 50; { const hn = document.getElementById('hint'); if (hn && hn.offsetParent && hn.textContent.trim() && getComputedStyle(hn).opacity > .2) y = Math.max(y, hn.offsetTop + hn.offsetHeight + 10); } X.font = '800 12px Nunito'; X.textAlign = 'left';
  for (const [ic, v, l] of pills) { const t = ic + ' ' + v + ' ' + l, w = X.measureText(t).width + 18, warn = ic === '📥' && ph.tray.length >= 12; X.fillStyle = warn ? 'rgba(200,70,40,.85)' : 'rgba(40,28,20,.55)'; rr(x, y, w, 22, 11); X.fill(); X.fillStyle = '#fff6df'; X.fillText(t, x + 9, y + 15); x += w + 8; }
  // 25–26: device fully back together → sparkle; everything in the tray → achievement
  const asm = !assemblyIssues(ph).length; if (P16.lastAsm && P16.lastAsm.u === ph.uid && !P16.lastAsm.ok && asm) { const P = phoneRect(ph), q = fromPh({ x: P.x + P.w / 2, y: P.y + P.h / 2 }); fxSpark(q.x, q.y, '#ffd98a', 30); SFX.sparkle && SFX.sparkle(); fxText(q.x, q.y - 40, tr('Собрано!', 'Assembled!'), '#ffd98a'); }
  P16.lastAsm = { u: ph.uid, ok: asm }; if (out === tot && tot > 4) unlock16('apart16');
}; }
// 7–9: double-click — loose part to the tray, tray part back in (flips the device if needed)
document.addEventListener('dblclick', e => {
  if (UI.screen !== 'game' || UI.modal) return; const st = document.getElementById('stage'); if (!st || !st.contains(e.target) || e.target.closest('#top,#side,#rail,#modal')) return;
  const ph = PH(); if (!ph) return; const p = toStage(e), hs = hitAll(p), tr0 = hs.find(h => h.type === 'tray'), cp = hs.find(h => h.type === 'comp');
  if (tr0) { const it = ph.items[tr0.uid], c = it && compDef(ph, it.comp); if (!c) return; if (ph.side !== c.side) { ph.side = c.side; UI.flipAnim = 1; SFX.flip(); } const bl = installBlockers(ph, c.id); if (bl.length) { toast(bl[0]); return; } installItem(ph, it); save(); refreshPanel && refreshPanel(); return; }
  if (cp && UI.tool === 'hand') { const id = cp.id, bl = removeBlockers(ph, id), c = compDef(ph, id), sl = ph.slots[id]; if (bl.length || (c.glue && c.glue !== 'snap' && !sl.free) || ph.tray.length >= 14) return;
    const u = sl.item, q = { x: UI.mouse.x, y: UI.mouse.y }; sl.item = null; sl.hinged = false; sl.free = false; sl.sealed = false; sl.gap = false; ph.tray.push(u); ph.powered = false; fallOne16(ph, u, q.x, q.y); checkTut(); save(); refreshPanel && refreshPanel(); }
});
// 22–23 trigger: blocked lift shows what holds it
{ const _sp16b = startPendDrag; startPendDrag = function () { const pd = UI.pend, ph = PH(); if (pd && ph && pd.kind === 'comp') { const c = compDef(ph, pd.id), sl = ph.slots[pd.id]; if (c && c.screws && !screwsOut(ph, c.id)) P16.flash.push({ ph, id: c.id, k: 'screw', t: 1.4 }); else if (c && c.glue && c.glue !== 'snap' && sl.sealed && !sl.free) P16.flash.push({ ph, id: c.id, k: 'glue', t: 1.4 }); } return _sp16b.apply(this, arguments); }; }
// 10: Ctrl+0 resets zoom and rotation; 11: ` toggles focus mode (dims the room)
addEventListener('keydown', e => { if (UI.screen !== 'game' || UI.modal || (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName))) return;
  if (e.ctrlKey && e.key === '0') { e.preventDefault(); VIEW.z = 1; VIEW.px = 0; VIEW.py = 0; VIEW.rotT = 0; toast('🔍 ' + tr('Вид сброшен', 'View reset')); }
  if (e.key === '`' || e.key === 'ё' || e.key === 'Ё') { document.body.classList.toggle('focus16'); toast(document.body.classList.contains('focus16') ? '🎯 ' + tr('Режим фокуса: только стол', 'Focus mode: just the desk') : tr('Фокус выключен', 'Focus off')); } });
// 14: weekly progress toast; 15: story banner
{ const _wa16 = wkAdd16; wkAdd16 = function (id, n) { const W = W16(), was = W.p[id] || 0, done = W.done[id]; _wa16.apply(this, arguments); if (W.goals.includes(id) && !done && !W.done[id] && id !== 'money') { const g = WK16.find(x => x[0] === id); if (Math.floor(W.p[id]) > Math.floor(was)) toast('🏁 ' + tr(g[2], g[3]) + ' ' + Math.floor(W.p[id]) + '/' + g[4]); } }; }
{ const _oa16 = onCustomerArrive; onCustomerArrive = function (j) { _oa16.apply(this, arguments); try { if (j && j.story && j.storyStep > 0) { const a = ARCS.find(x => x.key === j.story); if (a) setTimeout(() => toast('📖 ' + tr('Снова ', 'Back again: ') + tr(a.name[0], a.name[1]) + tr(' — визит ', ' — visit ') + (j.storyStep + 1) + tr(' из ', ' of ') + a.steps.length), 1200); } } catch (e) {} }; }
// 17: a soft whoosh when you start tilting
addEventListener('mousedown', e => { if (e.ctrlKey && e.button === 0 && UI.screen === 'game' && TILT16.drag && S.set.tools16 !== false) noiseHit(.25, 700, .6, .06, 'lowpass'); });
// 18: a new device on the desk picks up the hand if you were holding glue or the meter
// 29: each device remembers how you rotated it
{ let lastU = null; setInterval(() => { const ph = UI.screen === 'game' ? PH() : null, u = ph && ph.uid; if (u === lastU) { if (u) P16.rotMem[u] = VIEW.rotT; return; } lastU = u; if (!u) return; if (P16.rotMem[u]) VIEW.rot = VIEW.rotT = P16.rotMem[u]; if (['glue', 'meter'].includes(UI.tool)) setTool('hand'); }, 350); }
// 19: Flip pulses when nothing more can be done on this side
// 24: Bench pulses when calibration is waiting
setInterval(() => { const ph = UI.screen === 'game' ? PH() : null, f = document.getElementById('bFlip'), bb = document.getElementById('bBench'); if (!ph) return;
  const T = T_(ph), here = T.comps.filter(c => c.side === ph.side && installed(ph, c.id) && !removeBlockers(ph, c.id).length).length, there = T.comps.some(c => c.side !== ph.side && installed(ph, c.id)), missing = ph.tray.some(u => { const it = ph.items[u]; return it && compDef(ph, it.comp).side !== ph.side; });
  if (f) f.classList.toggle('pulse16', !here && (there || missing) && !UI.drag);
  if (bb) bb.classList.toggle('pulse16', !!(ph.cal && Object.keys(ph.cal).length && ph.powered)); }, 700);
// 21: hovering a tray item shows its name and the price of a new one
{ const _fx16t = drawFX; drawFX = function (dt) { _fx16t.apply(this, arguments); const ph = UI.screen === 'game' ? PH() : null; if (!ph || UI.modal || UI.drag) return; const h = UI.hover && UI.hover.type === 'tray' ? UI.hover : null; if (!h) return; const it = ph.items[h.uid]; if (!it) return; const k = KINDS[it.kind] || {}; const t = L(k) + (k.price ? ' · ' + tr('новая ', 'new ') + money(k.price) : '') + (it.known && it.faults.length ? ' · ⚠ ' + L(FAULTS[it.faults[0]].sym) : ''); X.font = '800 12px Nunito'; const w = X.measureText(t).width + 18, x = Math.min(UI.mouse.x + 14, SW - w - 8), y = UI.mouse.y + 18; X.fillStyle = 'rgba(40,28,20,.92)'; rr(x, y, w, 24, 12); X.fill(); X.fillStyle = '#fff6df'; X.textAlign = 'left'; X.fillText(t, x + 9, y + 16); }; }
// 28: mouse wheel over the rotate buttons turns the device
addEventListener('wheel', e => { if (!e.target || !e.target.classList || !e.target.classList.contains('rot16')) return; e.preventDefault(); rot16(e.deltaY > 0 ? Math.PI / 12 : -Math.PI / 12); }, { passive: false });
// 30: hints can be muted
{ const _h16 = hint16; hint16 = function () { if (S.set && S.set.hints16 === false) return; return _h16.apply(this, arguments); }; }
// 16 + 20 + 27: settings switches, a v16 controls card, gadget collector achievement
document.head.insertAdjacentHTML('beforeend', `<style>.pulse16{animation:pl16b 1.1s ease-in-out infinite}@keyframes pl16b{0%,100%{box-shadow:0 0 0 0 rgba(232,116,59,.0)}50%{box-shadow:0 0 0 6px rgba(232,116,59,.55)}}
body.focus16 #side,body.focus16 #pcard,body.focus16 #bubble{opacity:.18;transition:opacity .3s}body.focus16 #side:hover{opacity:1}</style>`);
{ const _os16b = openSettings; openSettings = function () { _os16b.apply(this, arguments); const s = document.getElementById('set16'); if (!s || document.getElementById('set16b')) return;
  const sw = (k, ru, en) => `<button class="btn sm ${S.set[k] !== false ? 'pri' : ''}" data-s16="${k}">${tr(ru, en)}: ${S.set[k] !== false ? tr('вкл', 'on') : tr('выкл', 'off')}</button>`;
  s.insertAdjacentHTML('afterend', `<div id="set16b" class="g16"><b>✨ ${tr('Удобства v16', 'v16 comforts')}</b><br>${sw('cozy16', 'Тёплый свет', 'Warm light')} ${sw('hints16', 'Подсказки 👉', 'Hints 👉')} ${sw('badge16', 'Номера шлейфов', 'Cable numbers')} ${sw('pills16', 'Счётчики', 'Counters')} <button class="btn sm" id="keys16">⌨ ${tr('Клавиши v16', 'v16 keys')}</button></div>`);
  document.querySelectorAll('[data-s16]').forEach(b => b.onclick = () => { const k = b.dataset.s16; S.set[k] = S.set[k] === false; cozyKey16 = ''; save(); openSettings(); });
  $('#keys16').onclick = keys16; }; }
function keys16() { modal(`<h2>⌨ ${tr('Управление v16', 'v16 controls')}</h2><div class="g16"><ol style="list-style:none;padding:0">${[
  ['[ ]', 'Повернуть на 90°', 'Rotate 90°'], ['Shift + колесо', 'Плавный поворот', 'Smooth rotation'], ['Ctrl + тяни', 'Наклон в 3D', 'Tilt in 3D'], ['\\', 'Выпрямить', 'Straighten'], ['Ctrl + 0', 'Сбросить вид', 'Reset view'], ['`', 'Режим фокуса', 'Focus mode'],
  [tr('Двойной клик', 'Double-click'), 'Снять свободную деталь / поставить из лотка', 'Remove a loose part / install from the tray'], ['F', 'Перевернуть (объёмно)', 'Flip (in 3D)'], ['B', 'Стенд с пошаговыми подсказками', 'Bench with step-by-step help']].map(k => `<li><b>${k[0]}</b> — ${tr(k[1], k[2])}</li>`).join('')}</ol></div>`); }
if (typeof MENU86 !== 'undefined') MENU86[0][2].bKeys16 = ['⌨', 'Клавиши v16', 'v16 keys'];
setInterval(() => { const j = document.getElementById('bJournal'); if (j && !document.getElementById('bKeys16')) { j.insertAdjacentHTML('beforebegin', '<button class="tb" id="bKeys16" title="Keys">⌨</button>'); document.getElementById('bKeys16').onclick = keys16; } }, 1000);
{ const _oj16g = onJobReturn; onJobReturn = function (c, ph, res) { const r = _oj16g.apply(this, arguments); try { if (ph && ph.tv === 3 && res && res.stars >= 3) { S.g16types = S.g16types || {}; S.g16types[MODEL(c.model).type] = 1; if (Object.keys(G16).every(t => S.g16types[t])) unlock16('coll16'); } } catch (e) {} return r; }; }
ACH.push(['apart16', 'Всё по полочкам', 'Neatly sorted', 'Разбери устройство полностью', 'Take a device completely apart'], ['coll16', 'Коллекционер гаджетов', 'Gadget collector', 'Почини дрон, наушники, колонку и умную колонку новых моделей', 'Repair a new drone, earbuds, speaker and smart speaker']);
