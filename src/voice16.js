// ===== v16.6: новая озвучка (свой голос у каждого клиента, интонация по настроению, уютное «бормотание») и звуки инструментов =====
const hash16 = s => { let h = 2166136261; s = String(s || ''); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
function vmode16() { const m = (S.set && S.set.vmode16) || 'auto'; if (m !== 'auto') return m; const lang = S.lang === 'en' ? 'en' : 'ru'; return voices.some(v => v.lang && v.lang.toLowerCase().startsWith(lang)) ? 'tts' : 'babble'; }
// ---- cozy babble: syllables shaped by the real vowels of the line ----
const VOW16 = { а: [800, 1200], a: [800, 1200], о: [500, 900], o: [500, 900], у: [350, 800], u: [350, 800], ы: [400, 1600], э: [550, 1800], е: [500, 1900], e: [500, 1900], и: [300, 2300], i: [300, 2300], я: [750, 1500], ю: [350, 1100], ё: [500, 1000], y: [300, 2200] };
function babble16(text, ch, onend) {
  const A = Audio0; if (!A.ctx) { if (onend) setTimeout(onend, 300); return; }
  const c = A.ctx, vs = String(text).toLowerCase().match(/[аоуыэеияюёaoueiy]/g) || ['а'], n = Math.min(36, vs.length), male = ch && ch.male, seed = hash16((ch && (ch.id || ch.voiceSeed)) || 'x');
  const base = (male ? 105 + seed % 45 : 190 + seed % 70) * ((ch && ch.pitch) || 1) * (curMood === 'sad' ? .9 : curMood === 'happy' ? 1.06 : 1), q = /\?\s*$/.test(text), step = .085 / ((ch && ch.rate) || 1) / ((S.set && S.set.vrate) || 1);
  const out = c.createGain(); out.gain.value = .5 * ((S.set && S.set.sfx) || .8) * ((ch && ch.vol) || .9); out.connect(A.master || c.destination);
  let t = c.currentTime + .02;
  for (let i = 0; i < n; i++) {
    const f = VOW16[vs[i]] || [600, 1400], k = i / Math.max(1, n - 1), pitch = base * (1 + .08 * Math.sin(i * 1.7 + seed) + (q && k > .75 ? (k - .75) * 1.2 : 0) - (!q && k > .85 ? .12 : 0));
    const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(pitch, t); o.frequency.linearRampToValueAtTime(pitch * (1 + (R() - .5) * .1), t + step);
    const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + step * .95);
    const f1 = c.createBiquadFilter(); f1.type = 'bandpass'; f1.frequency.value = f[0]; f1.Q.value = 5; const f2 = c.createBiquadFilter(); f2.type = 'bandpass'; f2.frequency.value = f[1]; f2.Q.value = 7;
    o.connect(g); g.connect(f1); g.connect(f2); f1.connect(out); f2.connect(out); o.start(t); o.stop(t + step);
    t += step * (/[,.!?]/.test(text[Math.floor(k * text.length)] || '') ? 2.2 : 1);
  }
  setTimeout(() => onend && onend(), (t - c.currentTime) * 1000 + 80);
}
// ---- speech: a steady personal voice per customer, tone follows mood, pauses between sentences ----
{ const _sp16 = speak; speak = function (text, ch, onend) {
  if (!S.set.voice) return _sp16.apply(this, arguments);
  const mode = vmode16(); if (mode === 'babble') return babble16(text, ch, onend);
  if (!window.speechSynthesis) return _sp16.apply(this, arguments);
  try {
    speechSynthesis.cancel(); const lang = S.lang === 'en' ? 'en' : 'ru';
    let vs = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith(lang)); if (!vs.length) return babble16(text, ch, onend);
    const nice = vs.filter(v => /natural|neural|online|google|premium|enhanced/i.test(v.name)); if (nice.length) vs = nice.concat(vs.filter(v => !nice.includes(v)));
    const male = ch && ch.male, rx = male ? /male|dmitri|pavel|yuri|daniel|alex|david|george|maxim|guy|fred|ralph|tom|aaron|arthur|dmitry/i : /female|irina|milena|anna|elena|samantha|zira|karen|victoria|svetlana|susan|kate|moira|tessa|fiona|ekaterina|daria|dariya/i;
    const gv = vs.filter(v => rx.test(v.name) && !(male && /female/i.test(v.name))); const pool = gv.length ? gv : vs, seed = hash16((ch && (ch.id || ch.voiceSeed)) || 'x');
    const voice = pool[seed % pool.length], mood = curMood, base = (ch ? ch.pitch : 1) * (1 + ((seed >> 8) % 11 - 5) / 60);
    const parts = String(text).replace(/[«»—]/g, ' ').split(/(?<=[.!?…])\s+/).filter(Boolean);
    parts.forEach((p, i) => { const u = new SpeechSynthesisUtterance(p); u.voice = voice; u.lang = lang === 'en' ? 'en-US' : 'ru-RU';
      u.pitch = clamp(base * (mood === 'sad' ? .9 : mood === 'happy' ? 1.06 : 1) * (/\?$/.test(p) ? 1.05 : 1), .1, 2); u.rate = clamp((ch ? ch.rate : 1) * (S.set.vrate || 1) * (mood === 'sad' ? .9 : 1), .5, 1.6); u.volume = (ch && ch.vol) || .9;
      if (i === parts.length - 1) u.onend = () => onend && onend(); speechSynthesis.speak(u); });
  } catch (e) { if (onend) onend(); }
}; }
// ---- tool sounds ----
const tsOn16 = () => !S.set || S.set.tools16 !== false;
let ts16 = 0, hum16 = null;
function humSet16(on) { const A = Audio0; if (!A.ctx) return; if (!hum16) { const c = A.ctx, o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = 96; o2.type = 'triangle'; o2.frequency.value = 193; f.type = 'lowpass'; f.frequency.value = 600; g.gain.value = 0; o.connect(f); o2.connect(f); f.connect(g); g.connect(A.master || c.destination); o.start(); o2.start(); hum16 = { g, o }; } hum16.g.gain.setTargetAtTime(on && tsOn16() ? .035 * S.set.sfx : 0, A.ctx.currentTime, .08); }
const TOOLSND16 = { hand: () => noiseHit(.05, 500, 1, .1, 'lowpass'), driver: () => { tone(2400, .03, 'triangle', .05); tone(3100, .03, 'triangle', .04, 0, .04); }, heat: () => { noiseHit(.2, 900, .7, .08); tone(110, .15, 'sawtooth', .03); }, suction: () => tone(260, .12, 'sine', .08, -80), pick: () => noiseHit(.04, 2600, 2, .1), brush: () => noiseHit(.08, 5200, 1.5, .06, 'highpass'), ipa: () => noiseHit(.12, 6000, .6, .07, 'highpass'), meter: () => { tone(1760, .05, 'square', .04); tone(2093, .06, 'square', .04, 0, .06); }, loupe: () => tone(2800, .03, 'sine', .05), glue: () => noiseHit(.12, 400, 1, .1, 'lowpass') };
{ const _st16 = setTool; setTool = function (id) { const r = _st16.apply(this, arguments); if (tsOn16() && TOOLSND16[id]) try { TOOLSND16[id](); } catch (e) {} return r; }; }
{ const _ts16 = tickSpin; tickSpin = function (dt) { const r = _ts16.apply(this, arguments); if (UI.spin && tsOn16()) { const n = performance.now(); if (n - ts16 > 70) { ts16 = n; noiseHit(.02, 3600 + R() * 600, 8, .09, 'bandpass'); tone(UI.spin.dir === 'out' ? 1500 : 1100, .015, 'square', .02); } } return r; }; }
{ const _pm16 = pryMove; pryMove = function (p, d) { const r = _pm16.apply(this, arguments); if (tsOn16() && d > .5) { const n = performance.now(); if (n - ts16 > 55) { ts16 = n; noiseHit(.05, 1800 + Math.min(d, 30) * 60, 2.5, Math.min(.12, .03 + d * .006), 'bandpass'); } } return r; }; }
{ const _th16 = tickHeat; tickHeat = function (dt) { const r = _th16.apply(this, arguments); humSet16(UI.tool === 'heat' && UI.mouse.down && UI.screen === 'game' && !UI.modal); return r; }; }
{ const _fpl16 = finishPull; finishPull = function () { const had = !!UI.pull; const r = _fpl16.apply(this, arguments); if (had && tsOn16()) { tone(520, .06, 'sine', .14, -300); noiseHit(.04, 1500, 3, .12, 'bandpass', .02); } return r; }; }
{ const _ga16 = glueAt; glueAt = function () { if (tsOn16()) { noiseHit(.18, 350, 1.2, .1, 'lowpass'); tone(180, .12, 'sine', .04, -40); } return _ga16.apply(this, arguments); }; }
{ const _so16 = SFX.screwOut; SFX.screwOut = function () { _so16.apply(this, arguments); if (tsOn16()) { tone(3300, .05, 'sine', .05, 0, .36); tone(4200, .04, 'sine', .035, 0, .38); } }; }
{ const _sc16 = SFX.scrub; SFX.scrub = function (t) { if (!tsOn16()) return _sc16.apply(this, arguments); const n = performance.now(); if (n - ts16 < 65) return; ts16 = n; if (t === 'ipa') { noiseHit(.09, 6500, .5, .06, 'highpass'); } else { for (let i = 0; i < 3; i++) noiseHit(.02, 4500 + i * 700, 3, .05, 'bandpass', i * .015); } }; }
// ---- settings: voice style and tool sounds ----
{ const _os16 = openSettings; openSettings = function () { _os16.apply(this, arguments);
  const box = document.querySelector('#modal .mbox'); if (!box || document.getElementById('set16')) return; const vm = (S.set.vmode16) || 'auto';
  const b = (k, ru, en) => `<button class="btn sm ${vm === k ? 'pri' : ''}" data-vm16="${k}">${tr(ru, en)}</button>`;
  box.insertAdjacentHTML('beforeend', `<div id="set16" class="g16"><b>🗣 ${tr('Голоса клиентов', 'Customer voices')}</b> ${b('auto', 'Авто', 'Auto')} ${b('tts', 'Речь', 'Speech')} ${b('babble', 'Бормотание', 'Babble')} <button class="btn sm" id="vt16">▶ ${tr('Послушать', 'Listen')}</button><br><b>🔧 ${tr('Звуки инструментов', 'Tool sounds')}</b> <button class="btn sm ${tsOn16() ? 'pri' : ''}" id="ts16">${tsOn16() ? tr('Вкл', 'On') : tr('Выкл', 'Off')}</button><p class="dim" style="margin:4px 0 0">${tr('Речь — голос компьютера, у каждого клиента свой. Бормотание — уютные «звериные» голоса, работают везде.', 'Speech uses the computer voice, each customer gets their own. Babble is a cozy made-up voice that works everywhere.')}</p></div>`);
  box.querySelectorAll('[data-vm16]').forEach(x => x.onclick = () => { S.set.vmode16 = x.dataset.vm16; S.set.voice = true; save(); openSettings(); });
  $('#vt16').onclick = () => { const was = S.set.voice; S.set.voice = true; speak(tr('Здравствуйте! Можно починить мой телефон?', 'Hello! Can you fix my phone?'), pick(CHARS.filter(c => c.look))); S.set.voice = was; };
  $('#ts16').onclick = () => { S.set.tools16 = !tsOn16(); save(); openSettings(); };
}; }
