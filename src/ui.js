// ===== UI: HTML panels, overlays, flow =====
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = v => '$' + Math.round(v).toLocaleString('en-US');

// ---------- layout ----------
function fit() {
  const st = $('#stage'); const w = innerWidth, h = innerHeight;
  SCALE = Math.min(w / SW, h / SH);
  st.style.transform = `translate(${(w - SW * SCALE) / 2}px,${(h - SH * SCALE) / 2}px) scale(${SCALE})`;
  DPR = Math.min(3, Math.max(1.5, (devicePixelRatio || 1) * SCALE));
  cv.width = Math.round(SW * DPR); cv.height = Math.round(SH * DPR);
}

// ---------- toasts / tips ----------
let toastT = 0;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
function showTip(p) {
  const tip = $('#tip'); const h = UI.hover; const ph = PH();
  let txt = '';
  if (h && ph && !UI.drag) {
    if (h.type === 'comp') { const c = compDef(ph, h.id); txt = L(KINDS[c.kind]); if (UI.tool === 'hand') { const b = removeBlockers(ph, h.id); txt += b.length ? ' — ' + b[0] : ' — ' + tr('можно снять', 'ready to remove'); } }
    else if (h.type === 'screw') { const c = compDef(ph, h.c); txt = tr('Винт ', 'Screw ') + L(BITS[c.bit]) + (bitOwned(c.bit) ? '' : tr(' (нет биты!)', ' (no bit!)')); }
    else if (h.type === 'conn') { const cn = T_(ph).conns.find(c => c.id === h.id); txt = tr('Разъём: ', 'Connector: ') + connLabel(ph, cn) + (ph.conns[h.id] ? tr(' — подключён', ' — connected') : tr(' — отключён', ' — disconnected')); }
    else if (h.type === 'tray') { const it = ph.items[h.uid]; txt = L(KINDS[it.kind]) + (it.isNew ? tr(' (новая)', ' (new)') : '') + tr(' · ПКМ — меню', ' · right-click — menu'); }
    else if (h.type === 'tab') txt = tr('Клеевой язычок — тяни вниз', 'Adhesive tab — pull down');
    else if (h.type === 'hinge') txt = tr('Дисплей (открыт). Щелчок — закрыть, тяни — снять', 'Display (open). Click to close, drag to remove');
    else if (h.type === 'cat') txt = tr('Кот Винтик. Погладь!', 'Vintik the cat. Pet him!');
    else if (h.type === 'edge') txt = tr('Нижний торец: разъём и сетки динамика', 'Bottom edge: port and speaker grills');
  }
  if (!txt) { tip.style.display = 'none'; return; }
  tip.textContent = txt; tip.style.display = 'block';
  tip.style.left = Math.min(p.x + 22, SW - 330) + 'px'; tip.style.top = (p.y + 26) + 'px';
}
function refreshHint() {
  const el = $('#hint'), ph = PH();
  let t = '';
  if (S.tut === 0 && tutStep() >= 0) { el.className = 'tut'; el.innerHTML = '<b>' + tr('Михалыч', 'Mikhalych') + ':</b> ' + esc(L(TUT[tutStep()].t)); return; }
  el.className = '';
  if (!S.set.hints) { el.innerHTML = '<span class="dim">' + tr('Подсказки выключены (H)', 'Hints off (H)') + '</span>'; return; }
  if (!ph) t = S.counter ? tr('Выслушай клиента и возьми заказ', 'Listen to the customer and take the job') : tr('Позови клиента из очереди справа', 'Call a customer from the queue on the right');
  else if (UI.heatInfo && UI.tool === 'heat' && UI.mouse.down) t = tr('Клей: ', 'Adhesive: ') + Math.round(UI.heatInfo.avg * 100) + '%';
  else {
    const iss = assemblyIssues(ph);
    const tt = TOOLS.find(x => x.id === UI.tool);
    t = L(tt) + ': ' + L(tt.tip);
    if (!iss.length && !ph.tested) t = tr('Телефон собран. Включи (T), чтобы проверить', 'Assembled. Power on (T) to test');
  }
  el.textContent = t;
}

// ---------- context menu ----------
function ctxMenu(cx, cy, ph, it, inTray) {
  const m = MODEL(ph.model), pr = partPrice(it.kind, m);
  const items = [[tr('Купить новую', 'Buy new') + ' — ' + money(pr), () => buyPart(ph, it.kind)], [tr('Купить копию', 'Buy a copy') + ' — ' + money(Math.round(pr * .45)), () => buyFake(ph, it.kind)]];
  if (inTray && !it.isNew) items.push([tr('Сдать в утиль (+$2)', 'Scrap it (+$2)'), () => { ph.tray = ph.tray.filter(u => u !== it.uid); delete ph.items[it.uid]; S.money += 2; updTop(); save(); }]);
  items.push([tr('Осмотреть', 'Inspect'), () => inspect(ph, it)]);
  const el = $('#ctx'); el.innerHTML = items.map((x, i) => `<button data-i="${i}">${esc(x[0])}</button>`).join('');
  el.style.display = 'block'; const r = $('#stage').getBoundingClientRect();
  el.style.left = ((cx - r.left) / SCALE) + 'px'; el.style.top = ((cy - r.top) / SCALE) + 'px';
  el.querySelectorAll('button').forEach(b => b.onclick = () => { el.style.display = 'none'; items[+b.dataset.i][1](); });
}
document.addEventListener('mousedown', e => { if (!e.target.closest('#ctx')) $('#ctx').style.display = 'none'; }, true);
function buyPart(ph, kind, mul) {
  const m = MODEL(ph.model), pr = Math.round(partPrice(kind, m) * (mul || 1) * (1 - .08 * ((S.skills && S.skills.biz) || 0)));
  if (S.money < pr) { toast(tr('Не хватает денег', 'Not enough money')); SFX.nope(); return; }
  if (ph.tray.length >= 14) { toast(tr('Лоток полон — сдай что-нибудь в утиль', 'Tray full — scrap something')); return; }
  const c = T_(ph).comps.find(x => x.kind === kind);
  const it = { uid: uid(), kind, comp: c.id, faults: [], dirt: [], isNew: true, paid: pr };
  ph.items[it.uid] = it; ph.tray.push(it.uid); S.money -= pr; updTop(); SFX.cash();
  toast(tr('Курьер привёз: ', 'Delivered: ') + L(KINDS[kind])); checkTut(); save();
}

// ---------- top bar ----------
function updTop() {
  $('#money').textContent = money(S.money);
  $('#lvl').textContent = tr('Ур. ', 'Lv ') + S.level;
  const a = XP_TABLE[S.level - 1] || 0, b = XP_TABLE[S.level] || a + 1;
  $('#xpb').style.width = clamp((S.xp - a) / (b - a) * 100, 0, 100) + '%';
  const st = S.stats.stars.slice(-20); const avg = st.length ? st.reduce((x, y) => x + y, 0) / st.length : 0;
  $('#rep').textContent = st.length ? '★ ' + avg.toFixed(1) : '★ —';
  $('#day').textContent = tr('День ', 'Day ') + S.day;
}

// ---------- side panel (customer) ----------
let pctx, talkUntil = 0, curMood = 'happy';
function panelChar() { return S.counter ? CHAR(S.counter.ch) : null; }
function refreshPanel() {
  const side = $('#side'); if (!side) return;
  const c = S.counter, ph = PH();
  const ch = panelChar(); if (!c) $('#bubble').classList.remove('on');
  $('#pname').innerHTML = ch ? `<b>${esc(L(ch))}${isRegular(ch.id) ? ` <em class="reg">★ ${tr('постоянный клиент', 'regular')}</em>` : ''}</b><span>${esc(L(ch.bio))}</span>` : `<b>${tr('Никого', 'Nobody here')}</b><span>${tr('Колокольчик над дверью молчит', 'The door bell is quiet')}</span>`;
  const tk = $('#ticket'), bt = $('#pbtns');
  let h = '', b = '';
  if (c && c.result) {
    const r = c.result;
    h = `<div class="res"><div class="stars">${'★'.repeat(r.stars)}<i>${'★'.repeat(5 - r.stars)}</i></div>
      <div class="row"><span>${tr('Оплата', 'Payment')}</span><b>${money(r.pay)}</b></div>
      ${r.tip ? `<div class="row"><span>${tr('Чаевые', 'Tip')}</span><b>${money(r.tip)}</b></div>` : ''}
      ${r.refund ? `<div class="row"><span>${tr('Возврат неисп. деталей', 'Unused parts refund')}</span><b>${money(r.refund)}</b></div>` : ''}
      ${r.scrap ? `<div class="row"><span>${tr('Утиль', 'Scrap')}</span><b>${money(r.scrap)}</b></div>` : ''}
      ${r.extra ? `<div class="row"><span>${tr('Доплата', 'Extra')}</span><b>${money(r.extra)}</b></div>` : ''}
      ${r.notes.map(n => `<div class="note">${esc(n)}</div>`).join('')}</div>`;
    b = `<button class="btn pri" id="bNext">${tr('Дальше', 'Next')}</button>`;
  } else if (c && !c.accepted) {
    const m = MODEL(c.model);
    h = `<div class="tk"><div class="tkh">${esc(m.name)}</div>${c.lock ? `<div class="chip lock">${svgUI('lock', 14)} ${tr('Забыт пароль', 'Forgotten passcode')}</div>` : ''}
      ${c.faults.filter(f => c.says[f]).map(f => `<div class="sym">«${esc(genderRu(L(c.says[f]), (CHAR(c.ch) || { male: 1 }).male))}»</div>`).join('')}
      ${ticketExtras(c)}
      ${c.req.color !== undefined ? `<div class="chip">${tr('Хочет плёнку', 'Wants wrap')}: <i class="sw" style="background:${WRAPS[c.req.color][0].startsWith('grad') ? 'linear-gradient(90deg,' + WRAPS[c.req.color][0].slice(5) + ')' : WRAPS[c.req.color][0]}"></i> ${esc(S.lang === 'en' ? WRAPS[c.req.color][2] : WRAPS[c.req.color][1])}</div>` : ''}
      ${c.req.clean ? `<div class="chip">${tr('Просит почистить', 'Asks for a clean')}</div>` : ''}
      <div class="row big"><span>${tr('Заплатит', 'Will pay')}</span><b>${money(c.price)}</b></div></div>`;
    if (c.offer) b = `<button class="btn pri" id="bOfferOk">${tr('Согласиться', 'Accept')} ${money(c.offer)}</button><button class="btn" id="bFirm">${tr('Цена твёрдая', 'Price is firm')} ${money(c.price)}</button>`;
    else b = `<button class="btn pri" id="btnAccept">${tr('Взять в работу', 'Take the job')}</button><div class="brow">${!c.hag && !c.tut ? `<button class="btn" id="bHaggle">💰 ${tr('Поднять цену', 'Ask more')}</button>` : ''}${!c.chat && !c.tut ? `<button class="btn" id="bChat">💬 ${tr('Поболтать', 'Chat')}</button>` : ''}<button class="btn" id="bDecline">✕ ${tr('Отказ', 'Decline')}</button></div>`;
  } else if (c && c.accepted) {
    const jp = S.phones.find(p => p.uid === c.phone);
    const m = MODEL(c.model);
    h = `<div class="tk"><div class="tkh">${esc(m.name)} <small>${tr('заказ', 'order')}</small></div>
      ${c.faults.filter(f => c.says[f]).map(f => `<div class="sym">«${esc(genderRu(L(c.says[f]), (CHAR(c.ch) || { male: 1 }).male))}»</div>`).join('')}
      ${ticketExtras(c)}
      ${c.lock ? `<div class="chip lock">${svgUI('lock', 14)} ${jp && !jp.locked ? tr('Разблокирован ✓', 'Unlocked ✓') : tr('Нужно разблокировать', 'Needs unlocking')}</div>` : ''}
      ${c.req.color !== undefined ? `<div class="chip">${tr('Плёнка', 'Wrap')}: <i class="sw" style="background:${WRAPS[c.req.color][0].startsWith('grad') ? 'linear-gradient(90deg,' + WRAPS[c.req.color][0].slice(5) + ')' : WRAPS[c.req.color][0]}"></i> ${esc(S.lang === 'en' ? WRAPS[c.req.color][2] : WRAPS[c.req.color][1])}</div>` : ''}
      ${c.req.clean ? `<div class="chip">${tr('Почистить корпус', 'Clean the body')} ${jp ? Math.round((1 - grimeLeft(jp, true)) * 100) + '%' : ''}</div>` : ''}
      <div class="row big"><span>${tr('Оплата', 'Payment')}</span><b>${money(c.price)}</b></div>
      ${UI.diag && ph && ph.uid === c.phone ? `<div class="diag"><div class="dh">${tr('Диагностика', 'Diagnostics')}</div>${UI.diag.map(d => `<div class="${d.ok ? 'ok' : 'bad'}">${d.ok ? '✓' : '✗'} ${esc(d.name)}${d.detail ? ' — ' + esc(d.detail) : ''}</div>`).join('')}</div>` : ''}
      </div>`;
    if (!ph || ph.uid !== c.phone) b += `<button class="btn" id="bToDesk">${tr('Положить его телефон на стол', 'Put their phone on the desk')}</button>`;
    if (c.lock && jp && jp.locked) b += `<button class="btn hack" id="bHack">${svgUI('lock', 16)} ${tr('Разблокировать', 'Unlock')}</button>`;
    if (S.owned.vinyl) b += `<button class="btn" id="bCustom">${svgUI('brushc', 16)} ${tr('Кастомизация', 'Customize')}</button>`;
    b += `<button class="btn pri" id="bReturn">${svgUI('check', 16)} ${tr('Отдать клиенту', 'Hand it back')}</button>`;
  } else {
    // queue
    h = `<div class="queue"><div class="tkh">${tr('Очередь', 'Queue')} · ${S.queue.length}</div>${S.queue.map((j, i) => { const cc = CHAR(j.ch); return `<button class="qi" data-i="${i}"><i style="background:${cc.look.top}"></i><b>${esc(L(cc))}</b><span>${esc(MODEL(j.model).name)}</span></button>`; }).join('') || `<div class="dim">${tr('Все клиенты обслужены', 'Everyone has been served')}</div>`}</div>`;
    if (S.queue.length) b = `<button class="btn pri" id="bCall">${svgUI('door', 16)} ${tr('Позвать следующего', 'Call next')}</button>`;
    else b = `<button class="btn pri" id="bEndDay">${svgUI('moon', 16)} ${tr('Закрыть смену', 'Close the shop')}</button>`;
    if (ph && ph.owner === 'me') b += `<button class="btn" id="bCustom">${svgUI('brushc', 16)} ${tr('Кастомизация', 'Customize')}</button>`;
  }
  tk.innerHTML = h; bt.innerHTML = b;
  const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
  on('btnAccept', acceptJob); on('bOfferOk', acceptOffer); on('bFirm', firmPrice); on('bHaggle', haggleUp); on('bChat', smallTalk); bindTicketExtras(); on('bDecline', declineJob); on('bReturn', returnJob); on('bNext', () => { S.counter = null; UI.diag = null; save(); refreshPanel(); });
  on('bCall', () => callCustomer(0)); on('bEndDay', endDay); on('bCustom', openCustomize); on('bHack', openHack);
  on('bToDesk', () => { S.active = c.phone; UI.diag = null; save(); refreshPanel(); });
  tk.querySelectorAll('.qi').forEach(q => q.onclick = () => callCustomer(+q.dataset.i));
  refreshHint(); updTop();
}
function say(text, ch, mood) {
  $('#bubble').textContent = text; $('#bubble').classList.add('on');
  curMood = mood || 'happy'; talkUntil = performance.now() + Math.min(6000, 600 + text.length * 55);
  speak(text, ch, () => { talkUntil = 0; });
}
function callCustomer(i) {
  const j = S.queue.splice(i, 1)[0]; if (!j) return;
  j.says = {}; for (const f of j.faults) j.says[f] = pick(FAULTS[f].say);
  S.counter = j; SFX.bell(); onCustomerArrive(j);
  const ch = CHAR(j.ch); const f0 = j.faults.find(f => j.says[f]);
  let line = ch.gen ? TL('greet', ch) : L(pick(LINES.greet[j.ch] || LINES.greet.lesha));
  if (j.lock) line += ' ' + L(pick(LINES.lock[j.ch] || LINES.lock._));
  if (f0) line += ' ' + L(j.says[f0]);
  if (j.offer) line += ' ' + TL('haggle', ch).replace('{p}', money(j.offer));
  if (j.req.color !== undefined) line += ' ' + L(pick(LINES.custom[j.ch] || LINES.custom._)).replace('{c}', S.lang === 'en' ? WRAPS[j.req.color][2] : WRAPS[j.req.color][1]);
  if (j.req.clean) line += ' ' + L(pick(LINES.clean._));
  if (j.tut) line = tr('Ну здравствуй, наследник! Мастерская теперь твоя. Вот мой старый «Кирпич» — садится за час. И протри его, будь добр. Я подскажу, что делать.', 'Well hello, heir! The shop is yours now. Here is my old "Brick" — the battery dies in an hour. Give it a wipe too. I will guide you.');
  say(line, ch, 'happy'); save(); refreshPanel();
}
function acceptJob() {
  const j = S.counter; if (!j) return;
  const ph = makePhone(j.model, j.faults, { owner: j.ch, job: j.id, locked: j.lock, grime: j.tut ? 3 : undefined, tut: j.tut });
  if (j.tut) ph.shell.front = [];
  S.phones.push(ph); S.active = ph.uid; j.accepted = true; j.phone = ph.uid; UI.diag = null;
  say(L({ ru: 'Договорились! Я подожду, не спеши.', en: 'Deal! I will wait, take your time.' }), CHAR(j.ch), 'happy');
  SFX.place(); checkTut(); save(); refreshPanel();
}
function declineJob() { say(tr('Эх… ну ладно, поищу другую мастерскую.', 'Oh… alright, I will look elsewhere.'), panelChar(), 'sad'); setTimeout(() => { S.counter = null; save(); refreshPanel(); }, 1200); }
function returnJob() {
  const c = S.counter, ph = S.phones.find(p => p.uid === c.phone); if (!ph) return;
  const iss = assemblyIssues(ph);
  if (iss.length) { toast(tr('Телефон не собран: ', 'Not assembled: ') + iss[0]); SFX.nope(); if (S.active !== ph.uid) S.active = ph.uid; return; }
  if (c.lock && ph.locked) { toast(tr('Сначала разблокируй телефон', 'Unlock the phone first')); return; }
  const af = activeFaults(ph), unfixed = c.faults.filter(f => af.includes(f));
  const share = c.faults.length ? (c.faults.length - unfixed.length) / c.faults.length : 1;
  let stars = 5 - unfixed.length * 2, notes = [];
  if (unfixed.length) notes.push(tr('Не исправлено: ', 'Not fixed: ') + unfixed.map(f => L(FAULTS[f].sym)).join(', '));
  const cleanPct = 1 - grimeLeft(ph);
  if (c.req.clean && cleanPct < .85) { stars--; notes.push(tr('Просили почистить', 'They asked for a clean')); }
  let colorOk = true;
  if (c.req.color !== undefined) { colorOk = ph.custom && ph.custom.wrap === WRAPS[c.req.color][0]; if (!colorOk) { stars--; notes.push(tr('Не тот цвет плёнки', 'Wrong wrap color')); } }
  stars = clamp(stars, 1, 5);
  let pay = Math.round(c.price * (c.lock ? 1 : share));
  if (c.req.color !== undefined && !colorOk) pay -= 30;
  let tip = 0;
  if (stars === 5) tip = Math.round(c.price * (.1 + (S.owned.polish ? .1 : 0) + (cleanPct >= .99 ? .05 : 0) + (innerDustLeft(ph) === 0 ? .03 : 0)));
  if (CHAR(c.ch).rich && stars >= 4) tip += 20;
  let refund = 0, scrap = 0;
  for (const u of ph.tray) { const it = ph.items[u]; if (it.isNew) refund += it.paid || 0; else scrap += 2; }
  if (af.length > unfixed.length) notes.push(tr('Остались и другие поломки — клиент не заметил', 'Other faults remained — the customer did not notice'));
  const res0 = { stars, pay, tip, refund, scrap, notes }; onJobReturn(c, ph, res0); tip = res0.tip; stars = res0.stars; const extra = res0.extra || 0;
  const total = pay + tip + refund + scrap + extra;
  S.money += total; S.earned += pay + tip + extra;
  S.stats.stars.push(stars); S.stats.dayStars.push(stars);
  if (!unfixed.length) { S.stats.fixed++; S.stats.fam[ph.fam] = 1; }
  addXP(Math.round(pay / 3 + stars * 6));
  if (S.stats.fixed >= 1) unlock('first'); if (S.stats.fixed >= 10) unlock('ten'); if (S.stats.fixed >= 50) unlock('fifty');
  if (stars === 5) unlock('five'); if (S.earned >= 1000) unlock('money1k'); if (S.earned >= 10000) unlock('money10k');
  if (Object.keys(S.stats.fam).length >= 3) unlock('allfam'); if (ph.model === 'a15' && !unfixed.length) unlock('ultra');
  if (c.faults.includes('bat_swollen') && !unfixed.includes('bat_swollen')) unlock('swollen');
  const hr = new Date().getHours(); if (hr < 5) unlock('night');
  S.today = S.today || { earned: 0, served: 0 }; S.today.earned += total; S.today.served++;
  S.phones = S.phones.filter(p => p.uid !== ph.uid); if (S.active === ph.uid) S.active = null;
  c.result = { stars, pay, tip, refund, scrap, notes, extra };
  const ch = CHAR(c.ch);
  say(ch.gen ? TL(stars >= 4 ? 'thanks' : 'sad', ch) : L(pick(stars >= 4 ? (LINES.thanks[c.ch] || LINES.thanks._) : LINES.sad._)), ch, stars >= 4 ? 'happy' : 'sad');
  if (c.tut) { S.tut = 1; toast(tr('Обучение пройдено! Дальше — сам. Подсказки: клавиша H', 'Tutorial complete! Hints toggle: H')); }
  SFX.cash(); fxText(1380, 600, '+' + money(total), '#bff0c8'); UI.diag = null;
  save(); refreshPanel(); submitScore();
}
function endDay() {
  const t = S.today || { earned: 0, served: 0 };
  const ds = S.stats.dayStars; const perfect = ds.length >= 2 && ds.every(s => s === 5);
  if (perfect) unlock('perfectday');
  modal(`<h2>${svgUI('moon', 26)} ${tr('Смена окончена', 'Shift over')} · ${tr('день', 'day')} ${S.day}</h2>
   <div class="sum"><div><b>${t.served}</b><span>${tr('клиентов', 'customers')}</span></div><div><b>${money(t.earned)}</b><span>${tr('заработано', 'earned')}</span></div><div><b>${ds.length ? (ds.reduce((a, b) => a + b, 0) / ds.length).toFixed(1) : '—'}★</b><span>${tr('средняя оценка', 'avg rating')}</span></div></div>
   ${perfect ? `<p class="good">${tr('Идеальный день! Все довольны.', 'A perfect day! Everyone is happy.')}</p>` : ''}
   <p class="dim">${tr('Винтик зевает. Свет гаснет. Завтра будет новый день.', 'Vintik yawns. The lights go out. Tomorrow is a new day.')}</p>
   <button class="btn pri" id="mNext">${tr('Новый день', 'New day')}</button>`);
  $('#mNext').onclick = () => { S.day++; S.today = { earned: 0, served: 0 }; newDay(); closeModal(); save(); refreshPanel(); setTimeout(() => { showLetter(); dayIntro(); }, 300); };
}
function showLetter() {
  const l = LETTERS.find(x => x.day === S.day && !S.lettersRead[x.day]); if (!l) return;
  S.lettersRead[l.day] = 1; save();
  const ch = CHAR(l.from);
  modal(`<div class="letter"><div class="lh">${svgUI('mail', 24)} ${tr('Письмо', 'Letter')} — ${esc(L(ch))}</div><p>${esc(L(l))}</p></div><button class="btn pri" id="mOk">${tr('Отложить письмо', 'Put the letter away')}</button>`);
  $('#mOk').onclick = closeModal; speak(L(l), ch);
}
function onLevelUp() {
  SFX.level();
  const unl = UPG.filter(u => u.lvl === S.level).map(u => L(u));
  const tiers = { 2: tr('aiFone (нужны биты Pentalobe и Tri-point)', 'aiFones (need Pentalobe & Tri-point bits)'), 3: tr('модели посложнее, заказы на разблокировку', 'harder models, unlock jobs'), 5: tr('флагманы', 'flagships'), 7: tr('топовые флагманы', 'top flagships') };
  setTimeout(() => modal(`<h2>${tr('Новый уровень мастерской', 'Workshop level up')}: ${S.level}</h2>${tiers[S.level] ? `<p>${tr('Теперь приходят', 'Now arriving')}: <b>${esc(tiers[S.level])}</b></p>` : ''}${unl.length ? `<p>${tr('В магазине', 'In the shop')}: ${unl.map(esc).join(', ')}</p>` : ''}<button class="btn pri" id="mOk">${tr('Ура!', 'Yay!')}</button>`, () => $('#mOk').onclick = closeModal), 900);
  if (S.level >= 5) unlock('lvl5'); if (S.level >= 8) unlock('lvl8');
}

// ---------- achievements ----------
function unlock(id) {
  if (S.ach[id]) return; S.ach[id] = Date.now(); save();
  const a = ACH.find(x => x[0] === id); if (!a) return;
  const el = $('#achpop'); el.innerHTML = `${svgUI('trophy', 26)}<div><b>${esc(S.lang === 'en' ? a[2] : a[1])}</b><span>${esc(S.lang === 'en' ? a[4] : a[3])}</span></div>`;
  el.classList.add('on'); SFX.ach(); setTimeout(() => el.classList.remove('on'), 3600);
}

// ---------- modal ----------
function modal(html, after) { UI.modal = 1; const m = $('#modal'); m.innerHTML = `<div class="mbox">${html}<button class="mx" id="mX" aria-label="close">${svgUI('x', 18)}</button></div>`; m.classList.add('on'); $('#mX').onclick = closeModal; if (after) after(); }
function closeModal() { UI.modal = 0; $('#modal').classList.remove('on'); $('#modal').innerHTML = ''; if (UI.onClose) { const f = UI.onClose; UI.onClose = null; f(); } refreshPanel(); }

// ---------- shop ----------
function openShop(tab = 'parts') {
  const ph = PH();
  const tabs = [['parts', tr('Детали', 'Parts')], ['tool', tr('Инструменты', 'Tools')], ['decor', tr('Уют', 'Decor')]];
  let body = '';
  if (tab === 'parts') {
    if (!ph) body = `<p class="dim">${tr('Положи телефон на стол — покажу детали для него.', 'Put a phone on the desk to see its parts.')}</p>`;
    else { const m = MODEL(ph.model); const kinds = [...new Set(T_(ph).comps.map(c => c.kind))]; body = `<p class="dim">${esc(m.name)} — ${tr('детали привезут прямо в лоток', 'parts are delivered straight to the tray')}</p><div class="grid">` + kinds.map(k => `<div class="card"><b>${esc(L(KINDS[k]))}</b><span class="price">${money(partPrice(k, m))}</span><button class="btn sm" data-buy="${k}">${tr('Купить', 'Buy')}</button></div>`).join('') + '</div>'; }
  } else {
    body = '<div class="grid">' + UPG.filter(u => u.cat === tab).map(u => {
      const own = S.owned[u.id], lock = u.lvl && S.level < u.lvl;
      const decorOn = (u.mat && S.decor.mat === u.mat) || (u.desk && S.decor.desk === u.desk) || (u.lamp && S.decor.lamp === u.lamp);
      return `<div class="card ${own ? 'own' : ''}"><b>${esc(L(u))}</b><span>${esc(L(u.d))}</span>${own ? (u.mat || u.desk || u.lamp ? `<button class="btn sm" data-use="${u.id}">${decorOn ? tr('Снять', 'Remove') : tr('Включить', 'Use')}</button>` : `<em>${tr('Есть', 'Owned')}</em>`) : lock ? `<em class="dim">${tr('Ур. ', 'Lv ')}${u.lvl}</em>` : `<span class="price">${money(u.price)}</span><button class="btn sm" data-up="${u.id}">${tr('Купить', 'Buy')}</button>`}</div>`;
    }).join('') + '</div>';
  }
  modal(`<h2>${svgUI('shop', 26)} ${tr('Магазин', 'Shop')} <small>${money(S.money)}</small></h2><div class="tabs">${tabs.map(t => `<button class="tab ${t[0] === tab ? 'on' : ''}" data-tab="${t[0]}">${t[1]}</button>`).join('')}</div>${body}`, () => {
    document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => openShop(b.dataset.tab));
    document.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => { buyPart(ph, b.dataset.buy); openShop('parts'); });
    document.querySelectorAll('[data-up]').forEach(b => b.onclick = () => { const u = UPGM(b.dataset.up); if (S.money < u.price) { toast(tr('Не хватает денег', 'Not enough money')); SFX.nope(); return; } S.money -= u.price; S.owned[u.id] = 1; SFX.cash(); if (u.mat) S.decor.mat = u.mat; if (u.desk) S.decor.desk = u.desk; if (u.lamp) S.decor.lamp = u.lamp; if (UPG.filter(x => x.cat === 'decor' && S.owned[x.id]).length >= 5) unlock('decor'); if (u.id === 'catbed') toast(tr('Винтик пришёл и сразу уснул', 'Vintik came and fell asleep at once')); save(); updTop(); openShop(tab); });
    document.querySelectorAll('[data-use]').forEach(b => b.onclick = () => { const u = UPGM(b.dataset.use); const k = u.mat ? 'mat' : u.desk ? 'desk' : 'lamp'; const v = u.mat || u.desk || u.lamp; S.decor[k] = S.decor[k] === v ? null : v; save(); openShop(tab); });
  });
}

// ---------- flea market & shelf ----------
function phoneThumb(modelId, custom) {
  const m = MODEL(modelId); const c = document.createElement('canvas'); c.width = 120; c.height = 220; const g = c.getContext('2d');
  const old = X; X = g; X.save(); const s = Math.min(100 / m.w, 200 / m.h); X.translate(60 - m.w * s / 2, 110 - m.h * s / 2); X.scale(s, s);
  X.fillStyle = m.frame; rr(0, 0, m.w, m.h, m.r); X.fill();
  const col = custom && custom.wrap ? wrapFill(0, 0, m.w, m.h, custom.wrap) : m.col; X.fillStyle = col; rr(3, 3, m.w - 6, m.h - 6, m.r - 3); X.fill();
  const gg = X.createLinearGradient(0, 0, m.w, m.h); gg.addColorStop(0, 'rgba(255,255,255,.25)'); gg.addColorStop(1, 'rgba(0,0,0,.2)'); X.fillStyle = gg; rr(3, 3, m.w - 6, m.h - 6, m.r - 3); X.fill();
  if (m.fam === 'cl') { if (m.cam === 'single') lens(m.w / 2, m.h * .1, 13); } else drawCams(m, 0, 0, m.w, m.h, typeof col === 'string' ? col : '#888');
  X.restore(); X = old; return c.toDataURL();
}
function openFlea() {
  modal(`<h2>${svgUI('flea', 26)} ${tr('Барахолка', 'Flea market')} <small>${money(S.money)}</small></h2><p class="dim">${tr('Сломанные телефоны «как есть». Почини и продай через витрину.', 'Broken phones "as is". Fix them and sell via the showcase.')}</p>
   <div class="grid three">${S.flea.map(o => { const m = MODEL(o.model); return `<div class="card ph"><img src="${phoneThumb(o.model)}" alt=""><b>${esc(m.name)}</b><span>${esc(L(FAULTS[o.faults[0]].sym))}${o.faults.length > 1 ? tr(' и что-то ещё', ' and something else') : ''}</span><span class="price">${money(o.price)}</span>${o.sold ? `<em>${tr('Куплено', 'Bought')}</em>` : `<button class="btn sm" data-f="${o.id}">${tr('Купить', 'Buy')}</button>`}</div>`; }).join('')}</div>`, () => {
    document.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
      const o = S.flea.find(x => x.id === b.dataset.f); if (S.money < o.price) { toast(tr('Не хватает денег', 'Not enough money')); return; }
      S.money -= o.price; o.sold = 1; const ph = makePhone(o.model, o.faults, { owner: 'me', grime: 5 }); S.phones.push(ph); unlock('flea'); SFX.cash();
      if (!S.counter || !S.counter.accepted) S.active = ph.uid; save(); updTop(); openFlea(); toast(tr('Телефон на полке «Мои телефоны»', 'Phone added to "My phones"'));
    });
  });
}
function openShelf() {
  const list = S.phones;
  modal(`<h2>${svgUI('shelf', 26)} ${tr('Мои телефоны', 'My phones')}</h2>${!S.owned.shelf ? `<p class="dim">${tr('Купи «Витрину» в магазине, чтобы продавать восстановленные телефоны.', 'Buy the "Showcase" in the shop to sell refurbished phones.')}</p>` : ''}
   <div class="grid three">${list.map(p => { const m = MODEL(p.model), own = p.owner === 'me'; const val = phoneValue(p); return `<div class="card ph ${p.uid === S.active ? 'own' : ''}"><img src="${phoneThumb(p.model, p.custom)}" alt=""><b>${esc(m.name)}</b><span>${own ? tr('Мой', 'Mine') : tr('Клиента: ', 'Customer: ') + esc(L(CHAR(p.owner)))}</span>
     ${p.uid === S.active ? `<em>${tr('На столе', 'On the desk')}</em>` : `<button class="btn sm" data-d="${p.uid}">${tr('На стол', 'To desk')}</button>`}
     ${own && S.owned.shelf ? `<button class="btn sm pri" data-s="${p.uid}">${tr('Продать', 'Sell')} ${money(val)}</button>` : ''}</div>`; }).join('') || `<p class="dim">${tr('Пусто. Загляни на барахолку.', 'Empty. Visit the flea market.')}</p>`}</div>`, () => {
    document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { S.active = b.dataset.d; UI.diag = null; save(); openShelf(); });
    document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
      const p = S.phones.find(x => x.uid === b.dataset.s); const iss = assemblyIssues(p);
      if (iss.length) { toast(tr('Сначала собери: ', 'Assemble first: ') + iss[0]); return; }
      const v = phoneValue(p); S.money += v; S.earned += v; S.stats.sold++; addXP(Math.round(v / 4)); unlock('resell');
      S.phones = S.phones.filter(x => x !== p); if (S.active === p.uid) S.active = null; SFX.cash(); save(); updTop(); openShelf();
    });
  });
}

// ---------- achievements & leaderboard & settings & help ----------
function openAch() {
  const n = Object.keys(S.ach).length;
  modal(`<h2>${svgUI('trophy', 26)} ${tr('Достижения', 'Achievements')} <small>${n}/${ACH.length}</small></h2><div class="grid ach">${ACH.map(a => { const got = S.ach[a[0]], hid = a[5] && !got; return `<div class="card ${got ? 'own' : 'locked'}"><b>${hid ? '???' : esc(S.lang === 'en' ? a[2] : a[1])}</b><span>${hid ? tr('Секрет', 'Secret') : esc(S.lang === 'en' ? a[4] : a[3])}</span></div>`; }).join('')}</div>`);
}
function openSettings() {
  modal(`<h2>${svgUI('gear', 26)} ${tr('Настройки', 'Settings')}</h2>
   <div class="set"><label>${tr('Язык', 'Language')}</label><div><button class="btn sm ${S.lang === 'ru' ? 'pri' : ''}" data-l="ru">Русский</button><button class="btn sm ${S.lang === 'en' ? 'pri' : ''}" data-l="en">English</button></div></div>
   <div class="set"><label>${tr('Музыка', 'Music')}</label><input type="range" min="0" max="1" step=".05" value="${S.set.music}" id="sMus"></div>
   <div class="set"><label>${tr('Звуки', 'Sounds')}</label><input type="range" min="0" max="1" step=".05" value="${S.set.sfx}" id="sSfx"></div>
   <div class="set"><label>${tr('Звуки дождя и улицы', 'Rain & street ambience')}</label><input type="range" min="0" max="1" step=".05" value="${S.set.amb ?? .5}" id="sAmb"></div>
   <div class="set"><label>${tr('Полный экран при запуске', 'Fullscreen on start')}</label><button class="btn sm ${S.set.fs !== false ? 'pri' : ''}" id="sFs">${S.set.fs !== false ? tr('Вкл', 'On') : tr('Выкл', 'Off')}</button></div>
   <div class="set"><label>${tr('Название мастерской', 'Workshop name')}</label><button class="btn sm" id="sName">${esc(S.name || '—')}</button></div>
   <div class="set"><label>${tr('Озвучка клиентов', 'Customer voices')}</label><button class="btn sm ${S.set.voice ? 'pri' : ''}" id="sVoice">${S.set.voice ? tr('Вкл', 'On') : tr('Выкл', 'Off')}</button></div>
   <div class="set"><label>${tr('Подсказки (H)', 'Hints (H)')}</label><button class="btn sm ${S.set.hints ? 'pri' : ''}" id="sHint">${S.set.hints ? tr('Вкл', 'On') : tr('Выкл', 'Off')}</button></div>
   <div class="set" id="instRow" style="display:none"><label>${tr('Приложение', 'App')}</label><button class="btn sm pri" id="sInst">${tr('Установить на компьютер', 'Install on computer')}</button></div>
   <div class="set"><label>${tr('Прогресс', 'Progress')}</label><button class="btn sm danger" id="sReset">${tr('Начать заново', 'Start over')}</button></div>`, () => {
    document.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { S.lang = b.dataset.l; save(); applyLang(); openSettings(); });
    $('#sMus').oninput = e => { S.set.music = +e.target.value; Radio.vol(); save(); };
    $('#sSfx').oninput = e => { S.set.sfx = +e.target.value; save(); SFX.click(); };
    $('#sVoice').onclick = () => { S.set.voice = !S.set.voice; if (!S.set.voice) speechSynthesis && speechSynthesis.cancel(); save(); openSettings(); };
    $('#sAmb').oninput = e => { S.set.amb = +e.target.value; Amb.on = '?'; save(); };
    $('#sFs').onclick = () => { S.set.fs = S.set.fs === false; save(); if (S.set.fs) goFull(); openSettings(); };
    $('#sName').onclick = () => askWorkshopName();
    $('#sHint').onclick = () => { S.set.hints = !S.set.hints; save(); openSettings(); };
    let armed = 0; $('#sReset').onclick = e => { if (!armed) { armed = 1; e.target.textContent = tr('Точно? Нажми ещё раз', 'Sure? Click again'); return; } localStorage.removeItem(SAVE_KEY); location.reload(); };
    desktopInstallRow();
  });
}
function openHelp() {
  modal(`<h2>${svgUI('help', 26)} ${tr('Как чинить', 'How to repair')}</h2><div class="help">
   <p><b>${tr('Инструменты', 'Tools')}:</b> ${TOOLS.map(t => `<kbd>${t.key}</kbd> ${esc(L(t))}`).join(' · ')}</p>
   <p><kbd>F</kbd> ${tr('перевернуть', 'flip')} · <kbd>T</kbd> ${tr('включить/тест', 'power/test')} · <kbd>H</kbd> ${tr('подсказки', 'hints')} · ${tr('ПКМ по детали — купить новую', 'Right-click a part — buy new')}</p>
   <h3>${tr('Стеклянная задняя крышка (Android)', 'Glass back (Android)')}</h3><p>${tr('Фен по всей крышке → присоска, потянуть → медиатор по всем краям → снять рукой. Внутри: винты пластины и динамика, затем ПЕРВЫМ отключить аккумулятор, потом остальные шлейфы.', 'Heat the whole back → suction cup, pull → pick along every edge → lift by hand. Inside: plate & speaker screws, then disconnect the BATTERY FIRST, then the other cables.')}</p>
   <h3>aiFone</h3><p>${tr('Два винта Pentalobe на нижнем торце → фен, присоска, медиатор → экран открывается книжкой вправо → винты Tri-point на защите разъёмов → отключить батарею → отключить экран.', 'Two Pentalobe screws on the bottom edge → heat, suction, pick → the display opens like a book → Tri-point bracket screws → disconnect the battery → disconnect the display.')}</p>
   <h3>${tr('Кнопочные', 'Classic phones')}</h3><p>${tr('Медиатором подцепить крышку → вынуть аккумулятор → 6 винтов Torx → корпус → плата → экран.', 'Pick the cover off → take the battery out → 6 Torx screws → housing → board → display.')}</p>
   <h3>${tr('Диагностика', 'Diagnosis')}</h3><p>${tr('Мультиметр меряет детали, лупа показывает видимые повреждения, тест (T) — что не работает. «Не заряжается» бывает от грязи в разъёме (почисти кистью на торце), от сломанного разъёма и от порванного шлейфа.', 'The multimeter measures parts, the loupe shows visible damage, the test (T) shows what does not work. "Not charging" can be lint in the port (brush it on the bottom edge), a broken port or a torn flex.')}</p>
   <h3>${tr('Сборка', 'Reassembly')}</h3><p>${tr('В обратном порядке. Перед установкой стекла — клей (0). Шлейфы — щелчком. Винты сами берутся с магнитного коврика.', 'In reverse. Before refitting glass apply adhesive (0). Click cables back in. Screws come from the magnetic mat.')}</p></div>`);
}

// ---------- customization ----------
function openCustomize() {
  const ph = PH(); if (!ph) { toast(tr('Положи телефон на стол', 'Put a phone on the desk')); return; }
  if (!S.owned.vinyl) { toast(tr('Нужен плоттер плёнки (магазин, ур. 2)', 'You need the vinyl cutter (shop, Lv 2)')); return; }
  const m = MODEL(ph.model);
  const draft = JSON.parse(JSON.stringify(ph.custom || { wrap: null, finish: 'gloss', stickers: [] }));
  modal(`<h2>${svgUI('brushc', 26)} ${tr('Кастомизация', 'Customization')} — ${esc(m.name)}</h2>
   <div class="cust"><canvas id="cPrev" width="440" height="760"></canvas><div class="cctl">
    <h3>${tr('Плёнка', 'Wrap')} <small>$15</small></h3><div class="sws">${WRAPS.map((w, i) => `<button class="sw2" data-w="${i}" title="${esc(S.lang === 'en' ? w[2] : w[1])}" style="background:${w[0].startsWith('grad') ? 'linear-gradient(135deg,' + w[0].slice(5) + ')' : w[0]}"></button>`).join('')}<button class="sw2 none" data-w="-1" title="${tr('Без плёнки', 'No wrap')}">×</button></div>
    <h3>${tr('Фактура', 'Finish')}</h3><div class="row2">${FINISHES.map(f => `<button class="btn sm" data-fi="${f[0]}">${S.lang === 'en' ? f[2] : f[1]}</button>`).join('')}</div>
    <h3>${tr('Наклейки', 'Stickers')} <small>$3</small></h3><div class="stk">${STICKERS.map(s => `<button class="stb" data-s="${s}"><canvas width="44" height="44" data-st="${s}"></canvas></button>`).join('')}</div>
    <p class="dim">${tr('Тащи наклейку мышью, колесо — повернуть, Shift+колесо — размер, ПКМ — убрать', 'Drag stickers, wheel to rotate, Shift+wheel to resize, right-click to remove')}</p>
    <div class="row2"><button class="btn" id="cClear">${tr('Сбросить', 'Reset')}</button><button class="btn pri" id="cOk">${tr('Применить', 'Apply')} <span id="cCost"></span></button></div></div></div>`, () => {
    document.querySelectorAll('canvas[data-st]').forEach(c => { const o = X; X = c.getContext('2d'); drawSticker(c.dataset.st, 22, 22, .95, 0); X = o; });
    const cv2 = $('#cPrev'), g = cv2.getContext('2d');
    const box = { x: 220 - m.w * .62, y: 380 - m.h * .62, w: m.w * 1.24, h: m.h * 1.24 };
    let sel = -1, dragS = null;
    const cost = () => { const old = ph.custom || { wrap: null, stickers: [] }; let c = 0; if (draft.wrap && draft.wrap !== old.wrap) c += 15; c += Math.max(0, draft.stickers.length - (old.stickers || []).length) * 3; return c; };
    const render = () => {
      const o = X; X = g; g.clearRect(0, 0, 440, 760);
      X.save(); X.translate(box.x, box.y); X.scale(1.24, 1.24);
      const tmp = Object.assign({}, ph, { custom: draft });
      X.fillStyle = m.frame; rr(0, 0, m.w, m.h, m.r); X.fill();
      const P0 = { x: 0, y: 0, w: m.w, h: m.h, r: m.r };
      if (ph.fam === 'bk') DR.backglass(tmp, null, { faults: [] }, P0, m); else if (ph.fam === 'cl') DR.cover(tmp, null, { faults: [] }, P0, m); else { const pr = phoneRect; X.save(); drawFrBackAt(tmp, P0, m); X.restore(); }
      X.restore(); X = o; $('#cCost').textContent = cost() ? money(cost()) : '';
    };
    render();
    document.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const i = +b.dataset.w; draft.wrap = i < 0 ? null : WRAPS[i][0]; render(); SFX.click(); });
    document.querySelectorAll('[data-fi]').forEach(b => b.onclick = () => { draft.finish = b.dataset.fi; render(); });
    document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { draft.stickers.push({ s: b.dataset.s, x: .5 + (R() - .5) * .3, y: .55 + (R() - .5) * .3, rot: (R() - .5) * .6, sc: 1.2 }); sel = draft.stickers.length - 1; render(); SFX.pop(); });
    const loc = e => { const r = cv2.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width * 440 - box.x) / box.w, y: ((e.clientY - r.top) / r.height * 760 - box.y) / box.h }; };
    const find = p => { for (let i = draft.stickers.length - 1; i >= 0; i--) { const s = draft.stickers[i]; if (Math.hypot((p.x - s.x) * m.w, (p.y - s.y) * m.h) < 16 * s.sc) return i; } return -1; };
    cv2.onmousedown = e => { const p = loc(e); const i = find(p); if (e.button === 2) { if (i >= 0) { draft.stickers.splice(i, 1); render(); } return; } if (i >= 0) { sel = i; dragS = i; } };
    cv2.oncontextmenu = e => e.preventDefault();
    cv2.onmousemove = e => { if (dragS === null) return; const p = loc(e); draft.stickers[dragS].x = clamp(p.x, .05, .95); draft.stickers[dragS].y = clamp(p.y, .03, .97); render(); };
    cv2.onmouseup = () => dragS = null;
    cv2.onwheel = e => { e.preventDefault(); const i = find(loc(e)); if (i < 0) return; const s = draft.stickers[i]; if (e.shiftKey) s.sc = clamp(s.sc - Math.sign(e.deltaY) * .1, .6, 2.6); else s.rot += Math.sign(e.deltaY) * .15; render(); };
    $('#cClear').onclick = () => { draft.wrap = null; draft.stickers = []; draft.finish = 'gloss'; render(); };
    $('#cOk').onclick = () => { const c = cost(); if (S.money < c) { toast(tr('Не хватает денег', 'Not enough money')); return; } S.money -= c; ph.custom = draft; S.stats.customs++; unlock('custom'); if (draft.wrap === WRAPS[15][0]) unlock('rainbow'); SFX.cash(); save(); updTop(); closeModal(); fxSpark(PHC.x, PHC.y, '#ffd84d', 20); };
  });
}
function drawFrBackAt(ph, P, m) {
  const col = ph.custom && ph.custom.wrap ? wrapFill(P.x, P.y, P.w, P.h, ph.custom.wrap) : m.col;
  X.save(); rr(P.x + 3, P.y + 3, P.w - 6, P.h - 6, m.r - 3); X.clip(); X.fillStyle = col; X.fillRect(P.x, P.y, P.w, P.h);
  if (ph.custom) drawFinish(P.x, P.y, P.w, P.h, ph.custom.finish, ph.seed);
  const g = X.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); g.addColorStop(0, 'rgba(255,255,255,.25)'); g.addColorStop(1, 'rgba(0,0,0,.2)'); X.fillStyle = g; X.fillRect(P.x, P.y, P.w, P.h);
  drawCams(m, P.x, P.y, P.w, P.h, typeof col === 'string' ? col : '#888');
  if (ph.custom) for (const s of ph.custom.stickers) drawSticker(s.s, P.x + s.x * P.w, P.y + s.y * P.h, s.sc, s.rot);
  X.restore();
}

// ---------- tutorial ----------
const TUT = [
 { t: { ru: 'Нажми «Взять в работу» справа.', en: 'Press "Take the job" on the right.' }, done: ph => ph && ph.job },
 { t: { ru: 'У кнопочных крышка на защёлке. Возьми медиатор — клавиша 5 или кнопка слева.', en: 'Classic phones have a snap-on cover. Take the pick — key 5 or the button on the left.' }, done: ph => UI.tool === 'pick' || ph.slots.cover.free || !installed(ph, 'cover') },
 { t: { ru: 'Щёлкни медиатором по крышке телефона, чтобы подцепить защёлку.', en: 'Click the phone cover with the pick to unclip it.' }, done: ph => ph.slots.cover.free || !installed(ph, 'cover'), at: ph => { const r = compRect(ph, compDef(ph, 'cover')); return { x: r.x + r.w / 2, y: r.y + r.h - 20 }; } },
 { t: { ru: 'Возьми руку (1) и перетащи крышку в лоток справа.', en: 'Take the hand (1) and drag the cover into the tray on the right.' }, done: ph => !installed(ph, 'cover'), at: () => ({ x: TRAY.x + 50, y: TRAY.y + 80 }) },
 { t: { ru: 'Мультиметр (8): щёлкни по аккумулятору — проверим его.', en: 'Multimeter (8): click the battery to test it.' }, done: ph => (itemOf(ph, 'battery') || {}).known || !installed(ph, 'battery') },
 { t: { ru: 'Здоровье ниже 80% — менять! Рукой (1) вытащи аккумулятор в лоток.', en: 'Health under 80% — replace it! Drag the battery to the tray by hand (1).' }, done: ph => !installed(ph, 'battery') },
 { t: { ru: 'Щёлкни ПРАВОЙ кнопкой по старому аккумулятору в лотке и выбери «Купить новую».', en: 'RIGHT-click the old battery in the tray and choose "Buy new".' }, done: ph => Object.values(ph.items).some(i => i.kind === 'battery' && i.isNew) },
 { t: { ru: 'Перетащи новый аккумулятор (с зелёной меткой) на его место в телефоне.', en: 'Drag the new battery (green tag) into its place in the phone.' }, done: ph => installed(ph, 'battery') && itemOf(ph, 'battery').isNew },
 { t: { ru: 'Верни крышку на телефон и щёлкни по ней рукой, чтобы защёлкнуть.', en: 'Put the cover back on and click it with the hand to snap it.' }, done: ph => installed(ph, 'cover') && !ph.slots.cover.free },
 { t: { ru: 'Я просил протереть. Кисть (6): зажми и три пятна грязи.', en: 'I asked for a wipe. Brush (6): hold and scrub the dirty spots.' }, done: ph => grimeLeft(ph) < .05 },
 { t: { ru: 'Нажми «Включить» (T) — проверим, что всё работает.', en: 'Press "Power" (T) to check that everything works.' }, done: ph => ph.tested },
 { t: { ru: 'Готово! Нажми «Отдать клиенту» справа. Дальше я буду писать письма.', en: 'Done! Press "Hand it back" on the right. I will write you letters from now on.' }, done: () => S.tut === 1 },
];
function tutStep() {
  if (S.tut) return -1; const ph = PH();
  if (!S.counter || !S.counter.tut) return -1;
  S.tutI = S.tutI || 0;
  while (S.tutI < TUT.length && (S.tutI === 0 || ph) && TUT[S.tutI].done(ph)) S.tutI++;
  return S.tutI < TUT.length ? S.tutI : -1;
}
let lastTut = -1;
function checkTut() { const s = tutStep(); if (s !== lastTut) { lastTut = s; if (s >= 0 && S.set.voice && s > 0) speak(L(TUT[s].t), CHAR('mih')); } refreshHint(); refreshPanel0(); }
function refreshPanel0() { clearTimeout(refreshPanel0.t); refreshPanel0.t = setTimeout(refreshPanel, 150); }
function drawTutArrow() {
  const s = tutStep(); if (s < 0 || !TUT[s].at || UI.modal) return; const ph = PH(); if (!ph) return;
  let p = TUT[s].at(ph); if (p.x < TRAY.x) p = fromPh(p); const b = Math.sin(tNow / 200) * 8;
  X.save(); X.translate(p.x, p.y - 40 + b); X.fillStyle = '#ffd84d'; X.strokeStyle = '#7a4a10'; X.lineWidth = 3;
  X.beginPath(); X.moveTo(0, 30); X.lineTo(-18, 6); X.lineTo(-7, 6); X.lineTo(-7, -18); X.lineTo(7, -18); X.lineTo(7, 6); X.lineTo(18, 6); X.closePath(); X.fill(); X.stroke(); X.restore();
}

// ---------- language ----------
function applyLang() {
  document.documentElement.lang = S.lang;
  document.querySelectorAll('.tool').forEach(b => { const t = TOOLS.find(x => x.id === b.dataset.t); b.querySelector('span').textContent = L(t); b.title = L(t) + ' — ' + L(t.tip); });
  document.querySelectorAll('[data-i18n]').forEach(e => { const [ru, en] = e.dataset.i18n.split('|'); e.textContent = tr(ru, en); });
  refreshPanel();
}
