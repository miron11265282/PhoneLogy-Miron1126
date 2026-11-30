// ===== v15.4 radio: 24 new songs on live instruments (cello, accordion, flute, sax, trumpet, clarinet, vibraphone, marimba, oboe, harmonica, banjo, celesta, kalimba, steel pan, koto) =====
const R15 = [
  { id: 'r15_1', ru: 'Подключи и играй', en: 'Plug and Play', src: 'music/r15-plug-and-play.mp3', g: 'fun' },
  { id: 'r15_2', ru: 'Свет монитора', en: 'Monitor Glow', src: 'music/r15-monitor-glow.mp3', g: 'lounge' },
  { id: 'r15_3', ru: 'Виолончель на чердаке', en: 'Cello in the Attic', src: 'music/r15-cello-in-the-attic.mp3', g: 'strings' },
  { id: 'r15_4', ru: 'Мастерская в Париже', en: 'Paris Workshop', src: 'music/r15-paris-workshop.mp3', g: 'waltz' },
  { id: 'r15_5', ru: 'Флейта и дождь', en: 'Flute and Rain', src: 'music/r15-flute-and-rain.mp3', g: 'calm' },
  { id: 'r15_6', ru: 'Полуночный саксофон', en: 'Midnight Sax', src: 'music/r15-midnight-sax.mp3', g: 'jazz' },
  { id: 'r15_7', ru: 'Труба с сурдиной', en: 'Muted Trumpet', src: 'music/r15-muted-trumpet.mp3', g: 'jazz' },
  { id: 'r15_8', ru: 'Кларнет у окна', en: 'Clarinet by the Window', src: 'music/r15-clarinet-window.mp3', g: 'calm' },
  { id: 'r15_9', ru: 'Точки вибрафона', en: 'Vibraphone Dots', src: 'music/r15-vibraphone-dots.mp3', g: 'lounge' },
  { id: 'r15_10', ru: 'Рынок маримбы', en: 'Marimba Market', src: 'music/r15-marimba-market.mp3', g: 'world' },
  { id: 'r15_11', ru: 'Утро гобоя', en: 'Oboe Morning', src: 'music/r15-oboe-morning.mp3', g: 'strings' },
  { id: 'r15_12', ru: 'Губная гармошка в дороге', en: 'Harmonica Road', src: 'music/r15-harmonica-road.mp3', g: 'folk' },
  { id: 'r15_13', ru: 'Банджо на крыльце', en: 'Banjo Porch', src: 'music/r15-banjo-porch.mp3', g: 'folk' },
  { id: 'r15_14', ru: 'Колыбельная челесты', en: 'Celesta Lullaby', src: 'music/r15-celesta-lullaby.mp3', g: 'calm' },
  { id: 'r15_15', ru: 'Сад калимбы', en: 'Kalimba Garden', src: 'music/r15-kalimba-garden.mp3', g: 'world' },
  { id: 'r15_16', ru: 'Закат на стил-пэне', en: 'Steel Pan Sunset', src: 'music/r15-steel-pan-sunset.mp3', g: 'world' },
  { id: 'r15_17', ru: 'Кото и снег', en: 'Koto and Snow', src: 'music/r15-koto-snow.mp3', g: 'world' },
  { id: 'r15_18', ru: 'Древо мастера', en: 'Master Tree', src: 'music/r15-skill-tree.mp3', g: 'strings' },
  { id: 'r15_19', ru: 'Вкладки браузера', en: 'Browser Tabs', src: 'music/r15-browser-tabs.mp3', g: 'fun' },
  { id: 'r15_20', ru: 'Наушники надеты', en: 'Headphones On', src: 'music/r15-headphones-on.mp3', g: 'guitar' },
  { id: 'r15_21', ru: 'Прогулка с робопсом', en: 'Robot Dog Walk', src: 'music/r15-robot-dog-walk.mp3', g: 'fun' },
  { id: 'r15_22', ru: 'Вальс голограммы', en: 'Hologram Waltz', src: 'music/r15-hologram-waltz.mp3', g: 'waltz' },
  { id: 'r15_23', ru: 'Студийный микрофон', en: 'Studio Mic', src: 'music/r15-studio-mic.mp3', g: 'bossa' },
  { id: 'r15_24', ru: 'Последний свет', en: 'Last Light', src: 'music/r15-last-light.mp3', g: 'guitar' }];
R15.forEach(r => BUILTIN.push({ id: r.id, get t() { return tr(r.ru, r.en); }, a: 'PhoneLogy Studio', src: r.src, lic: 'CC0', g: r.g, n15: 1 }));
try { RG13.push(['strings', 'Струнные и духовые', 'Strings & winds'], ['world', 'Со всего мира', 'World']); } catch (e) {}
// NEW badge on the 24 new songs in the radio list
setInterval(() => { try { const box = document.querySelector('#modal .radio'); if (!box) return; box.querySelectorAll('.tracks li').forEach((li, i) => { const t = Radio.list[i]; if (t && t.n15 && !li.dataset.n15) { li.dataset.n15 = 1; li.insertAdjacentHTML('beforeend', `<span style="margin-left:6px;background:#2f8a55;color:#fff;border-radius:6px;padding:0 5px;font:900 10px Nunito">v15</span>`); } }); } catch (e) {} }, 500);
ACH.push(['radio15', 'Меломан', 'Music lover', 'Послушай 10 новых песен v15', 'Listen to 10 new v15 songs']);
setInterval(() => { try { if (!S || !Radio || !Radio.list) return; const t = Radio.list[Radio.idx]; if (t && t.n15 && Radio.el && !Radio.el.paused) { S.r15 = S.r15 || {}; if (!S.r15[t.id]) { S.r15[t.id] = 1; if (Object.keys(S.r15).length >= 10) unlock('radio15'); } } } catch (e) {} }, 5000);
