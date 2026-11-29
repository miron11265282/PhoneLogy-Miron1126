// ===== v7.5 COMFORT: undo, save slots, key rebinding, difficulty, phone & client editors, JSON mods, photo mode =====
ACH.push(['undo', 'Передумал', 'Changed my mind', 'Отмени действие (Ctrl+Z)', 'Undo an action (Ctrl+Z)'], ['modder', 'Моддер', 'Modder', 'Создай своё устройство или клиента', 'Create your own device or customer'],
  ['photo', 'Фотограф', 'Photographer', 'Сделай снимок в фоторежиме', 'Take a photo in photo mode']);
// ---- mods (stored outside the save, shared by all slots) ----
const MODS = (() => { try { return JSON.parse(localStorage.getItem('plMods')) || []; } catch (e) { return []; } })();
const saveMods = () => { try { localStorage.setItem('plMods', JSON.stringify(MODS)); } catch (e) {} };
const MOD_FAMS = ['bk', 'fr', 'cl'];
function applyModel(m) {
  const base = MODELS.find(x => x.id === m.base) || MODELS[0]; if (MODELS.some(x => x.id === m.id)) return;
  MODELS.push(Object.assign({}, base, { id: m.id, name: String(m.name || 'Custom').slice(0, 28), col: /^#[0-9a-f]{6}$/i.test(m.col) ? m.col : base.col, frame: /^#[0-9a-f]{6}$/i.test(m.frame) ? m.frame : base.frame, val: clamp(+m.val || base.val, 20, 3000), mod: 1 }));
}
function applyClient(c) {
  if (CHARS.some(x => x.id === c.id)) return; const base = TRAITS[c.trait] ? c.trait : 'kind', tk = 'u_' + c.id;
  TRAITS[tk] = Object.assign({}, TRAITS[base], { ru: String(c.bio || TRAITS[base].ru).slice(0, 120), en: String(c.bio || TRAITS[base].en).slice(0, 120) });
  for (const k in TLINES) if (TLINES[k][base]) TLINES[k][tk] = TLINES[k][base];
  if (c.greet) TLINES.greet[tk] = [[String(c.greet).slice(0, 160), String(c.greet).slice(0, 160)]];
  if (typeof LIKES !== 'undefined') LIKES[tk] = LIKES[base];
  const L0 = c.look || {}, look = { skin: L0.skin || SKINS[2], hair: L0.hair || 'short', hc: L0.hc || '#3b2a1e', top: L0.top || '#2f6157', glasses: L0.glasses ? 1 : 0, beard: L0.beard && c.male ? (L0.hc || '#3b2a1e') : 0, eye: 'round', eyeC: '#3b2a1e', nose: 'line', brow: 5, mouthW: 1, fw: 1, fh: 1 };
  const nm = String(c.name || '?').slice(0, 24);
  CHARS.push({ id: c.id, ru: nm, en: nm, male: c.male ? 1 : 0, pitch: c.male ? .85 : 1.2, rate: 1, vol: .9, voiceSeed: 900 + (c.id.length * 17) % 300, look, fam: MOD_FAMS, trait: tk, gen: 1, modc: 1, custom: .2, cloth: 'shirt', bio: { ru: TRAITS[tk].ru, en: TRAITS[tk].en } });
}
function applyMods() { for (const md of MODS) { (md.models || []).forEach(m => { try { applyModel(m); } catch (e) {} }); (md.clients || []).forEach(c => { try { applyClient(c); } catch (e) {} }); } }
applyMods();
const myMod = () => { let m = MODS.find(x => x.own); if (!m) { m = { name: tr('Мои творения', 'My creations'), own: 1, models: [], clients: [] }; MODS.unshift(m); } return m; };
// custom customers visit more often than random ones
const _genJobU = genJob;
genJob = function (forceChar) {
  if (!forceChar && S.started && S.tut && R() < .12) { const cs = CHARS.filter(c => c.modc && !S.queue.some(j => j.ch === c.id)); if (cs.length) return applyDiff(_genJobU(pick(cs).id)); }
  return applyDiff(_genJobU.apply(this, arguments));
};
// ---- difficulty ----
const DIFF = { easy: { pay: 1.15, part: .85, spin: 1.4, ru: 'Лёгкая', en: 'Easy', d: ['Больше платят, детали дешевле, винты быстрее', 'Better pay, cheaper parts, faster screws'] },
  norm: { pay: 1, part: 1, spin: 1, ru: 'Обычная', en: 'Normal', d: ['Как задумано', 'As designed'] },
  hard: { pay: .9, part: 1.15, spin: .8, ru: 'Сложная', en: 'Hard', d: ['Меньше платят, детали дороже, винты туже. Для мастеров.', 'Lower pay, pricier parts, tighter screws. For masters.'] } };
const DF = () => DIFF[S.set.diff] || DIFF.norm;
function applyDiff(j) { if (j && j.price) j.price = Math.round(j.price * DF().pay); return j; }
const _partPriceU = partPrice; partPrice = function () { return Math.round(_partPriceU.apply(this, arguments) * DF().part); };
const _tickSpinU = tickSpin; tickSpin = function (dt) { return _tickSpinU.call(this, dt * DF().spin); };
// ---- undo (Ctrl+Z): snapshots of the active device, parts and money ----
const UNDO = { st: [], uid: null, day: 0, busy: 0 };
function undoSnap() {
  if (UNDO.busy || typeof S === 'undefined' || !S.started) return; const ph = PH();
  if (!ph || UNDO.uid !== ph.uid || UNDO.day !== S.day) { UNDO.st = []; UNDO.uid = ph ? ph.uid : null; UNDO.day = S.day; }
  if (!ph) return; const s = JSON.stringify({ ph, inv: S.inv, money: S.money });
  if (UNDO.st[UNDO.st.length - 1] !== s) { UNDO.st.push(s); if (UNDO.st.length > 40) UNDO.st.shift(); }
}
const _saveU = save; save = function () { try { undoSnap(); } catch (e) {} return _saveU.apply(this, arguments); };
function doUndo() {
  const ph = PH(); if (!ph || UNDO.uid !== ph.uid || UNDO.st.length < 2) { toast(tr('Нечего отменять', 'Nothing to undo')); return false; }
  UNDO.st.pop(); const o = JSON.parse(UNDO.st[UNDO.st.length - 1]); const i = S.phones.findIndex(p => p.uid === ph.uid);
  UNDO.busy = 1; S.phones[i] = o.ph; S.inv = o.inv; S.money = o.money; UI.spin = null; UI.drag = null; UI.pull = null;
  save(); UNDO.busy = 0; updTop(); refreshPanel(); unlock('undo'); toast('↶ ' + tr('Отменено', 'Undone')); tone(420, .06, 'sine', .05); return true;
}
// ---- key rebinding ----
const KACT = [['1', ['Рука', 'Hand']], ['2', ['Отвёртка', 'Screwdriver']], ['3', ['Фен', 'Heat gun']], ['4', ['Присоска', 'Suction cup']], ['5', ['Медиатор', 'Pick']], ['6', ['Кисть', 'Brush']], ['7', ['Изопропил', 'Isopropyl']], ['8', ['Мультиметр', 'Multimeter']], ['9', ['Лупа', 'Magnifier']], ['0', ['Клей', 'Glue']],
  ['f', ['Перевернуть', 'Flip']], ['t', ['Включить', 'Power test']], ['h', ['Подсказки', 'Hints']], ['z', ['Сбросить вид', 'Reset view']], ['j', ['Журнал', 'Journal']], ['o', ['Сервисное меню', 'Service menu']], ['c', ['Помощник', 'Assist']],
  ['b', ['Стенд', 'Bench']], ['i', ['Тепловизор', 'Thermal']], ['m', ['Город', 'City']], ['p', ['Профиль', 'Profile']], ['w', ['Мастерская', 'Workshop']], ['k', ['История', 'Story']], ['u', ['Удобство', 'Comfort']], ['l', ['Дела и деньги', 'Business']], ['n', ['После работы', 'After work']]];
const codeKey = e => e.code && e.code.startsWith('Key') ? e.code.slice(3).toLowerCase() : e.code && e.code.startsWith('Digit') ? e.code.slice(5) : (e.key || '').toLowerCase();
addEventListener('keydown', e => {
  if (e._pl || (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA'))) return;
  if (UI.keyGrab) { e.preventDefault(); e.stopImmediatePropagation(); UI.keyGrab(codeKey(e), e.key); return; }
  if (UI.screen !== 'game') return;
  if ((e.ctrlKey || e.metaKey) && codeKey(e) === 'z' && !UI.modal) { e.preventDefault(); e.stopImmediatePropagation(); doUndo(); return; }
  if (e.key === 'F2') { e.preventDefault(); photoMode(); return; }
  const map = (S.set && S.set.keys) || {}, k = codeKey(e); if (!Object.keys(map).length || e.ctrlKey || e.altKey || e.metaKey) return;
  const act = Object.keys(map).find(a => map[a] === k);
  if (act && act !== k) { e.preventDefault(); e.stopImmediatePropagation(); const ev = new KeyboardEvent('keydown', { key: act, bubbles: true, cancelable: true }); ev._pl = 1; (e.target || document.body).dispatchEvent(ev); return; }
  if (map[k] && map[k] !== k && !act) { e.stopImmediatePropagation(); }
}, true);
// ---- photo mode ----
function photoMode() {
  const cv = document.getElementById('cv'); if (!cv) return;
  const fl = document.createElement('div'); fl.style.cssText = 'position:fixed;inset:0;background:#fff;opacity:.85;z-index:99998;pointer-events:none;transition:opacity .5s'; document.body.appendChild(fl); setTimeout(() => fl.style.opacity = 0, 30); setTimeout(() => fl.remove(), 600);
  tone(1500, .04, 'square', .05);
  try { const a = document.createElement('a'); a.download = `PhoneLogy_day${S.day}_${Date.now() % 100000}.png`; a.href = cv.toDataURL('image/png'); a.click(); UI.lastPhoto = a.href.length; unlock('photo'); toast('📸 ' + tr('Снимок сохранён', 'Photo saved')); } catch (e) { toast(tr('Не удалось сохранить снимок', 'Could not save the photo')); }
}
// ---- save slots ----
const SLOT = n => 'phonelogy4_slot' + n;
function slotInfo(n) { try { const s = JSON.parse(localStorage.getItem(SLOT(n))); return s ? { name: s.name, day: s.day, money: s.money, level: s.level, at: s._at } : null; } catch (e) { return null; } }
function downloadText(name, text) { const a = document.createElement('a'); a.download = name; a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' })); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
function pickFile(cb) { const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json'; i.onchange = () => { const f = i.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => cb(String(r.result)); r.readAsText(f); }; i.click(); }
function loadSaveText(txt) { let s; try { s = JSON.parse(txt); } catch (e) { s = null; } if (!s || s.v !== 4) { toast(tr('Это не сохранение PhoneLogy', 'This is not a PhoneLogy save')); return false; } localStorage.setItem(SAVE_KEY, JSON.stringify(s)); UI.reloading = 1; location.reload(); return true; }
// ---- comfort modal ----
function openComfort(tab) {
  tab = tab || UI.cfTab || 'saves'; UI.cfTab = tab;
  const T = [['saves', '💾', tr('Сохранения', 'Saves')], ['keys', '⌨️', tr('Клавиши', 'Keys')], ['diff', '🎚', tr('Сложность', 'Difficulty')], ['phone', '📱', tr('Редактор устройств', 'Device editor')], ['client', '🧑', tr('Редактор клиентов', 'Customer editor')], ['mods', '🧩', tr('Моды', 'Mods')]];
  modal(`<h2>🧩 ${tr('Удобство', 'Comfort')}</h2><div class="bnT">${T.map(t => `<button class="btn ${t[0] === tab ? 'pri' : ''}" data-cft="${t[0]}">${t[1]} ${t[2]}</button>`).join('')}</div><div class="bnB" id="cfB"></div>`, () => {
    document.querySelectorAll('[data-cft]').forEach(b => b.onclick = () => openComfort(b.dataset.cft)); CF_T[tab]($('#cfB'));
  });
}
const CF_T = {
  saves(el) {
    el.innerHTML = `<p class="dim">${tr('Три слота сохранения, файл на диск и обратно. Ctrl+Z отменяет последнее действие с устройством, F2 — фоторежим.', 'Three save slots, plus export to a file and back. Ctrl+Z undoes your last action on a device, F2 takes a photo.')}</p>`
      + [1, 2, 3].map(n => { const i = slotInfo(n); return `<div class="crow"><b>💾 ${tr('Слот', 'Slot')} ${n}</b><span>${i ? `${esc(i.name || '?')} · ${tr('день', 'day')} ${i.day} · ${tr('ур.', 'lv')} ${i.level} · ${money(i.money)}${i.at ? ' · ' + new Date(i.at).toLocaleString() : ''}` : `<i class="dim">${tr('пусто', 'empty')}</i>`}</span><button class="btn sm pri" data-ss="${n}">${tr('Сохранить', 'Save')}</button><button class="btn sm" data-sl="${n}" ${i ? '' : 'disabled'}>${tr('Загрузить', 'Load')}</button></div>`; }).join('')
      + `<div class="row3" style="margin-top:10px"><button class="btn" id="cfExp">⬇️ ${tr('Скачать сохранение', 'Download save')}</button><button class="btn" id="cfImp">⬆️ ${tr('Загрузить из файла', 'Load from file')}</button><button class="btn" id="cfPh">📸 ${tr('Фоторежим (F2)', 'Photo (F2)')}</button></div>`;
    el.querySelectorAll('[data-ss]').forEach(b => b.onclick = () => { const s = JSON.parse(JSON.stringify(S)); s._at = Date.now(); try { localStorage.setItem(SLOT(+b.dataset.ss), JSON.stringify(s)); SFX.ding(); toast(tr('Сохранено', 'Saved')); } catch (e) { toast(tr('Мало места в браузере', 'Browser storage is full')); } CF_T.saves(el); });
    el.querySelectorAll('[data-sl]').forEach(b => b.onclick = () => { save(true); const t = localStorage.getItem(SLOT(+b.dataset.sl)); if (t) loadSaveText(t); });
    $('#cfExp').onclick = () => { save(true); downloadText(`PhoneLogy_${(S.name || 'save').replace(/[^\wа-яё]/gi, '')}_day${S.day}.json`, JSON.stringify(S)); };
    $('#cfImp').onclick = () => pickFile(loadSaveText);
    $('#cfPh').onclick = () => { closeModal(); setTimeout(photoMode, 250); };
  },
  keys(el) {
    const map = S.set.keys || (S.set.keys = {});
    el.innerHTML = `<p class="dim">${tr('Нажми на клавишу действия, затем новую клавишу. Работает и в русской раскладке.', 'Click an action key, then press the new key. Works in any keyboard layout.')}</p><div class="kgrid">${KACT.map(a => `<div class="krow"><span>${esc(tr(...a[1]))}</span><button class="btn sm ${map[a[0]] && map[a[0]] !== a[0] ? 'pri' : ''}" data-ka="${a[0]}">${esc((map[a[0]] || a[0]).toUpperCase())}</button></div>`).join('')}</div><button class="btn" id="kReset" style="margin-top:10px">${tr('Сбросить всё', 'Reset all')}</button>`;
    el.querySelectorAll('[data-ka]').forEach(b => b.onclick = () => { b.textContent = '…'; UI.keyGrab = (k, raw) => { UI.keyGrab = null; if (raw === 'Escape') return CF_T.keys(el); const a = b.dataset.ka, clash = KACT.find(x => x[0] !== a && (map[x[0]] || x[0]) === k);
      if (clash) { map[clash[0]] = map[a] || a; } map[a] = k; for (const x in map) if (map[x] === x) delete map[x]; save(); CF_T.keys(el); }; });
    $('#kReset').onclick = () => { S.set.keys = {}; save(); CF_T.keys(el); };
  },
  diff(el) {
    const cur = S.set.diff || 'norm';
    el.innerHTML = Object.keys(DIFF).map(k => `<div class="crow ${cur === k ? 'me' : ''}"><b>${k === 'easy' ? '🌱' : k === 'hard' ? '🔥' : '⚖️'} ${esc(L(DIFF[k]))}</b><span>${esc(tr(...DIFF[k].d))}</span><button class="btn sm ${cur === k ? 'pri' : ''}" data-df="${k}">${cur === k ? '✓' : tr('Выбрать', 'Pick')}</button></div>`).join('') + `<p class="dim">${tr('Можно менять в любой момент. Новые заказы считаются по новой сложности.', 'Change it any time. New orders use the new difficulty.')}</p>`;
    el.querySelectorAll('[data-df]').forEach(b => b.onclick = () => { S.set.diff = b.dataset.df; save(); CF_T.diff(el); });
  },
  phone(el) {
    const st = UI.pe || (UI.pe = { base: 'a11', name: '', col: '#2a6fc0', frame: '#8c8fa0', val: 0 });
    const bases = MODELS.filter(m => !m.mod && m.tier <= 5).slice(0, 400), b = MODEL(st.base) || MODELS[0];
    const PAL = ['#1d1d20', '#f2f2f2', '#2a6fc0', '#e8743b', '#2f6157', '#b23b3b', '#7b2cbf', '#d4a017', '#e48fb0', '#6fc7b5', '#8c8fa0', '#c9a06a'];
    el.innerHTML = `<div class="mst"><canvas id="peCv" width="300" height="420"></canvas><div>
      <div class="set"><label>${tr('Основа', 'Base model')}</label><select id="peB">${bases.map(m => `<option value="${m.id}" ${m.id === st.base ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}</select></div>
      <div class="chF"><input id="peN" maxlength="28" placeholder="${tr('Название модели', 'Model name')}" value="${esc(st.name)}"></div>
      <div class="set"><label>${tr('Цвет корпуса', 'Body colour')}</label><div class="thm">${PAL.map(c => `<button class="btn sm ${st.col === c ? 'pri' : ''}" data-pc="${c}"><i style="background:${c}"></i></button>`).join('')}</div></div>
      <div class="set"><label>${tr('Цвет рамки', 'Frame colour')}</label><div class="thm">${PAL.map(c => `<button class="btn sm ${st.frame === c ? 'pri' : ''}" data-pf="${c}"><i style="background:${c}"></i></button>`).join('')}</div></div>
      <div class="set"><label>${tr('Цена устройства', 'Device value')}</label><input id="peV" type="range" min="20" max="3000" step="10" value="${st.val || b.val}"><b id="peVv">${money(st.val || b.val)}</b></div>
      <button class="btn pri" id="peOk">✨ ${tr('Создать устройство', 'Create device')}</button>
      <p class="dim">${tr('Внутренности и поломки берутся от основы. Новое устройство начнут приносить клиенты, оно появится в песочнице и в моде «Мои творения».', 'Internals and faults come from the base. Customers will start bringing it, and it appears in the sandbox and in the "My creations" mod.')}</p></div></div>`;
    const prev = () => { const cv = $('#peCv'), g = cv.getContext('2d'); g.clearRect(0, 0, 300, 420); const m = MODEL(st.base), w = 150, h = Math.min(330, w * (m.h || 540) / (m.w || 260)); g.save(); g.translate(150 - w / 2, 210 - h / 2);
      g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.roundRect(6, 10, w, h, 22); g.fill(); g.fillStyle = st.frame; g.beginPath(); g.roundRect(0, 0, w, h, 22); g.fill(); const G = g.createLinearGradient(0, 0, w, h); G.addColorStop(0, shadeC(st.col, .18)); G.addColorStop(1, shadeC(st.col, -.15)); g.fillStyle = G; g.beginPath(); g.roundRect(5, 5, w - 10, h - 10, 18); g.fill();
      g.fillStyle = 'rgba(0,0,0,.55)'; g.beginPath(); g.roundRect(16, 16, 40, 40, 12); g.fill(); g.fillStyle = '#223'; g.beginPath(); g.arc(30, 30, 8, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.moveTo(w * .55, 0); g.lineTo(w, 0); g.lineTo(w, h * .35); g.closePath(); g.fill();
      g.restore(); g.fillStyle = '#333'; g.font = '800 15px Nunito'; g.textAlign = 'center'; g.fillText($('#peN').value || m.name, 150, 405); };
    prev();
    $('#peB').onchange = e => { st.base = e.target.value; st.val = 0; CF_T.phone(el); };
    $('#peN').oninput = () => { st.name = $('#peN').value; prev(); }; $('#peN').onkeydown = e => e.stopPropagation();
    el.querySelectorAll('[data-pc]').forEach(x => x.onclick = () => { st.col = x.dataset.pc; CF_T.phone(el); });
    el.querySelectorAll('[data-pf]').forEach(x => x.onclick = () => { st.frame = x.dataset.pf; CF_T.phone(el); });
    $('#peV').oninput = e => { st.val = +e.target.value; $('#peVv').textContent = money(st.val); };
    $('#peOk').onclick = () => { const name = (st.name || '').trim(); if (!name) { toast(tr('Введи название', 'Enter a name')); return; }
      const m = { id: 'u_' + Date.now().toString(36), base: st.base, name, col: st.col, frame: st.frame, val: st.val || b.val }; myMod().models.push(m); saveMods(); applyModel(m); unlock('modder'); SFX.ding(); toast(tr('Устройство создано: ', 'Device created: ') + name); UI.pe = null; CF_T.phone(el); };
  },
  client(el) {
    const c = UI.ce || (UI.ce = { name: '', male: 1, trait: 'kind', greet: '', bio: '', look: { skin: SKINS[2], hair: 'short', hc: '#3b2a1e', top: '#3d5a80', glasses: 0, beard: 0 } }), L0 = c.look;
    const opt = (k, vals, lab, o = L0) => `<div class="set"><label>${lab}</label><div class="thm">${vals.map(v => `<button class="btn sm ${o[k] == v[0] ? 'pri' : ''}" data-ck="${k}" data-cv="${v[0]}" data-co="${o === c ? 1 : 0}">${v[1]}</button>`).join('')}</div></div>`;
    el.innerHTML = `<div class="mst"><canvas id="ceCv" width="760" height="500"></canvas><div>
      <div class="chF"><input id="ceN" maxlength="24" placeholder="${tr('Имя клиента', 'Customer name')}" value="${esc(c.name)}"></div>
      ${opt('male', [[1, tr('Мужчина', 'Man')], [0, tr('Женщина', 'Woman')]], tr('Кто', 'Who'), c)}
      ${opt('skin', SKINS.slice(0, 8).map(s => [s, `<i style="background:${s}"></i>`]), tr('Кожа', 'Skin'))}
      ${opt('hair', [['short','Короткая','Short'],['slick','Зализанная','Slick'],['messy','Лохматая','Messy'],['curly','Кудри','Curly'],['long','Длинные','Long'],['bob','Каре','Bob'],['pony','Хвост','Ponytail'],['bun','Пучок','Bun'],['bald','Лысый','Bald'],['dread','Дреды','Dreads'],['wild','Взрыв','Wild']].map(h => [h[0], tr(h[1], h[2])]), tr('Причёска', 'Hair'))}
      ${opt('hc', HAIRC.slice(0, 8).map(s => [s, `<i style="background:${s}"></i>`]), tr('Цвет волос', 'Hair colour'))}
      ${opt('top', TOPS.slice(0, 8).map(s => [s, `<i style="background:${s}"></i>`]), tr('Одежда', 'Clothes'))}
      ${opt('glasses', [[0, tr('Нет', 'No')], [1, '👓']], tr('Очки', 'Glasses'))}${opt('beard', [[0, tr('Нет', 'No')], [1, tr('Да', 'Yes')]], tr('Борода', 'Beard'))}
      <div class="set"><label>${tr('Характер', 'Personality')}</label><select id="ceT">${Object.keys(TRAITS).filter(t => !t.startsWith('u_') && !t.startsWith('st_') && t !== 'star').map(t => `<option value="${t}" ${t === c.trait ? 'selected' : ''}>${esc(L(TRAITS[t]))}</option>`).join('')}</select></div>
      <div class="chF"><input id="ceG" maxlength="160" placeholder="${tr('Приветствие (что скажет, войдя)', 'Greeting (what they say on arrival)')}" value="${esc(c.greet)}"></div>
      <button class="btn pri" id="ceOk">✨ ${tr('Создать клиента', 'Create customer')}</button></div></div>`;
    const ch = { male: !!c.male, look: Object.assign({ eye: 'round', eyeC: '#3b2a1e', nose: 'line', brow: 5, mouthW: 1, fw: 1, fh: 1 }, L0, { beard: L0.beard && c.male ? L0.hc : 0 }), cloth: 'shirt', id: 'ce' };
    portraitLoop($('#ceCv'), ch, 'happy');
    for (const id of ['ceN', 'ceG']) { $('#' + id).onkeydown = e => e.stopPropagation(); }
    $('#ceN').oninput = () => c.name = $('#ceN').value; $('#ceG').oninput = () => c.greet = $('#ceG').value; $('#ceT').onchange = e => c.trait = e.target.value;
    el.querySelectorAll('[data-ck]').forEach(b => b.onclick = () => { const o = b.dataset.co === '1' ? c : L0, k = b.dataset.ck, v = b.dataset.cv; o[k] = ['male', 'glasses', 'beard'].includes(k) ? +v : v; CF_T.client(el); });
    $('#ceOk').onclick = () => { const name = (c.name || '').trim(); if (!name) { toast(tr('Введи имя', 'Enter a name')); return; }
      const d = { id: 'uc_' + Date.now().toString(36), name, male: c.male, trait: c.trait, greet: (c.greet || '').trim(), look: Object.assign({}, L0) }; myMod().clients.push(d); saveMods(); applyClient(d); unlock('modder'); SFX.ding(); toast(tr('Клиент создан. Скоро зайдёт в мастерскую!', 'Customer created. They will drop by soon!')); UI.ce = null; CF_T.client(el); };
  },
  mods(el) {
    el.innerHTML = `<p class="dim">${tr('Мод — это файл .json с устройствами и клиентами. Свои творения можно выгрузить и отправить другу, а его мод загрузить себе. Моды не содержат кода, только данные.', 'A mod is a .json file with devices and customers. Export your creations to share with a friend, and load theirs. Mods hold data only, no code.')}</p>`
      + (MODS.length ? MODS.map((m, i) => `<div class="crow"><b>🧩 ${esc(m.name)}</b><span>📱 ${(m.models || []).length} · 🧑 ${(m.clients || []).length}</span><button class="btn sm" data-mx="${i}">⬇️ ${tr('Выгрузить', 'Export')}</button><button class="btn sm" data-md="${i}">🗑</button></div>`).join('') : `<p><i class="dim">${tr('Модов пока нет. Создай устройство или клиента в редакторе.', 'No mods yet. Create a device or customer in the editor.')}</i></p>`)
      + `<div class="row3" style="margin-top:10px"><button class="btn pri" id="mdImp">⬆️ ${tr('Загрузить мод', 'Load a mod')}</button></div>`;
    el.querySelectorAll('[data-mx]').forEach(b => b.onclick = () => { const m = MODS[+b.dataset.mx]; downloadText(`phonelogy-mod-${(m.name || 'mod').replace(/[^\wа-яё]/gi, '_')}.json`, JSON.stringify({ format: 'phonelogy-mod', v: 1, name: m.name, models: m.models || [], clients: m.clients || [] }, null, 1)); });
    el.querySelectorAll('[data-md]').forEach(b => b.onclick = () => { MODS.splice(+b.dataset.md, 1); saveMods(); toast(tr('Мод удалён. Перезапусти игру, чтобы он исчез полностью.', 'Mod removed. Restart the game to unload it fully.')); CF_T.mods(el); });
    $('#mdImp').onclick = () => pickFile(t => importMod(t) && CF_T.mods(el));
  },
};
function importMod(txt) {
  let m; try { m = JSON.parse(txt); } catch (e) { m = null; }
  if (!m || m.format !== 'phonelogy-mod') { toast(tr('Это не мод PhoneLogy', 'This is not a PhoneLogy mod')); return false; }
  const clean = { name: String(m.name || 'Mod').slice(0, 40), models: (m.models || []).slice(0, 200).filter(x => x && x.id && x.base).map(x => ({ id: 'm_' + String(x.id).replace(/\W/g, '').slice(0, 30), base: String(x.base), name: x.name, col: x.col, frame: x.frame, val: x.val })),
    clients: (m.clients || []).slice(0, 200).filter(x => x && x.id).map(x => ({ id: 'mc_' + String(x.id).replace(/\W/g, '').slice(0, 30), name: x.name, male: x.male, trait: x.trait, greet: x.greet, bio: x.bio, look: x.look })) };
  MODS.push(clean); saveMods(); clean.models.forEach(applyModel); clean.clients.forEach(applyClient); SFX.ding(); toast(tr('Мод загружен: ', 'Mod loaded: ') + clean.name); return true;
}
addEventListener('keydown', e => { if (UI.screen !== 'game' || UI.modal || (e.target && e.target.tagName === 'INPUT')) return; if ('uUгГ'.includes(e.key)) openComfort(); });
setInterval(() => { const j = document.getElementById('bJournal'); if (j && !document.getElementById('bCf')) { j.insertAdjacentHTML('beforebegin', '<button class="tb" id="bCf" title="Comfort (U)" style="font-size:19px">🧩</button>'); document.getElementById('bCf').onclick = () => openComfort(); } }, 1000);
