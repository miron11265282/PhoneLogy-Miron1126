// ===== SOCIAL v5: haggling, small talk, hidden faults, reviews, regulars =====
function custRec(id) { S.cust = S.cust || {}; return S.cust[id] = S.cust[id] || { v: 0, stars: 0 }; }
function isRegular(id) { return S.cust && S.cust[id] && S.cust[id].v >= 2; }
function repScore() { const r = (S.reviews || []).slice(0, 20); return r.length ? r.reduce((a, b) => a + b.s, 0) / r.length : 4; }

// called right after a customer steps in
function onCustomerArrive(j) {
  const ch = CHAR(j.ch); j.mood = 0;
  if (!ch.gen) return;
  // tricky customers hide water damage
  if (ch.trait === 'tricky' && j.faults.length && (j.faults.includes('corrosion') || R() < .5)) {
    const hid = j.faults.includes('corrosion') ? 'corrosion' : j.faults[j.faults.length - 1];
    if (j.faults.length > 1) { j.hidden = [hid]; delete j.says[hid]; }
  }
  // tech customers name the exact fault
  if (ch.trait === 'tech') for (const f of j.faults) j.says[f] = { ru: 'Диагноз: ' + FAULTS[f].sym.ru.toLowerCase() + '. Проверил сам.', en: 'Diagnosis: ' + FAULTS[f].sym.en.toLowerCase() + '. I checked myself.' };
  // hagglers open with a counter-offer
  if (ch.trait === 'haggler' && R() < .8 && !j.tut) { j.offer = Math.max(10, Math.round(j.price * (.65 + R() * .15) / 5) * 5); }
}
function sayOffer(j) { const ch = CHAR(j.ch); say(TL('haggle', ch).replace('{p}', money(j.offer)), ch, 'happy'); }
function acceptOffer() { const j = S.counter; j.price = j.offer; j.offer = null; j.mood++; say(tr('По рукам!', 'Deal!'), CHAR(j.ch), 'happy'); refreshPanel(); }
function firmPrice() {
  const j = S.counter, ch = CHAR(j.ch); j.offer = null;
  if (R() < .55) { j.mood--; say(tr('Эх, ладно, грабитель. Давай по-твоему.', 'Fine, you robber. Have it your way.'), ch, 'angry'); refreshPanel(); }
  else { say(tr('Нет уж. Пойду в другое место.', 'No way. I will go elsewhere.'), ch, 'angry'); setTimeout(() => { S.counter = null; save(); refreshPanel(); }, 1400); }
}
function haggleUp() {
  const j = S.counter, ch = CHAR(j.ch); if (j.hag) return; j.hag = 1; SFX.click();
  let p = .5 + (ch.rich ? .35 : 0) - (ch.trait === 'haggler' ? .35 : 0) - (ch.trait === 'grump' ? .15 : 0) - (ch.trait === 'student' ? .2 : 0) + (repScore() - 4) * .15 + (isRegular(ch.id) ? .1 : 0) + (S.skills && S.skills.talk || 0) * .08;
  if (R() < p) { j.price = Math.round(j.price * 1.2); say(tr('Ну… ладно, вы мастер, вам виднее.', 'Well… fine, you are the expert.'), ch, 'happy'); S.stats.haggles = (S.stats.haggles || 0) + 1; if (S.stats.haggles >= 10) unlock('haggle'); }
  else if (ch.trait === 'grump' && R() < .4) { say(tr('Совсем обнаглели! До свидания.', 'The nerve! Goodbye.'), ch, 'angry'); setTimeout(() => { S.counter = null; save(); refreshPanel(); }, 1400); return; }
  else { j.mood--; say(tr('Не-не, и так дорого.', 'No-no, it is pricey enough.'), ch, 'sad'); }
  refreshPanel();
}
function smallTalk() {
  const j = S.counter, ch = CHAR(j.ch); if (j.chat) return;
  const q = pick(CHAT); j.chat = { q, done: 0 };
  say(tr(q.q[0], q.q[1]), ch, 'happy'); refreshPanel();
}
function answerTalk(i) {
  const j = S.counter, ch = CHAR(j.ch), q = j.chat.q, a = q.a[i]; j.chat.done = 1;
  const likes = LIKES[ch.trait] || 'warm';
  let mood = 'happy', reply;
  if (a[2] === likes) { j.mood += 1; reply = a[2] === 'joke' ? tr('Ха-ха-ха! Вы мне нравитесь.', 'Ha-ha! I like you.') : a[2] === 'short' ? tr('Коротко и по делу. Уважаю.', 'Short and to the point. Respect.') : tr('Как приятно это слышать.', 'That is so nice to hear.'); }
  else if (a[2] === 'short') { j.mood -= 1; mood = 'sad'; reply = tr('Понятно…', 'I see…'); }
  else reply = tr('Хм, интересно.', 'Hmm, interesting.');
  say(reply, ch, mood); S.stats.chats = (S.stats.chats || 0) + 1; if (S.stats.chats >= 25) unlock('chatty'); refreshPanel();
}
function ticketExtras(c) {
  let h = '';
  if (c.offer) h += `<div class="chip offer">${tr('Предлагает', 'Offers')}: <b>${money(c.offer)}</b></div>`;
  if (c.chat && !c.chat.done) h += `<div class="talk">${c.chat.q.a.map((a, i) => `<button class="btn sm" data-ans="${i}">${esc(tr(a[0], a[1]))}</button>`).join('')}</div>`;
  if (c.mood) h += `<div class="chip">${c.mood > 0 ? '😊' : '😒'} ${tr('Настроение', 'Mood')} ${c.mood > 0 ? '+' + c.mood : c.mood}</div>`;
  return h;
}
function bindTicketExtras() { document.querySelectorAll('[data-ans]').forEach(b => b.onclick = () => answerTalk(+b.dataset.ans)); }
// at return: extra money for hidden faults that were fixed, reviews, regulars
function onJobReturn(c, ph, res) {
  const ch = CHAR(c.ch), af = activeFaults(ph);
  if (c.hidden) for (const f of c.hidden) if (!af.includes(f)) { const extra = Math.round(FAULTS[f].labor * tierMul(MODEL(c.model).tier)); res.extra = (res.extra || 0) + extra; res.notes.push(tr('Нашёл скрытую поломку: ', 'Found a hidden fault: ') + L(FAULTS[f].sym) + ' (+' + money(extra) + ')'); unlock('detective'); }
  const T0 = TRAITS[ch.trait] || {};
  if (res.tip) res.tip = Math.round(res.tip * (T0.tip || 1) * (1 + .15 * (c.mood || 0)) * (isRegular(ch.id) ? 1.15 : 1));
  const rec = custRec(ch.id); rec.v++; rec.stars += res.stars; if (rec.v === 3) unlock('regular');
  const m = MODEL(c.model), pool = REVIEWS[res.stars] || REVIEWS[3]; let txt = tr(...pick(pool)).replace('{m}', m.name);
  if (ch.trait === 'grump' && res.stars >= 4) txt = tr('Сойдёт. Работает.', 'It will do. Works.');
  if (ch.trait === 'funny' && res.stars === 5) txt = tr('Телефон воскрес, я в шоке. Можно мне так же?', 'My phone came back to life. Can you do me next?');
  S.reviews = S.reviews || []; S.reviews.unshift({ ch: ch.id, s: res.stars, t: txt, d: S.day, m: m.id }); S.reviews = S.reviews.slice(0, 80);
}
