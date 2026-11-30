// ===== v14.1 CAREFUL REPAIR: ribbon zones under glued glass, pick speed, battery heat, care score that changes the pay =====
ACH.push(['care14', 'Ювелир', 'Jeweler', 'Верни 10 устройств с аккуратностью 100%', 'Return 10 devices with 100% care'],
  ['slow14', 'Тише едешь', 'Slow and steady', 'Пройди медиатором над шлейфом медленно', 'Slide the pick slowly over a ribbon']);
const C14 = () => { if (!S.c14) S.c14 = { clean: 0, best: 0, total: 0 }; return S.c14; };
const CARE14on = () => !(S && S.set && S.set.care14 === false);
const CARE14 = { spd: 0, lastT: 0, warnT: 0, mist: null, ph: null };
function care14(ph) { if (ph.care14 == null) ph.care14 = 100; return ph.care14; }
function careHit14(ph, n, why) { if (!ph) return; ph.care14 = Math.max(0, care14(ph) - n); (ph.careLog14 = ph.careLog14 || []).push(why); }
// the ribbon of a glued panel runs under one edge segment: find it
function dangerSeg14(ph, c) {
  const T = T_(ph); let tx, ty;
  const cn = T.conns.find(k => k.link === c.id);
  if (cn) { tx = cn.p[0]; ty = cn.p[1]; }
  else { const f = T.comps.find(k => k.kind === 'flex' && k.side === c.side) || T.comps.find(k => k.kind === 'plate'); if (!f) return -1; tx = (f.r[0] + f.r[2]) / 2; ty = (f.r[1] + f.r[3]) / 2; }
  const r = { x: c.r[0], y: c.r[1], w: c.r[2] - c.r[0], h: c.r[3] - c.r[1] }; let best = -1, bd = 1e9;
  for (let i = 0; i < 12; i++) { const s = segPoint(r, i), d = Math.hypot(s.x - tx, (s.y - ty) * .7); if (d < bd) { bd = d; best = i; } }
  return best;
}
// pick: speed matters. Fast over the ribbon edge tears it; fast anywhere scratches the frame
const _pryMove14 = pryMove;
pryMove = function (p, d) {
  const now = performance.now(), dt = Math.max(8, now - (CARE14.lastT || now - 16)); CARE14.lastT = now;
  CARE14.spd = CARE14.spd * .7 + (d / dt) * .3;
  const ph = PH();
  if (ph && UI.screen === 'game' && CARE14on()) {
    const P = phoneRect(ph);
    for (const c of T_(ph).comps) {
      if (c.side !== ph.side || c.glue !== 'pry' || !installed(ph, c.id)) continue;
      const sl = ph.slots[c.id]; if (!sl.gap || sl.free) continue;
      const i = dangerSeg14(ph, c); if (i < 0 || sl.pry[i] >= 1) continue;
      const r = compRect(ph, c, P), s = segPoint(r, i), horiz = i < 3 || (i >= 6 && i < 9), segLen = horiz ? r.w / 3 : r.h / 3;
      const near = horiz ? Math.abs(p.y - s.y) < 22 && Math.abs(p.x - s.x) < segLen / 2 : Math.abs(p.x - s.x) < 22 && Math.abs(p.y - s.y) < segLen / 2;
      if (!near) continue;
      if (CARE14.spd > 1.15 && !sl._tore14) {
        if (R() < .5) { sl._tore14 = 1; const T = T_(ph); let it = null, f = null;
          if (c.kind === 'display') { it = itemOf(ph, c.id); f = 'screen_lines'; }
          else { const fc = T.comps.find(k => k.kind === 'flex' && installed(ph, k.id)); if (fc) { it = itemOf(ph, fc.id); f = 'flex_torn'; } }
          SFX.crack(); fxSpark(UI.mouse.x, UI.mouse.y, '#ffb36b', 10); S.stats.mistakes = (S.stats.mistakes || 0) + 1;
          if (it && f && FAULTS[f] && !it.faults.includes(f)) { it.faults.push(f); toast(tr('Ой! Медиатор зацепил шлейф под краем — ', 'Oops! The pick caught the ribbon under the edge — ') + L(FAULTS[f].sym).toLowerCase() + tr('. Над шлейфом веди медленно.', '. Go slowly over the ribbon.')); }
          else toast(tr('Медиатор задел шлейф, но повезло. Над оранжевой зоной — медленно!', 'The pick touched the ribbon, lucky this time. Go slowly over the orange zone!'));
        } else if (now - CARE14.warnT > 1500) { CARE14.warnT = now; toast(tr('Тише! Под этим краем шлейф', 'Easy! There is a ribbon under this edge')); SFX.nope(); }
      } else if (CARE14.spd < .6 && sl.pry[i] > .9 && !sl._slow14) { sl._slow14 = 1; unlock('slow14'); }
    }
    if (CARE14.spd > 1.9 && R() < .04 * Math.min(3, d / 10)) {
      const near = T_(ph).comps.some(c => c.side === ph.side && c.glue === 'pry' && installed(ph, c.id) && ph.slots[c.id].gap && !ph.slots[c.id].free);
      if (near) { (ph.scr14 = ph.scr14 || []).push({ x: clamp((p.x - P.x) / P.w, 0, 1), y: clamp((p.y - P.y) / P.h, 0, 1), a: R() * 3.14, l: 6 + R() * 10 }); careHit14(ph, 4, 'scratch'); if (now - CARE14.warnT > 2500) { CARE14.warnT = now; toast(tr('Медиатор соскользнул и поцарапал рамку. Не спеши.', 'The pick slipped and scratched the frame. Take it slow.')); } }
    }
  }
  return _pryMove14.apply(this, arguments);
};
// heat gun over the battery: battery swells if you keep it there
const _tickHeat14 = tickHeat;
tickHeat = function (dt) {
  _tickHeat14.apply(this, arguments);
  const ph = PH(); if (!ph || !CARE14on()) return;
  const sl = ph.slots.battery, bc = T_(ph).comps.find(c => c.id === 'battery');
  ph.batHeat14 = Math.max(0, (ph.batHeat14 || 0) - dt * .6);
  if (!bc || !installed(ph, 'battery') || UI.tool !== 'heat' || !UI.mouse.down) return;
  const p = UI.pm || UI.mouse, gt = glueTarget(ph, p); if (!gt || gt.side !== bc.side || gt.id === 'battery') return;
  if (!inR(p, compRect(ph, bc))) return;
  ph.batHeat14 += dt * 1.6;
  if (ph.batHeat14 > 2.5 && !ph._bw14) { ph._bw14 = 1; toast(tr('Под этим местом батарея! Грей края, а не середину.', 'The battery is right under here! Heat the edges, not the middle.')); SFX.nope(); }
  if (ph.batHeat14 > 6) { ph.batHeat14 = 0; ph._bw14 = 0; const it = itemOf(ph, 'battery'); if (it && FAULTS.bat_swollen && !it.faults.includes('bat_swollen')) { it.faults.push('bat_swollen'); S.stats.mistakes = (S.stats.mistakes || 0) + 1; toast(tr('Перегрел батарею — она вздулась. Теперь её только менять.', 'You overheated the battery and it swelled. It must be replaced now.')); fxSpark(UI.mouse.x, UI.mouse.y, '#ff8a5c', 12); SFX.crack(); } }
};
// every mistake on the active device costs care (cracks, sparks, overheating, torn tabs and ribbons)
function tickCare14() {
  const ph = UI.screen === 'game' ? PH() : null, m = (S && S.stats && S.stats.mistakes) || 0;
  if (ph !== CARE14.ph) { CARE14.ph = ph; CARE14.mist = m; return; }
  if (ph && CARE14.mist != null && m > CARE14.mist) careHit14(ph, 22 * (m - CARE14.mist), 'mistake');
  CARE14.mist = m;
}
// pay: clean work earns a bonus, sloppy work costs a star
{ const _ojr14 = onJobReturn; onJobReturn = function (c, ph, res) {
  const r = _ojr14.apply(this, arguments);
  try { if (ph && res && !c.tut && CARE14on()) { const k = care14(ph), C = C14(); C.total++;
    if (k >= 95) { const b = Math.round((c.price || 0) * .1); res.tip = (res.tip || 0) + b; C.clean++; C.best = Math.max(C.best, C.clean); res.notes && res.notes.push(tr('Аккуратная работа: +', 'Clean work: +') + money(b)); if (k === 100) { C.perfect = (C.perfect || 0) + 1; if (C.perfect >= 10) unlock('care14'); } }
    else { C.clean = 0; if (k < 60) { res.stars = Math.max(1, (res.stars || 1) - 1); res.notes && res.notes.push(tr('Клиент заметил следы ремонта (аккуратность ', 'The customer saw repair marks (care ') + k + '%)'); } } } } catch (e) {}
  return r; }; }
// ---- drawing: ribbon zone, frame scratches, pick speed, care pill ----
const _drawPhone14 = drawPhone;
drawPhone = function (ph) {
  _drawPhone14.apply(this, arguments);
  if (!ph || UI.screen !== 'game' || !CARE14on()) return;
  const P = phoneRect(ph);
  if (ph.scr14 && ph.scr14.length) { X.save(); X.lineCap = 'round'; for (const s of ph.scr14) { const x = P.x + s.x * P.w, y = P.y + s.y * P.h; X.strokeStyle = 'rgba(255,255,255,.55)'; X.lineWidth = 1; X.beginPath(); X.moveTo(x, y); X.lineTo(x + Math.cos(s.a) * s.l, y + Math.sin(s.a) * s.l); X.stroke(); X.strokeStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.moveTo(x + .8, y + .8); X.lineTo(x + .8 + Math.cos(s.a) * s.l, y + .8 + Math.sin(s.a) * s.l); X.stroke(); } X.restore(); }
  for (const c of T_(ph).comps) {
    if (c.side !== ph.side || c.glue !== 'pry' || !installed(ph, c.id)) continue;
    const sl = ph.slots[c.id]; if (!sl.gap || sl.free) continue;
    const i = dangerSeg14(ph, c); if (i < 0 || sl.pry[i] >= 1) continue;
    const r = compRect(ph, c, P), s = segPoint(r, i), horiz = i < 3 || (i >= 6 && i < 9), L0 = (horiz ? r.w : r.h) / 3;
    const pulse = .55 + .25 * Math.sin(tNow / 250);
    X.save(); X.translate(s.x, s.y); X.rotate(horiz ? 0 : Math.PI / 2);
    X.fillStyle = `rgba(255,150,60,${pulse * .45})`; rr(-L0 / 2, -6, L0, 12, 6); X.fill();
    X.strokeStyle = `rgba(255,170,90,${pulse})`; X.lineWidth = 1.5; X.setLineDash([5, 4]); rr(-L0 / 2, -6, L0, 12, 6); X.stroke(); X.setLineDash([]);
    X.restore();
    { const tx = tr('шлейф — медленно', 'ribbon — slowly'); X.font = '800 10px Nunito'; X.textAlign = 'center'; const lx = s.x + (horiz ? 0 : (s.x > P.x + P.w / 2 ? -52 : 52)), ly = s.y + (horiz ? (s.y > P.y + P.h / 2 ? -14 : 22) : 4); const tw = X.measureText(tx).width + 14; X.fillStyle = 'rgba(40,24,10,.75)'; rr(lx - tw / 2, ly - 11, tw, 16, 8); X.fill(); X.fillStyle = '#ffd7a8'; X.fillText(tx, lx, ly + 1); }
  }
  if (ph.batHeat14 > .3 && installed(ph, 'battery')) { const bc = T_(ph).comps.find(c => c.id === 'battery'); if (bc && bc.side === ph.side) { const b = compRect(ph, bc, P), a = Math.min(1, ph.batHeat14 / 6); X.save(); X.shadowColor = `rgba(255,90,40,${a})`; X.shadowBlur = 18; X.strokeStyle = `rgba(255,${Math.round(170 - a * 120)},60,${.4 + a * .5})`; X.lineWidth = 3; rr(b.x, b.y, b.w, b.h, 8); X.stroke(); X.restore(); } }
};
const _drawCursor14 = drawCursor;
drawCursor = function () {
  _drawCursor14.apply(this, arguments);
  try { tickCare14(); } catch (e) {}
  if (UI.screen !== 'game') return;
  const ph = PH();
  if (ph && UI.tool === 'pick' && UI.mouse.down && T_(ph).comps.some(c => c.glue === 'pry' && ph.slots[c.id] && ph.slots[c.id].gap && !ph.slots[c.id].free)) {
    const v = clamp(CARE14.spd / 2, 0, 1), x = UI.mouse.x + 26, y = UI.mouse.y - 26;
    X.save(); X.lineCap = 'round'; X.lineWidth = 5; X.strokeStyle = 'rgba(0,0,0,.35)'; X.beginPath(); X.arc(x, y, 14, Math.PI * .75, Math.PI * 2.25); X.stroke();
    X.strokeStyle = v < .55 ? '#6ccf8a' : v < .9 ? '#f2c14e' : '#ef6a4c'; X.beginPath(); X.arc(x, y, 14, Math.PI * .75, Math.PI * (.75 + 1.5 * v)); X.stroke(); X.restore();
  }
  if (!ph || !CARE14on() || !S.counter || S.counter.phone !== ph.uid || S.counter.tut) return;
  const k = care14(ph), P0 = phoneRect(ph), x = Math.min(740, P0.x + P0.w + 24), y = 140, w = 194, h = 26;
  X.save(); X.fillStyle = 'rgba(28,22,16,.62)'; rr(x, y, w, h, 13); X.fill();
  X.fillStyle = 'rgba(255,255,255,.12)'; rr(x + 120, y + 9, 64, 8, 4); X.fill();
  X.fillStyle = k >= 95 ? '#6ccf8a' : k >= 60 ? '#f2c14e' : '#ef6a4c'; rr(x + 120, y + 9, 64 * k / 100, 8, 4); X.fill();
  X.fillStyle = '#f6efe3'; X.font = '800 11.5px Nunito'; X.textAlign = 'left'; X.fillText(tr('Аккуратность ', 'Care ') + k + '%', x + 12, y + 17.5);
  X.restore();
};
