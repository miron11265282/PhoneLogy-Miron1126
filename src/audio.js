// ===== AUDIO: SFX synth, voices, radio =====
const Audio0 = {
  ctx: null, master: null, hissG: null,
  unlock() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    this.master = this.ctx.createGain(); this.master.connect(this.ctx.destination);
    // continuous hiss for heat gun
    const n = this.ctx.createBufferSource(); n.buffer = this.noise(2); n.loop = true;
    const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = .6;
    this.hissG = this.ctx.createGain(); this.hissG.gain.value = 0; n.connect(f); f.connect(this.hissG); this.hissG.connect(this.master); n.start();
  },
  noise(sec) { const b = this.ctx.createBuffer(1, this.ctx.sampleRate * sec, this.ctx.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; },
};
function tone(freq, dur, type = 'sine', vol = .2, slide = 0, delay = 0) {
  const A = Audio0; if (!A.ctx || !S) return; const c = A.ctx, t = c.currentTime + delay;
  const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * S.set.sfx, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g); g.connect(A.master); o.start(t); o.stop(t + dur + .05);
}
function noiseHit(dur, freq, q = 1, vol = .2, type = 'bandpass', delay = 0) {
  const A = Audio0; if (!A.ctx || !S) return; const c = A.ctx, t = c.currentTime + delay;
  const s = c.createBufferSource(); s.buffer = A._nb || (A._nb = A.noise(1)); const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
  const g = c.createGain(); g.gain.setValueAtTime(vol * S.set.sfx, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(A.master); s.start(t, Math.random() * .5); s.stop(t + dur + .02);
}
let scrubT = 0;
const SFX = {
  click() { tone(1400, .04, 'square', .05); },
  pick() { tone(520, .08, 'triangle', .12, 140); },
  place() { noiseHit(.08, 900, 2, .25); tone(180, .1, 'sine', .15); },
  nope() { tone(220, .12, 'square', .07); tone(170, .16, 'square', .07, 0, .1); },
  tick() { noiseHit(.025, 4200, 6, .2, 'bandpass'); },
  screwOut() { tone(1800, .06, 'triangle', .1); tone(2600, .1, 'sine', .07, 0, .05); },
  screwIn() { noiseHit(.06, 2500, 3, .2); tone(900, .05, 'triangle', .08); },
  pop() { tone(420, .07, 'sine', .2, -200); noiseHit(.04, 2000, 2, .15); },
  snap() { noiseHit(.03, 3500, 4, .35); tone(1200, .03, 'square', .06); },
  hiss(on) { if (!Audio0.hissG) return; const t = Audio0.ctx.currentTime; Audio0.hissG.gain.setTargetAtTime(on ? .07 * S.set.sfx : 0, t, .05); Audio0._hissOn = on ? performance.now() : 0; },
  suck() { tone(300, .25, 'sine', .12, -150); },
  crack() { noiseHit(.05, 5000, 1, .18, 'highpass'); },
  ding() { tone(1320, .35, 'sine', .12); tone(1980, .5, 'sine', .07, 0, .06); },
  peel() { noiseHit(.35, 1600, .5, .12); },
  glue() { noiseHit(.2, 600, 1, .12, 'lowpass'); },
  scrub(t) { const n = performance.now(); if (n - scrubT < 70) return; scrubT = n; noiseHit(.06, t === 'ipa' ? 3200 : 2200, .8, .08); },
  sparkle() { [1568, 2093, 2637].forEach((f, i) => tone(f, .18, 'sine', .06, 0, i * .05)); },
  beep(ok) { tone(ok ? 1046 : 330, .12, 'square', .06); if (!ok) tone(300, .14, 'square', .06, 0, .14); },
  purr() { for (let i = 0; i < 6; i++) noiseHit(.09, 90, 2, .35, 'lowpass', i * .11); },
  squeak() { tone(900, .18, 'square', .08, 500); tone(1300, .12, 'square', .06, -400, .15); },
  bell() { [1568, 2349].forEach((f, i) => tone(f, 1.1, 'sine', .1, 0, i * .12)); },
  cash() { tone(1568, .08, 'square', .06); tone(2093, .25, 'square', .06, 0, .08); noiseHit(.15, 6000, 1, .08, 'highpass', .02); },
  boot() { [523, 659, 784, 1046].forEach((f, i) => tone(f, .3, 'sine', .1, 0, i * .09)); },
  level() { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, .35, 'triangle', .1, 0, i * .08)); },
  ach() { [784, 988, 1175, 1568].forEach((f, i) => tone(f, .3, 'sine', .1, 0, i * .07)); },
  flip() { noiseHit(.15, 700, 1, .15, 'lowpass'); },
  key() { noiseHit(.025, 3000, 3, .12); },
  err() { tone(160, .25, 'sawtooth', .07); },
};

// ---------- voices (Web Speech API) ----------
let voices = [];
function loadVoices() { try { voices = speechSynthesis.getVoices(); } catch (e) {} }
if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function speak(text, ch, onend) {
  if (!S.set.voice || !window.speechSynthesis) { if (onend) setTimeout(onend, 400); return; }
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/[«»—]/g, ' '));
    const lang = S.lang === 'en' ? 'en' : 'ru';
    const vs = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith(lang));
    if (vs.length) { const male = ch && ch.male; const rx = male ? /male|dmitri|pavel|yuri|daniel|alex|david|george|maxim|guy|fred|ralph|tom|aaron|arthur/i : /female|irina|milena|anna|elena|samantha|zira|karen|victoria|svetlana|susan|kate|moira|tessa|fiona|ekaterina|daria/i; const gv = vs.filter(v => rx.test(v.name) && !(male && /female/i.test(v.name))); const pool = gv.length ? gv : vs; const pref0 = ch && ch.voiceSeed !== undefined ? pool[ch.voiceSeed % pool.length] : null; const pref = pref0 || vs.find(v => male ? /male|dmitri|pavel|yuri|daniel|alex|david|george|maxim/i.test(v.name) && !/female/i.test(v.name) : /female|irina|milena|anna|elena|samantha|zira|karen|victoria|svetlana/i.test(v.name)); u.voice = pref || vs[0]; }
    u.lang = S.lang === 'en' ? 'en-US' : 'ru-RU';
    u.pitch = ch ? ch.pitch : 1; u.rate = (ch ? ch.rate : 1) * (S.set.vrate || 1); u.volume = (ch && ch.vol) || .9;
    u.onend = () => onend && onend();
    speechSynthesis.speak(u);
  } catch (e) { if (onend) onend(); }
}

// ---------- radio ----------
const BUILTIN = [
  { id: 'b1', t: 'Утро в мастерской', a: 'PhoneLogy Studio', src: 'music/workshop-morning.mp3', lic: 'CC0' },
  { id: 'b2', t: 'Тёплый паяльник', a: 'PhoneLogy Studio', src: 'music/warm-iron.mp3', lic: 'CC0' },
  { id: 'b3', t: 'Дождь за окном', a: 'PhoneLogy Studio', src: 'music/rain-outside.mp3', lic: 'CC0' },
  { id: 'b4', t: 'Пятничный вечер', a: 'PhoneLogy Studio', src: 'music/friday-evening.mp3', lic: 'CC0' },
  { id: 'b5', t: 'Последний автобус', a: 'PhoneLogy Studio', src: 'music/last-bus.mp3', lic: 'CC0' },
];
const IDB = {
  db: null,
  open() { return new Promise(res => { try { const r = indexedDB.open('phonelogy', 1); r.onupgradeneeded = () => r.result.createObjectStore('tracks', { keyPath: 'id' }); r.onsuccess = () => { this.db = r.result; res(this.db); }; r.onerror = () => res(null); } catch (e) { res(null); } }); },
  async all() { const db = this.db || await this.open(); if (!db) return []; return new Promise(res => { const q = db.transaction('tracks').objectStore('tracks').getAll(); q.onsuccess = () => res(q.result || []); q.onerror = () => res([]); }); },
  async put(o) { const db = this.db || await this.open(); if (!db) return; return new Promise(res => { const tx = db.transaction('tracks', 'readwrite'); tx.objectStore('tracks').put(o); tx.oncomplete = res; tx.onerror = res; }); },
  async del(id) { const db = this.db || await this.open(); if (!db) return; return new Promise(res => { const tx = db.transaction('tracks', 'readwrite'); tx.objectStore('tracks').delete(id); tx.oncomplete = res; tx.onerror = res; }); },
};
const Radio = {
  el: null, list: [], idx: 0, playing: false, mine: [], urls: {}, shuffle: false,
  async init() {
    this.el = new Audio(); this.el.preload = 'none';
    this.el.onended = () => this.next();
    this.el.onerror = () => { if (this.playing) { toast(tr('Трек не загрузился, следующий…', 'Track failed, skipping…')); setTimeout(() => this.next(), 600); } };
    this.mine = await IDB.all(); this.rebuild(); this.vol();
  },
  rebuild() { this.list = [...BUILTIN, ...this.mine.map(m => ({ id: m.id, t: m.name, a: tr('Мой файл', 'My file'), mine: 1 }))]; },
  src(tr0) { if (!tr0.mine) return tr0.src; if (!this.urls[tr0.id]) { const m = this.mine.find(x => x.id === tr0.id); if (m) this.urls[tr0.id] = URL.createObjectURL(m.blob); } return this.urls[tr0.id]; },
  vol() { if (this.el) this.el.volume = S.set.music * .8; },
  play(i) {
    if (i !== undefined) this.idx = i; const t = this.list[this.idx]; if (!t) return;
    if (this.el.dataset.id !== t.id) { this.el.src = this.src(t); this.el.dataset.id = t.id; }
    this.el.play().then(() => { this.playing = true; updRadio(); }).catch(() => { this.playing = false; updRadio(); });
  },
  pause() { this.el.pause(); this.playing = false; updRadio(); },
  toggle() { this.playing ? this.pause() : this.play(); },
  next() { this.idx = this.shuffle ? Math.floor(Math.random() * this.list.length) : (this.idx + 1) % this.list.length; this.el.dataset.id = ''; this.play(); },
  prev() { this.idx = (this.idx - 1 + this.list.length) % this.list.length; this.el.dataset.id = ''; this.play(); },
  async add(files) {
    let n = 0;
    for (const f of files) { if (!/^audio\//.test(f.type) && !/\.(mp3|ogg|wav|m4a|flac|aac)$/i.test(f.name)) continue; const o = { id: 'm' + Date.now() + n, name: f.name.replace(/\.[^.]+$/, ''), blob: f }; await IDB.put(o); this.mine.push(o); n++; }
    this.rebuild(); if (n) { unlock('radio'); toast(tr('Добавлено треков: ', 'Tracks added: ') + n); } return n;
  },
  async remove(id) { await IDB.del(id); this.mine = this.mine.filter(m => m.id !== id); if (this.urls[id]) URL.revokeObjectURL(this.urls[id]); this.rebuild(); },
};
function updRadio() {
  const t = Radio.list[Radio.idx];
  $('#np').innerHTML = `<button class="ib" id="npT" aria-label="play">${svgUI(Radio.playing ? 'pause' : 'play', 16)}</button><button class="ib" id="npN" aria-label="next">${svgUI('next', 14)}</button><span>${t ? esc(t.t) : ''}</span>`;
  $('#npT').onclick = () => { Audio0.unlock(); Radio.toggle(); }; $('#npN').onclick = () => Radio.next();
  $('#np').classList.toggle('on', Radio.playing);
}
function openRadio() {
  const render = () => {
    modal(`<h2>${svgUI('radio', 26)} ${tr('Радио мастерской', 'Workshop radio')}</h2>
    <div class="radio"><div class="rctl"><button class="btn" id="rP">${svgUI('prev', 16)}</button><button class="btn pri" id="rT">${svgUI(Radio.playing ? 'pause' : 'play', 18)}</button><button class="btn" id="rN">${svgUI('next', 16)}</button>
     <button class="btn sm ${Radio.shuffle ? 'pri' : ''}" id="rS">${tr('Вперемешку', 'Shuffle')}</button><label class="vol">${svgUI('sound', 18)}<input type="range" min="0" max="1" step=".05" value="${S.set.music}" id="rV"></label></div>
     <ol class="tracks">${Radio.list.map((t, i) => `<li class="${i === Radio.idx ? 'cur' : ''}"><button data-p="${i}"><b>${esc(t.t)}</b><span>${esc(t.a)}${t.lic ? ' · ' + t.lic : ''}</span></button>${t.mine ? `<button class="ib" data-del="${t.id}" aria-label="remove">${svgUI('x', 14)}</button>` : ''}</li>`).join('')}</ol>
     <div class="add"><label class="btn pri">${tr('Добавить свою музыку (mp3)', 'Add your own music (mp3)')}<input type="file" accept="audio/*,.mp3,.m4a,.ogg,.wav,.flac" multiple id="rF" hidden></label>
     <p class="dim">${tr('Файлы остаются только на твоём компьютере (в браузере) — никуда не загружаются. Сюда можно добавить любимые песни, например Lady Gaga, Adele или Lana Del Rey, если они у тебя есть.', 'Files stay on your computer (in the browser) and are never uploaded. Add your favourite songs, e.g. Lady Gaga, Adele or Lana Del Rey, if you own them.')}</p>
     <p class="dim">${tr('Встроенные треки написаны для игры и отданы в общественное достояние (CC0). Ещё свободная музыка: freepd.com (CC0), freemusicarchive.org и ccmixter.org (смотри лицензию трека).', 'Built-in tracks were made for the game and released as CC0. More free music: freepd.com (CC0), freemusicarchive.org and ccmixter.org (check each track\'s license).')}</p></div></div>`, () => {
      $('#rT').onclick = () => { Audio0.unlock(); Radio.toggle(); render(); }; $('#rN').onclick = () => { Radio.next(); render(); }; $('#rP').onclick = () => { Radio.prev(); render(); };
      $('#rS').onclick = () => { Radio.shuffle = !Radio.shuffle; render(); };
      $('#rV').oninput = e => { S.set.music = +e.target.value; Radio.vol(); save(); };
      document.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { Radio.el.dataset.id = ''; Radio.play(+b.dataset.p); setTimeout(render, 200); });
      document.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { await Radio.remove(b.dataset.del); render(); });
      $('#rF').onchange = async e => { await Radio.add([...e.target.files]); render(); };
    });
  };
  render();
}
