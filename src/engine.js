// ===== ENGINE: state, phones, rules =====
let SAVE_KEY = 'phonelogy4';
const XP_TABLE = [0,180,480,900,1450,2150,3000,4100,5500,7300,9500,12500];
let S = null;      // persistent save
const R = Math.random;
const pick = a => a[Math.floor(R() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
let uidc = Date.now() % 100000;
const uid = () => 'u' + (uidc++).toString(36);

function newSave() {
  return {
    v: 4, lang: (navigator.language || 'ru').startsWith('ru') ? 'ru' : 'en', started: false,
    money: 150, xp: 0, level: 1, day: 1, earned: 0,
    stats: { fixed: 0, screws: 0, stars: [], fam: {}, hacks: 0, cleaned: 0, cat: 0, duck: 0, moon: 0, customs: 0, sold: 0, dayStars: [] },
    owned: { bit_ph: 1, bit_tx: 1 }, decor: { mat: null, desk: null, lamp: null }, inv: {},
    ach: {}, set: { music: .5, sfx: .7, voice: true, hints: true, vrate: 1 },
    queue: [], counter: null, phones: [], active: null, flea: [], fleaDay: 0, lettersRead: {}, tut: 0, name: '',
  };
}
function load() {
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s && s.v === 4) { S = Object.assign(newSave(), s); return; } } catch (e) {}
  S = newSave();
}
let saveT = 0;
function save(now) {
  clearTimeout(saveT);
  const f = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {} };
  if (now) f(); else saveT = setTimeout(f, 600);
}

// ---------- phone creation ----------
function tierMul(t) { return 1 + .4 * (t - 1); }
function partPrice(kind, model) { return Math.round(KINDS[kind].price * tierMul(model.tier)); }

function makePhone(modelId, faults, opts = {}) {
  const m = MODEL(modelId), T = tplV(modelId);
  const ph = { tv: typeof G16 !== 'undefined' && G16[m.type] ? 3 : 2, uid: uid(), model: modelId, fam: m.fam, side: T.view, slots: {}, conns: {}, items: {}, tray: [],
    shell: { back: [], front: [] }, custom: null, faults: faults.slice(), owner: opts.owner || 'me', job: opts.job || null, locked: !!opts.locked, seed: Math.floor(R() * 1e6) };
  for (const c of T.comps) {
    const it = { uid: uid(), kind: c.kind, comp: c.id, faults: [], dirt: [], isNew: false };
    ph.items[it.uid] = it;
    ph.slots[c.id] = { item: it.uid, screws: (c.screws || []).map(() => 1), heat: new Array(18).fill(0), gap: false, pry: new Array(12).fill(0),
      sealed: true, free: false, hinged: false, adhesive: false, tabs: [0, 0] };
  }
  for (const cn of T.conns) ph.conns[cn.id] = true;
  // place faults
  for (const f of faults) {
    const kind = (m.fam === 'cl' && FAULTS[f].part === 'port') ? 'board' : faultPartKind(f, m.fam);
    let comp = T.comps.find(c => c.kind === kind);
    if (!comp && FAULTS[f].part === 'port') comp = T.comps.find(c => c.kind === 'board');
    if (comp && comp.kind === 'joy' && R() < .5) comp = T.comps.filter(c => c.kind === 'joy')[1] || comp;
    if (!comp) continue;
    const it = ph.items[ph.slots[comp.id].item];
    it.faults.push(f);
    if (f === 'port_lint') for (let i = 0; i < 5; i++) it.dirt.push({ t: 'lint', edge: 1, x: .5 + (R() - .5) * .06, y: .5, r: 5 + R() * 4, hp: 1, f });
    if (f === 'spk_dust') for (let i = 0; i < 6; i++) it.dirt.push({ t: 'dust', edge: 1, x: (m.fam === 'fr' ? .72 : .78) + (R() - .5) * .16, y: .5, r: 5 + R() * 3, hp: 1, f, spk: 1 });
    if (f === 'fan_dust') for (let i = 0; i < 9; i++) it.dirt.push({ t: 'dust', x: .15 + R() * .7, y: .15 + R() * .7, r: 10 + R() * 10, hp: 1, f });
    if (f === 'corrosion') for (let i = 0; i < 7; i++) it.dirt.push({ t: 'corr', x: .15 + R() * .7, y: .15 + R() * .7, r: 9 + R() * 12, hp: 1, f });
    if (f === 'contacts_dirty') for (let i = 0; i < 4; i++) it.dirt.push({ t: 'corr', x: .38 + R() * .24, y: .30 + R() * .06, r: 7 + R() * 6, hp: 1, f });
    if (f === 'keypad_dirty') for (let i = 0; i < 5; i++) it.dirt.push({ t: 'grime', x: .15 + R() * .7, y: .15 + R() * .7, r: 10 + R() * 8, hp: 1, f });
    if (f === 'cart_dirty') for (let i = 0; i < 4; i++) it.dirt.push({ t: 'dust', x: .15 + R() * .7, y: .5, r: 8 + R() * 6, hp: 1, f });
    if (f === 'bat_swollen') { /* drawn from faults */ }
  }
  // inner dust (bonus cleaning)
  const bd = ph.items[ph.slots.board.item];
  if (R() < .6) for (let i = 0; i < 4; i++) bd.dirt.push({ t: 'dust', x: .1 + R() * .8, y: .1 + R() * .8, r: 8 + R() * 10, hp: 1 });
  // exterior grime
  const g = opts.grime ?? (1 + Math.floor(R() * 4));
  const outerBack = T.comps.find(c => c.side === 'back' && c.z === 100);
  for (let i = 0; i < g; i++) {
    const spot = { t: 'grime', x: .15 + R() * .7, y: .15 + R() * .7, r: 16 + R() * 22, hp: 1 };
    if (outerBack) ph.items[ph.slots[outerBack.id].item].dirt.push(spot); else ph.shell.back.push(spot);
  }
  for (let i = 0; i < Math.floor(R() * 3); i++) {
    const spot = { t: 'grime', x: .15 + R() * .7, y: .2 + R() * .6, r: 14 + R() * 18, hp: 1 };
    if (m.fam === 'cl' || m.fam === 'lp') ph.shell.front.push(spot); else if (ph.slots.display) ph.items[ph.slots.display.item].dirt.push(spot);
  }
  return ph;
}

// ---------- queries ----------
const PH = () => S.phones.find(p => p.uid === S.active) || null;
const T_ = ph => ph.tv === 3 ? tplV(ph.model) : ph.tv === 2 ? ((typeof oldTpl16 === 'function' && oldTpl16(ph.model)) || tplV(ph.model)) : TPL[ph.fam];
const compDef = (ph, id) => T_(ph).comps.find(c => c.id === id);
const itemOf = (ph, cid) => ph.items[ph.slots[cid].item] || null;
const installed = (ph, cid) => !!ph.slots[cid].item;
// does comp currently cover things beneath it?
const covering = (ph, cid) => installed(ph, cid) && !ph.slots[cid].hinged;

function compsOnSide(ph, side) { return T_(ph).comps.filter(c => c.side === side).sort((a, b) => a.z - b.z); }
// Is a point (normalized) on a given side covered by an installed comp above z?
function pointCovered(ph, side, x, y, z) {
  for (const c of T_(ph).comps) {
    if (c.side !== side || c.z <= z || !covering(ph, c.id)) continue;
    const r = c.r; if (x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]) return true;
  }
  return false;
}
function exposed(ph, cid) { return compDef(ph, cid).cov.every(k => !covering(ph, k)); }
function childrenOf(ph, cid) { return T_(ph).comps.filter(c => c.cov.includes(cid)).map(c => c.id); }
function connsOf(ph, cid) { return T_(ph).conns.filter(c => c.host === cid || c.link === cid); }
function screwsOut(ph, cid) { return ph.slots[cid].screws.every(s => !s); }
function screwsIn(ph, cid) { return ph.slots[cid].screws.every(s => s); }

// reasons comp can't be removed (empty array = can)
function removeBlockers(ph, cid) {
  const c = compDef(ph, cid), sl = ph.slots[cid], out = [];
  if (!sl.item) return [tr('Пусто', 'Empty')];
  for (const k of c.cov) if (covering(ph, k)) out.push(tr('Мешает: ', 'Blocked by: ') + L(KINDS[compDef(ph, k).kind]));
  if (!screwsOut(ph, cid)) out.push(tr('Открути винты', 'Remove the screws'));
  for (const cn of connsOf(ph, cid)) if (ph.conns[cn.id]) out.push(tr('Отключи шлейф: ', 'Disconnect: ') + connLabel(ph, cn));
  if (c.glue === 'pry' && !sl.free && !sl.hinged) out.push(tr('Деталь приклеена', 'It is glued down'));
  if (c.glue === 'snap' && !sl.free) out.push(tr('Подцепи защёлку медиатором', 'Unclip it with the pick'));
  if (c.glue === 'tabs' && !sl.free) out.push(tr('Вытяни клеевые язычки рукой', 'Pull the adhesive tabs by hand'));
  return out;
}
function connLabel(ph, cn) { return L(KINDS[compDef(ph, cn.link).kind]); }
function installBlockers(ph, cid) {
  const c = compDef(ph, cid), out = [];
  if (installed(ph, cid)) return [tr('Место занято', 'Slot is occupied')];
  if (!c.hinge) for (const ch of childrenOf(ph, cid)) if (!installed(ph, ch)) out.push(tr('Сначала поставь: ', 'Install first: ') + L(KINDS[compDef(ph, ch).kind]));
  for (const k of c.cov) if (covering(ph, k)) out.push(tr('Мешает: ', 'Blocked by: ') + L(KINDS[compDef(ph, k).kind]));
  return out;
}
function closeBlockers(ph, cid) {
  const out = [];
  for (const ch of childrenOf(ph, cid)) {
    if (!installed(ph, ch)) out.push(tr('Не стоит: ', 'Missing: ') + L(KINDS[compDef(ph, ch).kind]));
    else if (!screwsIn(ph, ch)) out.push(tr('Не закручено: ', 'Not screwed: ') + L(KINDS[compDef(ph, ch).kind]));
  }
  for (const cn of connsOf(ph, cid)) if (!ph.conns[cn.id]) out.push(tr('Подключи шлейф экрана', 'Connect the display cable'));
  return out;
}

// overall completeness checklist
function assemblyIssues(ph) {
  const out = [];
  for (const c of T_(ph).comps) {
    const sl = ph.slots[c.id], nm = L(KINDS[c.kind]);
    if (!sl.item) { out.push(tr('Нет детали: ', 'Missing part: ') + nm); continue; }
    if (sl.hinged) out.push(tr('Закрой дисплей', 'Close the display') );
    if (!screwsIn(ph, c.id)) out.push(tr('Не закручены винты: ', 'Screws missing: ') + nm);
    if ((c.glue === 'pry' || c.glue === 'tabs') && !sl.sealed) out.push(tr('Не приклеено: ', 'Not glued: ') + nm);
    if (c.glue === 'snap' && sl.free) out.push(tr('Защёлкни крышку (рука)', 'Snap the cover on (hand)'));
  }
  for (const cn of T_(ph).conns) if (!ph.conns[cn.id]) out.push(tr('Не подключён: ', 'Disconnected: ') + connLabel(ph, cn));
  return out;
}
function canPower(ph) {
  for (const c of T_(ph).comps) if (!installed(ph, c.id)) return false;
  return T_(ph).conns.every(cn => ph.conns[cn.id]);
}
// faults remaining among installed items
function activeFaults(ph) {
  const out = [];
  for (const c of T_(ph).comps) { const it = itemOf(ph, c.id); if (it) for (const f of it.faults) out.push(f); }
  return out;
}
function grimeLeft(ph, withTray) {
  let n = 0, t = 0;
  const all = [...ph.shell.back, ...ph.shell.front];
  for (const c of T_(ph).comps) { const it = itemOf(ph, c.id); if (it) all.push(...it.dirt.filter(d => d.t === 'grime')); }
  if (withTray) for (const u of ph.tray) { const it = ph.items[u]; if (it && !it.isNew) all.push(...it.dirt.filter(d => d.t === 'grime')); }
  for (const d of all) { t++; n += Math.max(0, d.hp); }
  return t ? n / t : 0;
}
function innerDustLeft(ph) {
  let n = 0;
  for (const c of T_(ph).comps) { const it = itemOf(ph, c.id); if (it) n += it.dirt.filter(d => d.t === 'dust' && !d.f && d.hp > 0).length; }
  return n;
}

// ---------- jobs ----------
function unlockedModels() {
  const lv = S.level;
  const maxTier = lv >= 7 ? 5 : lv >= 5 ? 4 : lv >= 3 ? 3 : 2;
  return MODELS.filter(m => m.tier <= maxTier && (m.fam !== 'fr' || lv >= 2) && (m.fam !== 'lp' || lv >= 3) && (m.fam !== 'cn' || lv >= 2) && (m.type !== 'tablet' || lv >= 2) && (m.type !== 'fold' || lv >= 5));
}
function genJob(forceChar) {
  const lv = S.level;
  let ch = forceChar ? CHAR(forceChar) : null;
  if (!ch) {
    const named = CHARS.filter(c => !c.gen && c.id !== 'mih' && (c.id !== 'ten' || S.owned.laptop));
    const regs = CHARS.filter(c => c.gen && S.cust && S.cust[c.id] && S.cust[c.id].v >= 1 && !S.queue.some(j => j.ch === c.id));
    const rr0 = R();
    ch = rr0 < .3 ? pick(named) : (rr0 < .55 && regs.length) ? pick(regs) : pick(CHARS.filter(c => c.gen && !S.queue.some(j => j.ch === c.id)));
  }
  let models = unlockedModels().filter(m => ch.fam.includes(m.fam));
  if (!models.length) models = unlockedModels();
  const m = pick(models);
  const fam = m.fam;
  let lock = false;
  if (S.owned.laptop && lv >= 3 && (ch.hack || (ch.lock && R() < .7) || R() < .12)) lock = true;
  let pool = faultsFor(m);
  const n = lock ? (R() < .5 ? 0 : 1) : clamp(1 + Math.floor(R() * (1 + lv / 3)), 1, 3);
  const faults = [];
  const weight = f => (ch.water && f === 'corrosion' ? 6 : 1) * (ch.lint && f === 'port_lint' ? 6 : 1) * (ch.sound && f.startsWith('spk') ? 6 : 1) *
    (ch.id === 'valya' && f === 'screen_crack' ? 5 : 1) * (ch.id === 'gosha' && f.startsWith('bat') ? 4 : 1) * (ch.id === 'lesha' && (f.startsWith('bat') || f === 'screen_crack') ? 3 : 1);
  for (let i = 0; i < n; i++) {
    pool = pool.filter(f => !faults.includes(f) && !faults.some(g => FAULTS[g].part === FAULTS[f].part));
    if (!pool.length) break;
    const tot = pool.reduce((a, f) => a + weight(f), 0); let r = R() * tot;
    for (const f of pool) { r -= weight(f); if (r <= 0) { faults.push(f); break; } }
  }
  const req = {};
  if (S.owned.vinyl && (R() < (ch.custom || .15))) req.color = Math.floor(R() * WRAPS.length);
  if (R() < .35) req.clean = 1;
  let price = 0;
  for (const f of faults) price += FAULTS[f].labor;
  price = Math.round(price * tierMul(m.tier) * (ch.rich ? 1.4 : 1) * ((ch.trait && TRAITS[ch.trait].pay) || 1));
  if (lock) price += 50 * m.tier;
  if (req.color !== undefined) price += 30;
  if (req.clean) price += 10;
  return { id: uid(), ch: ch.id, model: m.id, faults, req, lock, price };
}
function tutorialJob() { return { id: uid(), ch: 'mih', model: 'k33', faults: ['bat_worn'], req: { clean: 1 }, lock: false, price: 35, tut: 1 }; }
function newDay() {
  const n = Math.min(6, 3 + Math.floor(S.level / 2));
  S.queue = [];
  if (S.day === 1 && !S.tut) S.queue.push(tutorialJob());
  while (S.queue.length < n) S.queue.push(genJob());
  S.stats.dayStars = [];
  // flea market refresh
  S.flea = [];
  const ms = unlockedModels();
  for (let i = 0; i < 3; i++) {
    const m = pick(ms);
    let fs = faultsFor(m), faults = [];
    const k = 1 + Math.floor(R() * 3);
    for (let j = 0; j < k; j++) { fs = fs.filter(f => !faults.some(g => FAULTS[g].part === FAULTS[f].part)); if (fs.length) faults.push(pick(fs)); }
    S.flea.push({ id: uid(), model: m.id, faults, price: Math.round(m.val * (.18 + R() * .12)) });
  }
}
function phoneValue(ph) {
  const m = MODEL(ph.model);
  const broken = activeFaults(ph).length;
  let v = m.val * (broken ? .25 : .75);
  if (grimeLeft(ph) < .1) v *= 1.1;
  if (ph.custom && ph.custom.wrap !== null) v *= 1.15;
  if (assemblyIssues(ph).length) v *= .5;
  return Math.round(v);
}
function addXP(x) {
  S.xp += x;
  while (S.level < XP_TABLE.length - 1 && S.xp >= XP_TABLE[S.level]) { S.level++; onLevelUp(); }
}
