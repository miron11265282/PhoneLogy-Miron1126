// PhoneLogy site script: language, theme, live data, radio, gallery, search
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
let lang = localStorage.getItem('plSiteLang') || ((navigator.language || 'ru').startsWith('ru') ? 'ru' : 'en');
const T = (ru, en) => lang === 'ru' ? ru : en;
const REPO = 'miron11265282/PhoneLogy-Miron1126', DL = `https://github.com/${REPO}/releases/latest/download/`;
const SB = { url: 'https://zzpppkjjajuexqupcvbw.supabase.co', key: 'sb_publishable_tH5659YT99mhzk0edJhu5w_YUxSiD9r' };

/* ---------- data ---------- */
const SONGS = [
 ['workshop-morning', 'Утро в мастерской', 'Morning in the Workshop', 'guitar', 114], ['warm-iron', 'Тёплый паяльник', 'Warm Soldering Iron', 'lounge', 125], ['rain-outside', 'Дождь за окном', 'Rain Outside', 'calm', 145],
 ['friday-evening', 'Пятничный вечер', 'Friday Evening', 'folk', 88], ['last-bus', 'Последний автобус', 'The Last Bus', 'waltz', 106], ['cat-on-boards', 'Кот на стопке плат', 'Cat on a Stack of Boards', 'fun', 96],
 ['old-radio', 'Старое радио', 'Old Radio', 'jazz', 82], ['way-home', 'Дорога домой', 'The Way Home', 'guitar', 135], ['short-break', 'Перерыв', 'Short Break', 'lounge', 119], ['first-snow', 'Первый снег', 'First Snow', 'calm', 137],
 ['market-day', 'Базарный день', 'Market Day', 'folk', 96], ['night-shift', 'Ночная смена', 'Night Shift', 'jazz', 101],
 ['r13-morning-coffee', 'Утренний кофе', 'Morning Coffee', 'bossa', 104], ['r13-soldering-blues', 'Блюз паяльника', 'Soldering Blues', 'jazz', 110], ['r13-sunny-window', 'Солнечное окно', 'Sunny Window', 'folk', 93],
 ['r13-quiet-street', 'Тихая улица', 'Quiet Street', 'calm', 145], ['r13-screwdriver-waltz', 'Вальс отвёртки', 'Screwdriver Waltz', 'waltz', 98], ['r13-city-lights', 'Огни города', 'City Lights', 'lounge', 116],
 ['r13-old-photos', 'Старые фотографии', 'Old Photos', 'calm', 141], ['r13-grandma-parcel', 'Посылка от бабушки', 'Parcel from Grandma', 'fun', 93], ['r13-evening-tram', 'Вечерний трамвай', 'Evening Tram', 'jazz', 88],
 ['r13-windowsill-flower', 'Цветок на подоконнике', 'Windowsill Flower', 'guitar', 123], ['r13-leaves-in-the-yard', 'Листопад во дворе', 'Leaves in the Yard', 'calm', 138], ['r13-repair-groove', 'Ремонтный грув', 'Repair Groove', 'lounge', 96],
 ['r13-harbour-wind', 'Ветер с гавани', 'Harbour Wind', 'waltz', 110], ['r13-snowy-roofs', 'Заснеженные крыши', 'Snowy Roofs', 'calm', 153], ['r13-neighbours', 'Соседи', 'Neighbours', 'folk', 85],
 ['r13-lamp-light', 'Свет лампы', 'Lamp Light', 'calm', 146], ['r13-saturday-fair', 'Субботняя ярмарка', 'Saturday Fair', 'folk', 84], ['r13-stars-over-roof', 'Звёзды над крышей', 'Stars over the Roof', 'calm', 137],
 ['r13-late-customer', 'Поздний клиент', 'Late Customer', 'jazz', 106], ['r13-home-again', 'Снова дома', 'Home Again', 'guitar', 119], ['r13-storm-outside', 'Гроза за окном', 'Storm Outside', 'calm', 127], ['r13-first-customer', 'Первый клиент', 'First Customer', 'bossa', 100],
 ['r15-plug-and-play', 'Подключи и играй', 'Plug and Play', 'fun', 87],
 ['r15-monitor-glow', 'Свет монитора', 'Monitor Glow', 'lounge', 122],
 ['r15-cello-in-the-attic', 'Виолончель на чердаке', 'Cello in the Attic', 'strings', 146],
 ['r15-paris-workshop', 'Мастерская в Париже', 'Paris Workshop', 'waltz', 94],
 ['r15-flute-and-rain', 'Флейта и дождь', 'Flute and Rain', 'calm', 141],
 ['r15-midnight-sax', 'Полуночный саксофон', 'Midnight Sax', 'jazz', 124],
 ['r15-muted-trumpet', 'Труба с сурдиной', 'Muted Trumpet', 'jazz', 102],
 ['r15-clarinet-window', 'Кларнет у окна', 'Clarinet by the Window', 'calm', 116],
 ['r15-vibraphone-dots', 'Точки вибрафона', 'Vibraphone Dots', 'lounge', 96],
 ['r15-marimba-market', 'Рынок маримбы', 'Marimba Market', 'world', 85],
 ['r15-oboe-morning', 'Утро гобоя', 'Oboe Morning', 'strings', 138],
 ['r15-harmonica-road', 'Губная гармошка в дороге', 'Harmonica Road', 'folk', 96],
 ['r15-banjo-porch', 'Банджо на крыльце', 'Banjo Porch', 'folk', 87],
 ['r15-celesta-lullaby', 'Колыбельная челесты', 'Celesta Lullaby', 'calm', 237],
 ['r15-kalimba-garden', 'Сад калимбы', 'Kalimba Garden', 'world', 114],
 ['r15-steel-pan-sunset', 'Закат на стил-пэне', 'Steel Pan Sunset', 'world', 91],
 ['r15-koto-snow', 'Кото и снег', 'Koto and Snow', 'world', 145],
 ['r15-skill-tree', 'Древо мастера', 'Master Tree', 'strings', 112],
 ['r15-browser-tabs', 'Вкладки браузера', 'Browser Tabs', 'fun', 88],
 ['r15-headphones-on', 'Наушники надеты', 'Headphones On', 'guitar', 112],
 ['r15-robot-dog-walk', 'Прогулка с робопсом', 'Robot Dog Walk', 'fun', 81],
 ['r15-hologram-waltz', 'Вальс голограммы', 'Hologram Waltz', 'waltz', 106],
 ['r15-studio-mic', 'Студийный микрофон', 'Studio Mic', 'bossa', 102],
 ['r15-last-light', 'Последний свет', 'Last Light', 'guitar', 133]];
const INSTR = { 'r15-plug-and-play': ['пиццикато, маримба', 'pizzicato, marimba'], 'r15-monitor-glow': ['электропиано, вибрафон', 'electric piano, vibraphone'], 'r15-cello-in-the-attic': ['виолончель, фортепиано', 'cello, piano'], 'r15-paris-workshop': ['аккордеон', 'accordion'], 'r15-flute-and-rain': ['флейта, арфа', 'flute, harp'], 'r15-midnight-sax': ['альт-саксофон, контрабас', 'alto sax, double bass'], 'r15-muted-trumpet': ['труба с сурдиной', 'muted trumpet'], 'r15-clarinet-window': ['кларнет, фортепиано', 'clarinet, piano'], 'r15-vibraphone-dots': ['вибрафон', 'vibraphone'], 'r15-marimba-market': ['маримба, гитара', 'marimba, guitar'], 'r15-oboe-morning': ['гобой, струнные', 'oboe, strings'], 'r15-harmonica-road': ['губная гармошка, гитара', 'harmonica, guitar'], 'r15-banjo-porch': ['банджо', 'banjo'], 'r15-celesta-lullaby': ['челеста', 'celesta'], 'r15-kalimba-garden': ['калимба', 'kalimba'], 'r15-steel-pan-sunset': ['стил-пэн, гитара', 'steel pan, guitar'], 'r15-koto-snow': ['кото, флейта', 'koto, flute'], 'r15-skill-tree': ['фортепиано, струнные', 'piano, strings'], 'r15-browser-tabs': ['электропиано, маримба', 'electric piano, marimba'], 'r15-headphones-on': ['нейлоновая и джаз-гитара', 'nylon and jazz guitar'], 'r15-robot-dog-walk': ['пиццикато, кларнет', 'pizzicato, clarinet'], 'r15-hologram-waltz': ['вибрафон, скрипка', 'vibraphone, violin'], 'r15-studio-mic': ['гитара, саксофон', 'guitar, sax'], 'r15-last-light': ['стальная гитара, виолончель', 'steel guitar, cello'], 'r13-morning-coffee': ['флейта, нейлоновая гитара', 'flute, nylon guitar'], 'r13-soldering-blues': ['тенор-саксофон, контрабас, щётки', 'tenor sax, upright bass, brushes'], 'r13-sunny-window': ['гармошка, акустика', 'harmonica, acoustic guitar'], 'r13-quiet-street': ['кларнет, фортепиано', 'clarinet, piano'], 'r13-screwdriver-waltz': ['аккордеон, вальс', 'accordion waltz'], 'r13-city-lights': ['вибрафон, электропиано', 'vibraphone, e-piano'], 'r13-old-photos': ['арфа, гобой', 'harp, oboe'], 'r13-grandma-parcel': ['пиццикато, кларнет', 'pizzicato, clarinet'], 'r13-evening-tram': ['труба с сурдиной', 'muted trumpet'], 'r13-windowsill-flower': ['нейлон, флейта', 'nylon guitar, flute'], 'r13-leaves-in-the-yard': ['виолончель, фортепиано', 'cello, piano'], 'r13-repair-groove': ['родес, чистая гитара', 'Rhodes, clean guitar'], 'r13-harbour-wind': ['скрипка, вальс', 'fiddle waltz'], 'r13-snowy-roofs': ['фортепиано', 'piano'], 'r13-neighbours': ['банджо, акустика', 'banjo, acoustic'], 'r13-lamp-light': ['виолончель', 'cello'], 'r13-saturday-fair': ['аккордеон, гитара', 'accordion, guitar'], 'r13-stars-over-roof': ['арфа, флейта', 'harp, flute'], 'r13-late-customer': ['альт-саксофон', 'alto sax'], 'r13-home-again': ['стальная гитара, фортепиано', 'steel guitar, piano'], 'r13-storm-outside': ['соло фортепиано', 'solo piano'], 'r13-first-customer': ['босса-нова, вибрафон', 'bossa nova, vibraphone'] };
const GEN = [['all', 'Все', 'All'], ['strings', 'Струнные и духовые', 'Strings & winds'], ['world', 'Со всего мира', 'World'], ['calm', 'Спокойное', 'Calm'], ['guitar', 'Гитара', 'Guitar'], ['jazz', 'Джаз', 'Jazz'], ['lounge', 'Лаунж', 'Lounge'], ['bossa', 'Босса-нова', 'Bossa nova'], ['folk', 'Фолк', 'Folk'], ['waltz', 'Вальс', 'Waltz'], ['fun', 'Весёлое', 'Upbeat']];
const FAULTS = [
 ['Экран разбит', 'Cracked screen', 'дисплей', 'display', 'фен → присоска → медиатор, новый экран', 'heat gun → suction cup → pick, new screen', 2],
 ['Полосы на экране', 'Lines on screen', 'дисплей / шлейф', 'display / flex', 'проверить шлейф, заменить экран', 'check the flex, replace the screen', 2],
 ['Треснула задняя крышка', 'Cracked back glass', 'стекло спинки', 'back glass', 'фен подольше, новая крышка, клей', 'longer heat, new back, glue', 2],
 ['Быстро садится', 'Battery drains fast', 'аккумулятор', 'battery', 'мультиметр, замена батареи', 'multimeter, new battery', 1],
 ['Корпус вздулся', 'Swollen body', 'аккумулятор', 'battery', 'аккуратно вскрыть, заменить батарею', 'open gently, replace battery', 2],
 ['Плохо заряжается', 'Charging issues', 'разъём', 'port', 'кисть + изопропил', 'brush + isopropyl', 1],
 ['Не заряжается', 'Not charging', 'разъём / нижняя плата', 'port / sub-board', 'мультиметр, замена разъёма', 'multimeter, new port', 2],
 ['Нет микрофона и зарядки', 'No mic and no charging', 'шлейф', 'flex cable', 'замена шлейфа', 'new flex cable', 3],
 ['Нет звука', 'No sound', 'динамик', 'speaker', 'мультиметр, новый динамик', 'multimeter, new speaker', 1],
 ['Тихий, хрипит', 'Quiet, crackling', 'динамик', 'speaker', 'кисть, почистить сетку', 'brush the grille', 1],
 ['Не работает камера', 'Camera does not work', 'камера', 'camera', 'проверить, заменить модуль', 'test and replace the module', 2],
 ['Был в воде', 'Water damage', 'плата', 'board', 'изопропил, кисть, тепловизор', 'isopropyl, brush, thermal camera', 3],
 ['Нет вибрации', 'No vibration', 'вибромотор', 'taptic', 'замена вибромотора', 'new vibration motor', 1],
 ['Не включается', 'Will not turn on', 'контакты / плата', 'contacts / board', 'почистить контакты, стенд B', 'clean contacts, bench B', 3],
 ['Греется плата', 'Board gets hot', 'плата', 'board', 'тепловизор I, найти и заменить элемент', 'thermal I, find and swap the part', 3],
 ['Чип отвалился', 'Chip lifted', 'плата', 'board', 'реболл на стенде', 'reball on the bench', 3],
 ['Забыт пароль', 'Forgot passcode', 'система', 'system', 'сервисное меню O (только владельцу!)', 'service menu O (owner only!)', 2],
 ['Ноутбук шумит', 'Laptop is loud', 'кулер', 'fan', 'почистить кулер, термопаста', 'clean the fan, new paste', 1],
 ['Залипают кнопки', 'Sticky buttons', 'клавиатура', 'keyboard', 'изопропил и кисть', 'isopropyl and brush', 1],
 ['Часы не держат заряд', 'Watch will not hold charge', 'аккумулятор', 'battery', 'тонкий фен, маленькая батарея', 'gentle heat, tiny battery', 2],
 ['Джойстик дрейфует', 'Stick drift', 'стик', 'stick', 'замена стика', 'new stick module', 2],
 ['Наушник молчит', 'Earbud silent', 'динамик', 'driver', 'кисть, замена динамика', 'brush, new driver', 2]];
const KEYS = [['1–0', 'Инструменты: рука, отвёртка, фен…', 'Tools: hand, screwdriver, heat gun…'], ['F', 'Перевернуть устройство', 'Flip the device'], ['T', 'Включить и проверить', 'Power test'], ['H', 'Подсказки', 'Hints'], ['Z', 'Сбросить вид', 'Reset view'], ['J', 'Журнал', 'Journal'], ['O', 'Сервисное меню', 'Service menu'], ['C', 'Помощник', 'Assist'], ['B', 'Стенд', 'Bench'], ['I', 'Тепловизор', 'Thermal camera'], ['M', 'Город', 'City'], ['P', 'Профиль', 'Profile'], ['W', 'Мастерская', 'Workshop'], ['K', 'История', 'Story'], ['U', 'Удобство', 'Comfort'], ['L', 'Дела и деньги', 'Business'], ['N', 'После работы', 'After work'], ['Ctrl+Z', 'Отменить шаг', 'Undo a step'], ['F2', 'Фото мастерской', 'Workshop photo'], ['F11', 'Окно / весь экран', 'Window / fullscreen'], ['Esc', 'Закрыть окно', 'Close window'], ['Пробел', 'Пауза в мини-игре', 'Pause a mini-game', 'Space'], ['R', 'Мини-игру заново', 'Restart a mini-game'], ['Колёсико', 'Приблизить телефон', 'Zoom the phone', 'Wheel'], ['Ср. кнопка', 'Колесо действий', 'Action wheel', 'Middle click']];
const TIPS = [['Сначала прогрей клей феном — тогда присоска поднимет экран без трещин.', 'Warm the glue first — then the suction cup lifts the screen without cracks.'], ['Мультиметр (8) честно скажет, что умерло: не меняй детали наугад.', 'The multimeter (8) tells you what is dead: do not swap parts at random.'], ['Винты откручиваются, если просто провести по ним мышью.', 'Screws come out if you just sweep the mouse over them.'], ['Перед сборкой капни клей (0) — иначе клиент вернётся с отклеенным экраном.', 'Add glue (0) before closing — or the customer comes back with a loose screen.'], ['Торгуйся мягко: вежливые клиенты оставляют чаевые.', 'Haggle gently: polite customers leave tips.'], ['Зелёные точки на карте города — там тебя сегодня ждут.', 'Green dots on the city map show where someone waits today.'], ['Пробел ставит любую мини-игру на паузу, R начинает заново.', 'Space pauses any mini-game, R restarts it.'], ['Колесо действий открывается средней кнопкой мыши или долгим нажатием.', 'Open the action wheel with a middle click or a long press.'], ['Уют мастерской влияет на настроение клиентов — купи лампу и растение.', 'Workshop cosiness lifts customer mood — buy a lamp and a plant.'], ['Сохранения можно выгрузить в файл: Удобство (U) → Сохранения.', 'You can export saves to a file: Comfort (U) → Saves.'], ['Ночью клиенты реже, зато истории соседей интереснее.', 'Fewer customers at night, but the neighbours’ stories get better.'], ['В радио можно добавить свои mp3 — они остаются только у тебя.', 'Add your own mp3s to the radio — they stay on your computer only.'], ['Тепловизор (I) покажет горячую точку на плате за секунду.', 'The thermal camera (I) finds a hot spot on the board in a second.'], ['Не знаешь, что делать дальше? Кнопка «Что дальше?» слева подскажет.', 'Stuck? The “What next?” button on the left will tell you.'], ['Краденый телефон лучше проверить по IMEI, прежде чем браться.', 'Check a stolen phone by IMEI before taking the job.'], ['Тёмная тема и крупный текст — в настройках, раздел «Удобство».', 'Dark theme and large text live in Settings → Convenience.']];
const GLOSS = [['Шлейф', 'Flex cable', 'Тонкая гибкая лента с дорожками: соединяет экран, камеру или разъём с платой.', 'A thin bendy ribbon that links the screen, camera or port to the board.'], ['Реболл', 'Reball', 'Перекатка шариков припоя под чипом, чтобы он снова держался на плате.', 'Re-applying solder balls under a chip so it sits on the board again.'], ['Изопропил', 'Isopropyl', 'Спирт для чистки плат и разъёмов. Быстро испаряется и не проводит ток.', 'Alcohol for cleaning boards and ports. Evaporates fast, does not conduct.'], ['Тепловизор', 'Thermal camera', 'Показывает, какая деталь греется. Так находят короткое замыкание.', 'Shows which part heats up. That is how you find a short.'], ['Медиатор', 'Pick', 'Пластиковая лопатка: проводишь по краю, чтобы разрезать клей.', 'A plastic pick you slide along the edge to cut the glue.'], ['Тачскрин', 'Touchscreen', 'Сенсорный слой поверх матрицы. Иногда ломается отдельно от картинки.', 'The touch layer above the panel. It can break on its own.'], ['Вибромотор', 'Taptic motor', 'Маленький моторчик, который вибрирует при звонке.', 'The tiny motor that buzzes on a call.'], ['Нижняя плата', 'Sub-board', 'Отдельная плата с разъёмом и микрофоном у старых моделей.', 'A separate small board with the port and mic on older models.'], ['IMEI', 'IMEI', 'Номер телефона в сети. По нему видно, не краденый ли он.', 'The phone’s network ID. It tells you if a phone is stolen.'], ['Стенд', 'Bench', 'Рабочее место для пайки, реболла и калибровки (клавиша B).', 'The station for soldering, reballing and calibration (key B).'], ['Уют', 'Cosiness', 'Очки мастерской за мебель и порядок. Делает клиентов добрее.', 'Workshop points for furniture and tidiness. Makes customers kinder.'], ['Репутация района', 'District reputation', 'Сколько тебя любят в каждой части города. Открывает заказы.', 'How much each part of town loves you. Unlocks jobs.']];
const SEARCH = [];

/* ---------- language ---------- */
function apply() {
  document.documentElement.lang = lang; $$('[data-ru]').forEach(e => e.innerHTML = e.dataset[lang]); $$('[data-ph-ru]').forEach(e => e.placeholder = e.dataset['ph' + (lang === 'ru' ? 'Ru' : 'En')]);
  $('#lang').textContent = lang === 'ru' ? 'EN' : 'RU'; document.title = T('PhoneLogy — уютная мастерская по ремонту телефонов', 'PhoneLogy — a cozy phone repair workshop');
  fillNew(); renderSongs(); renderFaults(); renderKeys(); renderGloss(); tip(0); live(); detectOS(); buildIndex(); if (typeof LB !== 'undefined') board();
}
$('#lang').onclick = () => { lang = lang === 'ru' ? 'en' : 'ru'; localStorage.setItem('plSiteLang', lang); apply(); };

/* ---------- theme ---------- */
const themeIco = { light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg>', dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' };
function setTheme(t) { document.documentElement.dataset.theme = t; localStorage.setItem('plSiteTheme', t); $('#theme').innerHTML = themeIco[t]; }
setTheme(localStorage.getItem('plSiteTheme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
$('#theme').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

/* ---------- small things ---------- */
$('.burger').onclick = () => $('.nav').classList.toggle('open'); $$('.nav a').forEach(a => a.onclick = () => $('.nav').classList.remove('open'));
function toast(t) { const e = $('.toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 1800); }
addEventListener('scroll', () => { const h = document.documentElement; $('#prog').style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%'; $('#up').classList.toggle('on', h.scrollTop > 900); }, { passive: true });
$('#up').onclick = () => scrollTo({ top: 0 });
$$('[data-copy]').forEach(b => b.onclick = () => { navigator.clipboard.writeText(b.dataset.copy === 'url' ? location.href.split('#')[0] : b.dataset.copy).then(() => toast(T('Скопировано', 'Copied'))); });
$('#share').href = 'https://t.me/share/url?url=' + encodeURIComponent('https://miron11265282.github.io/PhoneLogy-Miron1126/') + '&text=' + encodeURIComponent('PhoneLogy — уютная мастерская по ремонту телефонов');
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.reveal').forEach(e => io.observe(e));
$('#yr').textContent = new Date().getFullYear(); $('#upd').textContent = new Date(document.lastModified).toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'en-GB');

/* ---------- OS detect + download ---------- */
function osName() { const u = navigator.userAgent; if (/Android/i.test(u)) return 'android'; if (/iPhone|iPad/i.test(u)) return 'ios'; if (/Mac/i.test(u)) return 'mac'; if (/Linux/i.test(u)) return 'linux'; return 'win'; }
function detectOS() {
  const os = osName(), M = { win: ['PhoneLogy-Setup.exe', T('Скачать для Windows', 'Download for Windows')], mac: ['PhoneLogy-Mac-arm64.dmg', T('Скачать для Mac', 'Download for Mac')], linux: ['PhoneLogy-Linux.AppImage', T('Скачать для Linux', 'Download for Linux')], android: ['PhoneLogy-Android.apk', T('Скачать для Android', 'Download for Android')], ios: [null, T('На iPhone — играй в браузере', 'On iPhone — play in the browser')] }[os];
  const b = $('#dlMain'); b.querySelector('span').textContent = M[1]; b.href = M[0] ? DL + M[0] : 'play/';
  $$('.plat').forEach(p => { p.classList.toggle('mine', p.dataset.os === os); p.dataset.me = T('твоя система', 'your system'); });
}

/* ---------- live GitHub + Supabase ---------- */
let GH = null;
const mb = b => (b / 1048576).toFixed(0) + ' ' + T('МБ', 'MB');
async function live() {
  try {
    if (!GH) { const [r, g] = await Promise.all([fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100`).then(x => x.json()), fetch(`https://api.github.com/repos/${REPO}`).then(x => x.json())]); let n = 0; const sz = {}; for (const x of r) for (const a of x.assets) { n += a.download_count; if (!sz[a.name]) sz[a.name] = [a.size, a.browser_download_url, x !== r[0] && x.tag_name]; } GH = { n, v: r[0].tag_name, d: r[0].published_at, sz, s: g.stargazers_count, f: g.forks_count }; }
    $('#mVer').textContent = GH.v.replace(/\.0$/, ''); $('#mDate').textContent = new Date(GH.d).toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'en-GB', { day: 'numeric', month: 'long' }); $('#mDl').textContent = GH.n.toLocaleString(); $('#mStar').textContent = GH.s;
    $$('.plat[data-f]').forEach(p => { const s = GH.sz[p.dataset.f]; p.querySelector('.sz').textContent = s ? mb(s[0]) + (s[2] ? ' · ' + s[2] : '') : T('скоро', 'soon'); if (s && s[2]) { p.href = s[1]; const m = $('#dlMain'); if (m && m.href.endsWith('/' + p.dataset.f)) m.href = s[1]; } });
  } catch (e) {}
}
const sbGet = (q, h) => fetch(SB.url + '/rest/v1/' + q, { headers: Object.assign({ apikey: SB.key, Authorization: 'Bearer ' + SB.key }, h || {}) });
let LB = 'fixed';
async function board() {
  const ol = $('#lbList');
  try {
    const r = await (await sbGet(`profiles?select=name,level,earned,fixed&order=${LB}.desc.nullslast&limit=10`)).json(); if (!Array.isArray(r)) throw 0;
    ol.innerHTML = r.map((p, i) => `<li><span class="p">${i + 1}</span><span class="nm">${esc(p.name || T('Мастер', 'Master'))}</span><span class="v">${LB === 'earned' ? '$' + (p.earned || 0).toLocaleString() : LB === 'level' ? T('ур. ', 'lv ') + (p.level || 1) : (p.fixed || 0) + ' ' + T('починок', 'fixes')}</span></li>`).join('') || `<li class="dim">${T('Пока пусто — стань первым!', 'Empty — be the first!')}</li>`;
  } catch (e) { ol.innerHTML = `<li class="dim">${T('Рейтинг сейчас не отвечает. Загляни позже.', 'The board is not answering. Try later.')}</li>`; }
}
async function counts() {
  try {
    const cnt = async q => { const r = await sbGet(q, { Prefer: 'count=exact', Range: '0-0' }); const c = r.headers.get('content-range'); return c ? +c.split('/')[1] : 0; };
    const ago = new Date(Date.now() - 15 * 60000).toISOString();
    const [all, on] = await Promise.all([cnt('profiles?select=id'), cnt(`profiles?select=id&updated_at=gt.${ago}`)]);
    $('#cAll').textContent = all.toLocaleString(); $('#cOn').textContent = on;
    const r = await (await sbGet('profiles?select=fixed&order=fixed.desc.nullslast&limit=1000')).json(); $('#cFix').textContent = r.reduce((s, p) => s + (p.fixed || 0), 0).toLocaleString();
  } catch (e) {}
}
$$('.lead2 .tabs button').forEach(b => b.onclick = () => { LB = b.dataset.lb; $$('.lead2 .tabs button').forEach(x => x.classList.toggle('on', x === b)); board(); });
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/* ---------- radio ---------- */
const au = new Audio(); au.preload = 'none'; au.volume = +(localStorage.getItem('plSiteVol') || .7);
let cur = -1, gen = 'all', order = SONGS.map((_, i) => i), shuf = false;
const fmt = s => isFinite(s) ? Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') : '0:00';
const sName = i => T(SONGS[i][1], SONGS[i][2]);
function renderSongs() {
  $('#chips').innerHTML = GEN.map(g => `<button class="chip ${gen === g[0] ? 'on' : ''}" data-g="${g[0]}">${T(g[1], g[2])}</button>`).join('');
  $$('#chips .chip').forEach(b => b.onclick = () => { gen = b.dataset.g; renderSongs(); });
  const vis = SONGS.map((s, i) => i).filter(i => gen === 'all' || SONGS[i][3] === gen);
  $('#songs').innerHTML = vis.map((i, k) => { const s = SONGS[i], ins = INSTR[s[0]]; return `<li data-i="${i}" class="${i === cur ? 'cur' : ''}"><span class="n">${i === cur && !au.paused ? '♪' : k + 1}</span><span class="t">${esc(sName(i))}<small>${ins ? T(ins[0], ins[1]) + ' · ' : ''}${fmt(s[4])}${s[0].startsWith('r13') ? ' · <b style="color:var(--rust)">' + T('новая', 'new') + '</b>' : ''}</small></span><a href="play/music/${s[0]}.mp3" download title="${T('Скачать mp3 (CC0)', 'Download mp3 (CC0)')}" onclick="event.stopPropagation()">⬇</a></li>`; }).join('');
  $$('#songs li').forEach(li => li.onclick = () => playI(+li.dataset.i));
  $('#cnt').textContent = vis.length + ' ' + T('песен', 'songs'); deck();
}
function deck() {
  const s = SONGS[cur]; $('#tLab').textContent = s ? sName(cur) : T('Выбери песню', 'Pick a song'); $('#tGen').textContent = s ? T(GEN.find(g => g[0] === s[3])[1], GEN.find(g => g[0] === s[3])[2]) + (INSTR[s[0]] ? ' · ' + T(INSTR[s[0]][0], INSTR[s[0]][1]) : '') : 'PhoneLogy Studio · CC0';
  $('#pp').innerHTML = au.paused ? '▶' : '❚❚'; $('.cass').classList.toggle('playing', !au.paused); $('#miniT').textContent = s ? sName(cur) : ''; $('#miniP').innerHTML = au.paused ? '▶' : '❚❚';
  $('#mini').classList.toggle('on', cur >= 0 && !isVisible($('.cass')));
}
const isVisible = e => { const r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
function playI(i) { if (i === cur) { au.paused ? au.play() : au.pause(); return; } cur = i; au.src = 'play/music/' + SONGS[i][0] + '.mp3'; au.play().catch(() => {}); renderSongs(); }
function step(d) { const vis = SONGS.map((s, i) => i).filter(i => gen === 'all' || SONGS[i][3] === gen); if (shuf) return playI(vis[Math.floor(Math.random() * vis.length)]); const k = vis.indexOf(cur); playI(vis[(k + d + vis.length) % vis.length]); }
au.onplay = au.onpause = () => renderSongs(); au.onended = () => step(1);
au.ontimeupdate = () => { $('#pBar i').style.width = (au.currentTime / au.duration * 100 || 0) + '%'; $('#tCur').textContent = fmt(au.currentTime); $('#tDur').textContent = fmt(au.duration); };
$('#pp').onclick = $('#miniP').onclick = () => cur < 0 ? playI(SONGS.length - 22) : au.paused ? au.play() : au.pause();
$('#nx').onclick = $('#miniN').onclick = () => step(1); $('#pv').onclick = () => step(-1);
$('#sh').onclick = () => { shuf = !shuf; $('#sh').style.background = shuf ? 'var(--mus)' : ''; toast(shuf ? T('Вперемешку', 'Shuffle on') : T('По порядку', 'In order')); };
$('#pBar').onclick = e => { const r = e.currentTarget.getBoundingClientRect(); if (au.duration) au.currentTime = (e.clientX - r.left) / r.width * au.duration; };
$('#vol').value = au.volume; $('#vol').oninput = e => { au.volume = +e.target.value; localStorage.setItem('plSiteVol', au.volume); };
addEventListener('scroll', () => { if (cur >= 0) $('#mini').classList.toggle('on', !isVisible($('.cass'))); }, { passive: true });

/* ---------- faults / keys / glossary / tips ---------- */
function renderFaults() {
  const q = ($('#fq').value || '').toLowerCase().trim();
  const ws = q.split(/\s+/).filter(Boolean).map(w => w.length >= 4 ? w.slice(0, -1) : w), rows = FAULTS.filter(f => { const h = f.slice(0, 6).join(' ').toLowerCase(); return ws.every(w => h.includes(w)); });
  $('#ftab').innerHTML = `<tr><th>${T('СИМПТОМ', 'SYMPTOM')}</th><th>${T('ЧТО ВНУТРИ', 'INSIDE')}</th><th>${T('ЧЕМ ЧИНИТЬ', 'HOW TO FIX')}</th><th>${T('СЛОЖН.', 'LEVEL')}</th></tr>` + (rows.map(f => `<tr><td><b>${T(f[0], f[1])}</b></td><td>${T(f[2], f[3])}</td><td>${T(f[4], f[5])}</td><td>${'●'.repeat(f[6])}${'○'.repeat(3 - f[6])}</td></tr>`).join('') || `<tr><td colspan="4">${T('Ничего не нашлось. Попробуй «экран» или «вода».', 'Nothing found. Try “screen” or “water”.')}</td></tr>`);
  $('#fsum').textContent = T(`ИТОГО: ${rows.length} поломок из ${FAULTS.length}`, `TOTAL: ${rows.length} of ${FAULTS.length} faults`);
}
$('#fq').oninput = renderFaults;
function renderKeys() { $('#keys').innerHTML = KEYS.map(k => `<div><kbd>${lang === 'en' && k[3] ? k[3] : k[0]}</kbd><span>${T(k[1], k[2])}</span></div>`).join(''); }
function renderGloss() { $('#gl').innerHTML = GLOSS.map(g => `<div id="g-${g[1].toLowerCase().replace(/\W+/g, '-')}"><dt>${T(g[0], g[1])}</dt><dd>${T(g[2], g[3])}</dd></div>`).join(''); }
let ti = Math.floor(Date.now() / 864e5) % TIPS.length;
function tip(d) { ti = (ti + d + TIPS.length) % TIPS.length; $('#tipT').textContent = T(TIPS[ti][0], TIPS[ti][1]); }
$('#tipN').onclick = () => tip(1);

/* ---------- gallery lightbox ---------- */
const pics = $$('.wall .pol'); let pi = 0;
function lb(i) { pi = (i + pics.length) % pics.length; const p = pics[pi]; $('#lb img').src = p.querySelector('img').dataset.big; $('#lb p').textContent = p.querySelector('figcaption').textContent; $('#lb').classList.add('on'); }
pics.forEach((p, i) => p.onclick = () => lb(i));
$('#lbX').onclick = () => $('#lb').classList.remove('on'); $('#lbP').onclick = () => lb(pi - 1); $('#lbN').onclick = () => lb(pi + 1);
$('#lb').onclick = e => { if (e.target.id === 'lb') $('#lb').classList.remove('on'); };

/* ---------- changelog ---------- */
$('#logMore').onclick = () => { const b = $('.logbox'); b.classList.toggle('open'); $('#logMore').innerHTML = b.classList.contains('open') ? T('Свернуть', 'Collapse') : T('Показать всю историю', 'Show full history'); };
function fillNew() { const h = $('.log h3'), ul = h && h.nextElementSibling; if (ul) { $('#newVer').textContent = h.textContent; $('#newList').innerHTML = ul.innerHTML; } }

/* ---------- search palette ---------- */
function buildIndex() {
  SEARCH.length = 0;
  $$('section[id] h2').forEach(h => SEARCH.push([h.textContent, '#' + h.closest('section').id, T('раздел', 'section')]));
  $$('.cork summary').forEach((s, i) => { s.parentElement.id = 'faq' + i; SEARCH.push([s.textContent, '#faq' + i, 'FAQ', s.parentElement]); });
  GLOSS.forEach(g => SEARCH.push([T(g[0], g[1]) + ' — ' + T(g[2], g[3]), '#g-' + g[1].toLowerCase().replace(/\W+/g, '-'), T('словарик', 'glossary')]));
  FAULTS.forEach(f => SEARCH.push([T(f[0], f[1]) + ' → ' + T(f[4], f[5]), '#faults', T('поломка', 'fault')]));
  KEYS.forEach(k => SEARCH.push([k[0] + ' — ' + T(k[1], k[2]), '#keys-sec', T('клавиша', 'key')]));
  SONGS.forEach((s, i) => SEARCH.push(['♪ ' + sName(i), '#radio', T('песня', 'song'), i]));
}
let spSel = 0;
function spOpen() { $('#sp').classList.add('on'); $('#spI').value = ''; spRender(); setTimeout(() => $('#spI').focus(), 20); }
function spRender() {
  const q = $('#spI').value.toLowerCase().trim(); const r = (q ? SEARCH.filter(s => s[0].toLowerCase().includes(q)) : SEARCH.filter(s => s[2] === T('раздел', 'section'))).slice(0, 12); spSel = Math.min(spSel, r.length - 1);
  $('#spL').innerHTML = r.map((s, i) => `<li><a href="${s[1]}" class="${i === spSel ? 'on' : ''}" data-k="${i}">${esc(s[0])}<small>${s[2]}</small></a></li>`).join('') || `<li class="dim" style="padding:12px 14px">${T('Ничего не нашлось', 'Nothing found')}</li>`;
  $$('#spL a').forEach(a => a.onclick = () => { const s = r[+a.dataset.k]; $('#sp').classList.remove('on'); if (s[3] instanceof Element) s[3].open = true; if (typeof s[3] === 'number') playI(s[3]); });
  spRender.r = r;
}
$('#spI').oninput = () => { spSel = 0; spRender(); };
$('#spI').onkeydown = e => { if (e.key === 'ArrowDown') { spSel++; spRender(); e.preventDefault(); } if (e.key === 'ArrowUp') { spSel = Math.max(0, spSel - 1); spRender(); e.preventDefault(); } if (e.key === 'Enter') { const a = $('#spL a.on'); if (a) { a.click(); location.hash = a.getAttribute('href'); } } };
$('#srch').onclick = spOpen; $('#sp').onclick = e => { if (e.target.id === 'sp') $('#sp').classList.remove('on'); };
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') { if (e.key === 'Escape') { $('#sp').classList.remove('on'); e.target.blur(); } return; }
  if (e.key === '/' || (e.key === 'k' && (e.ctrlKey || e.metaKey))) { e.preventDefault(); spOpen(); }
  else if (e.key === 'Escape') { $('#sp').classList.remove('on'); $('#lb').classList.remove('on'); }
  else if ($('#lb').classList.contains('on') && e.key === 'ArrowRight') lb(pi + 1); else if ($('#lb').classList.contains('on') && e.key === 'ArrowLeft') lb(pi - 1);
});
$('#printKeys').onclick = () => { document.body.dataset.print = 'keys'; print(); };

apply(); board(); counts();
addEventListener('afterprint', () => delete document.body.dataset.print);
