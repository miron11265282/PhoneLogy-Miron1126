// ===== v7.4 STORY CAMPAIGN "Shadows of the district": choices, 3 endings, hacker line, police, stolen phones =====
ACH.push(['imei', 'Бдительный', 'Watchful', 'Сообщи в полицию о краденом телефоне', 'Report a stolen phone to the police'],
  ['raid', 'Пережил облаву', 'Survived a raid', 'Переживи полицейскую проверку', 'Survive a police inspection'],
  ['hack3', 'Хакер', 'Hacker', 'Пройди все три взлома на сложном уровне', 'Beat all three hacks on hard'],
  ['end_law', 'Честный мастер', 'Honest master', 'Концовка кампании: закон', 'Campaign ending: the law'],
  ['end_shadow', 'Король тени', 'King of shadows', 'Концовка кампании: тень', 'Campaign ending: the shadows'],
  ['end_own', 'Своя дорога', 'My own way', 'Концовка кампании: своя дорога', 'Campaign ending: your own way']);
const CAMP = () => S.camp || (S.camp = { ch: 0, law: 0, shadow: 0, heat: 0, flags: {}, log: [], ending: null, shown: 0, best: {}, runs: 0 });
// ---- story characters (fictional) ----
const CAMP_CH = {
  sok: { id: 'c_sok', ru: 'Капитан Соколова', en: 'Captain Sokolova', male: 0, look: { skin: '#e8b996', hair: 'bun', hc: '#2b2018', top: '#22324a', cloth: 'suit', tie: '#22324a', eye: 'round', eyeC: '#3b2a1e', nose: 'line', brow: 4, mouthW: 1, fw: 1, fh: 1 } },
  zero: { id: 'c_zero', ru: 'Ноль', en: 'Zero', male: 1, look: { skin: '#d9a77f', hair: 'messy', hc: '#121214', top: '#1b1b1f', glasses: 1, eye: 'round', eyeC: '#2a6fc0', nose: 'line', brow: 5, mouthW: .9, fw: .95, fh: 1 } },
  scar: { id: 'c_scar', ru: 'Шрам', en: 'Scar', male: 1, look: { skin: '#c68b62', hair: 'bald', hc: '#222', top: '#3a2f28', cloth: 'shirt', beard: '#2b2018', eye: 'round', eyeC: '#3b2a1e', nose: 'line', brow: 7, mouthW: 1.1, fw: 1.1, fh: 1 } },
};
for (const k in CAMP_CH) { const c = CAMP_CH[k]; CHARS.push(Object.assign({ pitch: c.male ? .75 : 1.1, rate: 1, vol: .9, voiceSeed: 700 + k.length * 13, fam: ['gl', 'cl'], trait: 'kind', gen: 1, story: 1, custom: 0, bio: { ru: '', en: '' } }, c)); }
// ---- chapters ----
// choice: t text, law/shadow/money/heat/karma deltas, res result text, game [kind, diff] (win → res, lose → lose), flag
const CHAPTERS = [
  { who: 'sok', day: 3, lvl: 2, title: ['Глава 1. Кражи', 'Chapter 1. Thefts'],
    text: ['Добрый день. Капитан Соколова, районный отдел. В районе крадут телефоны и несут в мастерские. Теперь у тебя в карточке клиента есть кнопка «Проверить IMEI». Если телефон в розыске — сообщи нам.', 'Good afternoon. Captain Sokolova, district police. Phones are being stolen around here and brought to repair shops. Your customer card now has a "Check IMEI" button. If a phone is wanted, tell us.'],
    ch: [{ t: ['Конечно, помогу полиции', 'Of course, I will help'], law: 1, res: ['Соколова кивает: «Рада, что в районе есть честные мастера».', 'Sokolova nods: "Glad this district has honest repairers."'] },
      { t: ['Я просто чиню телефоны', 'I just fix phones'], res: ['«Как знаешь. Но кнопку не игнорируй», — говорит Соколова.', '"Your call. But do not ignore that button," says Sokolova.'] }] },
  { who: 'scar', day: 5, lvl: 2, title: ['Глава 2. Партия без коробок', 'Chapter 2. A batch with no boxes'],
    text: ['Слышь, мастер. Есть партия телефонов. Коробок нет, чеков нет, вопросов тоже нет. Перепрошьёшь — плачу $150 сразу.', 'Listen, master. I have a batch of phones. No boxes, no receipts, no questions. Reflash them and I pay $150 right now.'],
    ch: [{ t: ['Беру, деньги не пахнут', 'Deal, money is money'], shadow: 1, money: 150, heat: 1, res: ['Шрам ухмыляется и оставляет пачку денег. Где-то рядом проехала патрульная машина…', 'Scar grins and leaves a stack of cash. A patrol car drives by outside…'] },
      { t: ['Нет, это краденое', 'No, these are stolen'], law: 1, res: ['«Пожалеешь», — бурчит Шрам и уходит.', '"You will regret it," Scar grumbles and leaves.'] },
      { t: ['Позвонить Соколовой', 'Call Sokolova'], law: 2, flag: 'snitch', res: ['Шрам успевает сбежать, но полиция забирает телефоны. Соколова благодарит. Шрам это запомнит.', 'Scar escapes, but the police seize the phones. Sokolova thanks you. Scar will remember this.'] }] },
  { who: 'zero', day: 7, lvl: 3, title: ['Глава 3. Ноль', 'Chapter 3. Zero'],
    text: ['Привет. Я Ноль. Видел, как ты снимаешь блокировки. Давай проверим, настоящий ли ты хакер: найди открытый порт на моём тестовом сервере.', 'Hi. I am Zero. I saw how you bypass locks. Let us see if you are a real hacker: find the open port on my test server.'],
    ch: [{ t: ['Давай проверим', 'Let us test it'], game: ['port', 1], shadow: 1, flag: 'zero', res: ['«Неплохо. Ты в деле», — пишет Ноль и пропадает.', '"Not bad. You are in," Zero writes and vanishes.'], lose: ['«Слабовато. Потренируйся», — пишет Ноль.', '"Weak. Practice more," Zero writes.'] },
      { t: ['Мне это не интересно', 'Not interested'], res: ['Ноль пожимает плечами: «Найду другого».', 'Zero shrugs: "I will find someone else."'] }] },
  { who: 'sok', day: 9, lvl: 3, title: ['Глава 4. Улика', 'Chapter 4. Evidence'],
    text: ['Нам нужен эксперт. В телефоне подозреваемого зашифрованная переписка. Расшифруешь — заплатим $100.', 'We need an expert. A suspect\'s phone has an encrypted chat. Decrypt it and we pay $100.'],
    ch: [{ t: ['Расшифрую', 'I will decrypt it'], game: ['decrypt', 2], law: 1, money: 100, res: ['В переписке адрес склада краденых телефонов. Соколова довольна.', 'The chat reveals the address of a stolen phone warehouse. Sokolova is pleased.'], lose: ['Шифр не поддался. Соколова вздыхает: «Попробуем сами».', 'The cipher held. Sokolova sighs: "We will try ourselves."'] },
      { t: ['Это не моё дело', 'Not my business'], shadow: 1, res: ['Соколова уходит молча.', 'Sokolova leaves without a word.'] }] },
  { who: 'zero', day: 11, lvl: 3, title: ['Глава 5. Шпионский чип', 'Chapter 5. The spy chip'],
    text: ['Смотри. Компания «Блинк» ставит в свои телефоны чип, который слушает владельцев. У меня есть доказательства, но их сервер под защитой. Поможешь пробить файрвол и выложить правду?', 'Look. The "Blink" company puts a chip in its phones that listens to owners. I have proof, but their server is protected. Will you help break the firewall and publish the truth?'],
    ch: [{ t: ['Взломаем вместе', 'Let us hack it together'], game: ['fire', 2], shadow: 1, karma: 2, res: ['Правда в новостях! Люди несут телефоны «Блинк» проверить чип. Ноль: «Мы команда».', 'The truth is on the news! People bring Blink phones to check for the chip. Zero: "We are a team."'], lose: ['Файрвол закрылся. Ноль: «Ничего, в другой раз».', 'The firewall locked us out. Zero: "Never mind, next time."'] },
      { t: ['Отдам доказательства полиции', 'Give the proof to the police'], law: 1, karma: 1, res: ['Соколова открывает дело против «Блинк». Ноль обижен: «Ты выбрал их».', 'Sokolova opens a case against Blink. Zero is hurt: "You chose them."'] },
      { t: ['Не лезу в это', 'Stay out of it'], res: ['Ноль: «Жаль. Думал, тебе не всё равно».', 'Zero: "Pity. I thought you cared."'] }] },
  { who: 'scar', day: 13, lvl: 3, title: ['Глава 6. Должок', 'Chapter 6. A debt'],
    text: ['Ну здравствуй. {snitch}Предлагаю так: или ты в доле — чинишь мои телефоны и получаешь $300, или плати $200, и я забуду дорогу сюда.', 'Well hello. {snitch}Here is the deal: either you are in, fix my phones and get $300, or pay $200 and I forget the way here.'],
    ch: [{ t: ['Войти в долю', 'Join in'], shadow: 2, money: 300, heat: 2, res: ['Шрам хлопает по плечу. Теперь ты часть его дела. Полиция всё ближе…', 'Scar slaps your shoulder. You are part of his business now. The police are getting closer…'] },
      { t: ['Заплатить $200', 'Pay $200'], money: -200, res: ['Шрам пересчитывает деньги и уходит.', 'Scar counts the money and leaves.'] },
      { t: ['Позвонить Соколовой', 'Call Sokolova'], law: 1, game: ['port', 2], res: ['Ты отследил телефон Шрама, полиция знает, где он прячется.', 'You traced Scar\'s phone; the police know where he hides.'], lose: ['Сигнал потерян. Шрам ушёл, но злится ещё сильнее.', 'Signal lost. Scar got away and is even angrier.'] }] },
  { who: 'sok', day: 15, lvl: 3, title: ['Глава 7. Облава', 'Chapter 7. The raid'], dyn: 1 },
  { who: 'zero', day: 17, lvl: 3, title: ['Глава 8. Финал', 'Chapter 8. The finale'], final: 1,
    text: ['Всё решается сегодня. Ты прошёл длинный путь. Посмотрим, кем ты стал для района.', 'It all comes down to today. You have come a long way. Let us see who you became for the district.'],
    ch: [{ t: ['Посмотреть, чем всё закончилось', 'See how it ends'] }] },
];
function chapter7() {
  const C = CAMP();
  if (C.shadow > C.law) return { text: ['Соколова стоит у двери с ордером: «Мы знаем про краденые телефоны. Сотрудничай, и обойдёмся штрафом».', 'Sokolova is at the door with a warrant: "We know about the stolen phones. Cooperate and you get away with a fine."'],
    ch: [{ t: ['Сознаться (штраф $300)', 'Confess ($300 fine)'], money: -300, law: 1, heat: -9, res: ['Ты платишь штраф. Соколова: «Начни с чистого листа».', 'You pay the fine. Sokolova: "Start with a clean slate."'] },
      { t: ['Ноль, сотри логи!', 'Zero, wipe the logs!'], game: ['fire', 3], shadow: 1, heat: -9, res: ['Ноль стёр все следы. Ордер пуст. Соколова уходит ни с чем.', 'Zero wiped every trace. The warrant finds nothing. Sokolova leaves empty-handed.'], lose: ['Не успели. Штраф $500.', 'Too slow. A $500 fine.'], loseMoney: -500 }] };
  return { text: ['Соколова: «Сегодня берём склад Шрама. Нам нужен человек, который заглушит его связь. Поможешь?»', 'Sokolova: "Today we raid Scar\'s warehouse. We need someone to jam his comms. Will you help?"'],
    ch: [{ t: ['Помогу', 'I will help'], game: ['port', 3], law: 2, money: 150, res: ['Связь заглушена, склад взят. Шрам за решёткой. Награда $150.', 'Comms jammed, warehouse taken. Scar is behind bars. Reward: $150.'], lose: ['Шрам успел позвонить и сбежал. Но склад взят.', 'Scar made a call and escaped. But the warehouse is taken.'] },
      { t: ['Предупредить Шрама', 'Warn Scar'], shadow: 2, res: ['Шрам исчезает за час до облавы и оставляет тебе «спасибо» в конверте ($200).', 'Scar vanishes an hour before the raid and leaves you a "thank you" envelope ($200).'], money: 200 },
      { t: ['Остаться в стороне', 'Stay out of it'], res: ['Облава прошла без тебя.', 'The raid went on without you.'] }] };
}
const ENDINGS = {
  law: { ic: '🏅', ach: 'end_law', t: ['Честный мастер', 'Honest master'], d: ['Район знает: в твоей мастерской не чинят краденое. Полиция приводит к тебе клиентов, а Соколова вручает грамоту. Бонус: +20% к оплате от полиции и соседей, карма +5.', 'The district knows: your shop does not fix stolen goods. The police send you customers and Sokolova hands you a certificate. Bonus: +20% pay, karma +5.'] },
  shadow: { ic: '🕶', ach: 'end_shadow', t: ['Король тени', 'King of shadows'], d: ['Ты знаешь все тайные ходы района. Ноль считает тебя лучшим хакером города, а детали с чёрного рынка достаются дешевле. Бонус: детали −15%, взломы платят вдвое.', 'You know every back alley of the district. Zero calls you the best hacker in town, and black market parts come cheap. Bonus: parts −15%, hacks pay double.'] },
  own: { ic: '🧭', ach: 'end_own', t: ['Своя дорога', 'My own way'], d: ['Ты не стал ни героем полиции, ни королём тени. Ты просто мастер, который чинит хорошо и живёт своим умом. Бонус: +$500 и +1 к навыку рук.', 'You became neither a police hero nor a king of shadows. Just a master who fixes well and lives by their own rules. Bonus: +$500 and +1 hand skill.'] },
};
function campReady() { const C = CAMP(), c = CHAPTERS[C.ch]; return c && !C.ending && S.day >= c.day && S.level >= c.lvl && C.shown !== S.day ? c : null; }
// ---- chapter modal ----
function openChapter() {
  const C = CAMP(), c = CHAPTERS[C.ch]; if (!c) return openStory();
  C.shown = S.day; save();
  const d = c.dyn ? chapter7() : c, who = CAMP_CH[c.who];
  let text = tr(...d.text).replace('{snitch}', C.flags.snitch ? tr('Ты сдал меня полиции. ', 'You ratted me out to the police. ') : '');
  modal(`<h2>📖 ${esc(tr(...c.title))}</h2><div class="stc"><canvas id="stCv" width="760" height="500"></canvas><div><b class="stw">${esc(L(who))}</b><p class="stt">${esc(text)}</p>
    <div class="stch">${d.ch.map((x, i) => `<button class="btn ${i ? '' : 'pri'}" data-sc="${i}">${x.game ? '💻 ' : ''}${esc(tr(...x.t))}</button>`).join('')}</div><div id="stG"></div></div></div>
    <div class="stm"><span>⚖️ ${tr('Закон', 'Law')} ${C.law}</span><span>🕶 ${tr('Тень', 'Shadow')} ${C.shadow}</span>${C.heat ? `<span>🚨 ${tr('Подозрение', 'Suspicion')} ${C.heat}</span>` : ''}</div>`, () => {
    portraitLoop($('#stCv'), who, 'talk');
    document.querySelectorAll('[data-sc]').forEach(b => b.onclick = () => {
      const x = d.ch[+b.dataset.sc]; document.querySelectorAll('[data-sc]').forEach(q => q.disabled = true);
      if (c.final) return finishCampaign();
      if (x.game) { $('#stG').innerHTML = ''; hackGame($('#stG'), x.game[0], x.game[1], win => applyChoice(c, x, win)); }
      else applyChoice(c, x, true);
    });
  });
  UI.onClose = null;
}
function portraitLoop(cv, ch, mood) { if (!cv) return; const g = cv.getContext('2d'), t0 = performance.now(), full = Object.assign({ cloth: ch.look.cloth || 'shirt' }, ch); const lp = () => { if (!document.body.contains(cv)) return; try { drawPortrait(g, full, mood === 'talk' ? 'happy' : mood, mood === 'talk' && performance.now() - t0 < 3500, performance.now() - t0); } catch (e) {} requestAnimationFrame(lp); }; lp(); }
function applyChoice(c, x, win) {
  const C = CAMP(), r = win ? x : { res: x.lose, money: x.loseMoney || 0 };
  if (win) { C.law += x.law || 0; C.shadow += x.shadow || 0; C.heat = Math.max(0, C.heat + (x.heat || 0)); if (x.karma) S.karma = (S.karma || 0) + x.karma; if (x.flag) C.flags[x.flag] = 1; }
  if (r.money) { S.money += r.money; updTop(); }
  C.log.push({ ch: C.ch, t: x.t, win }); C.ch++;
  $('#stG').insertAdjacentHTML('beforeend', `<div class="str">${esc(tr(...(r.res || ['…', '…'])))}${r.money ? ` <b class="${r.money > 0 ? 'good' : 'bad'}">${r.money > 0 ? '+' : '−'}${money(Math.abs(r.money))}</b>` : ''}</div><button class="btn pri" id="stOk">${tr('Дальше', 'Continue')}</button>`);
  win ? SFX.ding() : SFX.nope(); save();
  $('#stOk').onclick = closeModal;
}
function campEnding() { const C = CAMP(); return C.law >= C.shadow + 2 ? 'law' : C.shadow >= C.law + 2 ? 'shadow' : 'own'; }
function finishCampaign() {
  const C = CAMP(), k = campEnding(), E = ENDINGS[k]; C.ending = k; C.runs++; C.ch = CHAPTERS.length;
  if (k === 'law') S.karma = (S.karma || 0) + 5;
  if (k === 'own') { S.money += 500; S.skills = S.skills || {}; S.skills.hands = (S.skills.hands || 0) + 1; }
  unlock(E.ach); save(); updTop();
  modal(`<div class="stend"><div class="big">${E.ic}</div><h2>${esc(tr(...E.t))}</h2><p>${esc(tr(...E.d))}</p>
    <div class="stm"><span>⚖️ ${tr('Закон', 'Law')} ${C.law}</span><span>🕶 ${tr('Тень', 'Shadow')} ${C.shadow}</span></div>
    <h3>${tr('Твой путь', 'Your path')}</h3><ol class="stlog">${C.log.map(l => `<li>${esc(tr(...CHAPTERS[l.ch].title))}: ${esc(tr(...l.t))}${l.win ? '' : ' ✗'}</li>`).join('')}</ol>
    <p class="dim">${tr('Другие концовки можно получить, начав кампанию заново в журнале истории (клавиша K).', 'Get the other endings by restarting the campaign in the story journal (K key).')}</p>
    <button class="btn pri" id="stEnd">${tr('Конец', 'The end')}</button></div>`, () => { $('#stEnd').onclick = closeModal; SFX.ach(); });
}
// ---- story journal + hacking practice ----
function openStory(tab) {
  tab = tab || UI.stTab || 'camp'; UI.stTab = tab; const C = CAMP();
  const T = [['camp', '📖', tr('Кампания', 'Campaign')], ['hack', '💻', tr('Терминал', 'Terminal')], ['stolen', '📵', tr('Краденое', 'Stolen')]];
  let b = '';
  if (tab === 'camp') {
    const nx = CHAPTERS[C.ch];
    b = `<div class="stm"><span>⚖️ ${tr('Закон', 'Law')} ${C.law}</span><span>🕶 ${tr('Тень', 'Shadow')} ${C.shadow}</span><span>🚨 ${tr('Подозрение', 'Suspicion')} ${C.heat}</span></div>`
      + CHAPTERS.map((c, i) => { const l = C.log.find(q => q.ch === i); return `<div class="crow ${i === C.ch && !C.ending ? 'me' : ''}"><b>${i < C.ch ? '✓' : i === C.ch && !C.ending ? '▶' : '🔒'} ${esc(tr(...c.title))}</b><span>${l ? esc(tr(...l.t)) + (l.win ? '' : ' ✗') : i === C.ch && !C.ending ? (S.level < c.lvl ? tr('нужен уровень ', 'needs level ') + c.lvl : S.day < c.day ? tr('с дня ', 'from day ') + c.day : tr('готова!', 'ready!')) : ''}</span>${i === C.ch && !C.ending && S.day >= c.day && S.level >= c.lvl ? `<button class="btn sm pri" id="stGo">${tr('Играть', 'Play')}</button>` : ''}</div>`; }).join('')
      + (C.ending ? `<div class="crow me"><b>${ENDINGS[C.ending].ic} ${esc(tr(...ENDINGS[C.ending].t))}</b><span>${tr('Пройдено раз: ', 'Completed: ')}${C.runs}</span><button class="btn sm" id="stRe">${tr('Начать заново', 'Restart')}</button></div>` : '')
      + `<p class="dim">${tr('Концовки: ', 'Endings: ')}${Object.values(ENDINGS).map(e => S.ach[e.ach] ? e.ic + ' ' + tr(...e.t) : '🔒 ???').join(' · ')}</p>`;
    void nx;
  } else if (tab === 'hack') {
    b = `<p class="dim">${tr('Тренировка взлома. Три программы, три уровня сложности.', 'Hacking practice. Three programs, three difficulty levels.')}</p>`
      + HACKS.map(h => `<div class="crow"><b>${h.ic} ${esc(tr(...h.n))}</b><span>${esc(tr(...h.d))}</span>${[1, 2, 3].map(d => `<button class="btn sm ${C.best[h.k + d] ? 'pri' : ''}" data-hk="${h.k}" data-hd="${d}">${'★'.repeat(d)}</button>`).join('')}</div>`).join('') + '<div id="stG"></div>';
  } else {
    b = `<p class="dim">${tr('С первой главы в карточке клиента есть кнопка «Проверить IMEI». Краденый телефон можно сдать полиции (+$40, закон +1) или молча починить (+30% к оплате, но растёт подозрение и может прийти проверка).', 'From chapter 1 the customer card has a "Check IMEI" button. A stolen phone can be reported (+$40, law +1) or quietly fixed (+30% pay, but suspicion grows and an inspection may come).')}</p>
      <div class="stm"><span>📵 ${tr('Сдано', 'Reported')} ${C.flags.rep || 0}</span><span>🤫 ${tr('Починено молча', 'Fixed quietly')} ${C.flags.quiet || 0}</span><span>🚔 ${tr('Проверок', 'Inspections')} ${C.flags.raids || 0}</span></div>`;
  }
  modal(`<h2>📖 ${tr('История', 'Story')}</h2><div class="bnT">${T.map(t => `<button class="btn ${t[0] === tab ? 'pri' : ''}" data-stt="${t[0]}">${t[1]} ${t[2]}</button>`).join('')}</div><div class="bnB">${b}</div>`, () => {
    document.querySelectorAll('[data-stt]').forEach(x => x.onclick = () => openStory(x.dataset.stt));
    const g = $('#stGo'); if (g) g.onclick = () => { C.shown = 0; closeModal(); openChapter(); };
    const re = $('#stRe'); if (re) re.onclick = () => { Object.assign(C, { ch: 0, law: 0, shadow: 0, heat: 0, flags: Object.assign({}, { rep: C.flags.rep, quiet: C.flags.quiet, raids: C.flags.raids }), log: [], ending: null, shown: 0 }); save(); openStory('camp'); };
    document.querySelectorAll('[data-hk]').forEach(x => x.onclick = () => { const k = x.dataset.hk, d = +x.dataset.hd; hackGame($('#stG'), k, d, w => { if (w) { C.best[k + d] = 1; if (C.best.port3 && C.best.decrypt3 && C.best.fire3) unlock('hack3'); save(); } }); });
  });
}
// ---- hacking mini-games ----
const HACKS = [{ k: 'port', ic: '📡', n: ['Сканер портов', 'Port scanner'], d: ['Найди открытый порт по подсказкам расстояния', 'Find the open port using distance hints'] },
  { k: 'decrypt', ic: '🔐', n: ['Дешифратор', 'Decryptor'], d: ['Подбери сдвиг шифра, пока не появятся слова', 'Shift the cipher until words appear'] },
  { k: 'fire', ic: '🧱', n: ['Файрвол', 'Firewall'], d: ['Запомни и повтори последовательность узлов', 'Memorize and repeat the node sequence'] }];
function hackGame(el, kind, diff, done) {
  const end = (w, msg) => { el.querySelectorAll('button').forEach(b => b.disabled = true); el.insertAdjacentHTML('beforeend', `<div class="str ${w ? 'good' : 'bad'}">${w ? '✔ ' + tr('Доступ получен', 'Access granted') : '✖ ' + tr('Доступ запрещён', 'Access denied')}${msg ? ' · ' + msg : ''}</div>`); w ? SFX.ding() : SFX.nope(); setTimeout(() => done(w), 300); };
  if (kind === 'port') {
    const n = 4 + diff, tries = [6, 5, 5][diff - 1], tg = Math.floor(R() * n * n); let left = tries;
    el.innerHTML = `<div class="hkh">📡 ${tr('Сканер портов: число на клетке — расстояние до открытого порта (по клеткам). Попыток: ', 'Port scanner: the number shows the distance to the open port (in cells). Tries: ')}<b id="hkL">${left}</b></div><div class="hkg" style="grid-template-columns:repeat(${n},1fr)">${Array.from({ length: n * n }, (_, i) => `<button class="hkc" data-p="${i}">${(1000 + i * 7) % 9000}</button>`).join('')}</div>`;
    el._ans = tg;
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const i = +b.dataset.p, dd = Math.abs(i % n - tg % n) + Math.abs(Math.floor(i / n) - Math.floor(tg / n)); b.disabled = true;
      if (!dd) { b.classList.add('ok'); b.textContent = 'OPEN'; return end(true); }
      b.textContent = dd; b.classList.add(dd <= 2 ? 'hot' : 'cold'); tone(300 + 60 * (8 - dd), .05, 'square', .03); left--; $('#hkL').textContent = left; if (!left) end(false); });
  } else if (kind === 'decrypt') {
    const en = S.lang === 'en', A = en ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' : 'АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЫЭЮЯ';
    const W = en ? ['ACCESS', 'SERVER', 'CIPHER', 'PORT', 'KEY', 'DATA', 'ROUTER', 'FIRMWARE', 'SIGNAL', 'PHONE', 'WAREHOUSE', 'TONIGHT'] : ['ДОСТУП', 'СЕРВЕР', 'ШИФР', 'ПОРТ', 'КЛЮЧ', 'ДАННЫЕ', 'МАРШРУТ', 'ПРОШИВКА', 'СИГНАЛ', 'ТЕЛЕФОН', 'СКЛАД', 'СЕГОДНЯ'];
    const words = Array.from({ length: diff }, () => pick(W)).join(' '), sh = 1 + Math.floor(R() * (A.length - 1)); let cur = 0, tries = 2;
    const enc = (s, k) => s.split('').map(ch => { const i = A.indexOf(ch); return i < 0 ? ch : A[(i + k + A.length * 4) % A.length]; }).join('');
    el._ans = sh;
    const draw = () => { $('#hkT').textContent = enc(enc(words, sh), -cur); $('#hkS').textContent = cur; };
    el.innerHTML = `<div class="hkh">🔐 ${tr('Крути сдвиг, пока текст не станет словами. Ошибок можно: ', 'Turn the shift until the text becomes words. Mistakes allowed: ')}<b id="hkL">${tries}</b></div><div class="hkt" id="hkT"></div><div class="row3"><button class="btn" id="hkM">◀</button><b class="hks">${tr('сдвиг', 'shift')} <span id="hkS">0</span></b><button class="btn" id="hkP">▶</button><button class="btn pri" id="hkOk">${tr('Расшифровано!', 'Decrypted!')}</button></div>`;
    draw();
    $('#hkM').onclick = () => { cur = (cur + A.length - 1) % A.length; draw(); tone(500, .03, 'square', .02); };
    $('#hkP').onclick = () => { cur = (cur + 1) % A.length; draw(); tone(560, .03, 'square', .02); };
    $('#hkOk').onclick = () => { if (cur === sh) return end(true, words); tries--; $('#hkL').textContent = tries; SFX.nope(); if (tries <= 0) end(false); };
    el._set = v => { cur = v; draw(); };
  } else {
    const len = 3 + diff, nodes = 6, seq = Array.from({ length: len }, () => Math.floor(R() * nodes)); let pos = 0, lives = 2, busy = true;
    el._ans = seq;
    el.innerHTML = `<div class="hkh">🧱 ${tr('Запомни, какие узлы мигнут, и повтори. Жизней: ', 'Remember which nodes blink and repeat. Lives: ')}<b id="hkL">${lives}</b></div><div class="hkg fw" style="grid-template-columns:repeat(3,1fr)">${Array.from({ length: nodes }, (_, i) => `<button class="hkc n${i}" data-n="${i}">◆</button>`).join('')}</div><button class="btn sm" id="hkR">${tr('Показать ещё раз', 'Show again')}</button>`;
    const show = () => { busy = true; pos = 0; seq.forEach((s, i) => { setTimeout(() => { const b = el.querySelector(`[data-n="${s}"]`); if (!b) return; b.classList.add('lit'); tone(330 + s * 70, .15, 'sine', .05); setTimeout(() => b.classList.remove('lit'), 380); }, 500 + i * 560); }); setTimeout(() => busy = false, 500 + len * 560); };
    el._busy = () => busy;
    el.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { if (busy) return; const i = +b.dataset.n; b.classList.add('lit'); setTimeout(() => b.classList.remove('lit'), 150); tone(330 + i * 70, .1, 'sine', .05);
      if (i === seq[pos]) { pos++; if (pos >= len) end(true); } else { lives--; $('#hkL').textContent = lives; SFX.nope(); if (lives <= 0) end(false); else show(); } });
    $('#hkR').onclick = () => { if (!busy) show(); };
    show();
  }
}
// ---- stolen phones, IMEI, police ----
const _genJobS = genJob;
genJob = function (forceChar) {
  const j = _genJobS.apply(this, arguments), C = CAMP();
  if (!forceChar && C.ch >= 1 && !j.story && !j.warranty && !j.tut && !CHAR(j.ch).star && R() < .1) { j.stolen = 1; j.price = Math.round(j.price * 1.3); }
  if (C.ending === 'law' && !j.stolen) j.price = Math.round(j.price * 1.2);
  if (C.ending === 'shadow' && j.lock) j.price += 50;
  return j;
};
const _partPriceS = partPrice; partPrice = function () { const p = _partPriceS.apply(this, arguments); return S.camp && S.camp.ending === 'shadow' ? Math.round(p * .85) : p; };
const _tExtrasS = ticketExtras;
ticketExtras = function (c) {
  let h = _tExtrasS(c); if (!S.camp || S.camp.ch < 1 || c.story || c.tut) return h;
  if (!c.imei) h += `<div class="talk"><button class="btn sm" id="tImei">📵 ${tr('Проверить IMEI', 'Check IMEI')}</button></div>`;
  else if (c.stolen && !c.accepted) h += `<div class="chip bad">🚨 ${tr('Телефон в розыске!', 'This phone is wanted!')}</div><div class="talk"><button class="btn sm" id="tRep">🚔 ${tr('Сообщить в полицию', 'Report to police')}</button></div>`;
  else if (c.stolen) h += `<div class="chip bad">🚨 ${tr('Краденый', 'Stolen')}</div>`;
  else h += `<div class="chip">✓ ${tr('IMEI чистый', 'IMEI clean')}</div>`;
  return h;
};
const _bindTES = bindTicketExtras;
bindTicketExtras = function () {
  _bindTES.apply(this, arguments);
  const a = $('#tImei'); if (a) a.onclick = () => { const c = S.counter; if (!c) return; c.imei = 1; tone(900, .06, 'square', .04); if (c.stolen) { SFX.nope(); toast(tr('База полиции: телефон числится украденным!', 'Police database: this phone is reported stolen!')); } save(); refreshPanel(); };
  const r = $('#tRep'); if (r) r.onclick = () => { const c = S.counter, C = CAMP(); if (!c) return; C.law++; C.flags.rep = (C.flags.rep || 0) + 1; S.karma = (S.karma || 0) + 1; S.money += 40; updTop(); unlock('imei');
    say(tr('Эй! Это не моё… то есть… я пошёл!', 'Hey! It is not mine… I mean… I am leaving!'), CHAR(c.ch), 'sad'); toast(tr('Полиция благодарит: +$40, закон +1', 'The police thank you: +$40, law +1'));
    setTimeout(() => { S.counter = null; save(); refreshPanel(); }, 1300); };
};
const _onRetS = onJobReturn;
onJobReturn = function (c, ph, res) {
  _onRetS.apply(this, arguments); const C = CAMP();
  if (c.stolen) { C.heat++; C.flags.quiet = (C.flags.quiet || 0) + 1; C.shadow += C.flags.quiet % 3 === 0 ? 1 : 0; res.notes.push(tr('Телефон был краденым. Подозрение растёт 🚨', 'The phone was stolen. Suspicion grows 🚨')); }
};
const _newDayS = newDay;
newDay = function () {
  _newDayS.apply(this, arguments); const C = CAMP();
  if (C.heat > 0 && R() < .1 * C.heat) { const f = 80 * C.heat; S.money -= f; C.heat = 0; C.flags.raids = (C.flags.raids || 0) + 1; S.karma = (S.karma || 0) - 1; unlock('raid');
    C.note = tr(`🚔 Полицейская проверка нашла следы краденых телефонов. Штраф ${money(f)}.`, `🚔 A police inspection found traces of stolen phones. Fine: ${money(f)}.`); }
  else if (C.heat > 0) C.heat = Math.max(0, C.heat - (R() < .3 ? 1 : 0));
};
const _dayIntroS = dayIntro;
dayIntro = function () { _dayIntroS.apply(this, arguments); const C = CAMP(); if (C.note) { const t = C.note; C.note = null; setTimeout(() => toast(t), 6000); } };
// auto-open a ready chapter when the player is free
setInterval(() => { if (typeof S === 'undefined' || UI.screen !== 'game' || UI.modal || S.counter || !S.tut || !S.started) return; const b = document.getElementById('bStory'); const c = campReady(); if (b) b.classList.toggle('glow', !!c); if (c && S.phones.every(p => p.owner === 'me')) openChapter(); }, 2500);
addEventListener('keydown', e => { if (UI.screen !== 'game' || UI.modal || (e.target && e.target.tagName === 'INPUT')) return; if ('kKлЛ'.includes(e.key)) openStory(); });
setInterval(() => { const j = document.getElementById('bJournal'); if (j && !document.getElementById('bStory')) { j.insertAdjacentHTML('beforebegin', '<button class="tb" id="bStory" title="Story (K)" style="font-size:19px">📖</button>'); document.getElementById('bStory').onclick = () => campReady() ? openChapter() : openStory(); } }, 1000);
