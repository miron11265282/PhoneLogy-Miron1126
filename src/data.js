// ===== DATA =====
const L = o => (o && typeof o === 'object' && 'ru' in o) ? (S.lang === 'en' ? o.en : o.ru) : o;
const tr = (ru, en) => S.lang === 'en' ? en : ru;

// ---- Part kinds ----
const KINDS = {
  backglass:{ru:'Задняя крышка (стекло)',en:'Back glass',price:22},
  cover:{ru:'Задняя крышка',en:'Back cover',price:8},
  plate:{ru:'Пластина NFC/зарядки',en:'NFC / charging plate',price:14},
  speaker:{ru:'Динамик',en:'Loudspeaker',price:16},
  camera:{ru:'Модуль камеры',en:'Camera module',price:38},
  board:{ru:'Материнская плата',en:'Logic board',price:160},
  battery:{ru:'Аккумулятор',en:'Battery',price:20},
  flex:{ru:'Межплатный шлейф',en:'Main flex cable',price:12},
  subboard:{ru:'Нижняя плата с разъёмом',en:'Charging sub-board',price:18},
  display:{ru:'Дисплей',en:'Display',price:55},
  bracket:{ru:'Защита разъёмов',en:'Connector bracket',price:6},
  taptic:{ru:'Вибромотор',en:'Vibration motor',price:14},
  port:{ru:'Шлейф зарядки',en:'Charging port flex',price:18},
  housing:{ru:'Внутренний корпус',en:'Inner housing',price:10},
};

// ---- Device templates (normalized coordinates of a phone, 0..1) ----
// side: which face it is reached from. cov: covered by. base: must be installed before. glue: 'pry' | 'tabs' | 'snap'
const TPL = {
 bk: { // glass back, opens from the back
  view:'back',
  comps:[
   {id:'backglass',kind:'backglass',side:'back',r:[0,0,1,1],z:100,cov:[],base:['plate','speaker','battery'],glue:'pry'},
   {id:'plate',kind:'plate',side:'back',r:[.07,.045,.93,.47],z:80,cov:['backglass'],base:['board'],
     screws:[[.46,.07],[.68,.07],[.88,.075],[.885,.27],[.885,.44],[.52,.448],[.12,.445],[.115,.31]],bit:'ph'},
   {id:'speaker',kind:'speaker',side:'back',r:[.07,.80,.93,.955],z:80,cov:['backglass'],base:['subboard'],
     screws:[[.12,.83],[.88,.83],[.12,.93],[.88,.93]],bit:'ph'},
   {id:'camera',kind:'camera',side:'back',r:[.10,.065,.37,.265],z:60,cov:['plate'],base:['board']},
   {id:'board',kind:'board',side:'back',r:[.07,.045,.93,.47],z:40,cov:['plate','camera'],base:[],screws:[[.72,.17],[.30,.415]],bit:'ph'},
   {id:'battery',kind:'battery',side:'back',r:[.12,.49,.80,.785],z:50,cov:['backglass'],base:[],glue:'tabs'},
   {id:'flex',kind:'flex',side:'back',r:[.835,.41,.905,.835],z:45,cov:['plate','speaker'],base:[]},
   {id:'subboard',kind:'subboard',side:'back',r:[.07,.795,.93,.968],z:40,cov:['speaker'],base:[],screws:[[.30,.885],[.70,.885]],bit:'ph'},
   {id:'display',kind:'display',side:'front',r:[0,0,1,1],z:100,cov:[],base:[],glue:'pry'},
  ],
  conns:[
   {id:'c_bat',host:'board',link:'battery',p:[.60,.432],w:.13,h:.026},
   {id:'c_disp',host:'board',link:'display',p:[.24,.30],w:.15,h:.03},
   {id:'c_flexA',host:'board',link:'flex',p:[.87,.425],w:.075,h:.03},
   {id:'c_flexB',host:'subboard',link:'flex',p:[.87,.815],w:.075,h:.026},
   {id:'c_cam',host:'board',link:'camera',p:[.45,.19],w:.11,h:.028},
  ],
  edge:{port:'usbc',screws:[]},
 },
 fr: { // opens from the front: screen first
  view:'front',
  comps:[
   {id:'display',kind:'display',side:'front',r:[0,0,1,1],z:100,cov:[],base:['bracket','battery','board'],glue:'pry',hinge:true,
     screws:[[.38,1.02],[.62,1.02]],bit:'pl',edgeScrews:true},
   {id:'bracket',kind:'bracket',side:'front',r:[.585,.06,.925,.215],z:70,cov:['display'],base:['board'],
     screws:[[.62,.08],[.89,.08],[.62,.195],[.89,.195]],bit:'tri'},
   {id:'camera',kind:'camera',side:'front',r:[.61,.235,.905,.385],z:60,cov:['display'],base:['board'],screws:[[.76,.245]],bit:'ph'},
   {id:'board',kind:'board',side:'front',r:[.565,.045,.945,.645],z:40,cov:['bracket','camera'],base:[],
     screws:[[.62,.46],[.89,.52],[.89,.415]],bit:'ph'},
   {id:'battery',kind:'battery',side:'front',r:[.075,.10,.53,.80],z:50,cov:['display','taptic'],base:[],glue:'tabs'},
   {id:'taptic',kind:'taptic',side:'front',r:[.075,.82,.42,.925],z:60,cov:['display'],base:['port'],screws:[[.12,.872],[.38,.872]],bit:'ph'},
   {id:'speaker',kind:'speaker',side:'front',r:[.58,.80,.925,.955],z:60,cov:['display'],base:['port'],
     screws:[[.62,.83],[.885,.83],[.885,.93]],bit:'ph'},
   {id:'port',kind:'port',side:'front',r:[.20,.905,.80,.99],z:45,cov:['taptic','speaker'],base:[],screws:[[.44,.95],[.56,.95]],bit:'ph'},
  ],
  conns:[
   {id:'c_bat',host:'board',link:'battery',p:[.645,.17],w:.07,h:.035},
   {id:'c_dsp1',host:'board',link:'display',p:[.74,.10],w:.09,h:.03},
   {id:'c_dsp2',host:'board',link:'display',p:[.83,.155],w:.09,h:.03},
   {id:'c_cam',host:'board',link:'camera',p:[.70,.405],w:.1,h:.026},
   {id:'c_port',host:'board',link:'port',p:[.76,.625],w:.1,h:.026},
  ],
  edge:{port:'light',screws:true},
 },
 cl: { // classic: snap-on cover, removable battery
  view:'back',
  comps:[
   {id:'cover',kind:'cover',side:'back',r:[0,0,1,1],z:100,cov:[],base:['battery'],glue:'snap'},
   {id:'battery',kind:'battery',side:'back',r:[.15,.30,.85,.665],z:80,cov:['cover'],base:['housing']},
   {id:'housing',kind:'housing',side:'back',r:[.035,.03,.965,.97],z:60,cov:['cover','battery'],base:['board'],
     screws:[[.12,.065],[.88,.065],[.09,.50],[.91,.50],[.12,.935],[.88,.935]],bit:'tx'},
   {id:'board',kind:'board',side:'back',r:[.06,.045,.94,.955],z:40,cov:['housing'],base:['display']},
   {id:'display',kind:'display',side:'back',r:[.12,.07,.88,.43],z:20,cov:['board'],base:[]},
  ],
  conns:[ {id:'c_disp',host:'board',link:'display',p:[.50,.47],w:.2,h:.03} ],
  edge:{port:'barrel',screws:[]},
 },
};

// ---- Phone models (fictional look-alikes, no logos) ----
const MODELS = [
 {id:'k33',name:'Kirpich K33',fam:'cl',tier:1,w:240,h:540,r:34,col:'#1f4f7a',frame:'#2b2f36',cam:'none',front:'keys',val:60},
 {id:'n63',name:'Nokla 6300',fam:'cl',tier:1,w:236,h:560,r:26,col:'#9ea4ab',frame:'#3a3f46',cam:'single',front:'keys',val:80},
 {id:'se75',name:'Sonik Erikson K75',fam:'cl',tier:2,w:244,h:548,r:30,col:'#2a2a2e',frame:'#c47a2c',cam:'single',front:'keys',val:95},
 {id:'s9',name:'Samsong Galaxi S9',fam:'bk',tier:2,w:290,h:610,r:40,col:'#5b3b8c',frame:'#8c8fa0',cam:'dualH',front:'punch',val:220},
 {id:'rn9',name:'Xiaomy Redmy Note 9',fam:'bk',tier:2,w:300,h:630,r:38,col:'#2d6b5e',frame:'#3c4448',cam:'square4',front:'punch',val:180},
 {id:'p6',name:'Pixl 6a',fam:'bk',tier:3,w:292,h:612,r:42,col:'#e9e4da',frame:'#2c2c2c',cam:'bar',front:'punch',val:260},
 {id:'p30',name:'Huawai P30',fam:'bk',tier:3,w:286,h:616,r:36,col:'#7fb7d8',frame:'#b9c3cc',cam:'tripleV',front:'drop',val:250},
 {id:'op9',name:'OnePlas 9',fam:'bk',tier:3,w:298,h:630,r:40,col:'#c9d6c4',frame:'#9aa39a',cam:'tripleV',front:'punch',val:300},
 {id:'s23',name:'Samsong Galaxi S23 Ultra',fam:'bk',tier:4,w:306,h:640,r:22,col:'#2f3a33',frame:'#7d847f',cam:'dotted',front:'punch',val:520},
 {id:'a7',name:'aiFone 7',fam:'fr',tier:2,w:270,h:576,r:44,col:'#d9b8a4',frame:'#d9b8a4',cam:'single',front:'home',val:150},
 {id:'ax',name:'aiFone X',fam:'fr',tier:3,w:278,h:584,r:46,col:'#3a3a3d',frame:'#b8bcc2',cam:'dualV',front:'notch',val:280},
 {id:'a11',name:'aiFone 11',fam:'fr',tier:3,w:286,h:596,r:46,col:'#f1d36c',frame:'#f1d36c',cam:'square2',front:'notch',val:330},
 {id:'a13',name:'aiFone 13',fam:'fr',tier:4,w:282,h:590,r:46,col:'#e7b7c4',frame:'#e7b7c4',cam:'diag2',front:'notch',val:420},
 {id:'a15',name:'aiFone 15 Pro',fam:'fr',tier:5,w:282,h:590,r:48,col:'#6d6a63',frame:'#8e8a80',cam:'square3',front:'island',val:640},
];
const MODEL = id => MODELS.find(m => m.id === id);

// ---- Faults ----
// part: kind the fault lives in; fix: 'replace' | 'clean' ; vis: how it can be noticed
const FAULTS = {
 screen_crack:{part:'display',fix:'replace',vis:'look',labor:45,sym:{ru:'Экран разбит',en:'Cracked screen'},
   say:[{ru:'Уронил(а) — и экран теперь в паутине.',en:'I dropped it and now the screen is a spider web.'},{ru:'Экран треснул, палец режу.',en:'The screen cracked, it scratches my finger.'}]},
 screen_lines:{part:'display',fix:'replace',vis:'power',labor:45,sym:{ru:'Полосы на экране',en:'Lines on screen'},
   say:[{ru:'По экрану бегут цветные полосы.',en:'Colored lines run across the screen.'},{ru:'Изображение мигает и полосит.',en:'The picture flickers and shows stripes.'}]},
 back_crack:{part:'backglass',fix:'replace',vis:'look',labor:30,sym:{ru:'Треснула задняя крышка',en:'Cracked back glass'},
   say:[{ru:'Задняя крышка треснула, жалко красоту.',en:'The back glass cracked, such a pity.'}]},
 bat_worn:{part:'battery',fix:'replace',vis:'meter',labor:25,sym:{ru:'Быстро садится',en:'Battery drains fast'},
   say:[{ru:'Садится к обеду, хотя почти не пользуюсь.',en:'It is dead by lunch, though I barely use it.'},{ru:'Выключается на тридцати процентах.',en:'It shuts down at thirty percent.'}]},
 bat_swollen:{part:'battery',fix:'replace',vis:'open',labor:35,sym:{ru:'Корпус вздулся',en:'Swollen body'},
   say:[{ru:'Крышка отходит, телефон будто пухнет.',en:'The back is lifting, the phone seems to be puffing up.'}]},
 port_lint:{part:'port',fix:'clean',vis:'edge',labor:15,sym:{ru:'Плохо заряжается',en:'Charging issues'},
   say:[{ru:'Заряжается только если держать кабель под углом.',en:'It charges only if I hold the cable at an angle.'},{ru:'Кабель не входит до конца.',en:'The cable does not go all the way in.'}]},
 port_broken:{part:'port',fix:'replace',vis:'meter',labor:35,sym:{ru:'Не заряжается',en:'Not charging'},
   say:[{ru:'Совсем не заряжается, перепробовал(а) все кабели.',en:'It does not charge at all, I tried every cable.'}]},
 flex_torn:{part:'flex',fix:'replace',vis:'open',labor:35,sym:{ru:'Не заряжается, нет микрофона',en:'No charging, no mic'},
   say:[{ru:'После падения не заряжается и меня не слышно.',en:'After a fall it will not charge and nobody can hear me.'}]},
 spk_dead:{part:'speaker',fix:'replace',vis:'meter',labor:30,sym:{ru:'Нет звука',en:'No sound'},
   say:[{ru:'Не слышно звонков и музыки вообще.',en:'I cannot hear calls or music at all.'}]},
 spk_dust:{part:'speaker',fix:'clean',vis:'edge',labor:12,sym:{ru:'Тихий, хрипит',en:'Quiet, crackling'},
   say:[{ru:'Звук тихий и хрипит.',en:'The sound is quiet and crackly.'}]},
 cam_dead:{part:'camera',fix:'replace',vis:'meter',labor:40,sym:{ru:'Не работает камера',en:'Camera does not work'},
   say:[{ru:'Камера показывает чёрный экран.',en:'The camera shows a black screen.'},{ru:'Фото размытые, камера трещит.',en:'Photos are blurry and the camera rattles.'}]},
 corrosion:{part:'board',fix:'clean',vis:'open',labor:40,sym:{ru:'Был в воде',en:'Water damage'},
   say:[{ru:'Уронил(а) в воду, теперь глючит.',en:'I dropped it in water, now it glitches.'},{ru:'Искупался вместе со мной в бане.',en:'It took a sauna bath with me.'}]},
 taptic_dead:{part:'taptic',fix:'replace',vis:'meter',labor:25,sym:{ru:'Нет вибрации',en:'No vibration'},
   say:[{ru:'Перестал вибрировать, пропускаю звонки.',en:'It stopped vibrating, I miss calls.'}]},
 contacts_dirty:{part:'housing',fix:'clean',vis:'open',labor:15,sym:{ru:'Не включается',en:'Will not turn on'},
   say:[{ru:'Не включается. Лежал в сыром гараже.',en:'Will not turn on. It sat in a damp garage.'}]},
};
const FAM_FAULTS = {
 cl:['screen_crack','bat_worn','bat_swollen','port_lint','contacts_dirty','corrosion'],
 bk:['screen_crack','screen_lines','back_crack','bat_worn','bat_swollen','port_lint','port_broken','flex_torn','spk_dead','spk_dust','cam_dead','corrosion'],
 fr:['screen_crack','screen_lines','bat_worn','bat_swollen','port_lint','port_broken','spk_dead','spk_dust','cam_dead','corrosion','taptic_dead'],
};
// port fault in bk lives in subboard
const faultPartKind = (fault, fam) => { const k = FAULTS[fault].part; return (k === 'port' && fam === 'bk') ? 'subboard' : k; };

// ---- Tools ----
const TOOLS = [
 {id:'hand',key:'1',ru:'Рука',en:'Hand',tip:{ru:'Брать и ставить детали',en:'Grab and place parts'}},
 {id:'driver',key:'2',ru:'Отвёртка',en:'Screwdriver',tip:{ru:'Зажми на винте',en:'Hold on a screw'}},
 {id:'heat',key:'3',ru:'Фен',en:'Heat gun',tip:{ru:'Води с зажатой кнопкой по клеевой детали',en:'Hold and sweep over a glued part'}},
 {id:'suction',key:'4',ru:'Присоска',en:'Suction cup',tip:{ru:'Зажми на детали и потяни',en:'Press on a part and pull'}},
 {id:'pick',key:'5',ru:'Медиатор',en:'Opening pick',tip:{ru:'Веди по краю / щёлкни по разъёму',en:'Slide along edges / click a connector'}},
 {id:'brush',key:'6',ru:'Кисть',en:'Brush',tip:{ru:'Три грязь и пыль',en:'Scrub dirt and dust'}},
 {id:'ipa',key:'7',ru:'Изопропил',en:'Isopropyl',tip:{ru:'Три коррозию',en:'Scrub corrosion'}},
 {id:'meter',key:'8',ru:'Мультиметр',en:'Multimeter',tip:{ru:'Щёлкни по детали',en:'Click a part'}},
 {id:'loupe',key:'9',ru:'Лупа',en:'Loupe',tip:{ru:'Наведи на деталь',en:'Hover a part'}},
 {id:'glue',key:'0',ru:'Клей',en:'Adhesive',tip:{ru:'Щёлкни по месту клеевой детали',en:'Click where a glued part sits'}},
];
const BITS = {ph:{ru:'Phillips',en:'Phillips'},pl:{ru:'Pentalobe',en:'Pentalobe'},tri:{ru:'Tri-point',en:'Tri-point'},tx:{ru:'Torx T6',en:'Torx T6'}};

// ---- Shop: tools & upgrades ----
const UPG = [
 {id:'bit_tx',cat:'tool',price:0,ru:'Бита Torx T6',en:'Torx T6 bit',d:{ru:'Для старых кнопочных',en:'For classic phones'},own:true},
 {id:'bit_ph',cat:'tool',price:0,ru:'Бита Phillips',en:'Phillips bit',d:{ru:'Самая ходовая',en:'The everyday one'},own:true},
 {id:'bit_pl',cat:'tool',price:90,lvl:2,ru:'Бита Pentalobe',en:'Pentalobe bit',d:{ru:'Нижние винты aiFone',en:'aiFone bottom screws'}},
 {id:'bit_tri',cat:'tool',price:110,lvl:2,ru:'Бита Tri-point',en:'Tri-point bit',d:{ru:'Защита разъёмов aiFone',en:'aiFone connector bracket'}},
 {id:'edriver',cat:'tool',price:260,lvl:3,ru:'Электроотвёртка',en:'Electric screwdriver',d:{ru:'Винты втрое быстрее',en:'Screws 3x faster'}},
 {id:'heat2',cat:'tool',price:220,lvl:3,ru:'Термофен Pro',en:'Pro heat gun',d:{ru:'Клей греется вдвое быстрее',en:'Adhesive heats 2x faster'}},
 {id:'ultra',cat:'tool',price:480,lvl:5,ru:'Ультразвуковая ванна',en:'Ultrasonic cleaner',d:{ru:'Коррозия и пыль уходят в разы быстрее',en:'Corrosion and dust come off much faster'}},
 {id:'micro',cat:'tool',price:380,lvl:4,ru:'Микроскоп',en:'Microscope',d:{ru:'Лупа показывает скрытые неисправности',en:'Loupe reveals hidden faults'}},
 {id:'diag',cat:'tool',price:300,lvl:3,ru:'Диагностическая программа',en:'Diagnostics app',d:{ru:'Тест показывает конкретную деталь',en:'Test names the faulty part'}},
 {id:'laptop',cat:'tool',price:350,lvl:3,ru:'Ноутбук разблокировки',en:'Unlock laptop',d:{ru:'Открывает заказы на разблокировку',en:'Unlocks unlock jobs'}},
 {id:'laptop2',cat:'tool',price:700,lvl:6,ru:'Скрипты «Тени»',en:'Shadow scripts',d:{ru:'Больше попыток и подсказок при взломе',en:'More attempts and hints when unlocking'}},
 {id:'vinyl',cat:'tool',price:150,lvl:2,ru:'Плоттер плёнки',en:'Vinyl cutter',d:{ru:'Кастомизация: плёнки и наклейки',en:'Customization: wraps and stickers'}},
 {id:'polish',cat:'tool',price:200,lvl:4,ru:'Полировальная паста',en:'Polishing paste',d:{ru:'Клиенты платят больше за блеск',en:'Customers tip more for shine'}},
 {id:'shelf',cat:'tool',price:240,lvl:2,ru:'Витрина',en:'Showcase',d:{ru:'Продавай отремонтированные телефоны',en:'Sell refurbished phones'}},
 // decor
 {id:'plant',cat:'decor',price:60,ru:'Фикус в горшке',en:'Potted plant',d:{ru:'Зелень на столе',en:'Some green'}},
 {id:'mug',cat:'decor',price:30,ru:'Кружка какао',en:'Cocoa mug',d:{ru:'С паром',en:'Steaming'}},
 {id:'catbed',cat:'decor',price:120,ru:'Лежанка для кота',en:'Cat bed',d:{ru:'Придёт кот Винтик',en:'Vintik the cat moves in'}},
 {id:'lights',cat:'decor',price:90,ru:'Гирлянда',en:'Fairy lights',d:{ru:'Тёплые огоньки',en:'Warm little lights'}},
 {id:'mat_teal',cat:'decor',price:70,ru:'Коврик «Бирюза»',en:'Mat: Teal',d:{ru:'Классический зелёный',en:'Classic green'},mat:'#2e4a4a'},
 {id:'mat_cream',cat:'decor',price:70,ru:'Коврик «Сливки»',en:'Mat: Cream',d:{ru:'Светлый и мягкий',en:'Light and soft'},mat:'#d9c7a7'},
 {id:'mat_plum',cat:'decor',price:90,ru:'Коврик «Слива»',en:'Mat: Plum',d:{ru:'Глубокий фиолетовый',en:'Deep purple'},mat:'#4a3550'},
 {id:'desk_cherry',cat:'decor',price:130,ru:'Вишнёвый стол',en:'Cherry desk',d:{ru:'Тёплая вишня',en:'Warm cherry'},desk:'cherry'},
 {id:'desk_pine',cat:'decor',price:90,ru:'Сосновый стол',en:'Pine desk',d:{ru:'Светлая сосна',en:'Light pine'},desk:'pine'},
 {id:'desk_slate',cat:'decor',price:160,ru:'Каменная столешница',en:'Slate top',d:{ru:'Строгий камень',en:'Calm stone'},desk:'slate'},
 {id:'mat_rose',cat:'decor',price:70,ru:'Коврик «Пудра»',en:'Mat: Rose',d:{ru:'Цвет коврика',en:'Mat color'},mat:'#6b4a55'},
 {id:'mat_navy',cat:'decor',price:70,ru:'Коврик «Ночь»',en:'Mat: Night',d:{ru:'Цвет коврика',en:'Mat color'},mat:'#243248'},
 {id:'mat_sage',cat:'decor',price:70,ru:'Коврик «Шалфей»',en:'Mat: Sage',d:{ru:'Цвет коврика',en:'Mat color'},mat:'#4b5e4a'},
 {id:'desk_light',cat:'decor',price:110,ru:'Светлый стол',en:'Light desk',d:{ru:'Берёза',en:'Birch'},desk:'birch'},
 {id:'desk_dark',cat:'decor',price:110,ru:'Тёмный стол',en:'Dark desk',d:{ru:'Орех',en:'Walnut'},desk:'walnut'},
 {id:'lamp_pink',cat:'decor',price:50,ru:'Розовая лампа',en:'Pink lamp',d:{ru:'Цвет света',en:'Light color'},lamp:'#ffb3c7'},
 {id:'lamp_blue',cat:'decor',price:50,ru:'Лунная лампа',en:'Moon lamp',d:{ru:'Цвет света',en:'Light color'},lamp:'#b8d4ff'},
 {id:'cactus',cat:'decor',price:40,ru:'Кактус',en:'Cactus',d:{ru:'Не колется',en:'Doesn\'t prick'}},
 {id:'photo',cat:'decor',price:45,ru:'Фото Михалыча',en:'Mikhalych photo',d:{ru:'В рамке',en:'Framed'}},
 {id:'duck',cat:'decor',price:25,ru:'Резиновая уточка',en:'Rubber duck',d:{ru:'Для отладки',en:'For debugging'}},
];
const UPGM = id => UPG.find(u => u.id === id);

// ---- Wrap colors & stickers ----
const WRAPS = [
 ['#f4f1ea','Молоко','Milk'],['#1d1d20','Графит','Graphite'],['#c9e4de','Мята','Mint'],['#b7a6d9','Лаванда','Lavender'],
 ['#f6c1cf','Пудра','Blush'],['#f2d16b','Лимон','Lemon'],['#e0603e','Терракота','Terracotta'],['#2f5d8a','Деним','Denim'],
 ['#2e6b4f','Изумруд','Emerald'],['#7a1f3d','Вишня','Cherry'],['#9aa3ad','Сталь','Steel'],['#ffffff','Белый','White'],
 ['grad:#f6c1cf,#b7a6d9','Закат','Sunset'],['grad:#c9e4de,#2f5d8a','Океан','Ocean'],['grad:#f2d16b,#e0603e','Персик','Peach'],['grad:#ff7eb6,#7afcff,#fef65b','Радуга','Rainbow'],
];
const FINISHES = [['gloss','Глянец','Gloss'],['matte','Мат','Matte'],['glitter','Блёстки','Glitter'],['carbon','Карбон','Carbon']];
const STICKERS = ['star','heart','cat','flower','bolt','smile','moon','note','cloud','leaf','sun','crown','paw','cherry','ghost','planet'];

// ---- Characters ----
// look: skin, hair style, hair color, top color, extras
const CHARS = [
 {id:'mih',ru:'Михалыч',en:'Mikhalych',pitch:.7,rate:.92,male:1,look:{skin:'#e8b996',hair:'bald',hc:'#d9d9d9',top:'#5a6e4a',beard:'#d9d9d9',glasses:1,cap:0},
  fam:['cl','bk'],bio:{ru:'Старый мастер. Отдал тебе мастерскую и уехал на дачу.',en:'The old master. Gave you the shop and moved to the countryside.'}},
 {id:'valya',ru:'Баба Валя',en:'Granny Valya',pitch:1.3,rate:.9,look:{skin:'#f0c7a8',hair:'bun',hc:'#c9c9c9',top:'#9b4a5c',glasses:1,scarf:'#e9b949'},
  fam:['cl','cl','bk'],bio:{ru:'Роняет телефон с завидной регулярностью. Платит пирожками сверху.',en:'Drops her phone with admirable regularity. Tips in pies.'}},
 {id:'lesha',ru:'Лёша',en:'Lyosha',pitch:1.05,rate:1.15,male:1,look:{skin:'#f3cfb3',hair:'messy',hc:'#3b2a1e',top:'#3d5a99',phones:1},
  fam:['bk','fr'],bio:{ru:'Студент и геймер. Телефоны у него живут тяжело.',en:'Student and gamer. His phones live hard lives.'}},
 {id:'kira',ru:'Кира',en:'Kira',pitch:1.25,rate:1.1,look:{skin:'#f6d3bd',hair:'long',hc:'#e58fae',top:'#f2e6d8',ear:1},
  fam:['fr','bk'],custom:.8,bio:{ru:'Блогер. Хочет, чтобы телефон был красивым, как её ленты.',en:'Blogger. Wants her phone as pretty as her feed.'}},
 {id:'petr',ru:'Петрович',en:'Petrovich',pitch:.75,rate:.95,male:1,look:{skin:'#d9a07c',hair:'short',hc:'#8a8a8a',top:'#3f6b62',cap:'#2f4b3a',beard:'#8a8a8a'},
  fam:['cl','bk'],water:.7,bio:{ru:'Рыбак. Его телефоны регулярно бывают в реке.',en:'Fisherman. His phones regularly end up in the river.'}},
 {id:'olga',ru:'Ольга',en:'Olga',pitch:1.1,rate:1.25,look:{skin:'#e7b48f',hair:'pony',hc:'#2b1f17',top:'#e0603e',cap:'#e0603e'},
  fam:['bk','fr'],bio:{ru:'Курьер. Всё время спешит, но вежлива.',en:'Courier. Always in a hurry, but polite.'}},
 {id:'ark',ru:'Профессор Аркадий',en:'Professor Arkady',pitch:.85,rate:.85,male:1,look:{skin:'#efc6a4',hair:'wild',hc:'#e8e8e8',top:'#6e5b8a',glasses:1,bow:1},
  fam:['cl','fr'],bio:{ru:'Физик. Объясняет поломки законами термодинамики.',en:'Physicist. Explains breakage with thermodynamics.'}},
 {id:'ten',ru:'Тень',en:'Shadow',pitch:.8,rate:1.0,male:1,look:{skin:'#c99a7a',hair:'hood',hc:'#1c1c22',top:'#1c1c22',mask:1},
  fam:['bk','fr'],hack:1,bio:{ru:'Исследователь безопасности. Приносит задачки на разблокировку.',en:'Security researcher. Brings unlocking puzzles.'}},
 {id:'mila',ru:'Мила',en:'Mila',pitch:1.6,rate:1.1,look:{skin:'#f5d0b5',hair:'twin',hc:'#7a4a2a',top:'#8fd0c2',kid:1},
  fam:['bk','fr'],custom:.6,bio:{ru:'Девять лет. Обожает наклейки и котиков.',en:'Nine years old. Loves stickers and kittens.'}},
 {id:'stas',ru:'Стас',en:'Stas',pitch:.9,rate:1.15,male:1,look:{skin:'#eabf9f',hair:'slick',hc:'#1d1712',top:'#22252b',tie:'#a8323e'},
  fam:['fr','bk'],rich:1,bio:{ru:'Бизнесмен. Платит щедро, но требует быстро. Хотя таймера нет.',en:'Businessman. Pays well, wants it fast. There is no timer though.'}},
 {id:'zoya',ru:'Зоя',en:'Zoya',pitch:1.2,rate:1.0,look:{skin:'#e3b08c',hair:'curly',hc:'#b5532c',top:'#7a9e7e',glasses:1},
  fam:['bk','cl'],lint:1,bio:{ru:'Соседка с тремя котами. Шерсть везде. Особенно в разъёме.',en:'Neighbour with three cats. Fur everywhere. Especially in the port.'}},
 {id:'roma',ru:'Рома',en:'Roma',pitch:1.0,rate:1.05,male:1,look:{skin:'#b97f5b',hair:'dread',hc:'#2a1c12',top:'#c78b2e',phones:1},
  fam:['bk','fr'],sound:1,bio:{ru:'Музыкант. Для него динамик — святое.',en:'Musician. The speaker is sacred to him.'}},
 {id:'gosha',ru:'Гоша',en:'Gosha',pitch:.8,rate:1.1,male:1,look:{skin:'#deaa86',hair:'short',hc:'#3a2a20',top:'#e9c46a',mus:'#3a2a20'},
  fam:['bk','cl'],bio:{ru:'Таксист. Телефон работает навигатором по 14 часов.',en:'Cab driver. His phone runs navigation 14 hours a day.'}},
 {id:'emily',ru:'Эмили',en:'Emily',pitch:1.2,rate:1.0,look:{skin:'#f7dccb',hair:'bob',hc:'#e9c46a',top:'#4a7bb7',glasses:0,ear:1},
  fam:['fr','bk'],bio:{ru:'Туристка. Говорит на смеси языков, всем восхищается.',en:'A tourist. Mixes languages and is delighted by everything.'}},
 {id:'nina',ru:'Нина',en:'Nina',pitch:1.15,rate:1.05,look:{skin:'#eec1a0',hair:'pony',hc:'#5a3a22',top:'#b5838d'},
  fam:['bk','fr'],lock:1,bio:{ru:'Мама троих детей. Дети меняют ей пароли.',en:'Mum of three. The kids keep changing her passwords.'}},
];
const CHAR = id => CHARS.find(c => c.id === id);

// Personal lines
const LINES = {
 greet:{
  mih:[{ru:'Ну здравствуй, наследник! Мастерская теперь твоя. Давай покажу, как тут всё устроено.',en:'Well hello, heir! The shop is yours now. Let me show you how things work.'}],
  valya:[{ru:'Здравствуй, милок! Опять я. Ты не ругайся только.',en:'Hello, dear! It is me again. Please do not scold me.'},{ru:'Ой, сынок, выручай! Пирожки с капустой принесла.',en:'Oh dear, help me out! I brought cabbage pies.'}],
  lesha:[{ru:'Йо! Слушай, тут такое дело…',en:'Yo! So, here is the thing…'},{ru:'Привет! Опять я со своим кирпичом.',en:'Hi! Me again with my brick.'}],
  kira:[{ru:'Приве-е-ет! Можно я потом сниму сторис про тебя?',en:'Hiii! Can I film a story about you later?'},{ru:'Спасай, у меня эфир через три дня!',en:'Save me, I go live in three days!'}],
  petr:[{ru:'Здорово, мастер. Река опять победила.',en:'Hey, master. The river won again.'}],
  olga:[{ru:'Привет-привет, я на минутку, точнее на сколько нужно.',en:'Hi hi, just for a minute — well, as long as it takes.'}],
  ark:[{ru:'Добрый день, коллега. Энтропия неумолима.',en:'Good afternoon, colleague. Entropy is relentless.'}],
  ten:[{ru:'…Тихо тут у тебя. Мне нравится.',en:'…Quiet place. I like it.'}],
  mila:[{ru:'Здравствуйте! Мама сказала, вы волшебник.',en:'Hello! Mum says you are a wizard.'}],
  stas:[{ru:'Добрый. Время — деньги, но я не тороплю. Почти.',en:'Afternoon. Time is money, but I am not rushing you. Mostly.'}],
  zoya:[{ru:'Привет! Извини, у меня на свитере кошачья шерсть.',en:'Hi! Sorry about the cat hair on my sweater.'}],
  roma:[{ru:'Здарова! Без звука я как без рук.',en:'Hey! Without sound I am lost.'}],
  gosha:[{ru:'Шеф, выручай, без навигатора я никуда.',en:'Boss, help, I am nowhere without my navigator.'}],
  emily:[{ru:'Хэллоу! Ой, то есть здравствуйте! Какая уютная мастерская!',en:'Hello! Oh, what a cozy little workshop!'}],
  nina:[{ru:'Здравствуйте! Я бегом, дети в машине.',en:'Hello! I am in a rush, the kids are in the car.'}],
 },
 thanks:{
  _:[{ru:'Спасибо огромное! Как новенький!',en:'Thank you so much! Good as new!'},{ru:'Вот это руки! Буду всем советовать.',en:'Golden hands! I will recommend you to everyone.'}],
  valya:[{ru:'Золотые руки! Держи пирожок, ещё тёплый.',en:'Golden hands! Have a pie, still warm.'}],
  kira:[{ru:'Это ЭСТЕТИКА! Отмечу тебя везде!',en:'This is AESTHETIC! I will tag you everywhere!'}],
  ten:[{ru:'Чисто сработано. Я вернусь.',en:'Clean work. I will be back.'}],
  mila:[{ru:'Ура-а-а! Можно я вас обниму? Ну, хотя бы помашу!',en:'Yaaay! Can I hug you? Well, I will wave!'}],
  stas:[{ru:'Неплохо. Сдачи не надо.',en:'Not bad. Keep the change.'}],
  ark:[{ru:'Вы локально победили энтропию. Браво.',en:'You have locally defeated entropy. Bravo.'}],
  roma:[{ru:'Звучит! Приходи на концерт, проходка с меня.',en:'It sounds! Come to my gig, you are on the list.'}],
 },
 sad:{_:[{ru:'Хм… кажется, не всё работает. Ну, спасибо и на этом.',en:'Hmm… not everything works. Well, thanks anyway.'},{ru:'Это не то, о чём я просил(а).',en:'This is not what I asked for.'}]},
 custom:{
  _:[{ru:'И если можно — сделай его покрасивее. Цвет «{c}» было бы супер!',en:'And if you can, make it prettier. "{c}" would be great!'}],
  kira:[{ru:'А ещё хочу плёнку «{c}» и пару наклеек. Эстетика!',en:'Also I want a "{c}" wrap and a couple of stickers. Aesthetic!'}],
  mila:[{ru:'А можно наклеить котика? И чтобы цвет был «{c}»!',en:'Can you put a kitty sticker on it? And make it "{c}"!'}],
 },
 clean:{_:[{ru:'Он у меня грязненький, протри, если не сложно.',en:'It is a bit grimy, give it a wipe if you can.'}]},
 lock:{
  _:[{ru:'Я забыл(а) пароль. Вот чек и коробка — телефон точно мой.',en:'I forgot the passcode. Here is the receipt and box, it is definitely mine.'}],
  nina:[{ru:'Младший поменял пароль и забыл. Вот чек, это мой телефон.',en:'My youngest changed the passcode and forgot it. Here is the receipt, it is my phone.'}],
  ten:[{ru:'Учебный стенд. Мой. Покажи, как быстро ты его откроешь.',en:'A training rig. Mine. Show me how fast you open it.'}],
 },
};
// Letters from Mikhalych and others (story)
const LETTERS = [
 {day:2,from:'mih',ru:'Привет! Как первый день? Не забывай: сначала отключай батарею, потом всё остальное. И винты по ячейкам — магнитный коврик мой ещё с девяностых. — Михалыч',en:'Hi! How was day one? Remember: disconnect the battery first, then everything else. Keep screws in their cells — that magnetic mat is from the nineties. — Mikhalych'},
 {day:3,from:'mih',ru:'Купи биты Pentalobe и Tri-point, без них aiFone не открыть. Кот Винтик, кстати, скучает. Купи ему лежанку, он сам придёт. — М.',en:'Buy Pentalobe and Tri-point bits, you cannot open an aiFone without them. Vintik the cat misses the place, by the way. Get him a bed and he will come. — M.'},
 {day:5,from:'kira',ru:'Мой пост про тебя набрал 40 тысяч лайков! Жди новых клиентов 💖 — Кира',en:'My post about you got 40k likes! Expect new customers 💖 — Kira'},
 {day:6,from:'ten',ru:'Я видел твою работу. Купи ноутбук для разблокировки — у меня будут для тебя задачки. Только честные. — Т.',en:'I have seen your work. Get an unlock laptop — I will have puzzles for you. Honest ones only. — S.'},
 {day:8,from:'mih',ru:'Слышал, ты уже чинишь эти новомодные с тремя камерами. Горжусь. Не забывай про перерывы и чай. — Михалыч',en:'I hear you fix those fancy triple-camera ones now. Proud of you. Do not forget breaks and tea. — Mikhalych'},
 {day:12,from:'ark',ru:'Коллега, приглашаю на городскую ярмарку мастеров. Мастерская уровня 8 получит звание «Золотые руки». — А.',en:'Colleague, you are invited to the city makers fair. A level 8 workshop earns the "Golden Hands" title. — A.'},
];

// ---- Achievements (h = hidden) ----
const ACH = [
 ['oops','Учимся на ошибках','Learning the hard way','Соверши ошибку: искра, трещина или перегрев','Make a mistake: spark, crack or overheat'],
 ['tasks10','Ежедневник','Planner','Выполни 10 заданий дня','Complete 10 daily tasks'],
 ['auction','Молоток!','Sold!','Выиграй лот на аукционе','Win an auction lot'],
 ['debtfree','Чист перед банком','Debt free','Погаси кредит','Pay off a loan'],
 ['honest','Честная мастерская','Honest shop','Трижды откажись от сомнительного взлома','Refuse a shady unlock three times'],
 ['coll25','Коллекционер','Collector','Почини 25 разных моделей','Fix 25 different models'],
 ['alltypes','Мастер на все руки','Jack of all trades','Почини устройства 6 разных типов','Fix devices of 6 different types'],
 ['laptop1','Ноутбучный доктор','Laptop doctor','Почини ноутбук','Fix a laptop'],
 ['console1','Геймерский спаситель','Gamer saviour','Почини приставку','Fix a handheld console'],
 ['retro1','Машина времени','Time machine','Почини ретро-устройство','Fix a retro device'],
 ['watch1','Часовщик','Watchmaker','Почини умные часы','Fix a smartwatch'],
 ['tester','Тестировщик','Tester','Проведи 50 тестов в сервисном меню','Run 50 tests in the service menu'],
 ['privacy','Не моё дело','Not my business','10 раз не стал смотреть личные фото клиента','Skip peeking at private data 10 times'],
 ['mgames','Игрок на работе','Gaming on the job','Сыграй 10 мини-игр на телефонах клиентов','Play 10 mini-games on customer phones'],
 ['asm','Ничего не забыл','Nothing forgotten','Проверь сборку клавишей C','Check the assembly with C'],
 ['warranty','Честный мастер','Honest repairman','Почини по гарантии на 4+ звезды','Do a warranty repair for 4+ stars'],
 ['story','Своя история','A story of their own','Пройди историю сюжетного клиента','Finish a story customer arc'],
 ['starfix','Мастер звёзд','Repairman to the stars','Обслужи 3 знаменитостей','Serve 3 celebrities'],
 ['dog','Хороший мальчик','Good boy','Погладь Бублика 10 раз','Pet Bublik 10 times'],
 ['haggle','Акула торга','Haggle shark','Удачно подними цену 10 раз','Raise the price successfully 10 times'],
 ['chatty','Душа компании','Life of the party','Поболтай с клиентами 25 раз','Chat with customers 25 times'],
 ['detective','Шерлок отвёрток','Sherlock of screwdrivers','Найди скрытую поломку, о которой клиент промолчал','Find a fault the customer kept quiet about'],
 ['regular','Свой человек','One of us','Обслужи одного клиента трижды','Serve the same customer three times'],
 ['first','Первый пациент','First patient','Почини первый телефон','Fix your first phone'],
 ['ten','Десяточка','Ten down','Почини 10 телефонов','Fix 10 phones'],
 ['fifty','Конвейер уюта','Cozy assembly line','Почини 50 телефонов','Fix 50 phones'],
 ['screws100','Винтовой','Screw loose','Выкрути 100 винтов','Remove 100 screws'],
 ['screws1000','Винтомания','Screwmania','Выкрути 1000 винтов','Remove 1000 screws'],
 ['money1k','Первая тысяча','First grand','Заработай $1000','Earn $1000'],
 ['money10k','Капиталист','Capitalist','Заработай $10000','Earn $10000'],
 ['five','Пять звёзд','Five stars','Получи 5 звёзд','Get a 5-star rating'],
 ['perfectday','Идеальный день','Perfect day','Все клиенты дня на 5 звёзд','Every customer of a day at 5 stars'],
 ['clean','Чистюля','Neat freak','Отмой телефон до блеска','Clean a phone spotless'],
 ['corr','Спасатель утопленников','Drowned rescuer','Отчисти плату от коррозии','Clean corrosion off a board'],
 ['swollen','Сапёр','Bomb squad','Замени вздутый аккумулятор','Replace a swollen battery'],
 ['custom','Дизайнер','Designer','Сделай первую кастомизацию','Make your first customization'],
 ['rainbow','Радуга','Rainbow','Оберни телефон радужной плёнкой','Wrap a phone in rainbow vinyl'],
 ['hack','Белый хакер','White hat','Разблокируй первый телефон','Unlock your first phone'],
 ['hack5','Ключник','Keymaster','Разблокируй 5 телефонов','Unlock 5 phones'],
 ['flea','Барахольщик','Bargain hunter','Купи телефон на барахолке','Buy a phone at the flea market'],
 ['resell','Перекуп','Flipper','Продай восстановленный телефон','Sell a refurbished phone'],
 ['lvl5','Мастер','Master','Достигни 5 уровня','Reach level 5'],
 ['lvl8','Золотые руки','Golden hands','Достигни 8 уровня','Reach level 8'],
 ['allfam','Полиглот','Polyglot','Почини все три типа телефонов','Fix all three phone families'],
 ['ultra','Флагман','Flagship','Почини aiFone 15 Pro','Fix an aiFone 15 Pro'],
 ['radio','Своя волна','Own wave','Добавь свою музыку на радио','Add your own music to the radio'],
 ['decor','Уютно','Cozy','Купи 5 украшений','Buy 5 decorations'],
 // hidden
 ['cat','Кототерапия','Cat therapy','Погладь кота 20 раз','Pet the cat 20 times',1],
 ['night','Ночная смена','Night shift','Почини телефон с 0 до 5 ночи','Fix a phone between midnight and 5 am',1],
 ['matrix','Красная таблетка','Red pill','Найди секрет в терминале','Find the terminal secret',1],
 ['duck','Резиновая отладка','Rubber duck debugging','Покрякай уточкой 5 раз','Squeak the duck 5 times',1],
 ['moon','Лунатик','Moonwalker','Нажми на луну в окне 7 раз','Click the moon 7 times',1],
 ['konami','Старая школа','Old school','Введи код Konami','Enter the Konami code',1],
 ['wrong','Не та бита','Wrong bit','Попробуй открутить винт без нужной биты','Try a screw without the right bit',1],
 ['nobat','Искра','Spark','Попробуй отключить экран раньше батареи','Try disconnecting the screen before the battery',1],
];
