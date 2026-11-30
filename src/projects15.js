// ===== v15.1 MY PROJECTS on every device + a built-in browser that opens only miron11265282.github.io =====
const WEB15 = { host: 'miron11265282.github.io', home: 'https://miron11265282.github.io/' };
const PROJ15 = [
  { id: 'phonelogy', ic: '🔧', col: '#e8743b', n: ['PhoneLogy', 'PhoneLogy'], tag: ['чини телефоны, отдыхай', 'fix phones, unwind'], url: 'https://miron11265282.github.io/PhoneLogy-Miron1126/', d: ['Уютная мастерская по ремонту телефонов. Ты сейчас в ней!', 'A cozy phone repair workshop. You are in it right now!'] },
  { id: 'flashlab', ic: '⚡', col: '#2a6fc0', n: ['Flash Lab 7', 'Flash Lab 7'], tag: ['прошей и почини', 'flash and fix'], url: 'https://miron11265282.github.io/FlashLab-Miron1126/', d: ['Игра про прошивку смартфонов, ремонт в 3D и режим «Расследование».', 'A game about flashing phones, 3D repair and an Investigation mode.'] },
  { id: 'techshop', ic: '🖥', col: '#3a8a5a', n: ['TechShop', 'TechShop'], tag: ['1995 → 2026', '1995 → 2026'], url: 'https://miron11265282.github.io/TechShop-Miron1126/', d: ['Ремонт компьютеров на Godot 4: от Pentium 75 до небоскрёба. Помогает кошка Буся.', 'PC repair on Godot 4: from a Pentium 75 to a skyscraper. Busya the cat helps.'] },
  { id: 'numerology', ic: '🔮', col: '#8a5ac0', n: ['Нумерология', 'Numerology'], tag: ['магия чисел', 'the magic of numbers'], url: 'https://miron11265282.github.io/#projects', d: ['Приложение для Android и iOS: число судьбы, гороскопы, тесты и виджет дня.', 'An Android and iOS app: destiny number, horoscopes, quizzes and a daily widget.'] },
  { id: 'mess', ic: '💬', col: '#1aa0a0', n: ['miron1126mess', 'miron1126mess'], tag: ['свой мессенджер', 'my own messenger'], url: 'https://miron11265282.github.io/#projects', d: ['Мессенджер в стиле Metro: личные сообщения, звонки, группы и каналы.', 'A Metro-style messenger: chats, calls, groups and channels.'] },
  { id: 'techverse', ic: '🌌', col: '#c0392b', n: ['TechVerse', 'TechVerse'], tag: ['история ОС', 'a history of OSes'], url: 'https://miron11265282.github.io/#projects', d: ['Открывай кейсы с ОС от MS-DOS до Windows 11 и macOS, запускай и зарабатывай.', 'Open cases with OSes from MS-DOS to Windows 11 and macOS, run them and earn.'] }];
const W15 = () => { if (!S.w15) S.w15 = { tried: {}, visits: 0, hist: [] }; return S.w15; };
ACH.push(['web15', 'Свой сайт', 'My own site', 'Открой встроенный браузер', 'Open the built-in browser'], ['proj15', 'Фанат автора', 'Fan of the author', 'Попробуй все 6 проектов в «Моих проектах»', 'Try all 6 projects in My projects']);
const okUrl15 = u => { try { const x = new URL(u, WEB15.home); return x.protocol === 'https:' && x.hostname === WEB15.host ? x.href : null; } catch (e) { return null; } };
// ---- the browser: a device-shaped window, address bar, bookmarks; the frame may only show the author's site ----
function frameKind15(ph) { if (!ph) return 'desk'; const m = MODEL(ph.model); if (ph.fam === 'lp' || m.type === 'convert') return 'lap'; if (m.type === 'tablet' || m.type === 'monitor' || m.type === 'tv' || m.type === 'projector') return 'tab'; if (['bk', 'fr', 'fold', 'flip'].includes(ph.fam) || m.type === 'phone') return 'phone'; return 'desk'; }
function openWeb15(url, ph) {
  const W = W15(), kind = frameKind15(ph), start = okUrl15(url || WEB15.home) || WEB15.home;
  unlock('web15'); W.visits++;
  modal(`<div class="web15 k-${kind}"><div class="dev15"><div class="bar15">
      <button class="nb" id="wbB15" title="${tr('Назад', 'Back')}">←</button><button class="nb" id="wbH15" title="${tr('Домой', 'Home')}">⌂</button><button class="nb" id="wbR15" title="${tr('Обновить', 'Reload')}">↻</button>
      <form id="wbF15"><span class="lock">🔒</span><input id="wbU15" spellcheck="false" autocomplete="off"></form><button class="nb" id="wbP15" title="${tr('Мои проекты', 'My projects')}">▦</button></div>
      <div class="bm15">${PROJ15.map(p => `<button data-u="${p.url}" style="--c:${p.col}">${p.ic} ${tr(...p.n)}</button>`).join('')}</div>
      <div class="view15"><iframe id="wbI15" sandbox="allow-scripts allow-same-origin allow-forms" referrerpolicy="no-referrer" loading="lazy" title="browser"></iframe><div class="msg15" id="wbM15"></div></div></div>
    <p class="note15">${tr('Встроенный браузер открывает только сайт автора игры — ', 'The built-in browser only opens the game author\'s site: ')}<b>${WEB15.host}</b></p></div>`, () => {
    const fr = $('#wbI15'), inp = $('#wbU15'), msg = $('#wbM15'), hist = [];
    const show = (h) => { msg.innerHTML = h || ''; msg.style.display = h ? 'flex' : 'none'; };
    const offline = () => { show(`<div><div class="big">📡</div><b>${tr('Нет интернета', 'No internet')}</b><p>${tr('Сайт не загрузится, но проекты можно попробовать прямо здесь.', 'The site will not load, but you can try the projects right here.')}</p><button class="btn pri" id="wbO15">▦ ${tr('Мои проекты', 'My projects')}</button></div>`); $('#wbO15').onclick = () => openProj15(ph); };
    const go = (u, push) => { const ok = okUrl15(u); if (!ok) { inp.value = u; show(`<div><div class="big">🚫</div><b>${tr('Сайт заблокирован', 'Site blocked')}</b><p>${tr('Этот браузер открывает только', 'This browser only opens')} <b>${WEB15.host}</b>.</p><button class="btn pri" id="wbG15">⌂ ${tr('На сайт автора', 'To the author\'s site')}</button></div>`); $('#wbG15').onclick = () => go(WEB15.home, true); SFX.nope && SFX.nope(); return; }
      if (push !== false) hist.push(ok); inp.value = ok.replace('https://', ''); W.hist = [ok].concat(W.hist.filter(x => x !== ok)).slice(0, 10);
      if (!navigator.onLine) { offline(); return; }
      show(`<div class="load15"><i></i><span>${tr('Загрузка…', 'Loading…')}</span></div>`); fr.onload = () => show(''); fr.src = ok; save(); };
    $('#wbF15').onsubmit = e => { e.preventDefault(); let v = inp.value.trim(); if (!/^https?:\/\//.test(v)) v = 'https://' + v; go(v, true); };
    $('#wbB15').onclick = () => { if (hist.length > 1) { hist.pop(); go(hist[hist.length - 1], false); } };
    $('#wbH15').onclick = () => go(WEB15.home, true); $('#wbR15').onclick = () => go(hist[hist.length - 1] || WEB15.home, false);
    $('#wbP15').onclick = () => openProj15(ph);
    document.querySelectorAll('.bm15 button').forEach(b => b.onclick = () => go(b.dataset.u, true));
    go(start, true);
  });
}
// the frame may only navigate inside the author's site (also for clicks on links inside it)
try { if (!document.querySelector('meta[http-equiv="Content-Security-Policy"]')) document.head.insertAdjacentHTML('afterbegin', `<meta http-equiv="Content-Security-Policy" content="frame-src https://${WEB15.host}">`); } catch (e) {}
// ---- My projects: a launcher with a small playable demo of each project ----
function openProj15(ph) {
  const W = W15();
  modal(`<div class="prj15"><h2>▦ ${tr('Мои проекты', 'My projects')}</h2><p class="dim">${tr('Проекты автора игры — на каждом устройстве. Попробуй мини-версию или открой сайт.', 'Projects by the game\'s author, on every device. Try a mini version or open the site.')}</p>
    <div class="grid15">${PROJ15.map(p => `<div class="pc15" style="--c:${p.col}"><div class="ic">${p.ic}</div><div><b>${tr(...p.n)}</b><small>${tr(...p.tag)}</small><p>${tr(...p.d)}</p><div class="r"><button class="btn sm pri" data-try="${p.id}">▶ ${tr('Попробовать', 'Try')}</button><button class="btn sm" data-web="${p.url}">🌐 ${tr('Сайт', 'Site')}</button>${W.tried[p.id] ? '<em>✓</em>' : ''}</div></div></div>`).join('')}</div>
    <div id="demo15"></div></div>`, () => {
    document.querySelectorAll('.prj15 [data-web]').forEach(b => b.onclick = () => openWeb15(b.dataset.web, ph));
    document.querySelectorAll('.prj15 [data-try]').forEach(b => b.onclick = () => demo15(b.dataset.try));
  });
}
const NUM15 = { 1: ['Лидер: начинаешь первым и доводишь до конца.', 'Leader: you start first and finish strong.'], 2: ['Дипломат: мир и дружба — твоя сила.', 'Diplomat: peace and friendship are your strength.'], 3: ['Творец: рисуй, пиши, придумывай.', 'Creator: draw, write, invent.'], 4: ['Мастер: золотые руки и порядок на столе.', 'Craftsman: golden hands and a tidy desk.'], 5: ['Путешественник: любишь новое и перемены.', 'Traveller: you love new things and change.'], 6: ['Заботливый: тебе доверяют самое важное.', 'Caring: people trust you with what matters.'], 7: ['Мыслитель: докопаешься до любой поломки.', 'Thinker: you will dig down to any fault.'], 8: ['Делец: деньги любят твою мастерскую.', 'Dealmaker: money loves your workshop.'], 9: ['Мудрец: помогаешь людям просто так.', 'Sage: you help people just because.'] };
const OS15 = [['MS-DOS 6.22', 'обычная', 'common', '#9aa0a8'], ['Windows 95', 'обычная', 'common', '#9aa0a8'], ['Windows 98', 'обычная', 'common', '#9aa0a8'], ['Mac OS 9', 'редкая', 'rare', '#2a6fc0'], ['Windows XP', 'редкая', 'rare', '#2a6fc0'], ['Android 1.0', 'редкая', 'rare', '#2a6fc0'], ['Windows 7', 'эпическая', 'epic', '#8a5ac0'], ['macOS Sonoma', 'эпическая', 'epic', '#8a5ac0'], ['Windows 11', 'легендарная', 'legendary', '#e9b03b'], ['BeOS', 'легендарная', 'legendary', '#e9b03b']];
function demo15(id) {
  const el = $('#demo15'), W = W15(); if (!el) return; W.tried[id] = 1; if (PROJ15.every(p => W.tried[p.id])) unlock('proj15'); save(); SFX.click();
  const p = PROJ15.find(x => x.id === id); let h = `<div class="dm15" style="--c:${p.col}"><h3>${p.ic} ${tr(...p.n)} — ${tr('мини-версия', 'mini version')}</h3>`;
  if (id === 'numerology') { h += `<div class="r"><input type="date" id="dmD15" value="2010-11-26"><button class="btn pri" id="dmG15">${tr('Узнать число судьбы', 'Get destiny number')}</button></div><div class="out" id="dmO15"></div></div>`; el.innerHTML = h;
    $('#dmG15').onclick = () => { const s = ($('#dmD15').value || '').replace(/\D/g, ''); if (!s) return; let n = s.split('').reduce((a, b) => a + +b, 0); const steps = [n]; while (n > 9) { n = String(n).split('').reduce((a, b) => a + +b, 0); steps.push(n); } $('#dmO15').innerHTML = `<div class="num">${n}</div><div><b>${steps.join(' → ')}</b><p>${tr(...NUM15[n])}</p></div>`; }; return; }
  if (id === 'mess') { h += `<div class="chat15" id="dmC15"><div class="m in"><b>Фоня 🤖</b>${tr('Привет! Это мессенджер автора. Напиши что-нибудь.', 'Hi! This is the author\'s messenger. Type something.')}</div></div><form class="r" id="dmF15"><input id="dmI15" placeholder="${tr('Сообщение…', 'Message…')}"><button class="btn pri">➤</button></form></div>`; el.innerHTML = h;
    const ans = [['Буся 🐈', 'Мяу. Я согласна.', 'Meow. I agree.'], ['Фоня 🤖', 'Записал! Отвечу, как только допаяю плату.', 'Noted! I will reply once I finish soldering.'], ['Петрович 🔧', 'А винтики не потерял?', 'Did you lose any screws?'], ['Аня 📱', 'Ахах, классно 😄', 'Haha, cool 😄']];
    $('#dmF15').onsubmit = e => { e.preventDefault(); const v = $('#dmI15').value.trim(); if (!v) return; const c = $('#dmC15'); c.insertAdjacentHTML('beforeend', `<div class="m out">${esc(v)}</div>`); $('#dmI15').value = ''; setTimeout(() => { const a = pick(ans); if (!$('#dmC15')) return; c.insertAdjacentHTML('beforeend', `<div class="m in"><b>${a[0]}</b>${tr(a[1], a[2])}</div>`); c.scrollTop = 1e6; SFX.click(); }, 700); c.scrollTop = 1e6; }; return; }
  if (id === 'techverse') { h += `<div class="case15" id="dmK15">📦</div><div class="r"><button class="btn pri" id="dmG15">${tr('Открыть кейс', 'Open a case')}</button></div><div class="out" id="dmO15"></div></div>`; el.innerHTML = h;
    $('#dmG15').onclick = () => { const k = $('#dmK15'); k.classList.remove('open'); void k.offsetWidth; k.classList.add('open'); const r = Math.random(), o = r < .5 ? pick(OS15.slice(0, 3)) : r < .8 ? pick(OS15.slice(3, 6)) : r < .95 ? pick(OS15.slice(6, 8)) : pick(OS15.slice(8)); setTimeout(() => { if ($('#dmO15')) $('#dmO15').innerHTML = `<div class="os" style="--r:${o[3]}"><b>${o[0]}</b><small>${tr(o[1], o[2])}</small></div>`; SFX.click(); }, 700); }; return; }
  if (id === 'techshop') { const parts = [['CPU', [['Pentium 75', 75], ['Athlon 64', 640], ['Core i5', 1600], ['Ryzen 9', 3200]]], ['GPU', [['S3 Virge', 40], ['GeForce 2', 300], ['GTX 1060', 1400], ['RTX 4090', 3600]]], ['RAM', [['8 MB', 20], ['512 MB', 200], ['16 GB', 900], ['64 GB', 1500]]]];
    h += `<div class="pc15b">${parts.map(([k, l]) => `<label>${k}<select data-k="${k}">${l.map(([n, v]) => `<option value="${v}">${n}</option>`).join('')}</select></label>`).join('')}</div><div class="r"><button class="btn pri" id="dmG15">${tr('Собрать и разогнать', 'Build and overclock')}</button></div><div class="out" id="dmO15"></div></div>`; el.innerHTML = h;
    $('#dmG15').onclick = () => { const sc = [...document.querySelectorAll('.pc15b select')].reduce((a, s) => a + +s.value, 0), yr = sc < 400 ? 1995 : sc < 2000 ? 2004 : sc < 5000 ? 2016 : 2026; $('#dmO15').innerHTML = `<div class="num">${sc}</div><div><b>${tr('Очки сборки', 'Build score')}</b><p>${tr('Эпоха: ', 'Era: ')}${yr}. ${sc > 7000 ? tr('Буся одобряет 🐈', 'Busya approves 🐈') : tr('Буся зевает 🐈', 'Busya yawns 🐈')}</p></div>`; }; return; }
  if (id === 'flashlab') { const fws = ['Andro 15 Stock', 'LineageOS-ка', 'MIYU EU', 'Кирпич.img']; h += `<div class="r">${fws.map((f, i) => `<button class="btn" data-f="${i}">${f}</button>`).join('')}</div><div class="prog15"><i id="dmP15"></i></div><div class="out" id="dmO15"></div></div>`; el.innerHTML = h;
    document.querySelectorAll('.dm15 [data-f]').forEach(b => b.onclick = () => { const i = +b.dataset.f, bar = $('#dmP15'); bar.style.transition = 'none'; bar.style.width = '0'; void bar.offsetWidth; bar.style.transition = 'width 1.6s linear'; bar.style.width = i === 3 ? '62%' : '100%'; $('#dmO15').textContent = tr('Прошиваю…', 'Flashing…'); setTimeout(() => { if (!$('#dmO15')) return; $('#dmO15').innerHTML = i === 3 ? `<b class="bad">${tr('Ой! Телефон стал кирпичом. В Flash Lab это лечится режимом восстановления.', 'Oops! The phone is bricked. In Flash Lab you fix that in recovery mode.')}</b>` : `<b class="good">${tr('Прошито! Телефон загрузился: ', 'Flashed! The phone booted: ')}${fws[i]}</b>`; }, 1700); }); return; }
  // phonelogy: a tiny game inside the game: guess the faulty part from the customer's words
  const qs = [['«Включаю — звук есть, а экран чёрный»', '"It turns on, there is sound, but the screen is black"', 1], ['«Заряжается, только если держать провод»', '"It charges only if I hold the cable"', 2], ['«Сел за полчаса и вздулся»', '"Dies in half an hour and bulged"', 0]];
  const opts = [['🔋 Батарея', '🔋 Battery'], ['📱 Дисплей', '📱 Display'], ['🔌 Разъём', '🔌 Port']]; let qi = 0, score = 0;
  const ask = () => { const q = qs[qi]; $('#dmQ15').innerHTML = `<p><b>${tr(q[0], q[1])}</b></p><div class="r">${opts.map((o, i) => `<button class="btn" data-a="${i}">${tr(...o)}</button>`).join('')}</div>`; document.querySelectorAll('#dmQ15 [data-a]').forEach(b => b.onclick = () => { if (+b.dataset.a === q[2]) score++; SFX.click(); qi++; if (qi < qs.length) ask(); else $('#dmQ15').innerHTML = `<b class="good">${score}/3 — ${score === 3 ? tr('мастер внутри мастера 😄', 'a repairer inside a repairer 😄') : tr('почти! Загляни в Журнал (J).', 'almost! Check the Journal (J).')}</b>`; }); };
  h += `<p class="dim">${tr('Игра в игре: угадай, какая деталь виновата.', 'A game inside the game: guess which part is to blame.')}</p><div id="dmQ15"></div></div>`; el.innerHTML = h; ask();
}
// ---- OS apps on every device ----
OS_APPS.push({ id: 'proj15', ic: '▦', n: ['Мои проекты', 'My projects'], f: [], fam: '*' }, { id: 'web15', ic: '🌐', n: ['Браузер', 'Browser'], f: [], fam: '*' });
try { SVC_APPS.add('proj15'); SVC_APPS.add('web15'); } catch (e) {}
{ const _oo15 = osOpen; osOpen = function (id) { if (id === 'proj15') { const ph = PH(); closeModal(); return openProj15(ph); } if (id === 'web15') { const ph = PH(); closeModal(); return openWeb15(WEB15.home, ph); } return _oo15.apply(this, arguments); }; }
MI12.bWeb15 = ['🌐', 'Браузер и проекты', 'Browser & projects', 'Сайт автора и его игры и приложения', 'The author\'s site, games and apps'];
try { MENU12[4][4].push('bWeb15'); } catch (e) {}
document.body.insertAdjacentHTML('beforeend', '<button class="tb" id="bWeb15" style="display:none">🌐</button>');
document.getElementById('bWeb15').onclick = () => openProj15(null);
document.head.insertAdjacentHTML('beforeend', `<style>
#modal .mbox:has(.web15){width:auto;max-width:96vw;background:transparent;box-shadow:none;padding:0}
#modal .mbox:has(.web15) .mx{top:-8px;right:-8px;background:#fffaf0}
.web15 .dev15{background:#1d1e22;border-radius:22px;padding:14px;box-shadow:0 20px 60px rgba(0,0,0,.5),inset 0 0 0 2px #3a3c42;display:flex;flex-direction:column}
.web15.k-phone .dev15{width:430px;height:820px;max-height:86vh;border-radius:44px;padding:18px 14px}
.web15.k-tab .dev15{width:980px;height:700px;max-height:84vh;border-radius:30px}
.web15.k-lap .dev15,.web15.k-desk .dev15{width:1100px;height:680px;max-height:82vh;border-radius:16px 16px 6px 6px}
.web15.k-lap .dev15:after{content:'';display:block;height:14px;margin:12px -60px -28px;background:linear-gradient(#c9ced6,#8a9099);border-radius:0 0 18px 18px}
.bar15{display:flex;gap:6px;align-items:center;background:#f3ead8;border-radius:12px 12px 0 0;padding:8px}
.bar15 .nb{width:34px;height:34px;border:0;border-radius:10px;background:#fffaf0;font:800 16px Nunito;cursor:pointer;color:#2b2018}.bar15 .nb:hover{background:#fff}
.bar15 form{flex:1;display:flex;align-items:center;background:#fff;border-radius:10px;padding:0 10px;height:34px}.bar15 .lock{font-size:13px;margin-right:6px}
.bar15 input{flex:1;border:0;outline:0;font:700 14px Nunito;color:#2b2018;background:transparent;min-width:0}
.bm15{display:flex;gap:6px;overflow-x:auto;background:#efe2c8;padding:6px 8px;scrollbar-width:none}.bm15 button{flex:0 0 auto;border:0;border-radius:8px;background:#fffaf0;padding:5px 10px;font:800 12px Nunito;cursor:pointer;color:#2b2018;box-shadow:inset 3px 0 0 var(--c)}
.view15{position:relative;flex:1;background:#fff;border-radius:0 0 12px 12px;overflow:hidden}.view15 iframe{width:100%;height:100%;border:0;display:block;background:#fbf6ec}
.msg15{position:absolute;inset:0;display:none;align-items:center;justify-content:center;text-align:center;background:#fbf6ec;color:#2b2018;padding:30px}.msg15 .big{font-size:54px}.msg15 p{color:#6b5a48}
.load15{display:flex;flex-direction:column;align-items:center;gap:12px}.load15 i{width:40px;height:40px;border-radius:50%;border:4px solid #e3d2b2;border-top-color:#e8743b;animation:spin15 .8s linear infinite}
@keyframes spin15{to{transform:rotate(360deg)}}
.note15{color:#fbf3e1;text-align:center;font:700 13px Nunito;margin:10px 0 0;text-shadow:0 1px 2px rgba(0,0,0,.6)}
#modal .mbox:has(.prj15){width:1080px;max-width:95vw}.prj15{color:#2b2018}.prj15 .dim{color:#7a6a58}
.grid15{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:10px 0}
.pc15{display:grid;grid-template-columns:54px 1fr;gap:10px;background:#fbf3e1;border-radius:14px;padding:12px;box-shadow:inset 0 4px 0 var(--c)}
.pc15 .ic{width:54px;height:54px;border-radius:14px;background:var(--c);display:grid;place-items:center;font-size:28px;box-shadow:0 3px 0 rgba(0,0,0,.2)}
.pc15 b{font:900 16px Nunito;display:block}.pc15 small{color:var(--c);font:800 12px Nunito}.pc15 p{margin:4px 0 8px;font-size:13px;line-height:1.35;color:#5a4a38}.pc15 .r{display:flex;gap:6px;align-items:center}.pc15 em{color:#2f8a55;font:900 16px Nunito}
.dm15{background:#fffaf0;border-radius:14px;padding:12px 16px;box-shadow:inset 4px 0 0 var(--c)}.dm15 h3{margin:0 0 8px}.dm15 .r{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.dm15 input{font:700 15px Nunito;padding:8px 10px;border-radius:10px;border:2px solid #e3d2b2;background:#fff}.dm15 .out{margin-top:10px;display:flex;gap:14px;align-items:center;min-height:30px}
.dm15 .num{width:64px;height:64px;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center;font:900 30px Nunito;flex:0 0 auto}.dm15 .out p{margin:4px 0 0}
.dm15 b.good{color:#2f8a55}.dm15 b.bad{color:#c0452b}
.chat15{height:150px;overflow:auto;background:#eef4f4;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:6px;margin-bottom:8px}.chat15 .m{max-width:70%;padding:7px 11px;border-radius:12px;font-size:14px}.chat15 .m b{display:block;font-size:11px;color:var(--c)}
.chat15 .in{background:#fff;align-self:flex-start}.chat15 .out{background:var(--c);color:#fff;align-self:flex-end}#dmF15 input{flex:1}
.case15{font-size:60px;text-align:center;margin:6px 0}.case15.open{animation:case15 .7s}@keyframes case15{0%{transform:scale(1)}30%{transform:scale(1.2) rotate(-8deg)}60%{transform:scale(.9) rotate(8deg)}100%{transform:scale(1)}}
.dm15 .os{padding:10px 18px;border-radius:12px;background:var(--r);color:#fff}.dm15 .os b{display:block;font:900 18px Nunito}
.pc15b{display:flex;gap:10px;margin-bottom:8px}.pc15b label{display:flex;flex-direction:column;font:800 12px Nunito;gap:4px}.pc15b select{font:700 14px Nunito;padding:6px;border-radius:8px;border:2px solid #e3d2b2}
.prog15{height:14px;background:#efe2c8;border-radius:7px;margin-top:10px;overflow:hidden}.prog15 i{display:block;height:100%;width:0;background:var(--c)}
/*m*/.mini15{position:relative;width:120px;height:200px;margin:6px auto;background:#2b2d33;border-radius:18px;display:grid;place-items:center}.mini15 span{font-size:40px;opacity:.3}
.mini15 i{position:absolute;width:20px;height:20px;border-radius:50%;background:radial-gradient(#d9dde3,#8a9099);cursor:pointer;transition:.3s}.mini15 i:after{content:'+';position:absolute;inset:0;display:grid;place-items:center;font:900 14px Nunito;color:#555}
.mini15 i[data-i="0"]{left:10px;top:10px}.mini15 i[data-i="1"]{right:10px;top:10px}.mini15 i[data-i="2"]{left:10px;bottom:10px}.mini15 i[data-i="3"]{right:10px;bottom:10px}.mini15 i.off{transform:rotate(360deg) scale(0);opacity:0}
</style>`);
if (typeof GUIDE12 !== 'undefined') GUIDE12.proj15 = ['🌐', 'Мои проекты и браузер', 'My projects & browser', ['На каждом устройстве в системе есть «Мои проекты» и «Браузер».', 'В «Моих проектах» — мини-версии игр и приложений автора.', 'Браузер открывает только miron11265282.github.io, остальные сайты заблокированы.', 'Без интернета проекты всё равно можно попробовать.'], ['Every device OS has My projects and a Browser.', 'My projects has mini versions of the author\'s games and apps.', 'The browser only opens miron11265282.github.io, other sites are blocked.', 'Without internet you can still try the projects.']];
