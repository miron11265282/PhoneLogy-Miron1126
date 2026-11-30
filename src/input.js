// ===== INPUT & REPAIR ACTIONS =====
const UI = { screen: 'title', tool: 'hand', mouse: { x: 0, y: 0, down: false, in: false }, hover: null, drag: null, spin: null, pull: null, meter: null, modal: null, pend: null, tabPull: null, diag: null };

function toStage(e) { const r = document.getElementById('stage').getBoundingClientRect(); return { x: (e.clientX - r.left) / SCALE, y: (e.clientY - r.top) / SCALE }; }
const VIEW = { z: 1, px: 0, py: 0 };
const CLIP = { x: 114, y: 68, w: 1054, h: 814 };
const inPanel = p => inR(p, ORG) || inR(p, METER) || inR(p, TRAY) || (p.x < 322 && p.y > 580);
const toPh = p => ({ x: PHC.x + (p.x - PHC.x - VIEW.px) / VIEW.z, y: PHC.y + (p.y - PHC.y - VIEW.py) / VIEW.z });
const fromPh = p => ({ x: PHC.x + VIEW.px + (p.x - PHC.x) * VIEW.z, y: PHC.y + VIEW.py + (p.y - PHC.y) * VIEW.z });
function clampView() { const lim = 260 * VIEW.z; VIEW.px = clamp(VIEW.px, -lim, lim); VIEW.py = clamp(VIEW.py, -lim, lim); if (VIEW.z <= 1.001) { VIEW.px *= .0; VIEW.py *= .0; } }
function zoomAt(m, f) {
  const pp = toPh(m); VIEW.z = clamp(VIEW.z * f, 1, 2.6);
  VIEW.px = m.x - PHC.x - (pp.x - PHC.x) * VIEW.z; VIEW.py = m.y - PHC.y - (pp.y - PHC.y) * VIEW.z; clampView();
}
function resetView() { VIEW.z = 1; VIEW.px = 0; VIEW.py = 0; }
function onWheel(e) {
  if (UI.screen !== 'game' || UI.modal) return;
  const p = toStage(e); if (!inR(p, CLIP) || inPanel(p)) return;
  e.preventDefault(); zoomAt(p, e.deltaY < 0 ? 1.12 : 1 / 1.12);
}
const inR = (p, r, pad = 0) => p.x >= r.x - pad && p.x <= r.x + r.w + pad && p.y >= r.y - pad && p.y <= r.y + r.h + pad;
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

function setTool(id) {
  UI.tool = id; document.querySelectorAll('.tool').forEach(b => b.classList.toggle('on', b.dataset.t === id));
  if (id === 'meter' && !UI.meter) UI.meter = null;
  SFX.click(); refreshHint();
}

// ---------- hit testing ----------
function hitAll(p) {
  const ph = PH(); const out = [];
  // tray
  for (let i = 0; i < 14; i++) if (inR(p, trayCell(i))) { if (ph && ph.tray[i]) out.push({ type: 'tray', idx: i, uid: ph.tray[i] }); break; }
  if (S.owned.catbed && Math.hypot(p.x - CAT.x, p.y - CAT.y) < 60) out.push({ type: 'cat' });
  if (S.owned.duck && Math.hypot(p.x - 780, p.y - 842) < 24) out.push({ type: 'duck' });
  if (S.owned.dog && Math.hypot(p.x - PET.dog.x - 10, p.y - PET.dog.y) < 50) out.push({ type: 'dog' });
  if (S.owned.parrot && Math.hypot(p.x - PET.parrot.x, p.y - PET.parrot.y) < 30) out.push({ type: 'parrot' });
  if (!ph) return out;
  if (!inR(p, CLIP) || inPanel(p)) return out;
  p = toPh(p);
  const P = phoneRect(ph), side = ph.side, T = T_(ph);
  // edge strip
  const E = edgeRect(ph);
  if (inR(p, E, 6)) {
    const d = T.comps.find(c => c.edgeScrews);
    if (d && installed(ph, d.id) && !ph.slots[d.id].hinged) d.screws.forEach((s, i) => { const sp = screwPos(ph, d, i); if (dist(p, sp) < 14) out.push({ type: 'screw', c: d.id, i }); });
    out.push({ type: 'edge' });
  }
  // screws
  for (const c of T.comps) {
    if (!c.screws || c.edgeScrews || c.side !== side) continue;
    c.screws.forEach((s, i) => { if (screwAccessible(ph, c, i) && dist(p, screwPos(ph, c, i, P)) < 14) out.push({ type: 'screw', c: c.id, i }); });
  }
  // connectors
  for (const cn of T.conns) {
    const host = compDef(ph, cn.host);
    if (host.side !== side || !connAccessible(ph, cn)) continue;
    if (inR(p, connRect(ph, cn, P), 7)) out.push({ type: 'conn', id: cn.id });
  }
  // battery tabs
  const bat = compDef(ph, 'battery');
  if (bat && bat.glue === 'tabs' && bat.side === side && installed(ph, 'battery') && !ph.slots.battery.free && ph.slots.battery.sealed && exposed(ph, 'battery')) {
    const r = compRect(ph, bat, P);
    for (let i = 0; i < 2; i++) { if (ph.slots.battery.tabs[i] === 2) continue; const tx = r.x + r.w * (.3 + i * .4); if (Math.abs(p.x - tx) < 14 && p.y > r.y + r.h - 12 && p.y < r.y + r.h + 22) out.push({ type: 'tab', i }); }
  }
  // hinged display
  if (ph.fam === 'fr' && side === 'front' && ph.slots.display.hinged && inR(p, hingeRect(ph))) out.push({ type: 'hinge' });
  // comps topmost first
  const cs = T.comps.filter(c => c.side === side).sort((a, b) => b.z - a.z);
  for (const c of cs) {
    if (!installed(ph, c.id) || ph.slots[c.id].hinged) continue;
    if (inR(p, compRect(ph, c, P))) { out.push({ type: 'comp', id: c.id }); break; }
  }
  // empty glued slots (for glue tool)
  for (const c of cs) {
    if (installed(ph, c.id) || !c.glue || c.glue === 'snap') continue;
    if (c.cov.some(k => covering(ph, k))) continue;
    if (inR(p, compRect(ph, c, P))) { out.push({ type: 'slot', id: c.id }); break; }
  }
  if (inR(p, P)) out.push({ type: 'phone' });
  return out;
}
function primaryHit(p) {
  const hs = hitAll(p), t = UI.tool;
  const by = k => hs.find(h => h.type === k);
  if (by('cat')) return by('cat'); if (by('duck')) return by('duck'); if (by('dog')) return by('dog'); if (by('parrot')) return by('parrot');
  if (by('tray')) return by('tray');
  if (t === 'driver') return by('screw') || by('comp') || by('edge') || null;
  if (t === 'pick') return by('conn') || by('comp') || by('hinge') || null;
  if (t === 'hand') return by('tab') || by('conn') || by('hinge') || by('comp') || null;
  if (t === 'glue') return by('slot') || by('comp') || by('hinge') || null;
  if (t === 'brush' || t === 'ipa') return by('edge') || by('hinge') || by('comp') || by('phone') || null;
  return by('hinge') || by('comp') || by('edge') || null;
}

// ---------- mouse handlers ----------
function onMove(e) {
  const p = toStage(e); const m = UI.mouse; const last = { x: m.x, y: m.y };
  m.x = p.x; m.y = p.y; m.in = true;
  if (UI.screen !== 'game' || UI.modal) return;
  if (UI.panning) { VIEW.px += p.x - last.x; VIEW.py += p.y - last.y; clampView(); return; }
  const pp = toPh(p); UI.pm = pp;
  const d = dist(p, last) / VIEW.z;
  if (UI.pend && dist(p, UI.pend) > 8) startPendDrag();
  if (m.down) {
    if (UI.tool === 'brush' || UI.tool === 'ipa') scrub(pp, d);
    if (UI.tool === 'pick') pryMove(pp, d);
    if (UI.pull && dist(pp, UI.pull) > 55) finishPull();
    if (UI.tabPull) tabMove(pp);
  }
  UI.hover = primaryHit(p);
  if (m.down && UI.tool === 'driver' && !UI.spin && UI.hover && UI.hover.type === 'screw') { const ph = PH(); if (ph && (ph.slots[UI.hover.c].screws[UI.hover.i] ? 'out' : 'in') === (UI.sweep || (ph.slots[UI.hover.c].screws[UI.hover.i] ? 'out' : 'in'))) startSpin(ph, UI.hover.c, UI.hover.i, true); }
  showTip(p);
}
function onDown(e) {
  if (UI.screen !== 'game' || UI.modal) return;
  if (e.button === 2) { onContext(e); return; }
  const p = toStage(e); Audio0.unlock();
  if (e.button === 1 || (e.button === 0 && UI.space)) { if (inR(p, CLIP)) { UI.panning = true; e.preventDefault(); } return; }
  UI.mouse.down = true; UI.sweep = null;
  const pp = toPh(p); UI.pm = pp;
  const h = primaryHit(p); const ph = PH(); const t = UI.tool;
  if (h && h.type === 'cat') return petCat();
  if (h && h.type === 'dog') { dogWag = 2.5; tone(320, .12, 'triangle', .12, 80); S.stats.dog = (S.stats.dog || 0) + 1; if (S.stats.dog >= 10) unlock('dog'); fxText(PET.dog.x, PET.dog.y - 40, '❤', '#ff8fa3'); return; }
  if (h && h.type === 'parrot') { tone(1900, .07, 'square', .06); tone(2300, .09, 'square', .06, 0, .09); toast('🦜 ' + pick([tr('Кеша умный!', 'Kesha smart!'), tr('Чинить! Чинить!', 'Fix! Fix!'), tr('Пр-ривет!', 'Hel-lo!')])); return; }
  if (h && h.type === 'duck') { SFX.squeak(); S.stats.duck++; if (S.stats.duck >= 5) unlock('duck'); fxText(780, 810, tr('Кря!', 'Quack!'), '#ffd23f'); return; }
  if (!ph) return;
  if (h && h.type === 'tray') {
    const it = ph.items[h.uid];
    if (t === 'meter') return measure(ph, it);
    if (t === 'loupe') return inspect(ph, it);
    if (t === 'brush' || t === 'ipa') return; // scrub handles
    UI.drag = { item: h.uid, from: 'tray', ox: 0, oy: 0 }; SFX.pick(); return;
  }
  if (t === 'hand') {
    if (!h) return;
    if (h.type === 'tab') { UI.tabPull = { i: h.i, y0: pp.y }; SFX.peel(); return; }
    if (h.type === 'conn') return toggleConn(ph, h.id);
    if (h.type === 'hinge') { UI.pend = { x: p.x, y: p.y, kind: 'hinge' }; return; }
    if (h.type === 'comp') { UI.pend = { x: p.x, y: p.y, kind: 'comp', id: h.id }; return; }
  }
  if (t === 'driver') { if (h && h.type === 'screw') return startSpin(ph, h.c, h.i); if (h && h.type === 'comp') toast(tr('Наведи отвёртку точно на винт', 'Aim the screwdriver at a screw')); return; }
  if (t === 'suction') return startPull(ph, h, pp);
  if (t === 'pick') {
    if (!h) return;
    if (h.type === 'conn') return toggleConn(ph, h.id);
    if (h.type === 'comp') return pickComp(ph, h.id, pp);
    return;
  }
  if (t === 'meter') { if (h && h.type === 'comp') measure(ph, itemOf(ph, h.id)); else if (h && h.type === 'hinge') measure(ph, itemOf(ph, 'display')); return; }
  if (t === 'loupe') { if (h && (h.type === 'comp')) inspect(ph, itemOf(ph, h.id)); return; }
  if (t === 'glue') return glueAt(ph, h);
  if (t === 'brush' || t === 'ipa') scrub(pp, 0);
}
function onUp(e) {
  const p = toStage(e); UI.mouse.down = false; UI.sweep = null;
  if (UI.panning) { UI.panning = false; return; }
  if (UI.screen !== 'game' || UI.modal) { UI.drag = null; return; }
  const ph = PH();
  if (UI.pend) { // click without drag
    const pd = UI.pend; UI.pend = null;
    if (pd.kind === 'hinge') closeDisplay(ph);
    if (pd.kind === 'comp') clickComp(ph, pd.id);
  }
  if (UI.spin) { if (UI.spin.p < 1) UI.spin = null; }
  if (UI.pull) { UI.pull = null; }
  if (UI.tabPull) UI.tabPull = null;
  if (UI.drag) dropDrag(ph, p, toPh(p));
  if (!(e.target && e.target.closest && e.target.closest('button,input,label'))) refreshPanel0();
}
function onContext(e) {
  e.preventDefault(); if (UI.screen !== 'game' || UI.modal) return;
  const p = toStage(e), ph = PH(); if (!ph) return;
  const hs = hitAll(p); const h = hs.find(x => x.type === 'tray') || hs.find(x => x.type === 'comp') || hs.find(x => x.type === 'hinge');
  if (!h) return;
  const it = h.type === 'tray' ? ph.items[h.uid] : h.type === 'hinge' ? itemOf(ph, 'display') : itemOf(ph, h.id);
  if (!it) return;
  ctxMenu(e.clientX, e.clientY, ph, it, h.type === 'tray');
}

// ---------- pending drag (hand on comp/hinge) ----------
function startPendDrag() {
  const pd = UI.pend, ph = PH(); UI.pend = null;
  const id = pd.kind === 'hinge' ? 'display' : pd.id;
  const bl = removeBlockers(ph, id);
  if (bl.length) { toast(bl[0]); SFX.nope(); return; }
  UI.drag = { item: ph.slots[id].item, from: 'phone', comp: id, lifting: id };
  SFX.pick();
}
function clickComp(ph, id) {
  const c = compDef(ph, id), sl = ph.slots[id];
  if (c.glue === 'snap' && sl.free) { sl.free = false; sl.sealed = true; SFX.snap(); fxText(UI.mouse.x, UI.mouse.y - 20, tr('Щёлк!', 'Click!')); save(); return; }
  if ((c.glue === 'pry' || c.glue === 'tabs') && !sl.sealed && !sl.hinged) { toast(tr('Деталь стоит без клея: нанеси клей (0) и прижми', 'Part sits without adhesive: apply adhesive (0)')); return; }
  const bl = removeBlockers(ph, id);
  if (bl.length) toast(L(KINDS[c.kind]) + ': ' + bl[0]); else toast(tr('Потяни, чтобы снять', 'Drag to remove'));
}
function closeDisplay(ph) {
  const bl = closeBlockers(ph, 'display');
  if (bl.length) { toast(bl[0]); SFX.nope(); return; }
  const sl = ph.slots.display; sl.hinged = false;
  sl.sealed = !!sl.adhesive; sl.free = !sl.sealed; sl.adhesive = false;
  if (!sl.sealed) toast(tr('Экран закрыт, но без клея. Нанеси клей (0) по экрану.', 'Display closed but not glued. Apply adhesive (0).'));
  SFX.snap(); save();
}
function dropDrag(ph, p0, p) {
  const d = UI.drag; UI.drag = null; if (!ph) return;
  const it = ph.items[d.item]; if (!it) return;
  const P = phoneRect(ph), overPhone = inR(p0, CLIP) && !inPanel(p0) && inR(p, P, 10) || (ph.fam === 'fr' && inR(p, hingeRect(ph)));
  if (d.from === 'phone') {
    if (overPhone) return; // put back
    // remove to tray
    const sl = ph.slots[d.comp];
    sl.item = null; sl.hinged = false; sl.free = false; sl.sealed = false; sl.gap = false; sl.adhesive = false; sl.heat.fill(0); sl.pry.fill(0); sl.tabs = [0, 0];
    ph.tray.push(it.uid); ph.powered = false;
    SFX.place(); checkTut(); save(); return;
  }
  if (d.from === 'tray' && overPhone) installItem(ph, it);
}
function installItem(ph, it) {
  const c = compDef(ph, it.comp);
  if (c.side !== ph.side) { toast(tr('Эта деталь ставится с другой стороны — переверни телефон (F)', 'This part goes on the other side — flip the phone (F)')); SFX.nope(); return; }
  const bl = installBlockers(ph, c.id);
  if (bl.length) { toast(bl[0]); SFX.nope(); return; }
  const sl = ph.slots[c.id];
  sl.item = it.uid; ph.tray = ph.tray.filter(u => u !== it.uid);
  sl.screws = sl.screws.map(() => 0); sl.heat.fill(0); sl.pry.fill(0); sl.gap = false; sl.tabs = [0, 0];
  if (c.hinge) { sl.hinged = true; sl.free = true; sl.sealed = false; }
  else if (c.glue === 'snap') { sl.free = true; sl.sealed = false; toast(tr('Прижми крышку рукой, чтобы защёлкнуть', 'Click the cover with the hand to snap it')); }
  else if (c.glue) { sl.sealed = !!sl.adhesive; sl.free = !sl.sealed; sl.adhesive = false; if (!sl.sealed) toast(tr('Без клея не держится. Нанеси клей (0).', 'Will not hold without adhesive. Apply adhesive (0).')); }
  else { sl.free = false; sl.sealed = true; }
  for (const cn of connsOf(ph, c.id)) ph.conns[cn.id] = false;
  if (c.screws && c.screws.length) toast(tr('Теперь закрути винты (2)', 'Now drive the screws (2)'));
  SFX.place(); fxSpark(UI.mouse.x, UI.mouse.y, '#fff', 6); checkTut(); save();
}

// ---------- screws ----------
function bitOwned(b) { return S.owned['bit_' + b]; }
function startSpin(ph, cid, i, quiet) {
  const c = compDef(ph, cid), sl = ph.slots[cid];
  const bit = panelBit(ph, c);
  if (!bitOwned(bit)) { toast(tr('Нужна бита ', 'You need a ') + L(BITS[bit]) + tr(' — купи в магазине', ' bit — buy it in the shop')); unlock('wrong'); SFX.nope(); return; }
  const dir = sl.screws[i] ? 'out' : 'in';
  if (dir === 'in' && c.hinge && sl.hinged) { if (!quiet) toast(tr('Сначала закрой дисплей', 'Close the display first')); return; }
  UI.spin = { c: cid, i, p: 0, dir }; UI.sweep = dir; SFX.tick();
}
function tickSpin(dt) {
  const s = UI.spin; if (!s || !UI.mouse.down) return;
  const ph = PH(); if (!ph) { UI.spin = null; return; }
  const sp = (S.owned.edriver ? 5.5 : 2.6) * (1 + (S.skills && S.skills.hands || 0) * .15);
  const before = s.p; s.p += dt * sp;
  if (Math.floor(before * 6) !== Math.floor(s.p * 6)) SFX.tick();
  if (s.p >= 1) {
    const c = compDef(ph, s.c), sl = ph.slots[s.c], pos = screwPos(ph, c, s.i);
    if (s.dir === 'out') {
      sl.screws[s.i] = 0; S.stats.screws++; if (S.stats.screws >= 100) unlock('screws100'); if (S.stats.screws >= 1000) unlock('screws1000');
      const k = T_(ph).comps.filter(x => x.screws).indexOf(c); const cw = (ORG.w - 24) / 2, chh = (ORG.h - 20) / 4;
      const tx = ORG.x + 8 + (k % 2) * (cw + 8) + 30, ty = ORG.y + 4 + Math.floor(k / 2) * (chh + 4) + 30;
      const ps = fromPh(pos); fxFly(ps.x, ps.y, tx, ty, (x, y) => drawScrew(x, y, panelBit(ph, c), 1, false, tNow / 100));
      SFX.screwOut();
    } else { sl.screws[s.i] = 1; SFX.screwIn(); }
    UI.spin = null; checkTut(); save(); refreshPanel0();
    if (S.owned.edriver && UI.mouse.down) { const nx = c.screws.findIndex((_, j) => j !== s.i && (sl.screws[j] ? 'out' : 'in') === s.dir && screwAccessible(ph, c, j)); if (nx >= 0) startSpin(ph, c.id, nx, true); }
  }
}

// ---------- connectors ----------
function toggleConn(ph, id) {
  const cn = T_(ph).conns.find(c => c.id === id);
  if (!installed(ph, cn.link)) { toast(tr('Сначала поставь деталь: ', 'Install the part first: ') + connLabel(ph, cn)); return; }
  if (ph.conns[id]) {
    if (cn.link !== 'battery' && T_(ph).conns.some(c => c.link === 'battery' && ph.conns[c.id])) {
      const it = itemOf(ph, cn.link), FX0 = { display: 'screen_lines', camera: 'cam_dead', port: 'port_broken', subboard: 'port_broken', flex: 'flex_torn', fan: 'fan_dead', joy: 'stick_drift', speaker: 'spk_dead', taptic: 'taptic_dead' };
      const f = it && FX0[it.kind];
      fxSpark(UI.mouse.x, UI.mouse.y, '#9fd8ff', 16); SFX.crack(); unlock('nobat'); S.stats.mistakes = (S.stats.mistakes || 0) + 1;
      if (f && FAULTS[f] && !it.faults.includes(f) && R() < .7) { it.faults.push(f); toast(tr('ИСКРА! Батарея была подключена — ', 'SPARK! The battery was connected — ') + L(KINDS[it.kind]) + tr(' сгорел(а). Всегда сначала отключай батарею!', ' is fried. Always disconnect the battery first!')); }
      else toast(tr('Искра! Повезло, ничего не сгорело. Сначала отключай батарею!', 'Spark! Lucky, nothing burned. Disconnect the battery first!'));
    }
    ph.conns[id] = false; SFX.pop(); ph.powered = false;
  } else { ph.conns[id] = true; SFX.snap(); }
  checkTut(); save(); refreshPanel();
}

// ---------- heat / suction / pry ----------
function glueTarget(ph, p) {
  const P = phoneRect(ph);
  const cs = T_(ph).comps.filter(c => c.side === ph.side && c.glue === 'pry' && installed(ph, c.id) && !ph.slots[c.id].free && !ph.slots[c.id].hinged && !c.cov.some(k => covering(ph, k))).sort((a, b) => b.z - a.z);
  return cs.find(c => inR(p, compRect(ph, c, P))) || null;
}
let heatWarn = 0;
function tickHeat(dt) {
  const ph = PH(); if (!ph) return;
  for (const c of T_(ph).comps) { const sl = ph.slots[c.id]; if (!c.glue) continue; sl._idle = (sl._idle || 0) + dt; if (sl._idle > 4 && !sl.gap) for (let i = 0; i < 18; i++) sl.heat[i] = Math.max(0, sl.heat[i] - dt * .03); }
  if (UI.tool !== 'heat' || !UI.mouse.down) return;
  const p = UI.pm || UI.mouse; const c = glueTarget(ph, p);
  SFX.hiss(true);
  if (!c) { if (tNow - heatWarn > 1500) { const h = hitAll(UI.mouse).find(x => x.type === 'comp'); if (h) toast(tr('Эта деталь не на клею — греть не нужно', 'This part is not glued — no need to heat')); heatWarn = tNow; } return; }
  const r = compRect(ph, c), sl = ph.slots[c.id]; sl._idle = 0;
  const rate = (S.owned.heat2 ? 2.8 : 1.5) * (1 + .2 * ((S.skills && S.skills.heat) || 0)) * dt;
  for (let i = 0; i < 18; i++) { const cx = r.x + (i % 3 + .5) * r.w / 3, cy = r.y + (Math.floor(i / 3) + .5) * r.h / 6; const d = Math.hypot(p.x - cx, p.y - cy); if (d < r.w / 3) sl.heat[i] = Math.min(1, sl.heat[i] + rate * (1 - d / (r.w / 3)) * 1.6); }
  const avg = sl.heat.reduce((a, b) => a + b, 0) / 18;
  UI.heatInfo = { c: c.id, avg };
  if (avg > .97) { sl._over = (sl._over || 0) + dt; if (sl._over > 1.4 && !sl._ow) { sl._ow = 1; toast(tr('Осторожно! Ещё чуть-чуть — и перегреешь деталь', 'Careful! A bit more and you will overheat it')); SFX.nope(); }
    if (sl._over > 3.2) { sl._over = 0; sl._ow = 0; const it = itemOf(ph, c.id); const f = c.kind === 'display' ? 'screen_lines' : null; if (it && f && !it.faults.includes(f)) { it.faults.push(f); toast(tr('Перегрел! Экран пошёл полосами — придётся менять.', 'Overheated! The screen now shows lines — it needs replacing.')); fxSpark(UI.mouse.x, UI.mouse.y, '#ff8a5c', 14); SFX.crack(); S.stats.mistakes = (S.stats.mistakes || 0) + 1; unlock('oops'); } } }
  else { sl._over = 0; sl._ow = 0; }
  if (avg >= .8 && !sl._warmed) { sl._warmed = 1; toast(tr('Клей размягчился! Возьми присоску (4)', 'Adhesive is soft! Take the suction cup (4)')); SFX.ding(); checkTut(); }
}
function startPull(ph, h, p) {
  const c = glueTarget(ph, p);
  if (!c) { if (h && h.type === 'comp') toast(tr('Присоска нужна только для приклеенных стёкол', 'The suction cup is for glued glass only')); return; }
  const sl = ph.slots[c.id];
  const avg = sl.heat.reduce((a, b) => a + b, 0) / 18;
  if (sl.gap) { toast(tr('Щель уже есть — веди медиатор (5) по краям', 'There is a gap — slide the pick (5) along the edges')); return; }
  if (avg < .8) { toast(tr('Клей ещё твёрдый — погрей феном (3) всю деталь', 'Adhesive is still firm — heat the whole part (3)')); SFX.nope(); return; }
  UI.pull = { x: p.x, y: p.y, c: c.id }; SFX.suck();
}
function finishPull() {
  const ph = PH(); const sl = ph.slots[UI.pull.c]; sl.gap = true; UI.pull = null; SFX.pop();
  toast(tr('Есть щель! Медиатор (5): зажми и веди вдоль всех краёв', 'Gap opened! Pick (5): hold and slide along all edges')); checkTut(); save();
}
function pickComp(ph, id, p) {
  const c = compDef(ph, id), sl = ph.slots[id];
  if (c.glue === 'snap' && !sl.free) {
    if (!exposed(ph, id)) return;
    if (!screwsOut(ph, id)) { toast(tr('Сначала открути винты (2)', 'Remove the screws first (2)')); SFX.nope(); return; }
    sl.free = true; sl.sealed = false; SFX.snap(); fxText(UI.mouse.x, UI.mouse.y - 20, tr('Защёлка!', 'Unclipped!')); toast(tr('Крышка отщёлкнута — сними её рукой (1)', 'Cover unclipped — remove it by hand (1)')); checkTut(); save(); return;
  }
  if (c.glue === 'pry' && !sl.free && !sl.gap) { toast(tr('Медиатору нужна щель: нагрей (3) и потяни присоской (4)', 'The pick needs a gap: heat (3) and pull with suction (4)')); return; }
  if (!c.glue) { toast(tr('Медиатором отключают шлейфы — щёлкни по разъёму', 'Use the pick on connectors — click a connector')); }
}
function pryMove(p, d) {
  const ph = PH(); if (!ph) return;
  const P = phoneRect(ph);
  for (const c of T_(ph).comps) {
    if (c.side !== ph.side || c.glue !== 'pry' || !installed(ph, c.id)) continue;
    const sl = ph.slots[c.id]; if (!sl.gap || sl.free) continue;
    const r = compRect(ph, c, P);
    for (let i = 0; i < 12; i++) {
      const s = segPoint(r, i);
      const segLen = (i < 3 || (i >= 6 && i < 9)) ? r.w / 3 : r.h / 3;
      const horiz = (i < 3 || (i >= 6 && i < 9));
      const near = horiz ? Math.abs(p.y - s.y) < 22 && Math.abs(p.x - s.x) < segLen / 2 : Math.abs(p.x - s.x) < 22 && Math.abs(p.y - s.y) < segLen / 2;
      if (near && sl.pry[i] < 1 && !sl._cracked && sl.heat.reduce((a, b) => a + b, 0) / 18 < .4 && R() < d * .006) { sl._cracked = 1; const it = itemOf(ph, c.id); const f = c.kind === 'display' ? 'screen_crack' : c.kind === 'backglass' ? 'back_crack' : null; if (it && f && !it.faults.includes(f)) { it.faults.push(f); SFX.crack(); toast(tr('Хрусь! Клей остыл, и стекло треснуло. Грей перед медиатором!', 'Crack! The adhesive cooled and the glass cracked. Heat before prying!')); S.stats.mistakes = (S.stats.mistakes || 0) + 1; unlock('oops'); } }
      if (near && sl.pry[i] < 1) { sl.pry[i] = Math.min(1, sl.pry[i] + d / (segLen * .6)); if (sl.pry[i] >= 1) { SFX.crack(); const q = fromPh(s); fxSpark(q.x, q.y, '#fff', 4); } }
    }
    if (sl.pry.every(v => v >= 1)) {
      if (c.hinge) { sl.hinged = true; sl.free = true; toast(tr('Экран открыт, как книжка. Сними защиту разъёмов и отключи батарею', 'Display opened like a book. Remove the bracket and disconnect the battery')); }
      else { sl.free = true; toast(tr('Клей прорезан! Сними деталь рукой (1)', 'Adhesive cut! Lift it off by hand (1)')); }
      sl.sealed = false; SFX.ding(); checkTut(); save();
    }
  }
}
function tabMove(p) {
  const ph = PH(), sl = ph.slots.battery, tp = UI.tabPull;
  const prog = clamp((p.y - tp.y0) / 130, 0, 1);
  UI.tabPull.prog = prog;
  if (prog >= 1) { sl.tabs[tp.i] = 2; UI.tabPull = null; SFX.peel(); fxText(UI.mouse.x, UI.mouse.y, tr('Вжик!', 'Zip!'));
    if (sl.tabs.every(v => v === 2)) { sl.free = true; sl.sealed = false; toast(tr('Клей вытянут — снимай аккумулятор', 'Adhesive out — lift the battery')); }
    checkTut(); save(); }
}
function glueAt(ph, h) {
  if (!h) return;
  if (h.type === 'slot') { ph.slots[h.id].adhesive = true; SFX.glue(); toast(tr('Новый клей нанесён. Ставь деталь.', 'Fresh adhesive applied. Place the part.')); save(); return; }
  if (h.type === 'hinge') { ph.slots.display.adhesive = true; SFX.glue(); toast(tr('Клей на рамке. Закрой экран рукой.', 'Adhesive on the frame. Close the display by hand.')); return; }
  if (h.type === 'comp') {
    const c = compDef(ph, h.id), sl = ph.slots[h.id];
    if ((c.glue === 'pry' || c.glue === 'tabs') && !sl.sealed) { sl.sealed = true; sl.free = false; SFX.glue(); fxText(UI.mouse.x, UI.mouse.y - 20, tr('Приклеено', 'Glued')); checkTut(); save(); return; }
    toast(c.glue && c.glue !== 'snap' ? tr('Уже приклеено', 'Already glued') : tr('Эта деталь держится без клея', 'This part needs no adhesive'));
  }
}

// ---------- cleaning ----------
function scrub(p, d) {
  const ph = PH(); if (!ph) return;
  const t = UI.tool; let hit = false;
  const power = (S.owned.ultra ? 2.2 : 1) * (1 + .2 * ((S.skills && S.skills.clean) || 0));
  const work = (dirt, x, y, rad) => {
    if (dirt.hp <= 0) return;
    if (Math.hypot(p.x - x, p.y - y) > rad + 14) return;
    hit = true;
    let k = 0;
    if (dirt.t === 'corr') k = t === 'ipa' ? 1 / 170 * power : 1 / 1400;
    else k = t === 'brush' ? 1 / 110 * power : 1 / 260;
    dirt.hp -= Math.max(d, 1.5) * k;
    if (dirt.hp <= 0) { const q = fromPh({ x, y }); fxSpark(q.x, q.y, dirt.t === 'corr' ? '#bff0c8' : '#fff7d6', 7); SFX.sparkle(); }
    if (dirt.t === 'corr' && t === 'brush' && tNow - (UI.ipaWarn || 0) > 2500) { UI.ipaWarn = tNow; toast(tr('Коррозию берёт только изопропил (7)', 'Only isopropyl (7) removes corrosion')); }
  };
  const P = phoneRect(ph), E = edgeRect(ph);
  // edge
  if (inR(p, E, 8)) for (const c of T_(ph).comps) { const it = itemOf(ph, c.id); if (it) for (const dd of it.dirt) if (dd.edge) work(dd, E.x + dd.x * E.w, E.y + E.h / 2, dd.r); }
  // phone side items: visible (not covered)
  for (const c of T_(ph).comps) {
    if (c.side !== ph.side) continue;
    const it = itemOf(ph, c.id); if (!it || ph.slots[c.id].hinged) continue;
    const r = compRect(ph, c, P);
    for (const dd of it.dirt) { if (dd.edge) continue; if (pointCovered(ph, c.side, c.r[0] + dd.x * (c.r[2] - c.r[0]), c.r[1] + dd.y * (c.r[3] - c.r[1]), c.z)) continue; work(dd, r.x + dd.x * r.w, r.y + dd.y * r.h, dd.r); }
  }
  // shell
  const shellVisible = (ph.fam === 'fr' && ph.side === 'back') || (ph.fam === 'cl' && ph.side === 'front');
  if (shellVisible) for (const dd of ph.shell[ph.side]) work(dd, P.x + dd.x * P.w, P.y + dd.y * P.h, dd.r);
  // hinged display rear
  if (ph.fam === 'fr' && ph.slots.display.hinged && ph.side === 'front') { const H = hingeRect(ph), it = itemOf(ph, 'display'); if (it) for (const dd of it.dirt) if (!dd.edge) work(dd, H.x + dd.x * H.w, H.y + dd.y * H.h, dd.r); }
  // tray items
  ph.tray.forEach((u, i) => { if (i >= 14) return; const it = ph.items[u], cell = trayCell(i); if (!inR(p, cell)) return; for (const dd of it.dirt) work(dd, cell.x + dd.x * cell.w, cell.y + (dd.edge ? .85 : dd.y) * cell.h, 10); });
  if (hit) { SFX.scrub(t); settleFaults(ph); }
}
function settleFaults(ph) {
  for (const u in ph.items) {
    const it = ph.items[u];
    for (const f of it.faults.slice()) {
      if (FAULTS[f].fix !== 'clean') continue;
      if (!it.dirt.some(d => d.f === f && d.hp > 0)) { it.faults = it.faults.filter(x => x !== f); fxText(UI.mouse.x, UI.mouse.y - 24, tr('Почищено!', 'Clean!'), '#bff0c8'); SFX.ding(); if (f === 'corrosion' || f === 'contacts_dirty') unlock('corr'); checkTut(); save(); }
    }
  }
  if (grimeLeft(ph) === 0 && !ph._cleanFx && ph.shell) { ph._cleanFx = 1; fxText(PHC.x, PHC.y, tr('Как новый!', 'Spotless!'), '#fff7d6'); unlock('clean'); checkTut(); }
}

// ---------- measure / inspect ----------
function measure(ph, it) {
  if (!it) return;
  const f = it.faults, k = it.kind, mt = MODEL(ph.model);
  let rd;
  const T = (what, val, norm, ok) => ({ what, val, norm, ok, verdict: ok ? tr('В норме', 'Normal') : tr('Неисправно!', 'Faulty!') });
  if (k === 'battery') { const bad = f.includes('bat_worn') || f.includes('bat_swollen'); const h = bad ? 42 + Math.floor((ph.seed % 20)) : 96 - (ph.seed % 6); rd = T(tr('Аккумулятор, здоровье ' + h + '%', 'Battery, health ' + h + '%'), (bad ? 3.41 : 3.87).toFixed(2) + 'V', tr('Норма: 3.7–4.2 В, >80%', 'Norm: 3.7–4.2 V, >80%'), !bad); }
  else if (k === 'speaker') { const bad = f.includes('spk_dead'); rd = T(tr('Динамик', 'Speaker'), bad ? 'O.L' : '8.1Ω', tr('Норма: 6–10 Ом', 'Norm: 6–10 Ω'), !bad); }
  else if (k === 'taptic') { const bad = f.includes('taptic_dead'); rd = T(tr('Вибромотор', 'Vibration motor'), bad ? 'O.L' : '12.4Ω', tr('Норма: 10–15 Ом', 'Norm: 10–15 Ω'), !bad); }
  else if (k === 'camera') { const bad = f.includes('cam_dead'); rd = T(tr('Камера, линия питания', 'Camera, power rail'), bad ? '0.00V' : '2.80V', tr('Норма: 2.8 В', 'Norm: 2.8 V'), !bad); }
  else if (k === 'port' || k === 'subboard') { const bad = f.includes('port_broken'); rd = T(tr('Разъём, прозвонка VBUS', 'Port, VBUS continuity'), bad ? 'O.L' : '0.3Ω', tr('Норма: < 1 Ом', 'Norm: < 1 Ω'), !bad); }
  else if (k === 'flex') { const bad = f.includes('flex_torn'); rd = T(tr('Шлейф, прозвонка', 'Flex, continuity'), bad ? 'O.L' : '0.2Ω', tr('Норма: < 1 Ом', 'Norm: < 1 Ω'), !bad); }
  else if (k === 'display') { const bad = f.includes('screen_lines'); rd = T(tr('Дисплей, линия подсветки', 'Display, backlight rail'), bad ? '3.1V~' : '5.6V', tr('Норма: 5–6 В, ровно', 'Norm: 5–6 V, steady'), !bad); }
  else if (k === 'fan') { const bad = f.includes('fan_dead'); rd = T(tr('Кулер, обмотка', 'Fan, winding'), bad ? 'O.L' : '18Ω', tr('Норма: 10–30 Ом', 'Norm: 10–30 Ω'), !bad); }
  else if (k === 'ssd') { const bad = f.includes('ssd_dead'); rd = T(tr('SSD, линия 3.3 В', 'SSD, 3.3 V rail'), bad ? '0.4V' : '3.30V', tr('Норма: 3.3 В', 'Norm: 3.3 V'), !bad); }
  else if (k === 'ram') { const bad = f.includes('ram_bad'); rd = T(tr('Память, тест', 'RAM, test'), bad ? 'ERR 0x1F' : 'PASS', tr('Норма: PASS', 'Norm: PASS'), !bad); }
  else if (k === 'joy') { const bad = f.includes('stick_drift'); rd = T(tr('Стик, ось X в покое', 'Stick, X axis at rest'), bad ? '-0.31' : '0.00', tr('Норма: 0.00 ± 0.05', 'Norm: 0.00 ± 0.05'), !bad); }
  else if (k === 'board') { const bad = f.includes('corrosion'); rd = T(tr('Плата, утечка', 'Board, leakage'), bad ? '1.2mA' : '0.0mA', tr('Норма: 0', 'Norm: 0'), !bad); }
  else rd = T(L(KINDS[k]), '—', tr('Тут нечего мерить', 'Nothing to measure'), true);
  UI.meter = rd; it.known = true; SFX.beep(rd.ok); checkTut(); refreshHint();
}
function inspect(ph, it) {
  if (!it) return;
  const lines = [];
  for (const f of it.faults) { const v = FAULTS[f].vis; if (v === 'look' || v === 'open' || v === 'edge' || S.owned.micro || (S.skills && S.skills.eye)) { lines.push(L(FAULTS[f].sym)); it.known = true; } }
  if (it.dirt.some(d => d.hp > 0 && d.t !== 'grime')) lines.push(tr('есть пыль/налёт', 'dusty'));
  toast(L(KINDS[it.kind]) + ': ' + (lines.length ? lines.join(', ') : tr('на вид в порядке', 'looks fine')));
  SFX.click();
}

// ---------- cat ----------
function petCat() {
  S.stats.cat++; CAT.hearts.push({ x: CAT.x - 40 + R() * 40, y: CAT.y - 40, l: 1.2 }); SFX.purr();
  if (S.stats.cat >= 20) unlock('cat'); save();
}

// ---------- flip & power ----------
function flipPhone() {
  const ph = PH(); if (!ph || UI.drag) return;
  if (ph.slots.display && ph.slots.display.hinged) { toast(tr('Сначала закрой или сними дисплей', 'Close or remove the display first')); return; }
  UI.flipAnim = 1; SFX.flip();
  setTimeout(() => { ph.side = ph.side === 'back' ? 'front' : 'back'; save(); refreshHint(); }, 130);
}
function powerTest() {
  const ph = PH(); if (!ph) return;
  if (ph.powered) { ph.powered = false; UI.diag = null; refreshPanel(); return; }
  if (!canPower(ph)) { const iss = assemblyIssues(ph).filter(s => !s.includes(tr('винт', 'crew')) && !s.includes(tr('клеен', 'glued'))); toast(tr('Не включится: ', 'Will not power on: ') + (iss[0] || tr('собери телефон', 'assemble the phone'))); SFX.nope(); return; }
  const af = activeFaults(ph);
  if (af.includes('contacts_dirty') || (ph.fam === 'cl' && af.includes('corrosion'))) { toast(tr('Не включается… Контакты? Плата?', 'Nothing… Contacts? Board?')); SFX.nope(); UI.diag = diagnose(ph); refreshPanel(); return; }
  ph.powered = true; if (ph.fam !== 'cl' || true) ph.side = 'front'; SFX.boot();
  UI.diag = diagnose(ph); ph.tested = 1; checkTut(); refreshPanel();
}
function diagnose(ph) {
  const af = activeFaults(ph), fam = ph.fam, full = S.owned.diag;
  const G = [
    ['disp', tr('Экран', 'Display'), ['screen_crack', 'screen_lines']],
    ['bat', tr('Аккумулятор', 'Battery'), ['bat_worn', 'bat_swollen']],
    ['chg', tr('Зарядка', 'Charging'), ['port_lint', 'port_broken', 'port_pin', 'flex_torn']],
    ['snd', tr('Звук', 'Sound'), ['spk_dead', 'spk_dust']],
    ['cam', tr('Камера', 'Camera'), ['cam_dead']],
    ['vib', tr('Вибрация', 'Vibration'), ['taptic_dead']],
    ['mic', tr('Микрофон', 'Microphone'), ['flex_torn']],
    ['sys', tr('Стабильность', 'Stability'), ['corrosion', 'contacts_dirty', 'ram_bad', 'chip_ball']],
    ['cool', tr('Охлаждение', 'Cooling'), ['fan_dust', 'fan_dead']],
    ['disk', tr('Загрузка с диска', 'Boot disk'), ['ssd_dead']],
    ['ctl', tr('Управление', 'Controls'), ['stick_drift', 'wheel_dead']],
    ['keys', tr('Клавиатура', 'Keypad'), ['keypad_dirty']],
    ['net', tr('Сеть', 'Network'), ['no_signal']],
    ['hinge', tr('Петля', 'Hinge'), ['hinge_flex']],
    ['media', tr('Носитель', 'Media'), ['hdd_click', 'cart_dirty', 'motor_dead']],
  ];
  const famHas = new Set(faultsFor(MODEL(ph.model)));
  return G.filter(g => g[2].some(f => famHas.has(f))).map(g => { const bad = g[2].filter(f => af.includes(f)); return { name: g[1], ok: !bad.length, detail: bad.length && full ? bad.map(f => L(KINDS[faultPartKind(f, fam)] || KINDS[FAULTS[f].part])).join(', ') : '' }; });
}

// ---------- keyboard ----------
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']; let kseq = [];
function onKey(e) {
  kseq.push(e.key); kseq = kseq.slice(-10); if (kseq.join() === KONAMI.join()) { unlock('konami'); S.money += 100; toast('↑↑↓↓←→←→BA  +$100'); }
  if (UI.screen !== 'game') return;
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
  if (UI.modal) { if (e.key === 'Escape') { if (HK) closeHack(); else closeModal(); } return; }
  const t = TOOLS.find(x => x.key === e.key); if (t) setTool(t.id);
  if (e.key === 'f' || e.key === 'F' || e.key === 'а' || e.key === 'А') flipPhone();
  if (e.key === 't' || e.key === 'T' || e.key === 'е' || e.key === 'Е') powerTest();
  if (e.key === 'h' || e.key === 'H' || e.key === 'р' || e.key === 'Р') { S.set.hints = !S.set.hints; refreshHint(); }
  if (e.key === 'z' || e.key === 'Z' || e.key === 'я' || e.key === 'Я') resetView();
  if (e.key === 'j' || e.key === 'J' || e.key === 'о' || e.key === 'О') openJournal();
  if (e.key === '=' || e.key === '+') zoomAt(UI.mouse.in && inR(UI.mouse, CLIP) ? UI.mouse : PHC, 1.15);
  if (e.key === '-' || e.key === '_') zoomAt(UI.mouse.in && inR(UI.mouse, CLIP) ? UI.mouse : PHC, 1 / 1.15);
  if (e.key === ' ') { UI.space = true; e.preventDefault(); }
}
addEventListener('keyup', e => { if (e.key === ' ') UI.space = false; });
