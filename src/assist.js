// ===== ASSEMBLY ASSIST: never forget a cable or a screw =====
// issues under/at a component: unscrewed screws and unplugged cables whose both ends are installed
function looseItems(ph, onlyComps) {
  const T = T_(ph), out = [];
  for (const c of T.comps) {
    if (onlyComps && !onlyComps.has(c.id)) continue;
    if (!installed(ph, c.id) || !c.screws || ph.slots[c.id].hinged) continue;
    c.screws.forEach((s, i) => { if (!ph.slots[c.id].screws[i]) out.push({ t: 'screw', c: c.id, i, side: c.side }); });
  }
  for (const cn of T.conns) {
    if (ph.conns[cn.id] || !installed(ph, cn.host) || !installed(ph, cn.link)) continue;
    if (onlyComps && !onlyComps.has(cn.host) && !onlyComps.has(cn.link)) continue;
    out.push({ t: 'conn', id: cn.id, side: compDef(ph, cn.host).side });
  }
  return out;
}
function coveredBy(ph, cid) { // all comps (recursively) that this comp covers
  const T = T_(ph), set = new Set(), walk = id => { for (const c of T.comps) if (c.cov.includes(id) && !set.has(c.id)) { set.add(c.id); walk(c.id); } };
  walk(cid); return set;
}
function flashIssues(items, sec) { UI.flash = { items, until: performance.now() + (sec || 5) * 1000 }; }
function issueText(ph, items) {
  const s = items.filter(x => x.t === 'screw').length, c = items.filter(x => x.t === 'conn');
  const parts = []; if (s) parts.push(tr('винтов не закручено: ', 'screws not driven: ') + s);
  if (c.length) parts.push(tr('не защёлкнут: ', 'not connected: ') + c.map(x => connLabel(ph, T_(ph).conns.find(k => k.id === x.id))).join(', '));
  return parts.join(' · ');
}
// block closing a part over forgotten screws/cables
const _installItemA = installItem;
installItem = function (ph, it) {
  const c = compDef(ph, it.comp);
  if (S.set.assist !== false && !c.hinge && c.side === ph.side && !installBlockers(ph, c.id).length) {
    const under = coveredBy(ph, c.id), bad = looseItems(ph, under);
    if (bad.length) { flashIssues(bad, 6); toast('⚠ ' + tr('Под деталью остались проблемы — ', 'Something is left underneath: ') + issueText(ph, bad)); SFX.nope(); return; }
  }
  ph.asm = true; _installItemA(ph, it);
};
const _dropDragA = dropDrag;
dropDrag = function (ph, p0, p) { if (ph && UI.drag && UI.drag.from === 'phone' && !(inR(p0, CLIP) && inR(p, phoneRect(ph), 10))) ph.asm = false; return _dropDragA(ph, p0, p); };
const _powerTestA = powerTest;
powerTest = function () {
  const ph = PH();
  if (ph && !ph.powered && !canPower(ph)) { const bad = looseItems(ph); if (bad.length) flashIssues(bad, 6); }
  return _powerTestA.apply(this, arguments);
};
function checkAssembly() {
  const ph = PH(); if (!ph) return; const bad = looseItems(ph), iss = assemblyIssues(ph);
  unlock('asm'); if (!bad.length && !iss.length) { toast('✓ ' + tr('Сборка в порядке, можно включать (T)', 'Assembly OK, you can power on (T)')); SFX.ding(); return; }
  flashIssues(bad, 6); toast('⚠ ' + (bad.length ? issueText(ph, bad) : iss[0]));
  const sides = new Set(bad.map(b => b.side)); if (bad.length && !sides.has(ph.side)) toast(tr('Проблемы на другой стороне — переверни (F)', 'Issues are on the other side — flip (F)'));
}
addEventListener('keydown', e => { if (UI.screen !== 'game' || UI.modal || (e.target && e.target.tagName === 'INPUT')) return; if (e.key === 'c' || e.key === 'C' || e.key === 'с' || e.key === 'С') checkAssembly(); });
// drawing (called from drawPhone after screws)
function drawAssist(ph, P, side) {
  const now = performance.now(), fl = UI.flash && UI.flash.until > now ? UI.flash.items : null;
  const soft = ph.asm && S.set.assist !== false ? looseItems(ph) : [];
  const list = fl ? fl : soft; if (!list.length) return;
  const strong = !!fl, pulse = .5 + .5 * Math.sin(now / (strong ? 120 : 260));
  for (const x of list) {
    if (x.side !== side) continue;
    let cx, cy, rad;
    if (x.t === 'screw') { const c = compDef(ph, x.c); if (!screwAccessible(ph, c, x.i)) continue; const p = screwPos(ph, c, x.i, P); cx = p.x; cy = p.y; rad = 13; }
    else { const cn = T_(ph).conns.find(k => k.id === x.id); if (!cn) continue; const host = compDef(ph, cn.host); if (pointCovered(ph, side, cn.p[0], cn.p[1], host.z + 5)) continue; const r = connRect(ph, cn, P); cx = r.x + r.w / 2; cy = r.y + r.h / 2; rad = Math.max(r.w, r.h) / 2 + 8; }
    X.save(); X.strokeStyle = x.t === 'conn' ? `rgba(255,70,60,${.45 + .55 * pulse})` : `rgba(255,190,40,${.45 + .55 * pulse})`; X.lineWidth = strong ? 4 : 2.5;
    X.beginPath(); X.arc(cx, cy, rad + pulse * (strong ? 6 : 3), 0, 7); X.stroke();
    if (strong || x.t === 'conn') { X.fillStyle = x.t === 'conn' ? '#ff463c' : '#ffbe28'; X.beginPath(); X.arc(cx + rad, cy - rad, 8, 0, 7); X.fill(); X.fillStyle = '#fff'; X.font = '900 12px Nunito'; X.textAlign = 'center'; X.fillText('!', cx + rad, cy - rad + 4); }
    X.restore();
  }
  // legend
  if (strong || soft.length) { const s = soft.length ? soft : list; const txt = issueText(ph, s); if (txt) { X.save(); X.font = '800 13px Nunito'; const w = X.measureText(txt).width + 30; X.fillStyle = 'rgba(40,20,15,.85)'; rr(P.x + P.w / 2 - w / 2, P.y - 44, w, 28, 14); X.fill(); X.fillStyle = '#ffd27a'; X.textAlign = 'center'; X.fillText('⚠ ' + txt, P.x + P.w / 2, P.y - 25); X.restore(); } }
}
const _closeBlockersA = closeBlockers;
closeBlockers = function (ph, cid) {
  const out = _closeBlockersA(ph, cid);
  if (S.set.assist !== false) { const bad = looseItems(ph, coveredBy(ph, cid)); if (bad.length) { flashIssues(bad, 6); out.push(issueText(ph, bad)); } }
  return out;
};
// ---- what's new window ----
const GAME_VER = '12.8';
const WHATS_NEW = [
  ["🙂", "5 форм головы: овальная, круглая, квадратная, вытянутая, сердечком", "5 head shapes: oval, round, square, long, heart"],
  ["👀", "Глаза и рот у каждого стоят по-своему: шире, уже, выше, ниже", "Eyes and mouth sit differently on every face"],
  ["💇", "11 новых причёсок: ёжик, пробор, кок, андеркат, афро, волны, пикси, чёлка, коса, пучок на макушке, химия у бабушек", "11 new hairstyles"],
  ["🧑‍🦱", "Пышные кудри-«парики» почти убраны: у бабушек теперь химия, пучок или каре", "The wig-like curls are mostly gone"],
  ["🎨", "Меньше синих и фиолетовых волос, больше натуральных цветов", "Fewer blue and purple hair colours"],
  ["🧥", "Меньше одинаковых чёрных капюшонов", "Fewer identical black hoods"],
  ["🧔", "Бороды и усы теперь натурального цвета", "Natural beard and moustache colours"],
  ["•", "Родинки у некоторых клиентов", "Moles on some customers"],
  ["👓", "Оправы очков разных цветов", "Glasses frames in different colours"],
  ["💾", "Внешность зависит от клиента и не меняется между заходами", "Looks stay the same for each customer"],
  ["🧭", "Карточка «План ремонта» слева: все шаги по порядку для любой поломки на любом устройстве", "Repair plan card: every step in order for any fault on any device"],
  ["✅", "Шаги сами отмечаются галочкой, когда ты их делаешь", "Steps tick themselves off as you do them"],
  ["▶️", "Текущий шаг подсвечен, видно «Шаг 3 из 13»", "The current step is highlighted, with Step 3 of 13"],
  ["🔄", "Напоминание перевернуть (F), когда деталь на другой стороне", "A flip (F) reminder when the part is on the other side"],
  ["👀", "Видно, с какой стороны ты сейчас работаешь", "Shows which side you are working on"],
  ["📱", "Экран Android: план объясняет, что шлейф экрана на плате сзади, поэтому начинаем со спины", "Android screen: the plan explains the flex is on the back board"],
  ["🔋", "Сначала отключается батарея — план ставит этот шаг первым", "The battery is unplugged first"],
  ["🔥", "Клей «на нагреве»: фен (3) → присоска (4) → медиатор (5)", "Heat glue: heat gun → suction → pick"],
  ["📎", "Защёлки: подцепить медиатором (5)", "Clips: unclip with the pick"],
  ["🩹", "Клеевые язычки: вытянуть рукой (1)", "Adhesive tabs: pull by hand"],
  ["🪛", "Винты: какая деталь и какой отвёрткой", "Screws: which part and which tool"],
  ["🧴", "Шаг «Нанеси клей (0)» после установки новой детали", "An Apply adhesive step after fitting the new part"],
  ["🛒", "Кнопка «Купить» прямо в плане, когда нужна новая деталь", "A Buy button inside the plan when you need a new part"],
  ["🛠", "Кнопка «Открыть» ведёт на нужную вкладку стенда или лаборатории", "Open goes to the right bench or lab tab"],
  ["💡", "Подсказка «Дальше» теперь идёт строго по плану", "The Next hint now follows the plan"],
  ["➖", "План можно свернуть в маленькую плашку и развернуть", "The plan can be minimised"],
  ["⚙️", "План можно выключить в настройках", "The plan can be turned off in settings"],
  ["📘", "Книга «Гайды ремонта» (кнопка 📘, Меню → Работа)", "Repair guides book"],
  ["📱", "Гайд: экран на Android", "Guide: Android screen"],
  ["🍏", "Гайд: экран на aiFone", "Guide: aiFone screen"],
  ["🔋", "Гайды: батарея на Android и на aiFone", "Guides: Android and aiFone battery"],
  ["🔌", "Гайд: разъём зарядки (шатается, сломан, забит)", "Guide: charging port"],
  ["🪟", "Гайд: заднее стекло", "Guide: back glass"],
  ["🧽", "Гайды: чистка и пайка на стенде", "Guides: cleaning and bench soldering"],
  ["🏆", "Достижение «По инструкции»", "Achievement By the book"],
  ["🛠", "Карточка «Как починить» слева: 3 шага для сложных поломок и кнопка, которая сразу открывает нужную вкладку стенда или лаборатории", "A How to fix card with 3 steps and a button that opens the right bench or lab tab"],
  ["🔌", "«Разъём шатается»: сними разъём в лоток → Стенд → «Пайка разъёма» → щёлкай по горящим контактам", "Loose port: tray → Bench → Port solder → click glowing pins"],
  ["💡", "Подсказка «Дальше» теперь говорит не только деталь, но и что с ней делать", "The Next hint now says what to do with the part"],
  ["📚", "Все 51 поломка получили понятное объяснение, в том числе чистка и замена", "All 51 faults have a clear explanation"],
  ["💡", "Подсказки новичку при первом открытии магазина, журнала, мастерской, города и других окон", "Beginner tips the first time you open key windows"],
  ["🔁", "Подсказки можно показать снова (Настройки)", "Tips can be shown again (Settings)"],
  ["🥧", "Событие дня: соседка с пирожками (+10% чаевых)", "Day event: neighbour's pies (+10% tips)"],
  ["💵", "Событие дня: находка $5", "Day event: found $5"],
  ["🖍️", "Событие дня: рисунок от соседской девочки на полку подарков", "Day event: a drawing for the gift shelf"],
  ["🏷️", "Событие дня: скидка 10% на все детали", "Day event: 10% off all parts"],
  ["🎻", "Событие дня: уличный музыкант под окном", "Day event: a street musician"],
  ["🌈", "Событие дня: радуга над окном", "Day event: a rainbow over the window"],
  ["💾", "Ctrl+S — сохранить прямо сейчас", "Ctrl+S saves right now"],
  ["👆", "Уведомление можно скрыть щелчком", "Click a notice to hide it"],
  ["🕘", "Наведи на часы — увидишь и реальное время", "Hover the clock to see real time"],
  ["💰", "Наведи на деньги — сколько заработано сегодня", "Hover money to see today's earnings"],
  ["📋", "Наведи на клиента в очереди — его поломки и цена", "Hover a queued customer to see faults and price"],
  ["🐈", "Заставка «Мастерская отдыхает» после 3 минут без действий", "An idle screen after 3 minutes"],
  ["🌙", "Мягкое напоминание, если играешь глубокой ночью", "A gentle note late at night"],
  ["🎨", "Новое окно «Мастерская под себя» (Меню → Мастерская и деньги, кнопка 🎨)", "New Make it yours window"],
  ["⚪", "Узор коврика: горошек", "Mat pattern: dots"],
  ["⭐", "Узор коврика: звёзды", "Mat pattern: stars"],
  ["🌼", "Узор коврика: цветы", "Mat pattern: flowers"],
  ["🏁", "Узор коврика: клетка", "Mat pattern: checks"],
  ["🌊", "Узор коврика: волны", "Mat pattern: waves"],
  ["💗", "Узор коврика: сердечки", "Mat pattern: hearts"],
  ["🪵", "Рамка окна клиента: дерево", "Customer window frame: wood"],
  ["🧵", "Рамка окна клиента: кружево", "Customer window frame: lace"],
  ["🟨", "Рамка окна клиента: латунь", "Customer window frame: brass"],
  ["🌿", "Рамка окна клиента: садовая", "Customer window frame: garden"],
  ["🪴", "Цветок на окне: поливай раз в день, и он вырастет из семечка до цветения", "A window plant: water it daily and it grows from a seed to a flower"],
  ["💧", "Капелька показывает, что цветок пора полить", "A drop shows when the plant needs water"],
  ["🍂", "Сезонная гирлянда над окном (зима, весна, лето, осень)", "Seasonal garland over the window"],
  ["🌧️", "Дождь стекает по окну, когда идёт дождь или включены звуки дождя", "Rain runs down the window"],
  ["🐟", "Угостить кота Винтика ($2) — мурчит и сердечки", "Treat Vintik the cat ($2)"],
  ["☕", "5 цветов кружки на столе", "5 mug colours"],
  ["📓", "5 цветов блокнота", "5 notebook colours"],
  ["📝", "5 цветов стикеров", "5 sticky note colours"],
  ["🖼️", "Рамки на стене фото: белые, дерево, золото, крафт", "Photo wall frames: white, wood, gold, kraft"],
  ["🏆", "Полка трофеев: 10 трофеев встают сами за достижения", "Trophy shelf: 10 trophies appear by themselves"],
  ["🏆", "Достижения «Зелёные руки» и «Свой уголок»", "Achievements Green thumb and My own corner"],
  ["📓", "Мысль дня в блокноте больше не вылезает за край", "The thought of the day fits the notebook"],
  ["⭐", "«Мастерская под себя» добавлена в главное меню", "Make it yours added to the start page"],
  ["🔢", "Итого в v12: 100+ своих улучшений", "Total in v12: 100+ improvements"],
  ["☰", "Новое меню: разделы слева, плитки справа, всё помещается без прокрутки", "New menu: sections on the left, tiles on the right, no scrolling"],
  ["📝", "У каждой плитки короткое пояснение, что там внутри", "Every tile has a short line saying what is inside"],
  ["🗂", "7 понятных разделов вместо длинного списка: Работа, Мастерская и деньги, Люди, Отдых, Успехи, Настройки", "7 clear sections instead of a long list"],
  ["⭐", "Раздел «Главное»: основное, недавнее и избранное", "Start page: essentials, recent and favourites"],
  ["☆", "Любую плитку можно закрепить звёздочкой в избранное", "Pin any tile to favourites with a star"],
  ["🕘", "Недавно открытое показывается первым", "Recently opened comes first"],
  ["🔍", "Поиск ищет и по названию, и по описанию (например «чай» или «пайка»)", "Search looks at names and descriptions"],
  ["⏎", "Enter открывает первую найденную плитку", "Enter opens the first result"],
  ["↕️", "Стрелки ↑ ↓ переключают разделы, Esc закрывает", "↑ ↓ switch sections, Esc closes"],
  ["💾", "Меню помнит последний открытый раздел", "The menu remembers your last section"],
  ["🧹", "Похожие пункты сгруппированы и переименованы короче: «Игры», «Коллекция», «Дневник», «Стол»", "Similar items grouped and renamed shorter"],
  ["⌨️", "Клавиши показаны прямо на плитках", "Hotkeys shown on tiles"],
  ["🧾", "Чек после ремонта: работа, чаевые, доплата, время, звёзды", "Receipt after a repair: labor, tip, extra, time, stars"],
  ["🏅", "Личные рекорды скорости для каждого типа устройств", "Personal speed records for each device type"],
  ["🔥", "Серия довольных клиентов (4★+), каждые 5 подряд +$15", "Happy streak (4★+), +$15 for every 5 in a row"],
  ["🎁", "Постоянные клиенты иногда приносят подарки", "Regulars sometimes bring gifts"],
  ["🪴", "Полка подарков", "Gift shelf"],
  ["🌻", "Альбом из 24 наклеек: новая наклейка за каждые 5 ремонтов", "Album of 24 stickers: one every 5 repairs"],
  ["📱", "В очереди видно тип устройства", "The queue shows the device type"],
  ["♥", "Постоянные клиенты отмечены сердечком", "Regulars are marked with a heart"],
  ["●", "Точки сложности у каждого заказа", "Difficulty dots on each order"],
  ["⇅", "Сортировка очереди: сначала постоянные, потом простые", "Queue sorting: regulars first, then easy"],
  ["🗂", "В заказе видно, сколько раз клиент приходил и его средняя оценка", "The order shows visits and average rating"],
  ["🗞️", "Итоги недели каждые 7 дней", "A week report every 7 days"],
  ["📊", "Статистика: график ремонтов за 7 дней, время работы, самый частый гость, рекорды", "Stats: 7-day repairs chart, time at work, top guest, records"],
  ["🎵", "Маленькая мелодия за 5 звёзд", "A little tune for 5 stars"],
  ["🪙", "Звон монет при оплате", "Coin clink on payment"],
  ["🖱️", "Крупный курсор (настройки)", "Big cursor (settings)"],
  ["💡", "Яркость лампы 80–130% (настройки)", "Lamp brightness 80–130% (settings)"],
  ["🧾", "Чек можно выключить", "The receipt can be turned off"],
  ["📸", "На стене фото теперь значок нужного устройства", "The photo wall shows the right device icon"],
  ["🏆", "Достижение «Все довольны»", "Achievement Everyone is happy"],
  ["🏆", "Достижение «Любимый мастер»", "Achievement Beloved fixer"],
  ["🏆", "Достижение «Коллекционер наклеек»", "Achievement Sticker collector"],
  ["📋", "Новая плитка меню «Статистика, подарки, наклейки» и кнопка 📊", "New menu tile and a 📊 button"],
  ["🪟", "Чек не перекрывает окна: ждёт, пока окно закроется", "The receipt waits until windows close"],
  ["⏱️", "Время за работой считается в статистике", "Time at work is counted in stats"],
  ["🕯️", "Новое меню «Уютный уголок» (кнопка 🕯️): чай, заметки, письма, фото, звуки", "New Cozy corner menu (🕯️): tea, notes, letters, photos, sounds"],
  ["☕", "Чайная пауза: 4 напитка, после чая следующий клиент даёт +10% чаевых", "Tea break: 4 drinks, the next customer tips +10%"],
  ["📝", "Стикеры на стол: до 6 заметок, можно двигать мышкой, сохраняются", "Desk sticky notes: up to 6, draggable, saved"],
  ["💌", "Письма благодарности от довольных клиентов", "Thank-you letters from happy customers"],
  ["📸", "Стена фото клиентов с 5 звёздами", "Photo wall of 5-star customers"],
  ["❤️", "Сердечки в окне клиента за 5 звёзд", "Hearts in the customer window for 5 stars"],
  ["🌧️", "Звуки комнаты: дождь, камин, кафе", "Room sounds: rain, fireplace, cafe"],
  ["🌅", "Утреннее приветствие: день, очередь, цель, серия", "Morning greeting: day, queue, goal, streak"],
  ["🎯", "Цель дня (растёт с уровнем), за выполнение +$20", "Daily goal that grows with level, +$20"],
  ["🔥", "Серия дней подряд", "Day streak"],
  ["📦", "Каждую неделю посылка от бабушки Нины: +$30", "A weekly parcel from Grandma Nina: +$30"],
  ["☑️", "Блокнот на пустом столе сам отмечает выполненное и показывает мысль дня", "The desk notebook ticks done tasks and shows a thought of the day"],
  ["✨", "Пылинки в свете лампы", "Dust motes in the lamp light"],
  ["🛋️", "Пустая очередь — уютная картинка и кнопки «Чай» и «Заметка»", "Empty queue shows a cozy picture with Tea and Note buttons"],
  ["🌇", "Свет в комнате мягко меняется утром и вечером", "The room light shifts in the morning and evening"],
  ["🌿", "Напоминание размяться каждые 45 минут (можно выключить)", "A stretch reminder every 45 minutes (can be turned off)"],
  ["📄", "Бумажная фактура у окон и карточек", "Paper texture on windows and cards"],
  ["🎈", "Окна мягко «выпрыгивают» при открытии", "Windows pop in softly"],
  ["👆", "Кнопки чуть приподнимаются под мышкой и нажимаются", "Buttons lift on hover and press down"],
  ["📜", "Тёплые полосы прокрутки и выделение текста", "Warm scrollbars and text selection"],
  ["⌨️", "Заметная рамка фокуса для клавиатуры", "Clear keyboard focus ring"],
  ["🔈", "Тихий звук страницы при открытии окна", "A soft page sound when a window opens"],
  ["⚙️", "Настройки уюта: приветствие, свет, перерывы", "Cozy settings: greeting, light, breaks"],
  ["🏆", "Достижения «Чайный мастер» и «Почтальон»", "Achievements Tea master and Postman"],
  ["🖱️", "Меню: новая плитка «Уютный уголок»", "Menu: new Cozy corner tile"],
  ["🔤", "Весь текст читается во всех 6 темах: тёмные чернила на тёплой бумаге (проверено автотестом на 14 экранах)", "All text is readable in all 6 themes: dark ink on warm paper (checked on 14 screens)"],
  ["🌙", "Вечерние темы больше не красят окна в чёрное — они только приглушают свет в комнате", "Evening themes no longer turn windows black, they only dim the room"],
  ["🕯️", "Авто-ночная тема выключена по умолчанию", "Auto night theme is off by default"],
  ["💬", "Облачко клиента: светлая бумага, тёмный текст и хвостик", "Customer bubble: light paper, dark text and a tail"],
  ["💡", "«Что дальше?» и подсказки теперь на бумажной карточке", "«What next?» and hints are on a paper card"],
  ["🍂", "Падающие листики/конфетти события теперь только в окне клиента, а не по всему экрану", "Falling event leaves now stay in the customer window"],
  ["📻", "Радио переехало с лежанки кота на свободное место", "The radio moved off the cat bed"],
  ["🕘", "Часы показывают время мастерской, а не компьютера", "The clock shows workshop time"],
  ["📓", "Пустой стол: блокнот с планом дня, карандаш и чашка с паром вместо пунктирной рамки", "Empty desk: a notebook with today's plan, a pencil and a steaming mug"],
  ["🎨", "Кнопки и акцент — тёплый терракотовый цвет, белый текст на главной кнопке", "Warm terracotta accent, white text on the main button"],
  ["💡", "Подсказки при наведении на инструменты, нужный для следующего шага инструмент мягко светится", "Tooltips on tools; the tool for the next step glows softly"],
  ["🛒", "Кнопка «Купить недостающую деталь» прямо на столе", "A Buy the missing part button right on the desk"],
  ["⌨", "F1 — все клавиши на одной карточке", "F1 shows every key on one card"],
  ["🔍", "Поиск и «Недавние» в меню", "Search and Recent in the menu"],
  ["🕰", "Часы и погода в плашке дня, при наведении видно, сколько заработано сегодня", "Clock and weather in the day pill, hover shows today's earnings"],
  ["📝", "Заметка к каждому заказу", "A personal note on every order"],
  ["🖱", "Колесо мыши над панелью меняет инструмент, правый клик по столу берёт руку, клик мимо окна закрывает его", "Mouse wheel over the dock switches tools, right click picks the hand, clicking outside closes a window"],
  ["🔋", "Режим экономии батареи и режим «меньше движения»", "Battery saver and reduce motion modes"],
  ["🔔", "Тихий звон на важных событиях, точка автосохранения, заметная рамка фокуса для клавиатуры", "A soft chime on important events, an autosave dot, a clear keyboard focus ring"],
  ["🤝", "Ремонт вдвоём: положи телефон на стол, получи код из 6 знаков и отправь другу (Меню → Ремонт вдвоём)", "Repair together: put a phone on the desk, get a 6-character code and send it to a friend (Menu → Repair together)"],
  ["🪛", "Друг видит тот же телефон вживую: откручивает винты и отключает шлейфы, а ты видишь это у себя", "Your friend sees the same phone live: removes screws and unplugs connectors, and you see it on your desk"],
  ["📍", "Клик в любое место телефона показывает другу точку кружком", "Clicking anywhere on the phone shows your friend a ring at that spot"],
  ["⭐", "Помощник получает опыт за помощь и достижение «Вдвоём веселее»", "The helper gets XP and the Better together achievement"],
  ["📗", "Сезон 2 сюжета: 6 глав про тетрадь Михалыча, старую рацию М-1 и сеть «ТехноГигант» через дорогу", "Story season 2: 6 chapters about Mikhalych's notebook, the old M-1 radio and the TechnoGiant chain across the street"],
  ["👥", "4 новых героя: Вера, Семёныч, Глеб и Лиза", "4 new characters: Vera, Semyonych, Gleb and Liza"],
  ["🔧", "Задания сезона: починить рации и радиотелефоны, сделать ремонты на 5 звёзд, оживить М-1", "Season tasks: fix walkie-talkies and cordless phones, make five-star repairs, revive the M-1"],
  ["☕", "3 финала с бонусом навсегда: ремонт-кафе, партнёрство или школа мастеров", "3 endings with a permanent perk: repair café, partnership or a school of masters"],
  ["🗓", "Открывается после первой кампании или с 14-го дня и 5-го уровня (Меню → Сезон 2)", "Opens after the first campaign or from day 14 and level 5 (Menu → Season 2)"],
  ["📻", "Новые устройства: рации, домашние радиотелефоны и карманные синтезаторы (6 моделей) со своими историями клиентов", "New devices: walkie-talkies, cordless home phones and pocket synths (6 models) with their own customer stories"],
  ["🪜", "Карьера: ученик, подмастерье, мастер, старший мастер, владелец мастерской, владелец сети", "Career: apprentice, journeyman, master, senior master, workshop owner, chain owner"],
  ["🎁", "Каждое звание даёт бонус: чаевые, скидка на детали, оплата выше", "Every rank gives a perk: tips, cheaper parts, higher pay"],
  ["🧑‍🔧", "Новый фартук мастера на каждое звание, значок звания рядом с уровнем", "A new apron for the master at every rank, a rank badge next to your level"],
  ["🏆", "5 новых достижений за звания", "5 new rank achievements"],
  ["⏱", "Замедление при пайке: держи Пробел или Shift на стенде (пайка разъёма, реболл, микропайка). Запас фокуса восстанавливается", "Slow motion while soldering: hold Space or Shift on the bench (port solder, reball, microsolder). Focus refills"],
  ["🔬", "На платах появились мелкие детали: резисторы, конденсаторы, тестовые площадки, переходные отверстия, дорожки, кварц, экран, маркировка", "Boards now show fine detail: resistors, capacitors, test pads, vias, traces, a crystal, a shield can and silkscreen labels"],
  ["🙂", "Лица красивее: глаза с радужкой и вторым бликом, складка века, блик на носу и губах, мягкие тени без резких краёв", "Nicer faces: detailed irises with a second catchlight, lid crease, nose and lip highlights, soft shadows"],
  ["🧰", "Инструменты теперь панелью снизу, как на настоящем коврике (можно вернуть слева в Настройках)", "Tools now sit in a bottom dock like a real bench mat (switch back in Settings)"],
  ["🔔", "Уведомления в аккуратном углу, мелочи (погода, письма) уходят в колокольчик", "Notifications in a tidy corner; small stuff (weather, letters) goes to the bell"],
  ["✅", "Чек-лист заказа переехал в правую панель и больше не закрывает телефон", "Order checklist moved to the side panel, no longer covers the phone"],
  ["📻", "Радио и проигрыватель больше не лежат на лотке деталей", "Radio and record player no longer sit on the parts tray"],
  ["🛠", "Кнопка «Стенд» снова с подписью; утром окна больше не ночные", "The Bench button has its label back; mornings no longer show a night sky"],
  ["🪟", "Окна без размытия-глюка, чёткие и спокойные; заставка без лишних кнопок", "Windows without the blur glitch; a clean title screen"],
  ["🖱", "Кнопки мягко нажимаются и щёлкают, курсор-рука, деньги плавно считаются", "Buttons press and click softly, hand cursor, money counts smoothly"],
  ["🌙", "Ночью тема сама становится тёмной (можно выключить)", "Dark theme turns on by itself at night (can be turned off)"],
  ["🔤", "Крупнее текст подсказок и заказа, свои значки в меню", "Bigger hint and order text, distinct menu icons"],
  ["🎪", "Раз в месяц большое событие на 3 дня: ярмарка, ретро-фестиваль, конкурс мастеров, выпускной, ливни. Цель и приз", "A big 3-day event every month: fair, retro festival, repair contest, graduation, downpours. Goal and prize"],
  ["💌", "Открытка другу: картинка мастерской со спрятанным сохранением. Перетащи её в игру, чтобы открыть", "Postcard for a friend: a workshop picture with the save hidden inside. Drop it into the game to open"],
  ["🥚", "6 секретов электроники, спрятанных в игре", "6 hidden electronics secrets"],
  ["☕", "Режим «Просто отдохнуть»: мастерская закрыта, клиентов нет, очередь ждёт", "Just relax mode: workshop closed, no customers, the queue waits"],
  ["🏅", "3 новых достижения", "3 new achievements"],
  ["📖", "Книга рецептов: каждая освоенная поломка записывается с шагами; коллекция редких устройств", "Recipe book: every fault you master is saved with steps; rare device collection"],
  ["🎵", "Ещё 4 песни: Чайный перерыв, Первый снег, Рыночный день, Ночная смена (всего 12)", "4 more songs: Tea Break, First Snow, Market Day, Night Shift (12 total)"],
  ["💿", "Проигрыватель пластинок вместо радио на столе (улучшение)", "Record player replaces the desk radio (upgrade)"],
  ["🌇", "Мастерская мягко меняет цвет утром, днём, вечером и ночью", "Workshop tint follows morning, day, evening and night"],
  ["🪟", "Плавное появление окон и меню", "Smooth window and menu animations"],
  ["🚶", "Звуки улицы, шаги клиентов, скрип стула, мастер бормочет себе под нос", "Street ambience, customer footsteps, creaky chair, the master mumbles"],
  ["📔", "Дневник мастера (клавиша D): сам записывает итоги каждого дня, можно дописать своё", "Master's diary (key D): logs each day, add your own notes"],
  ["✉", "Раз в три дня приходят письма от мамы, Михалыча, сестры, бабушки и друга детства", "Every three days letters arrive from mum, Mikhalych, your sister, grandma and a childhood friend"],
  ["🏙", "Каждый день новый городской слух о технике", "A new town rumour about gadgets every day"],
  ["🧥", "Глава 3: раз в неделю приходит незнакомец в плаще со старой техникой. Почини пять его вещей и узнай его тайну", "Chapter 3: a stranger in a coat brings old devices weekly. Fix five to learn his secret"],
  ["🎮", "Комната отдыха (клавиша A): пасьянс «Гольф», падающие детали, паяльный пазл, сортировка винтов и пинбол с рекордами", "Break room (key A): golf solitaire, falling parts, solder puzzle, screw sorting and pinball with high scores"],
  ["🌃", "В окне город: днём дома, ночью огоньки в окнах, по улице ходят прохожие, в дождь с зонтиками", "The window shows the city: lit windows at night, passers-by, umbrellas in the rain"],
  ["🌧", "Капли дождя стекают по стеклу", "Raindrops run down the glass"],
  ["📻", "Радио на столе: нажми, ручка повернётся и включится следующая песня", "A desk radio: click it, the knob turns and the next song plays"],
  ["🐱", "Кот иногда укладывается прямо в лоток с деталями. Погладь, и он уйдёт", "The cat sometimes curls up in the parts tray. Pet it to move it"],
  ["🛋", "Очередь ждёт на диванчиках", "The queue waits on sofas"],
  ["📞", "Клиент может позвонить во время ремонта. Пообещал «почти готово» — успей за пару минут и получи чаевые", "Customers may call mid-repair. Promise \"almost done\" and finish quickly for a tip"],
  ["🍲", "Смешные поломки: борщ, стирка с джинсами, гусь против селфи", "Funny breakages: soup, the washing machine, a goose versus a selfie"],
  ["🎁", "За отличный ремонт дарят варенье, пирожки, наклейки, а довольные приводят друзей", "Great repairs earn gifts like jam and pies, and happy customers send friends"],
  ["👵", "Бабушки, которые всё нажали, подростки со сленгом, туристы с переводчиком и реплики про профессии", "Grannies who pressed everything, teens with slang, tourists with a translator, job talk"],
  ["📋", "Слева список заказа: поломки, сборка, калибровка, проверка. Пункты сами зачёркиваются", "A job checklist on the left ticks itself off"],
  ["📸", "После выдачи — фото «до и после», звёзды качества и таймлапс всего ремонта", "After hand-back: before/after photos, quality stars and a repair timelapse"],
  ["✨", "Телефон включился — тёплое свечение и надпись «Работает!»", "Power-on glow and an It works! sign"],
  ["🔩", "Разные винты звучат по-разному, музыка становится тише, когда ты делаешь тонкую работу", "Each screw type sounds different, music gets quieter during fine work"],
  ["💥", "Стол вздрагивает, когда что-то трескается; довольный клиент сыплет сердечками", "The desk shakes on a crack; a happy customer sends hearts"],
  ["💡", "Сверху всегда написано, что делать дальше. Если совсем не получается, заказ можно отменить: клиент заберёт телефон, а за новые детали вернут деньги", "The top bar always shows the next step. Stuck? Give up the job: the customer takes the phone and new parts are refunded"],
  ["🔥", "Нагревательная подушка в магазине: ставишь таймер, клей греется ровно и без перегрева", "Heating pad in the shop: set a timer, even heat with no overheating"],
  ["🩹", "Разбитое стекло сначала заклеивают скотчем, иначе присоска не держит и трещина ползёт до матрицы", "Tape cracked glass first or the cup slips and the crack spreads to the panel"],
  ["🧵", "Тонкие шлейфы лучше отщёлкивать медиатором: пальцами можно порвать", "Unclip thin cables with the pick: fingers can tear them"],
  ["🧴", "Три вида клея: клейкая рамка, B-7000 (сохнет 10 секунд) и термоклей. Игра подскажет, какой лучше", "Three glues: adhesive frame, B-7000 (dries 10 s) and hot glue. The game says which fits"],
  ["🔋", "Если язычок батареи порвался, капни изопропил (7) и подожди", "If a battery tab snaps, drip isopropyl (7) and wait"],
  ["🔬", "На стенде вкладка «Мелкие детали»: стекло камеры, сетка динамика, мембрана кнопки, перенос Face ID на новый экран", "Bench tab Small parts: camera glass, speaker mesh, button membrane, Face ID transfer"],
  ["📋", "Перед выдачей игра напоминает, что ещё не сделано: калибровка, клей, проверка включением, чистка, забытая новая деталь. Кнопка «Сделать» сразу открывает нужное", "Before handing back, the game reminds what is left: calibration, glue, power test, cleaning, a forgotten new part. Do it opens the right place"],
  ["🙂", "После включения мастер подсказывает, что пора откалибровать экран или батарею на стенде", "After power-on your master reminds you to calibrate the screen or battery"],
  ["🖼", "Картинка для друзей: в профиле (P) кнопка делает красивую карточку с твоим мастером и успехами", "Picture for friends: a button in the profile (P) makes a card with your master and stats"],
  ["⚡", "Быстрый старт без заставки и ежедневное сохранение в облако (Меню → Стол и ощущения)", "Quick start without the intro and a daily cloud save (Menu → Desk & feel)"],
  ["🧹", "В онлайн-чате грубые слова заменяются звёздочками", "Rude words in the online chat turn into stars"],
  ["🧑‍🔧", "При первом запуске игра спрашивает, кто работает в мастерской: мужчина или женщина, кожа, причёска, форма", "On first launch the game asks who runs the workshop: man or woman, skin, hair, uniform"],
  ["🙂", "Мастер радуется удачному ремонту и переживает, если забыл отключить батарею", "Your master cheers good repairs and winces if you forget the battery"],
  ["👤", "В профиле (P) теперь портрет мастера и кнопка «Изменить мастера»", "The profile (P) shows your master's portrait with an Edit button"],
  ["📟", "14 новых устройств: карманный питомец, пейджер, кассетный плеер, карманная приставка, робот-игрушка, голо-браслет, умные очки", "14 new devices: pocket pet, pager, cassette player, handheld console, robot toy, holo bracelet, smart glasses"],
  ["🏢", "Заказы от фирм: рабочие аппараты, оплата в полтора раза выше", "Company orders: work devices that pay 1.5x"],
  ["❄️", "Клиенты рассказывают про время года: мороз, дача, пляж, школа", "Customers talk about the season: frost, beach, school"],
  ["👋", "Раз в неделю приходит привет от Мирона, автора игры, и чаевые", "Once a week a hello from Miron, the game's author, with a tip"],
  ["✏️", "Значки в меню, в верхней панели и в заголовках окон теперь нарисованы от руки, а не эмодзи", "Menu, top bar and window title icons are now hand-drawn instead of emoji"],
  ["🎨", "Тёплые цвета значков под стиль стола", "Warm icon colours that match the desk"],
  ["🔍", "Стол сам приближает телефон, детали подсвечиваются под курсором", "The desk zooms to the phone, parts glow under the cursor"],
  ["🔌", "Шлейфы щёлкают при подключении и пружинят при отключении, винты дают искры и отдачу", "Cables click in and spring out, screws spark"],
  ["💡", "Кнопка «Что дальше?» (клавиша ?) подсказывает следующий шаг", "«What next?» button (key ?) shows the next step"],
  ["🪵", "Поверхность стола на выбор: коврик, дерево, металл; тёплая лампа", "Desk surface: mat, wood or metal; warm lamp"],
  ["🎸", "8 новых песен: гитара, флейта, пианино, виолончель, скрипка, вибрафон, джазовое трио", "8 new songs: guitar, flute, piano, cello, violin, vibraphone, jazz trio"],
  ["☰", "Новый чистый интерфейс: вместо 25 значков одна кнопка «Меню» (клавиша Tab) с понятными разделами и подписями.", "New clean interface: one Menu button (Tab) with clear labelled sections instead of 25 icons."],
  ["🧴", "Приклеить деталь теперь просто: на неприклеенной батарее или стекле появляется жёлтая кнопка «Приклеить».", "Gluing is easy now: a yellow Glue it button appears on any unglued battery or glass."],
  ["🧹", "Стол без мусора: пустой лоток и магнитный коврик не рисуют лишние ячейки, мультиметр виден только со щупом.", "A tidy desk: the empty tray and magnetic mat hide unused cells, the multimeter shows only with the probe."],
  ["👧", "Исправлены клиенты: школьницы больше не бывают седыми пенсионерками, а женщины говорят о себе в женском роде.", "Customers fixed: schoolgirls are no longer grey pensioners, and women speak about themselves in the feminine."],
  ["🎬", "Трейлер игры на сайте, новые скриншоты v8, тёмная тема сайта.", "Game trailer on the site, new v8 screenshots, dark site theme."],
  ["🌐", "Страница «Сообщество»: живой рейтинг мастеров, отзывы игроков, моды и дневник разработки.", "Community page: live leaderboard, player reviews, mods and the dev diary."],
  ["🎨", "Новый логотип и талисман Фоня — телефон, который сам себя чинит.", "New logo and the mascot Fonya, the phone that fixes itself."],
  ["📜", "Титры игры (R → Разное или после финала кампании), отчёт об ошибке и анонимная статистика по желанию.", "Game credits (R → Misc or after the campaign finale), bug report and opt-in anonymous stats."],
  ["🛒", "Готовы картинки и тексты для Steam, itch.io, Google Play, RuStore, Яндекс Игр и VK.", "Store images and texts ready for Steam, itch.io, Google Play, RuStore, Yandex Games and VK."],
  ["🎮", "Режимы (клавиша E): хардкор, дзен, реализм, выживание, бесконечный, вдвоём на одном ПК, сценарии с призами, головоломки со схемами, ремонт на скорость.", "Modes (key E): hardcore, zen, realism, survival, endless, hot-seat co-op, scenarios with prizes, circuit puzzles, speed repair."],
  ["🎓", "Обучение: анимированные видеоуроки, пошаговые подсказки, советы настоящего ремонта, энциклопедия деталей с картинками.", "Learning: animated video lessons, step-by-step hints, real repair tips, illustrated parts encyclopedia."],
  ["⌨️", "Поиск по меню Ctrl+K, режимы для дальтоников, скорость игры, автосохранение, инверсия зума.", "Menu search Ctrl+K, colour-blind modes, game speed, autosave, invert zoom."],
  ["🏅", "Трофеи и прогресс (клавиша R): 16 титулов, мастерство по типам устройств (+до 25% к оплате), редкие детали, полка трофеев, серия ежедневных входов, полная статистика.", "Trophies & progress (key R): 16 titles, mastery per device type (up to +25% pay), rare parts, trophy shelf, daily login streak, full stats."],
  ["🖌", "Редактор наклеек 16×16, редактор своих клиентов-историй, моды-правила в JSON без кода.", "16×16 decal editor, custom customer story editor, JSON rule mods with no code."],
  ["🌐", "Онлайн: друзья и статус «в сети», просьба о помощи, гильдии, рейтинги по категориям, испытание дня, общее событие недели, обмен модами, облачное сохранение и код переноса ПК ↔ телефон.", "Online: friends with online status, help requests, guilds, category leaderboards, daily trial, weekly global event, mod exchange, cloud save and PC ↔ phone transfer code."],
  ["🎉", "Праздники по настоящей дате (Новый год, Хэллоуин, день рождения игры), пасхалки, вибрация геймпада, масштаб интерфейса для Steam Deck, отчёт об ошибке из игры.", "Real-date holidays (New Year, Halloween, the game's birthday), easter eggs, gamepad rumble, UI scale for Steam Deck, in-game bug report."],
  ["✨", "Свет и блики на устройстве следуют за мышью, детали плавно поднимаются с тенью при снятии, больше частиц: искры от фена, пыль от кисти, блеск винтов.", "Light and glare on the device follow the mouse, parts lift smoothly with a shadow, more particles: heat gun sparks, brush dust, screw glints."],
  ["🧊", "3D-вид устройства с поворотом мышью (клавиша V).", "3D device view you can rotate with the mouse (V key)."],
  ["🎨", "Окно «Вид и звук» (клавиша X): 6 стилей графики (уютный, неон, пастель, нуар, ретро-плёнка, сочный), чёткость до 4K, уровень частиц.", "Look & sound window (X key): 6 graphics styles (cozy, neon, pastel, noir, retro film, vivid), resolution up to 4K, particle level."],
  ["❄️", "Времена года в окне: снег, листопад, цветение, лето. Люди в очереди стоят в мастерской в полный рост.", "Seasons in the window: snow, falling leaves, blossoms, summer. Waiting customers stand in the shop at full height."],
  ["📸", "Фоторежим (F2) с фильтрами, виньеткой, рамкой-полароидом и подписью.", "Photo mode (F2) with filters, vignette, a polaroid frame and a caption."],
  ["🎵", "3 новых трека, реалистичнее звуки винтов и инструментов, эмбиент улицы (машины, птицы, сверчки, дождь), музыка подстраивается под ситуацию, ведущий радио между треками.", "3 new tracks, more realistic screw and tool sounds, street ambience (traffic, birds, crickets, rain), adaptive music, a radio host between tracks."],
  ["🏢", "Окно «Бизнес и жизнь» (клавиша G): этажи, покраска стен своими руками, витрина, склад запчастей, охрана от ограблений, ночные смены, районы и переезд в другой город.", "Business & life window (G key): floors, paint the walls yourself, showcase, parts warehouse, security against robberies, night shifts, districts and moving to another city."],
  ["📣", "Развитие: курьер, свой сайт мастерской, реклама на радио и ТВ, акции, подарочные сертификаты, франшиза, выставки, конкурс мастеров, своя марка телефонов.", "Growth: courier, your own shop website, radio and TV ads, promos, gift certificates, franchise, expos, repairers' contest, your own phone brand."],
  ["💰", "Деньги: кредиты и ипотека, стартапы, ВинтКоин, премии персоналу, растущая аренда, налоговая проверка, цель «миллионер». Бухгалтерия с графиком.", "Money: loans and mortgage, startups, ScrewCoin, staff bonuses, rising rent, tax audit, the millionaire goal. Books with a chart."],
  ["🧑", "Свой персонаж: внешность, одежда и аксессуары.", "Your own character: looks, clothes and accessories."],
  ["❤️", "Жизнь: энергия и сон, еда, хобби, семья и свадьба, машина и гараж, отпуск.", "Life: energy and sleep, food, hobbies, family and a wedding, car and garage, vacations."],
  ["📱", "Свой телефон мастера с приложениями и соцсетью с подписчиками.", "Your own phone with apps and a social network with followers."],
  ["🏆", "20 новых достижений.", "20 new achievements."],
  ["🎬", "Кампания 2 «Прототип» (окно Q): 8 глав с катсценами, флешбеки 1998 года, злодей-конкурент с сетью «ТехноГрад», инспектор, 4 концовки, одна секретная. Режим «История с начала» (NG+).", "Campaign 2 \"The Prototype\" (Q window): 8 chapters with cutscenes, 1998 flashbacks, a rival chain \"TechnoGrad\", an inspector, 4 endings including a secret one. Story from the start (NG+)."],
  ["✉️", "Ежедневные письма от персонажей: подарки, подсказки и части прототипа.", "Daily letters from characters: gifts, hints and prototype pieces."],
  ["❓", "Расспросы клиента: правильный вопрос находит скрытую поломку. Постоянные клиенты помнят, что ты им чинил.", "Question the customer: the right question reveals a hidden fault. Regulars remember what you fixed."],
  ["📸", "Мошенники с подменой устройства (спасает фото при приёме), клиенты с несколькими устройствами, дети с родителями, иностранцы по-английски, блогеры с роликами.", "Device-swap scammers (an intake photo saves you), customers with several devices, kids with parents, English-speaking tourists, bloggers filming videos."],
  ["⚖️", "Жалобы и суд за плохой ремонт, отзывы на карте города.", "Complaints and court for bad repairs, reviews on the city map."],
  ["💻", "Новые взломы: подбор кода, сниффер пакетов, пароль по подсказкам. Умный дом клиента, баг-баунти недели, свой антивирус «ЩитЛоджи» с доходом.", "New hacks: code breaker, packet sniffer, password from hints. Customer's smart home, weekly bug bounty, your own \"ShieldLogy\" antivirus with income."],
  ["🏆", "15 новых достижений, озвучка сюжетных глав.", "15 new achievements, voiced story chapters."],
  ["📺", "12 новых видов техники: телевизоры, мониторы, принтеры, умные колонки, бритвы, фены, микроволновки, роботы-пылесосы, автомагнитолы, видеорегистраторы, синтезаторы, гитарные педали (36 моделей, 17 новых поломок).", "12 new device types: TVs, monitors, printers, smart speakers, shavers, hair dryers, microwaves, robot vacuums, car radios, dashcams, synths, guitar pedals (36 models, 17 new faults)."],
  ["🧪", "Лаборатория (клавиша Y): ультразвуковая ванна, программатор BIOS, перепайка памяти NAND, восстановление данных за доплату, переделка на USB-C.", "Lab (Y key): ultrasonic bath, BIOS programmer, NAND replacement, paid data recovery, USB-C conversion."],
  ["⚡", "Лабораторный блок питания: ток подсказывает поломку, короткое замыкание ищется по нагреву конденсатора.", "Bench power supply: current draw hints at the fault, find shorts by a heating capacitor."],
  ["🌡", "Паяльная станция: температура, флюсы, припои, износ и замена жала.", "Soldering station: temperature, fluxes, solders, tip wear and replacement."],
  ["📹", "Ремонт по видеосвязи, срочные заказы за двойную цену, брак запчастей с возвратом поставщику, оригинальные экраны.", "Video-call repairs, urgent jobs at double price, defective parts returned to the supplier, original screens."],
  ["🔩", "Винты падают на пол — ищи с фонариком. Магнитный коврик со схемой винтов, инструменты разных марок, крафт инструментов из утиля.", "Screws drop on the floor: find them with a flashlight. Magnetic mat with a screw map, tool brands, crafting tools from scrap."],
  ["🏆", "14 новых достижений.", "14 new achievements."],
  ['📱', 'Сенсорное управление: тап, удержание с ведением, долгое нажатие для меню детали, два пальца для зума. Играй на планшете и телефоне.', 'Touch controls: tap, hold and drag, long press for the part menu, two fingers to zoom. Play on tablets and phones.'],
  ['💻', 'Новые версии: Android (.apk), Mac (Intel и M1–M4), Linux (AppImage и .deb). Ссылки на сайте.', 'New versions: Android (.apk), Mac (Intel and M1–M4), Linux (AppImage and .deb). Links on the website.'],
  ['🛋', 'После работы (клавиша N): своя квартира. Гитара (ритм-игра), кухня (готовка), удочка (рыбалка), игровой автомат (аркада), диван для отдыха.', 'After work (N key): your own apartment. Guitar (rhythm game), kitchen (cooking), fishing rod, arcade machine, a sofa to rest.'],
  ['🚶', 'Прогулки по городу: парк, набережная, рынок, кафе, площадь. Случайные встречи и находки.', 'Walks around town: park, embankment, market, café, square. Random encounters and finds.'],
  ['🤝', 'Дружба с постоянными клиентами: подарки, уровни дружбы, лучшие друзья приводят клиентов.', 'Friendships with regulars: gifts, friendship levels, best friends bring customers.'],
  ['🎟', 'Бесплатный сезонный пропуск: 20 уровней наград, новый сезон каждые 28 дней.', 'A free season pass: 20 reward tiers, a new season every 28 days.'],
  ['🎵', 'Плейлисты и музыка по времени суток.', 'Playlists and music by time of day.'],
  ['🐕', 'Клиенты с питомцами: собака, кошка, попугай, хомяк и щенок мешают работать. Угости питомца, и он успокоится.', 'Customers with pets: a dog, cat, parrot, hamster or puppy gets in your way. Give it a treat to calm it down.'],
  ['📈', 'Окно «Дела и деньги» (клавиша L): биржа с пятью компаниями, инфляция, оптовая карта, страховка, банкротство.', 'Business window (L key): a stock market with five companies, inflation, a wholesale card, insurance, bankruptcy.'],
  ['🧺', 'Коллекции: монеты, SIM-карты, наклейки и записки, которые находятся внутри устройств.', 'Collections: coins, SIM cards, stickers and notes found inside devices.'],
  ['📜', 'Сертификаты мастера по семействам устройств (+5%) и престиж на последнем уровне (+10% навсегда).', 'Master certificates per device family (+5%) and prestige at the top level (+10% forever).'],
  ['🧩', 'Окно «Удобство» (клавиша U): 3 слота сохранений, сохранение в файл и обратно, переназначение клавиш, три уровня сложности.', 'Comfort window (U key): 3 save slots, save to a file and back, key rebinding, three difficulty levels.'],
  ['↶', 'Ctrl+Z отменяет последнее действие с устройством. F2 — фоторежим, снимок стола в PNG.', 'Ctrl+Z undoes your last action on a device. F2 is photo mode: saves the desk as a PNG.'],
  ['✏️', 'Редакторы: создай своё устройство (основа, название, цвета) и своего клиента (внешность, характер, приветствие). Они начнут приходить в мастерскую.', 'Editors: create your own device (base, name, colours) and your own customer (look, personality, greeting). They will start visiting your shop.'],
  ['📦', 'Моды: выгрузи свои творения в файл и поделись с другом, загрузи чужой мод.', 'Mods: export your creations to a file and share them, load a friend\'s mod.'],
  ['🐞', 'Исправлено: сюжетные клиенты, звёзды и жалобы по гарантии теперь приходят и после обучения.', 'Fixed: story customers, stars and warranty complaints now show up after the tutorial too.'],
  ['📖', 'Сюжетная кампания «Тени района» (клавиша K): 8 глав, выборы, три концовки. Капитан полиции, хакер Ноль и барыга Шрам.', 'Story campaign "Shadows of the district" (K key): 8 chapters, choices, three endings. A police captain, the hacker Zero and the fence Scar.'],
  ['💻', 'Новые взломы: сканер портов, дешифратор, файрвол. Три уровня сложности, тренировка в журнале.', 'New hacks: port scanner, decryptor, firewall. Three difficulty levels, practice in the journal.'],
  ['📵', 'Краденые телефоны: проверяй IMEI, сдавай полиции или чини молча, но тогда может прийти проверка.', 'Stolen phones: check the IMEI, report to the police or fix quietly, but an inspection may come.'],
  ['🏠', 'Своя мастерская (клавиша W): мебель на сетке, новые комнаты (склад, комната отдыха, второй стол, учебный класс), вывеска с цветом и значком.', 'Your own workshop (W key): furniture on a grid, new rooms (storage, rest room, second desk, classroom), a sign with colour and icon.'],
  ['👷', 'Работники и ученики: нанимай мастеров, они чинят сами и приносят деньги; ученики растут в мастеров. Филиалы в районах города.', 'Workers and apprentices: hire techs who repair on their own and earn money; apprentices grow into techs. Branches in city districts.'],
  ['🪴', 'Уют: растения надо поливать, рыбок кормить, мастерскую убирать (мини-игра), кофе ускоряет руки, выходной день.', 'Coziness: water plants, feed fish, clean the workshop (mini-game), coffee speeds up hands, take a day off.'],
  ['🧑‍🔧', 'Свой мастер: лицо, причёска, борода, очки, форма.', 'Your own master: face, hair, beard, glasses, uniform.'],
  ['🛸', '36 новых устройств 12 типов: наушники, дроны, фотоаппараты, VR-шлемы, фитнес-браслеты, роутеры, геймпады, электронные книги, колонки, пауэрбанки, электросамокаты, планшеты-трансформеры.', '36 new devices of 12 types: earbuds, drones, cameras, VR headsets, fitness bands, routers, gamepads, e-readers, speakers, power banks, e-scooters, convertible tablets.'],
  ['🔬', 'Микропайка на стенде: сломанную деталь можно восстановить под микроскопом, а не покупать новую. Замена термопасты у ноутбуков.', 'Microsoldering at the bench: repair a broken part under the microscope instead of buying a new one. Thermal paste replacement for laptops.'],
  ['🪁', 'Новые поломки: погнутый пропеллер, царапина на объективе, высохшая термопаста.', 'New faults: bent rotor, scratched lens, dry thermal paste.'],
  ['✨', 'Новая графика: настоящий ремонтный коврик, деревянный стол с текстурой, мягкие тени под деталями, блики на стекле, дым от фена, пылинки в свете лампы.', 'New graphics: a real repair mat, textured wooden desk, soft shadows under parts, glass reflections, heat gun smoke, dust motes in the lamp light.'],
  ['🌐', 'Онлайн: живой рейтинг игроков, живой турнир недели, общий чат, обмен деталями и подарки, гости в мастерских, трансляция своего ремонта.', 'Online: live leaderboard, live weekly tournament, global chat, part trading and gifts, workshop visits, stream your repair.'],
  ['🎨', 'Темы оформления (Тёплая, Ночная, Неон, Пастель, Лес, Контраст) и размер текста — в Настройках.', 'Themes (Warm, Night, Neon, Pastel, Forest, Contrast) and text size in Settings.'],
  ['🎮', 'Геймпад: стик — курсор, A — клик, B — назад, X — включить, Y — перевернуть, LB/RB — инструменты.', 'Gamepad: stick = cursor, A = click, B = back, X = power, Y = flip, LB/RB = tools.'],
  ['👤', 'Профиль мастера (P): аватар, статистика, карточка для друзей.', 'Master profile (P): avatar, stats, a card to share.'],
  ['🏆', 'Турнир недели с призами и испытание дня.', 'Weekly tournament with prizes and a daily challenge.'],
  ['📜', 'История версий в игре и вики на сайте.', 'Patch notes in game and a wiki on the site.'],
  ['🏙', 'Город (клавиша M): карта с мастерской, выездами, свалкой, конкурентами, рекламой, телецентром и налоговой.', 'City (key M): a map with your workshop, house calls, junkyard, rivals, advertising, TV center and tax office.'],
  ['🚗', 'Выезды к клиентам: платят в 1.6 раза больше. Свалка: раз в день ищи сломанные устройства.', 'House calls pay 1.6×. Junkyard: dig for broken devices once a day.'],
  ['📺', 'Утренние новости меняют день: ливни, жара, гололёд, распродажи, фестивали.', 'Morning news changes the day: rain, heat, ice, sales, festivals.'],
  ['🏪', 'Конкуренты с рейтингом, реклама, налог 10% раз в неделю, карма влияет на поток клиентов.', 'Rivals with ratings, advertising, 10% weekly tax, karma affects how many customers come.'],
  ['🌡', 'Тепловизор (клавиша I): включи устройство — неисправные детали светятся горячими пятнами.', 'Thermal camera (key I): power the device on and faulty parts glow as hot spots.'],
  ['〰', 'Стенд мастера (клавиша B): осциллограф показывает сигнал каждой детали.', 'Repair bench (key B): the oscilloscope shows the signal of every part.'],
  ['🔥', 'Реболл чипа и перепайка разъёма: новые поломки «отвал чипа» и «разъём шатается» можно починить без замены платы.', 'Chip reballing and port resoldering: new faults (cracked BGA, loose port) can be fixed without replacing the board.'],
  ['🎯', 'Калибровка: после замены экрана, батареи или стиков откалибруй их на стенде, иначе минус звезда.', 'Calibration: after replacing a screen, battery or sticks, calibrate them at the bench or lose a star.'],
  ['🧩', 'Копии деталей: в 2 раза дешевле, но бывают с браком, и клиент может заметить. Лупа находит подделки.', 'Copied parts: half the price, but some are faulty and customers may notice. The loupe spots fakes.'],
  ['🔧', 'Износ инструментов: полоска под иконкой, обслуживание на стенде.', 'Tool wear: a bar under each icon, service tools at the bench.'],
  ['🙂', 'Живые лица: плавное моргание, эмоции (злость, грусть со слезой, радость), покачивание головы, одежда: рубашки, пиджаки, свитера, худи, платья, костюмы.', 'Living faces: smooth blinking, emotions (anger, sadness with a tear, joy), head sway, clothes: shirts, jackets, sweaters, hoodies, dresses, suits.'],
  ['⭐', '10 вымышленных звёзд-пародий: поп-король, рэпер, блогерша, стример, телеповар и другие. Платят щедро и прибавляют славу.', '10 fictional celebrity parodies: a pop king, a rapper, a blogger, a streamer, a TV chef and more. They pay well and add fame.'],
  ['📖', 'Сюжетные клиенты: студентка Аня, дед Петрович и конкурент Олег возвращаются с продолжением истории.', 'Story customers: student Anya, Grandpa Petrovich and rival Oleg come back to continue their stories.'],
  ['🛡️', 'Жалобы и гарантия: после плохого ремонта клиент может вернуться — чини бесплатно.', 'Complaints & warranty: after a bad repair a customer may return; fix it for free.'],
  ['⚠', 'Проверка сборки: незакрученные винты и незащёлкнутые шлейфы подсвечиваются, крышку не закрыть поверх них. Клавиша C — проверить всё.', 'Assembly check: loose screws and unplugged cables glow, you cannot close a cover over them. Press C to check everything.'],
  ['📱', 'Своя ОС у каждой марки: экран блокировки, пароль клиента, сервисный код *#0*#.', 'Every brand has its own OS: lock screen, customer password, service code *#0*#.'],
  ['💬', 'Личные фото, переписки и заметки клиентов (можно не смотреть — так честнее).', 'Customers\' private photos, chats and notes (you may choose not to look).'],
  ['🧪', 'Новые тесты: Wi-Fi и Bluetooth, GPS, отпечаток, график батареи, кабели, антивирус, прошивка, сброс, звонок, мелодии.', 'New tests: Wi-Fi & Bluetooth, GPS, fingerprint, battery graph, cables, antivirus, firmware, reset, test call, ringtones.'],
  ['🎮', '22 мини-игры прямо на телефонах клиентов.', '22 mini-games right on customers\' phones.'],
];
function showWhatsNew() {
  modal(`<h2>✨ ${tr('Что нового', "What's new")} <small>v${GAME_VER}</small></h2><div class="wn">${WHATS_NEW.map(w => `<div><span>${w[0]}</span><p>${esc(tr(w[1], w[2]))}</p></div>`).join('')}</div><button class="btn pri" id="wnOk" style="margin-top:14px;width:100%">${tr('Круто, играть!', 'Cool, let me play!')}</button>`, () => { $('#wnOk').onclick = closeModal; });
}
setInterval(() => {
  if (typeof UI === 'undefined' || UI.screen !== 'game' || UI.modal || !S || !S.name) return;
  if (S.seenVer === GAME_VER) return;
  if (navigator.webdriver && !location.search.includes('whatsnew')) return;
  S.seenVer = GAME_VER; save(); showWhatsNew();
}, 1500);
