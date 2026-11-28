// ===== PEOPLE v6.1: star parodies (fictional), story customers, warranty complaints =====
TRAITS.star = { ru: 'Звезда. Платит щедро, но капризничает.', en: 'A celebrity. Pays well, but is fussy.', tip: 2.2, pay: 1.6, loud: 1, custom: .6 };
LIKES.star = 'joke';
TLINES.greet.star = [['Тише, тише, без автографов! Мне срочно нужен лучший мастер города.', 'Easy, no autographs! I urgently need the best repairman in town.'], ['Мои подписчики ждут! Телефон должен работать через час.', 'My followers are waiting! The phone must work within the hour.'], ['Я тут инкогнито. Ну, почти. Почините, а я вас упомяну в сторис.', 'I am incognito here. Well, almost. Fix it and I will mention you in my stories.']];
TLINES.thanks.star = [['Великолепно! Расскажу о вас миллиону подписчиков!', 'Magnificent! I will tell a million followers about you!'], ['Это шедевр. Держите на чай, и ни в чём себе не отказывайте.', 'A masterpiece. Here is a tip, treat yourself.']];
TLINES.sad.star = [['Мой менеджер будет в ярости. И подписчики тоже.', 'My manager will be furious. And so will my followers.']];
TLINES.haggle.star = [['Я звезда, мне положена скидка. {p}, и я вас прорекламирую.', 'I am a star, I deserve a discount. {p} and I will promote you.']];
const STAR_DEFS = [
  ['Филя Блеск', 'Filya Sparkle', 1, 'Эстрадный король в блёстках. Поёт даже в очереди.', 'A pop king in sequins. Sings even in line.', { hair: 'wild', hc: '#1d1d20', glasses: 1, top: '#7b2cbf', cloth: 'jacket' }, ['fr', 'bk'], .8, 1],
  ['МС Батарейка', 'MC Battery', 1, 'Рэпер. Читает про зарядку и провода.', 'A rapper. Raps about chargers and cables.', { hair: 'dread', hc: '#2b2018', cap: '#c0392b', top: '#111', cloth: 'hoodie' }, ['bk', 'fr'], .75, 1.15],
  ['Лана Глосс', 'Lana Gloss', 0, 'Бьюти-блогерша. Снимает распаковку ремонта.', 'A beauty blogger. Films your repair as an unboxing.', { hair: 'long', hc: '#e9d39a', top: '#ef476f', lip: '#d65a8c', cloth: 'dress' }, ['fr'], 1.3, 1.1],
  ['Стример Дрон', 'Streamer Dron', 1, 'Стримит круглые сутки. Без телефона — конец карьеры.', 'Streams around the clock. No phone means career over.', { hair: 'messy', hc: '#5aa0d6', top: '#2a2a2e', phones: 1, cloth: 'hoodie' }, ['cn', 'lp', 'bk'], .9, 1.2],
  ['Мила Звезда', 'Mila Star', 0, 'Поп-певица. Хочет только розовую плёнку.', 'A pop singer. Wants only a pink wrap.', { hair: 'pony', hc: '#d65a8c', top: '#f2cc8f', lip: '#c0392b', cloth: 'jacket' }, ['fr', 'bk'], 1.35, 1],
  ['Шеф Гордей', 'Chef Gordey', 1, 'Телеповар. Уронил телефон в борщ.', 'A TV chef. Dropped his phone in the soup.', { hair: 'short', hc: '#d8b25a', top: '#f4f4f4', cloth: 'shirt' }, ['bk', 'fr'], .85, 1.1],
  ['Ваня Шоумэн', 'Vanya Showman', 1, 'Ведущий шоу. Шутит без остановки.', 'A TV host. Jokes non-stop.', { hair: 'slick', hc: '#4a3020', top: '#264653', tie: '#e9c46a', cloth: 'suit' }, ['fr', 'lp'], .95, 1.15],
  ['Паша Нагибатор', 'Pasha Pwnz', 1, 'Киберспортсмен. Сломал приставку от ярости.', 'An esports pro. Broke his console in a rage.', { hair: 'short', hc: '#1d1d20', top: '#e4002b', phones: 1, cloth: 'tee' }, ['cn'], .9, 1.25],
  ['Тётя Сплетня', 'Auntie Gossip', 0, 'Ведёт паблик сплетен. Расскажет про вас всем.', 'Runs a gossip page. Will tell everyone about you.', { hair: 'bun', hc: '#9a3a2a', glasses: 1, top: '#b56576', cloth: 'sweater' }, ['bk', 'cl'], 1.2, 1.2],
  ['Скибиди Петя', 'Skibidi Petya', 1, 'Тиктокер-школьник. Танцует, пока ждёт.', 'A schoolkid TikToker. Dances while waiting.', { hair: 'messy', hc: '#e7834a', top: '#118ab2', kid: 1, cloth: 'hoodie' }, ['bk', 'cn'], 1.5, 1.25],
];
const STARS = STAR_DEFS.map((d, i) => {
  const look = Object.assign({ skin: SKINS[(i * 3) % SKINS.length], eye: 'round', eyeC: '#3b2a1e', nose: 'line', blush: 1, brow: 5, mouthW: 1, fw: 1, fh: 1 }, d[5]);
  const ch = { id: 'star' + i, ru: d[0], en: d[1], male: d[2], pitch: d[7], rate: d[8], vol: 1, voiceSeed: 100 + i * 37, look, fam: d[6], trait: 'star', gen: 1, star: 1, rich: 1, custom: .6, cloth: d[5].cloth, bio: { ru: d[3], en: d[4] } };
  CHARS.push(ch); return ch;
});
// ---- story customers ----
const ARCS = [
  { key: 'anya', name: ['Аня', 'Anya'], male: 0, bio: ['Первокурсница. Всё время куда-то опаздывает.', 'A first-year student. Always running late.'], look: { skin: '#f3d1b5', hair: 'bob', hc: '#7a4a28', top: '#81b29a', eye: 'big', eyeC: '#3f6b3a', nose: 'small', blush: 1, freck: 1, brow: 4, mouthW: .9, fw: .95, fh: 1, cloth: 'sweater' }, fam: ['fr', 'lp'], minDay: 2,
    steps: [{ model: 'a7', faults: ['screen_crack'], greet: ['Здравствуйте! Я Аня. Разбила экран в первый же день учёбы…', 'Hi! I am Anya. I broke my screen on the very first day of uni…'], thanks: ['Спасибо! Теперь хоть расписание видно.', 'Thank you! Now I can at least see my timetable.'] },
      { model: 'lp', faults: ['fan_dust'], greet: ['Это снова я! Ноутбук гудит как самолёт, а курсовая через два дня!', 'It is me again! My laptop roars like a jet and my paper is due in two days!'], thanks: ['Курсовая спасена! Вы лучший!', 'My paper is saved! You are the best!'] },
      { model: 'a11', faults: ['bat_worn'], greet: ['Я защитила диплом! Принесла вам торт 🎂. И телефон садится…', 'I defended my thesis! I brought you a cake 🎂. And my phone keeps dying…'], thanks: ['Буду всем вас советовать. Спасибо за эти годы!', 'I will recommend you to everyone. Thanks for all these years!'], bonus: 120 }] },
  { key: 'petr', name: ['Дед Петрович', 'Grandpa Petrovich'], male: 1, bio: ['Ветеран кнопочных телефонов. Осваивает смартфон.', 'A veteran of keypad phones. Learning to use a smartphone.'], look: { skin: '#e8b996', hair: 'bald', hc: '#d9d9d9', top: '#5a6e4a', eye: 'sleepy', eyeC: '#2c4a6b', nose: 'big', blush: 1, wrink: 1, glasses: 1, mus: '#d9d9d9', brow: 7, mouthW: 1, fw: 1.05, fh: 1, cloth: 'sweater' }, fam: ['cl', 'bk'], minDay: 3,
    steps: [{ model: 'n63', faults: ['contacts_dirty'], greet: ['Внучок, мой верный телефон не включается. Двадцать лет с ним прожили!', 'Sonny, my trusty phone will not turn on. We have been together for twenty years!'], thanks: ['Ожил! Вот это руки! Держи на мороженое.', 'It lives! What hands! Here, buy yourself an ice cream.'] },
      { model: 's9', faults: ['bat_worn'], greet: ['Внуки подарили смартфон. Он садится, и я не пойму, где тут «позвонить».', 'My grandkids gave me a smartphone. It dies fast, and I cannot find the "call" button.'], thanks: ['Ты ещё и показал, как звонить! Золотой человек.', 'You even showed me how to call! A golden man.'] },
      { model: 's9', faults: ['spk_dust'], greet: ['Освоил видеозвонки! Только внуков плохо слышно. Почини — пирожков принесу.', 'I mastered video calls! Only I can hardly hear the grandkids. Fix it and I will bring pies.'], thanks: ['Слышу их! Вот пирожки, с капустой, как обещал.', 'I can hear them! Here are the pies, cabbage ones, as promised.'], bonus: 80 }] },
  { key: 'oleg', name: ['Олег-конкурент', 'Oleg the rival'], male: 1, bio: ['Владелец мастерской через дорогу. Гордый.', 'Owns the repair shop across the street. Proud.'], look: { skin: '#d9a37c', hair: 'slick', hc: '#2b2018', top: '#355070', tie: '#c1666b', eye: 'narrow', eyeC: '#1d1d1d', nose: 'line', blush: 0, brow: 7, mouthW: .9, fw: 1, fh: 1.05, beard: '#2b2018', cloth: 'suit' }, fam: ['bk'], minDay: 4, price: 2,
    steps: [{ model: 'p30', faults: ['cam_dead'], greet: ['У меня своя мастерская, через дорогу. Но эту камеру… не осилил. Только никому!', 'I have my own shop across the street. But this camera… I could not do it. Tell no one!'], thanks: ['Хм. Неплохо. Очень неплохо.', 'Hm. Not bad. Not bad at all.'] },
      { model: 'op9', faults: ['back_crack'], greet: ['Опять я. Мои мастера разбили стекло клиенту. Выручай, плачу вдвое.', 'Me again. My staff broke a client\'s back glass. Help me out, I pay double.'], thanks: ['Спас мою репутацию. Должен буду.', 'You saved my reputation. I owe you.'] },
      { model: 's23', faults: ['screen_lines'], greet: ['Признаю — ты лучший в городе. Давай дружить мастерскими?', 'I admit it, you are the best in town. Let our shops be friends?'], thanks: ['Договорились! Буду присылать тебе сложные заказы.', 'Deal! I will send you the tough jobs.'], bonus: 200 }] },
];
for (const a of ARCS) {
  const tk = 'st_' + a.key;
  TRAITS[tk] = { ru: a.bio[0], en: a.bio[1], tip: 1.3, pay: a.price || 1 };
  LIKES[tk] = 'warm'; TLINES.greet[tk] = [a.steps[0].greet]; TLINES.thanks[tk] = [a.steps[0].thanks]; TLINES.sad[tk] = [['Эх… я думал(а), вы лучше.', 'Oh… I thought you were better.']]; TLINES.haggle[tk] = TLINES.haggle._ || TLINES.haggle.kind;
  CHARS.push({ id: tk, ru: a.name[0], en: a.name[1], male: a.male, pitch: a.male ? .8 : 1.25, rate: a.key === 'petr' ? .8 : 1, vol: .9, voiceSeed: 300 + a.key.length * 11, look: a.look, fam: a.fam, trait: tk, gen: 1, story: 1, custom: .1, cloth: a.look.cloth, bio: { ru: a.bio[0], en: a.bio[1] } });
}
function nextStory() {
  S.story = S.story || {}; const day = S.dayN || S.day || 1;
  for (const a of ARCS) {
    const st = S.story[a.key] || 0; if (st >= a.steps.length) continue;
    if (day < a.minDay + st * 2 || S.storyDay === day) continue;
    const step = a.steps[st]; let model = step.model;
    if (model === 'lp') { if (S.level < 3) continue; model = MODELS.find(m => m.fam === 'lp').id; }
    if (S.queue.some(j => j.ch === 'st_' + a.key) || (S.counter && S.counter.ch === 'st_' + a.key)) continue;
    return { a, st, step, model };
  }
  return null;
}
// ---- job generation ----
const _genJob6 = genJob;
genJob = function (forceChar) {
  if (!forceChar && S.started && !S.tut) {
    S.complaints = S.complaints || [];
    const cp = S.complaints.find(x => !S.queue.some(j => j.ch === x.ch));
    if (cp && R() < .5) { S.complaints = S.complaints.filter(x => x !== cp); const j = _genJob6(cp.ch); j.model = cp.model; j.faults = cp.faults.filter(f => faultsFor(MODEL(cp.model)).includes(f)); if (!j.faults.length) j.faults = [faultsFor(MODEL(cp.model))[0]]; j.price = 0; j.warranty = 1; j.lock = false; j.offer = null; return j; }
    const s = nextStory();
    if (s && R() < .3) { S.storyDay = S.dayN || S.day; const j = _genJob6('st_' + s.a.key); j.model = s.model; j.faults = s.step.faults.slice(); j.story = s.a.key; j.storyStep = s.st; j.lock = false; j.offer = null; j.price = Math.round(MODEL(s.model).val * .35 * (s.a.price || 1) / 5) * 5 + 40; return j; }
    if (S.level >= 2 && R() < .06) { const j = _genJob6(pick(STARS).id); j.price = Math.round(j.price * 1.3); return j; }
  }
  let j = _genJob6(forceChar), k = 0;
  while (!forceChar && (CHAR(j.ch).star || CHAR(j.ch).story) && k++ < 8) j = _genJob6();
  return j;
};
// temporary line swap so the existing greeting/thanks code speaks our text
function swapLine(kind, trait, line) { const old = TLINES[kind][trait]; TLINES[kind][trait] = [line]; setTimeout(() => { TLINES[kind][trait] = old; }, 0); }
const _onArr6 = onCustomerArrive;
onCustomerArrive = function (j) {
  _onArr6(j); const ch = CHAR(j.ch);
  if (j.story) { const a = ARCS.find(x => x.key === j.story); swapLine('greet', ch.trait, a.steps[j.storyStep].greet); }
  if (j.warranty && ch.trait) { j.offer = null; swapLine('greet', ch.trait, ['Опять я! После вашего ремонта всё по-прежнему. Почините по гарантии!', 'Me again! After your repair it is still broken. Fix it under warranty!']); }
};
const _onRet6 = onJobReturn;
onJobReturn = function (c, ph, res) {
  _onRet6(c, ph, res); const ch = CHAR(c.ch);
  if (c.warranty) { res.notes.push(tr('Гарантийный ремонт: бесплатно, но репутация спасена', 'Warranty repair: free, but your reputation is saved')); S.karma = (S.karma || 0) + 1; if (res.stars >= 4) unlock('warranty'); }
  if (c.story) { const a = ARCS.find(x => x.key === c.story), st = a.steps[c.storyStep]; if (res.stars >= 3) { S.story[c.story] = c.storyStep + 1; swapLine('thanks', ch.trait, st.thanks); if (st.bonus) { res.extra = (res.extra || 0) + st.bonus; res.notes.push(tr('Подарок от постоянного клиента: ', 'A gift from a loyal customer: ') + money(st.bonus)); } if (S.story[c.story] >= a.steps.length) { unlock('story'); toast('📖 ' + tr('История завершена: ', 'Story completed: ') + L(ch)); } } }
  if (ch.star) { S.fame = (S.fame || 0) + 1; S.stats.stars_served = (S.stats.stars_served || 0) + 1; res.notes.push(tr('Звезда рассказала о вас подписчикам! Слава +1', 'The star told their followers about you! Fame +1')); if (S.stats.stars_served >= 3) unlock('starfix'); }
  // poor job → customer may come back with a complaint
  if (!c.warranty && !c.tut && res.stars <= 2 && R() < .6) { const left = activeFaults(ph); S.complaints = S.complaints || []; S.complaints.push({ ch: c.ch, model: c.model, faults: left.length ? left : c.faults.slice(0, 1) }); res.notes.push(tr('Клиент недоволен и может вернуться с жалобой', 'The customer is unhappy and may come back to complain')); }
};
const _tExtras6 = ticketExtras;
ticketExtras = function (c) { let h = _tExtras6(c); if (c.warranty) h = `<div class="chip offer">🛡️ ${tr('Гарантия — бесплатно', 'Warranty — free')}</div>` + h; if (c.story) h = `<div class="chip">📖 ${tr('История', 'Story')} ${c.storyStep + 1}/3</div>` + h; if (CHAR(c.ch).star) h = `<div class="chip offer">⭐ ${tr('Звезда', 'Celebrity')}</div>` + h; return h; };
