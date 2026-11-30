// ===== radio v13: 22 more songs played on real sampled instruments (piano, guitars, strings, sax, flute, accordion…), genre filter, English titles =====
const R13 = [
  { id: 'r13_1', ru: 'Утренний кофе', en: 'Morning Coffee', src: 'music/r13-morning-coffee.mp3', g: 'bossa' },
  { id: 'r13_2', ru: 'Блюз паяльника', en: 'Soldering Blues', src: 'music/r13-soldering-blues.mp3', g: 'jazz' },
  { id: 'r13_3', ru: 'Солнечное окно', en: 'Sunny Window', src: 'music/r13-sunny-window.mp3', g: 'folk' },
  { id: 'r13_4', ru: 'Тихая улица', en: 'Quiet Street', src: 'music/r13-quiet-street.mp3', g: 'calm' },
  { id: 'r13_5', ru: 'Вальс отвёртки', en: 'Screwdriver Waltz', src: 'music/r13-screwdriver-waltz.mp3', g: 'waltz' },
  { id: 'r13_6', ru: 'Огни города', en: 'City Lights', src: 'music/r13-city-lights.mp3', g: 'lounge' },
  { id: 'r13_7', ru: 'Старые фотографии', en: 'Old Photos', src: 'music/r13-old-photos.mp3', g: 'calm' },
  { id: 'r13_8', ru: 'Посылка от бабушки', en: 'Parcel from Grandma', src: 'music/r13-grandma-parcel.mp3', g: 'fun' },
  { id: 'r13_9', ru: 'Вечерний трамвай', en: 'Evening Tram', src: 'music/r13-evening-tram.mp3', g: 'jazz' },
  { id: 'r13_10', ru: 'Цветок на подоконнике', en: 'Windowsill Flower', src: 'music/r13-windowsill-flower.mp3', g: 'guitar' },
  { id: 'r13_11', ru: 'Листопад во дворе', en: 'Leaves in the Yard', src: 'music/r13-leaves-in-the-yard.mp3', g: 'calm' },
  { id: 'r13_12', ru: 'Ремонтный грув', en: 'Repair Groove', src: 'music/r13-repair-groove.mp3', g: 'lounge' },
  { id: 'r13_13', ru: 'Ветер с гавани', en: 'Harbour Wind', src: 'music/r13-harbour-wind.mp3', g: 'waltz' },
  { id: 'r13_14', ru: 'Заснеженные крыши', en: 'Snowy Roofs', src: 'music/r13-snowy-roofs.mp3', g: 'calm' },
  { id: 'r13_15', ru: 'Соседи', en: 'Neighbours', src: 'music/r13-neighbours.mp3', g: 'folk' },
  { id: 'r13_16', ru: 'Свет лампы', en: 'Lamp Light', src: 'music/r13-lamp-light.mp3', g: 'calm' },
  { id: 'r13_17', ru: 'Субботняя ярмарка', en: 'Saturday Fair', src: 'music/r13-saturday-fair.mp3', g: 'folk' },
  { id: 'r13_18', ru: 'Звёзды над крышей', en: 'Stars over the Roof', src: 'music/r13-stars-over-roof.mp3', g: 'calm' },
  { id: 'r13_19', ru: 'Поздний клиент', en: 'Late Customer', src: 'music/r13-late-customer.mp3', g: 'jazz' },
  { id: 'r13_20', ru: 'Снова дома', en: 'Home Again', src: 'music/r13-home-again.mp3', g: 'guitar' },
  { id: 'r13_21', ru: 'Гроза за окном', en: 'Storm Outside', src: 'music/r13-storm-outside.mp3', g: 'calm' },
  { id: 'r13_22', ru: 'Первый клиент', en: 'First Customer', src: 'music/r13-first-customer.mp3', g: 'bossa' }];
R13.forEach(r => BUILTIN.push({ id: r.id, get t() { return tr(r.ru, r.en); }, a: 'PhoneLogy Studio', src: r.src, lic: 'CC0', g: r.g }));
const RG13 = [['all', 'Все', 'All'], ['calm', 'Спокойное', 'Calm'], ['guitar', 'Гитара', 'Guitar'], ['jazz', 'Джаз', 'Jazz'], ['lounge', 'Лаунж', 'Lounge'], ['bossa', 'Босса-нова', 'Bossa nova'], ['folk', 'Фолк', 'Folk'], ['waltz', 'Вальс', 'Waltz'], ['fun', 'Весёлое', 'Upbeat']];
let rg13 = 'all';
setInterval(() => { try { const box = document.querySelector('#modal .radio'); if (!box) return; const ol = box.querySelector('.tracks'); if (!ol) return;
  if (!box.querySelector('.rg13')) { ol.insertAdjacentHTML('beforebegin', `<div class="rg13" style="display:flex;flex-wrap:wrap;gap:4px;margin:8px 0">${RG13.map(g => `<button class="btn sm ${rg13 === g[0] ? 'pri' : ''}" data-rg13="${g[0]}">${tr(g[1], g[2])}</button>`).join('')}<span class="dim" style="align-self:center;margin-left:6px">${Radio.list.length} ${tr('песен', 'songs')}</span></div>`); box.querySelectorAll('[data-rg13]').forEach(b => b.onclick = () => { rg13 = b.dataset.rg13; box.querySelectorAll('[data-rg13]').forEach(x => x.classList.toggle('pri', x === b)); filt(); }); }
  const filt = () => ol.querySelectorAll('li').forEach((li, i) => { const t = Radio.list[i]; li.style.display = rg13 === 'all' || (t && (t.g || 'calm') === rg13) ? '' : 'none'; }); filt(); } catch (e) {} }, 400);
{ const OLDG = { b1: 'guitar', b2: 'lounge', b3: 'calm', b4: 'folk', b5: 'waltz', b6: 'fun', b7: 'jazz', b8: 'guitar', b9: 'lounge', b10: 'calm', b11: 'folk', b12: 'jazz' }; BUILTIN.forEach(b => { if (!b.g && OLDG[b.id]) b.g = OLDG[b.id]; }); }
{ const OLDEN = { b1: 'Morning in the Workshop', b2: 'Warm Soldering Iron', b3: 'Rain Outside', b4: 'Friday Evening', b5: 'The Last Bus', b6: 'Cat on a Stack of Boards', b7: 'Old Radio', b8: 'The Way Home', b9: 'Short Break', b10: 'First Snow', b11: 'Market Day', b12: 'Night Shift' };
  BUILTIN.forEach(b => { if (OLDEN[b.id] && typeof b.t === 'string') { const ru = b.t; Object.defineProperty(b, 't', { get() { return tr(ru, OLDEN[b.id]); }, configurable: true }); } }); }
