// ===== v17.2: тестер батарей, пинцет, паяльник (ремонт платы на столе), ученик, мини-задания клиентов =====
const A17 = () => (S.app17 = S.app17 || { on: 0, xp: 0, lvl: 1, n: 0 });
const dust17 = ph => Object.values(ph.items || {}).filter(it => it && it.dirt && it.dirt.some(d => d.hp > 0 && d.t !== 'grime'));
ICO.btest = `<rect x="6" y="14" width="30" height="20" rx="5" fill="#2e8f5a" stroke="#14452b" stroke-width="2"/><rect x="36" y="20" width="5" height="8" rx="2" fill="#14452b"/><rect x="10" y="18" width="7" height="12" rx="2" fill="#bfffd5"/><rect x="19" y="18" width="7" height="12" rx="2" fill="#bfffd5"/><rect x="28" y="18" width="4" height="12" rx="2" fill="#7bd9a0"/><path d="M24 4l-5 7h4l-2 5 6-8h-4z" fill="#ffd23f" stroke="#a87a00" stroke-width="1"/>`;
ICO.tweez = `<path d="M8 40L26 8l4 2L14 42z" fill="#cfd5dc" stroke="#4a4f56" stroke-width="1.6"/><path d="M40 40L24 8l-4 2 17 32z" fill="#e6eaee" stroke="#4a4f56" stroke-width="1.6"/><circle cx="24" cy="7" r="3" fill="#ff8a1f" stroke="#7a3c00" stroke-width="1.2"/>`;
ICO.solder = `<rect x="6" y="30" width="22" height="9" rx="4" transform="rotate(-35 17 34)" fill="#3a3f47" stroke="#15181c" stroke-width="1.6"/><path d="M24 22l14-14 3 3-14 14z" fill="#cfd5dc" stroke="#4a4f56" stroke-width="1.4"/><path d="M38 8l3 3" stroke="#ff6a0d" stroke-width="4" stroke-linecap="round"/><path d="M8 42c4-3 8 1 12-2" fill="none" stroke="#ffb347" stroke-width="2" stroke-linecap="round"/>`;
TOOLS.push(
  { id: 'btest', key: 'q', ru: 'Тестер АКБ', en: 'Battery tester', tip: { ru: 'Щёлкни по аккумулятору', en: 'Click a battery' } },
  { id: 'tweez', key: 'e', ru: 'Пинцет', en: 'Tweezers', tip: { ru: 'Щёлкни по пылинке на детали', en: 'Click a dust speck on a part' } },
  { id: 'solder', key: 'g', ru: 'Паяльник', en: 'Soldering iron', tip: { ru: 'Щёлкни по плате — пропаяй контакты', en: 'Click the board — reflow the joints' } });
TOOLSND16.btest = () => { tone(1320, .05, 'square', .04); tone(1760, .06, 'square', .04, 0, .06); };
TOOLSND16.tweez = () => noiseHit(.03, 4200, 4, .08, 'bandpass');
TOOLSND16.solder = () => { noiseHit(.15, 1200, .8, .06); tone(140, .12, 'sawtooth', .03); };
if (typeof ACH !== 'undefined') ACH.push(
  ['btest17', 'Здоровье в процентах', 'Health in percent', 'Проверь аккумулятор тестером', 'Test a battery with the tester'],
  ['tweez17', 'Твёрдая рука', 'Steady hand', 'Сними 20 пылинок пинцетом', 'Pick 20 dust specks with tweezers'],
  ['solder17', 'Горячие контакты', 'Hot joints', 'Пропаяй плату паяльником', 'Reflow a board with the soldering iron'],
  ['app17', 'Своя команда', 'My own team', 'Найми ученика', 'Hire an apprentice'],
  ['task17', 'Просили — сделал', 'Asked and done', 'Выполни 10 просьб клиентов', 'Finish 10 customer requests']);
// ---- CSS: arc for 13 tools ----
{ let c = ''; for (let i = 0; i < 13; i++) c += `body.dock11 #rail .tool:nth-child(${i + 1}){top:${Math.round(((i - 6) ** 2) * .55)}px}`;
  document.head.insertAdjacentHTML('beforeend', `<style id="mech17">body.dock11 #rail{gap:4px}body.dock11 #rail .tool{width:51px}${c}
.pads17{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;padding:26px;border-radius:24px;background:radial-gradient(#2f7a58,#1e5239);margin:10px 0}
.pad17{height:74px;width:74px;justify-self:center;border-radius:50%;border:0;background:radial-gradient(#d9d9d9,#8e8e8e);box-shadow:inset 0 0 0 6px #6f6f6f,0 5px 0 #444;cursor:crosshair;position:relative;overflow:hidden}
.pad17 i{position:absolute;inset:0;background:radial-gradient(#ffd27a,#ff7a1a);transform-origin:50% 100%;transform:scaleY(0);transition:transform .08s}
.pad17.ok{background:radial-gradient(#fff6c4,#f0c24a);box-shadow:inset 0 0 0 6px #d9a21c,0 5px 0 #7a5a00}.pad17.ok i{display:none}
.app17{display:flex;gap:14px;align-items:center}.app17 svg{flex:none}</style>`); }
// ---- tool clicks ----
const itemAt17 = (ph, h) => h ? (h.type === 'tray' ? ph.items[h.uid] : h.type === 'comp' ? itemOf(ph, h.id) : null) : null;
document.addEventListener('mousedown', e => {
  if (e.button !== 0 || UI.screen !== 'game' || UI.modal || !['btest', 'tweez', 'solder'].includes(UI.tool)) return;
  const st = document.getElementById('stage'); if (!st || !st.contains(e.target) || e.target.closest('#top,#side,#rail,#modal,#bFlip,#bPow')) return;
  const ph = PH(); if (!ph) return; const p = toStage(e), h = primaryHit(p), it = itemAt17(ph, h);
  e.stopImmediatePropagation(); e.preventDefault();
  if (!it) { hint16('t17', tr('Подсказка: ' + L(TOOLS.find(t => t.id === UI.tool)) + ' — наведи на деталь.', 'Hint: aim the ' + L(TOOLS.find(t => t.id === UI.tool)) + ' at a part.')); return; }
  if (UI.tool === 'btest') {
    if (it.kind !== 'battery') { hint16('bt17', tr('Подсказка: тестер проверяет только аккумуляторы.', 'Hint: the tester only checks batteries.')); return; }
    const bad = it.faults.includes('bat_worn') || it.faults.includes('bat_swollen'), sw = it.faults.includes('bat_swollen');
    const hp = bad ? 38 + ph.seed % 22 : 91 + ph.seed % 8, cyc = bad ? 700 + ph.seed % 500 : 80 + ph.seed % 300;
    it.known = true; SFX.beep(!bad); UI.meter = { what: tr('Тестер: здоровье ' + hp + '%', 'Tester: health ' + hp + '%'), val: hp + '%', norm: tr('Циклов зарядки: ' + cyc + ' · норма от 80%', 'Charge cycles: ' + cyc + ' · normal from 80%'), ok: !bad, verdict: sw ? tr('Вздулся — менять!', 'Swollen — replace!') : bad ? tr('Износ — лучше заменить', 'Worn — better replace') : tr('Здоров', 'Healthy') };
    unlock16('btest17'); try { refreshHint(); } catch (_) {} return;
  }
  if (UI.tool === 'tweez') {
    const d = it.dirt && it.dirt.find(x => x.hp > 0 && x.t !== 'grime');
    if (!d) { hint16('tw17', tr('Подсказка: тут нет пылинок — попробуй другую деталь.', 'Hint: no specks here — try another part.')); return; }
    d.hp = 0; SFX.click(); noiseHit(.03, 5000, 4, .08); fxText(UI.mouse.x, UI.mouse.y - 20, tr('Пылинка!', 'Speck!'), '#fff3c4');
    S.stats.tw17 = (S.stats.tw17 || 0) + 1; if (S.stats.tw17 >= 20) unlock16('tweez17'); save(); return;
  }
  if (it.kind !== 'board') { hint16('so17', tr('Подсказка: паяльник — для материнской платы.', 'Hint: the soldering iron is for the motherboard.')); return; }
  openSolder17(ph);
}, true);
function openSolder17(ph) {
  const done = new Set(); let held = -1, prog = [0, 0, 0, 0, 0, 0], tm = 0;
  modal(`<h2>${svgUI('tools', 26)} ${tr('Пайка на столе', 'Bench soldering')}</h2><p class="dim">${tr('Зажми кнопку мыши на каждом контакте, пока он не вспыхнет золотом. Спешить некуда, ошибок нет.', 'Hold the mouse on each pad until it turns gold. No rush, no mistakes.')}${ph.sd17 ? ' ' + tr('(Эту плату уже паяли — награды не будет.)', '(Already soldered — no reward.)') : ''}</p><div class="pads17">${prog.map((_, i) => `<button class="pad17" data-p="${i}"><i></i></button>`).join('')}</div><button class="btn" id="sdX">${tr('Закрыть', 'Close')}</button>`, () => {});
  const pads = [...document.querySelectorAll('.pad17')];
  pads.forEach(b => { const i = +b.dataset.p; b.onmousedown = () => { held = i; }; b.onmouseenter = () => { if (UI.mouse.down) held = i; }; });
  const up = () => { held = -1; }; document.addEventListener('mouseup', up);
  tm = setInterval(() => {
    if (!document.querySelector('.pad17')) { clearInterval(tm); document.removeEventListener('mouseup', up); return; }
    if (held < 0 || done.has(held)) return; prog[held] += .09; pads[held].firstChild.style.transform = `scaleY(${Math.min(1, prog[held])})`;
    if (Math.random() < .5) noiseHit(.03, 2400, 2, .03, 'highpass');
    if (prog[held] >= 1) { done.add(held); pads[held].classList.add('ok'); tone(1400 + done.size * 120, .08, 'sine', .08); held = -1;
      if (done.size === 6) { clearInterval(tm); document.removeEventListener('mouseup', up);
        if (!ph.sd17) { ph.sd17 = 1; const r = 20 + S.level * 2; S.money += r; addXP(12); fxText(800, 400, '+$' + r, '#ffd23f'); }
        unlock16('solder17'); SFX.cash(); toast(tr('Плата пропаяна! Контакты блестят.', 'Board reflowed! The joints shine.')); save(); updTop(); setTimeout(() => closeModal(), 700); } } }, 90);
  document.getElementById('sdX').onclick = () => { clearInterval(tm); document.removeEventListener('mouseup', up); closeModal(); };
}
// ---- apprentice ----
function openApp17() {
  const a = A17(), hire = 150, nxt = a.lvl * 6;
  modal(`<h2>${svgUI('tools', 26)} ${tr('Ученик', 'Apprentice')}</h2><div class="app17"><svg viewBox="0 0 64 64" width="84" height="84"><circle cx="32" cy="24" r="14" fill="#f3c9a0" stroke="#7a4a20" stroke-width="2"/><path d="M16 22c2-14 30-14 32 0z" fill="#ff8a1f" stroke="#7a3c00" stroke-width="2"/><circle cx="27" cy="25" r="2" fill="#333"/><circle cx="37" cy="25" r="2" fill="#333"/><path d="M27 31q5 4 10 0" fill="none" stroke="#7a4a20" stroke-width="2"/><rect x="16" y="40" width="32" height="20" rx="8" fill="#4aa3c9" stroke="#1d5f7d" stroke-width="2"/></svg><div>${a.on ? `<b>${tr('Уровень', 'Level')} ${a.lvl}</b> · ${a.xp}/${nxt}<p class="dim">${tr('Сам снимает пылинки с детали на столе. Чем выше уровень, тем чаще. Растёт от работы.', 'Picks dust specks off the desk part by himself. The higher the level, the faster. Grows from work.')}</p>` : `<p>${tr('Ученик будет сам убирать пылинки с деталей на столе и расти в мастера. Платить ему только один раз.', 'An apprentice picks dust specks off the desk and grows into a pro. One-time fee.')}</p>`}</div></div>
  <div class="row3">${a.on ? `<button class="btn ${S.set.app17 === false ? '' : 'pri'}" id="apT">${S.set.app17 === false ? tr('Работает: выкл', 'Working: off') : tr('Работает: вкл', 'Working: on')}</button>` : `<button class="btn pri" id="apH">${tr('Нанять', 'Hire')} · $${hire}</button>`}<button class="btn" id="apX">${tr('Закрыть', 'Close')}</button></div>`);
  document.getElementById('apX').onclick = closeModal;
  const h = document.getElementById('apH'); if (h) h.onclick = () => { if (S.money < hire) { toast(tr('Не хватает денег', 'Not enough money')); SFX.nope(); return; } S.money -= hire; a.on = 1; unlock16('app17'); SFX.cash(); save(); updTop(); openApp17(); };
  const t = document.getElementById('apT'); if (t) t.onclick = () => { S.set.app17 = S.set.app17 === false; save(); openApp17(); };
}
setInterval(() => { try { if (!S || !document.getElementById('top') || document.getElementById('bApp17')) return; const b = document.createElement('button'); b.className = 'tb'; b.id = 'bApp17'; b.title = 'Ученик / Apprentice'; b.setAttribute('aria-label', 'Ученик / Apprentice'); b.innerHTML = svgUI('tools', 22); b.onclick = openApp17; const m = document.getElementById('bShop'); m && m.parentNode.insertBefore(b, m); } catch (e) {} }, 800);
let apT17 = 0;
setInterval(() => { try { if (!S || UI.screen !== 'game' || UI.modal) return; const a = A17(); if (!a.on || S.set.app17 === false) return; if (++apT17 < Math.max(3, (12 - a.lvl * 1.5) / (1 + (typeof fx15 === 'function' ? fx15('app') : 0)))) return; apT17 = 0;
  const ph = PH(); if (!ph) return; const its = dust17(ph); if (!its.length) return; const it = its[0], d = it.dirt.find(x => x.hp > 0 && x.t !== 'grime'); d.hp = 0;
  a.xp++; a.n++; if (a.xp >= a.lvl * 6) { a.xp = 0; a.lvl++; toast(tr('Ученик вырос: уровень ' + a.lvl + '!', 'Apprentice level ' + a.lvl + '!')); SFX.cash(); } else toast(tr('Ученик убрал пылинку', 'The apprentice picked a speck')); save(); } catch (e) {} }, 5000);
// ---- customer requests ----
const MT17 = [{ id: 'clean', ru: 'заодно убери пылинки со всех деталей', en: 'please pick all dust specks off', ok: ph => !dust17(ph).length }];
{ const _te17 = ticketExtras; ticketExtras = function (c) { let h = _te17.apply(this, arguments); try { if (c.mt17 === undefined) c.mt17 = R() < .3 ? 0 : null; if (c.mt17 === 0) h += `<div class="chip offer">🙏 ${tr('Просьба', 'Request')}: ${tr(MT17[0].ru, MT17[0].en)} (+$15)</div>`; } catch (e) {} return h; }; }
{ const _oj17 = onJobReturn; onJobReturn = function (c, ph, res) { const r = _oj17.apply(this, arguments); try { if (c && c.mt17 === 0) { if (MT17[0].ok(ph)) { S.money += 15; addXP(8); S.stats.task17 = (S.stats.task17 || 0) + 1; toast(tr('Просьба выполнена: +$15', 'Request done: +$15')); if (S.stats.task17 >= 10) unlock16('task17'); updTop(); } else toast(tr('Подсказка: клиент просил убрать пылинки — в следующий раз!', 'Hint: the customer asked for a dust-free job — next time!')); } } catch (e) {} return r; }; }
