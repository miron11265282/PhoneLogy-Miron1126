// ===== v8.3 LOOK & SOUND: light and glare that follow the mouse, 3D view, smoother part lifting, more particles, people in the shop, seasons in the window,
// graphics styles, photo mode with filters, 4K, new tracks, richer tool sounds, street ambience, adaptive music, radio DJ =====
BUILTIN.push({ id: 'b6', t: 'Кот на стопке плат', a: 'PhoneLogy Studio', src: 'music/cat-on-boards.mp3', lic: 'CC0' }, { id: 'b7', t: 'Старое радио', a: 'PhoneLogy Studio', src: 'music/old-radio.mp3', lic: 'CC0' }, { id: 'b8', t: 'Дорога домой', a: 'PhoneLogy Studio', src: 'music/way-home.mp3', lic: 'CC0' });
try { Radio.rebuild(); } catch (e) {}
ACH.push(['view3d', 'Со всех сторон', 'All around', 'Покрути устройство в 3D', 'Spin a device in 3D'], ['filter', 'Фотограф', 'Photographer', 'Сделай снимок с фильтром', 'Take a photo with a filter'], ['gstyle', 'Свой стиль', 'Own style', 'Смени стиль графики', 'Change the graphics style'], ['dj', 'В эфире', 'On air', 'Послушай ведущего радио', 'Listen to the radio host']);
const G8 = () => { const s = S.set; if (s.g8 === undefined) Object.assign(s, { g8: 1, gstyle: 'cozy', res: 'auto', fxLvl: 1, glare: 1, seasons: 1, amb: .35, dj: 1, adapt: 1, people: 1 }); return s; };
// ---- graphics styles ----
const GSTYLES = [['cozy', ['Уютный', 'Cozy'], ''], ['neon', ['Неон', 'Neon'], 'saturate(1.45) contrast(1.12) hue-rotate(-8deg)'], ['pastel', ['Пастель', 'Pastel'], 'saturate(.72) brightness(1.07) contrast(.95)'], ['noir', ['Нуар', 'Noir'], 'grayscale(1) contrast(1.2) brightness(.95)'], ['retro', ['Ретро-плёнка', 'Retro film'], 'sepia(.45) contrast(1.08) saturate(1.15)'], ['vivid', ['Сочный', 'Vivid'], 'saturate(1.25) contrast(1.06)']];
function applyStyle() { const s = G8(), st = GSTYLES.find(x => x[0] === s.gstyle) || GSTYLES[0], c = document.getElementById('cv'); if (c) c.style.filter = st[2]; document.body.classList.toggle('g-neon', s.gstyle === 'neon'); document.body.classList.toggle('g-retro', s.gstyle === 'retro'); }
// ---- resolution (up to 4K) ----
const _fit8 = fit;
fit = function () { _fit8.apply(this, arguments); const s = typeof S !== 'undefined' && S && S.set; if (!s || !s.res || s.res === 'auto') return; DPR = s.res === 'ultra' ? Math.max(DPR, 3840 / SW) : Math.min(4, DPR * 1.5); cv.width = Math.round(SW * DPR); cv.height = Math.round(SH * DPR); if (typeof deskCache !== 'undefined') deskCache = null; };
// ---- light & glare on the device ----
const _drawPhone8 = drawPhone;
drawPhone = function (ph) {
  _drawPhone8.apply(this, arguments); const s = S.set; if (!s || !s.glare || UI.screen !== 'game' && UI.screen !== 'title') return;
  const P = phoneRect(ph), mx = UI.mouse ? UI.mouse.x : PHC.x, my = UI.mouse ? UI.mouse.y : PHC.y, lx = clamp((mx - P.x) / P.w, -.3, 1.3), ly = clamp((my - P.y) / P.h, -.3, 1.3);
  X.save(); rr(P.x, P.y, P.w, P.h, P.r); X.clip(); X.globalCompositeOperation = 'screen';
  const gx = P.x + P.w * (1 - lx), gy = P.y + P.h * (1 - ly) * .8, g = X.createRadialGradient(gx, gy, 4, gx, gy, Math.max(P.w, P.h) * .7); g.addColorStop(0, 'rgba(255,248,230,.16)'); g.addColorStop(.4, 'rgba(255,248,230,.05)'); g.addColorStop(1, 'rgba(255,248,230,0)'); X.fillStyle = g; X.fillRect(P.x, P.y, P.w, P.h);
  const sw = (tNow / 7000 + lx * .4) % 1.6 - .3, x0 = P.x + P.w * sw; const lg = X.createLinearGradient(x0, P.y, x0 + P.w * .35, P.y + P.h * .35); lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(.5, 'rgba(255,255,255,.07)'); lg.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = lg; X.fillRect(P.x, P.y, P.w, P.h);
  X.globalCompositeOperation = 'source-over'; X.strokeStyle = 'rgba(255,255,255,.18)'; X.lineWidth = 1.5; rr(P.x + 1.5, P.y + 1.5, P.w - 3, P.h - 3, P.r - 1); X.stroke(); X.restore();
};
// ---- smoother lifting: parts rise with a shadow when removed ----
const LIFT = [];
const _pickComp8 = pickComp;
pickComp = function () { const ph = PH(), n0 = ph ? ph.tray.length : 0, before = ph ? T_(ph).comps.filter(c => installed(ph, c.id)).map(c => c.id) : []; const r = _pickComp8.apply(this, arguments);
  if (ph && ph.tray.length > n0) { const gone = before.filter(id => !installed(ph, id)); for (const id of gone) { const c = compDef(ph, id), it = ph.items[ph.tray[ph.tray.length - 1]]; LIFT.push({ ph, c, it, r: compRect(ph, c), t: 0 }); dustBurst(compRect(ph, c)); } } return r; };
function dustBurst(r) { const n = 10 * (S.set.fxLvl || 1); for (let i = 0; i < n; i++) FX.push({ k: 'p', x: r.x + R() * r.w, y: r.y + R() * r.h, vx: (R() - .5) * 90, vy: -20 - R() * 60, col: 'rgba(220,210,190,.8)', l: .5 + R() * .5 }); }
const _drawFX8 = drawFX;
drawFX = function (dt) {
  for (let i = LIFT.length - 1; i >= 0; i--) { const L0 = LIFT[i]; L0.t += dt * 2.4; if (L0.t >= 1 || PH() !== L0.ph) { LIFT.splice(i, 1); continue; } const e = 1 - Math.pow(1 - L0.t, 3), r = L0.r, m = MODEL(L0.ph.model);
    X.save(); X.translate(PHC.x + VIEW.px, PHC.y + VIEW.py); X.scale(VIEW.z, VIEW.z); X.translate(-PHC.x, -PHC.y); X.globalAlpha = 1 - e; X.translate(r.x + r.w / 2, r.y + r.h / 2 - e * 40); X.scale(1 + e * .08, 1 + e * .08); X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 10 + e * 30; X.shadowOffsetY = 6 + e * 26;
    try { (DR[L0.it.kind] || DR._)(L0.ph, L0.c, L0.it, { x: -r.w / 2, y: -r.h / 2, w: r.w, h: r.h, r: m.r }, m, {}); } catch (e2) {} X.restore(); }
  // extra particles: sparks from the heat gun, glints from screws, dust from the brush
  const lv = S.set.fxLvl || 0; if (lv && UI.screen === 'game' && UI.mouse.down) { if (UI.tool === 'heat' && R() < .25 * lv) FX.push({ k: 'p', x: UI.mouse.x, y: UI.mouse.y, vx: (R() - .5) * 120, vy: -40 - R() * 80, col: R() < .5 ? '#ffcf6a' : '#ff8a3a', l: .3 + R() * .3 }); if (UI.tool === 'brush' && R() < .4 * lv) FX.push({ k: 'p', x: UI.mouse.x + (R() - .5) * 20, y: UI.mouse.y, vx: (R() - .5) * 80, vy: -10 - R() * 50, col: 'rgba(200,190,170,.7)', l: .6 + R() * .5 }); if (UI.spin && R() < .15 * lv) FX.push({ k: 'p', x: UI.mouse.x, y: UI.mouse.y, vx: (R() - .5) * 60, vy: -30 - R() * 40, col: '#e8ecf4', l: .25 }); }
  return _drawFX8.apply(this, arguments);
};
// ---- seasons in the window ----
const SEASON8 = () => Math.floor(((S.day || 1) - 1) / 28) % 4; // 0 spring, 1 summer, 2 autumn, 3 winter
const _drawWindowSky8 = drawWindowSky;
drawWindowSky = function (g, x, y, w, h, t) {
  _drawWindowSky8.apply(this, arguments); if (!S.set || !S.set.seasons) return; const se = SEASON8(); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  if (se === 3) { g.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 26; i++) { const fx = x + ((i * 47 + t / 30 + Math.sin(t / 900 + i) * 10) % w + w) % w, fy = y + ((i * 31 + t / 18) % h); g.beginPath(); g.arc(fx, fy, 1.5 + (i % 3), 0, 7); g.fill(); } g.fillStyle = '#f4f7fb'; g.beginPath(); g.ellipse(x + w / 2, y + h, w * .6, 16, 0, 0, 7); g.fill(); }
  if (se === 2) for (let i = 0; i < 10; i++) { const fx = x + ((i * 61 + t / 25) % w), fy = y + ((i * 43 + t / 14) % h); g.save(); g.translate(fx, fy); g.rotate(t / 400 + i); g.fillStyle = ['#e07a2e', '#c9472a', '#e8b23a'][i % 3]; g.beginPath(); g.ellipse(0, 0, 5, 2.5, 0, 0, 7); g.fill(); g.restore(); }
  if (se === 0) { for (let i = 0; i < 12; i++) { const fx = x + ((i * 71 + t / 40) % w), fy = y + ((i * 29 + t / 30) % h); g.fillStyle = 'rgba(255,190,210,.9)'; g.beginPath(); g.arc(fx, fy, 2.5, 0, 7); g.fill(); } g.fillStyle = 'rgba(120,180,90,.6)'; g.beginPath(); g.ellipse(x + 20, y + h - 10, 40, 22, 0, 0, 7); g.fill(); }
  if (se === 1) { g.fillStyle = 'rgba(90,150,70,.75)'; g.beginPath(); g.ellipse(x + w - 10, y + h - 14, 50, 30, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,240,170,.18)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w * .5, y); g.lineTo(x, y + h * .6); g.fill(); }
  g.restore();
};
// ---- people in the shop: full-height figures waiting in line ----
const _drawPortrait8 = drawPortrait;
drawPortrait = function (g, ch, mood, talking, t) {
  _drawPortrait8.apply(this, arguments); if (!S.set || !S.set.people || UI.screen !== 'game' || g !== (typeof pctx !== 'undefined' ? pctx : null)) return;
  const q = (S.queue || []).slice(0, 4); q.forEach((j, i) => { const c = CHAR(j.ch); if (!c || !c.look) return; const left = i % 2 === 0, x = left ? 60 + i * 30 : 700 - i * 30, y = 492, s = .9 - i * .08; drawFigure(g, c, x, y, s, t + i * 900); });
};
function drawFigure(g, c, x, y, s, t) { const L0 = c.look, step = Math.sin(t / 420), top = L0.top || '#556', skin = L0.skin || '#e8b996', hc = L0.hc || '#333';
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = .92;
  g.fillStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.ellipse(0, 0, 34, 7, 0, 0, 7); g.fill();
  g.strokeStyle = '#2a2e3a'; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.moveTo(-8, -70); g.lineTo(-10 + step * 4, -4); g.moveTo(8, -70); g.lineTo(10 - step * 4, -4); g.stroke();
  g.fillStyle = '#1a1a1d'; g.beginPath(); g.ellipse(-11 + step * 4, -2, 9, 5, 0, 0, 7); g.ellipse(11 - step * 4, -2, 9, 5, 0, 0, 7); g.fill();
  const bg = g.createLinearGradient(-22, -150, 22, -60); bg.addColorStop(0, shade(top, .12)); bg.addColorStop(1, shade(top, -.2)); g.fillStyle = bg; g.beginPath(); g.roundRect(-22, -150, 44, 86, 14); g.fill();
  g.strokeStyle = shade(top, -.1); g.lineWidth = 10; g.beginPath(); g.moveTo(-20, -140); g.lineTo(-26, -96 + step * 2); g.moveTo(20, -140); g.lineTo(26, -96 - step * 2); g.stroke(); g.fillStyle = skin; g.beginPath(); g.arc(-26, -92 + step * 2, 5, 0, 7); g.arc(26, -92 - step * 2, 5, 0, 7); g.fill();
  g.fillStyle = skin; g.beginPath(); g.arc(0, -170, 18, 0, 7); g.fill(); g.fillStyle = hc; if (L0.hair !== 'bald') { g.beginPath(); g.arc(0, -176, 19, Math.PI, 0); g.fill(); if (/long|pony|twin|bob/.test(L0.hair)) g.fillRect(-19, -178, 38, 26); }
  g.fillStyle = '#222'; g.beginPath(); g.arc(-6, -170, 1.8, 0, 7); g.arc(6, -170, 1.8, 0, 7); g.fill(); g.restore(); }
// ---- 3D view ----
function snapSide(ph, side) { const P = phoneRect(ph), m = MODEL(ph.model), sc = 2, c = document.createElement('canvas'); c.width = Math.ceil(P.w * sc) + 4; c.height = Math.ceil(P.h * sc) + 4; const g = c.getContext('2d'), oldX = X, oldS = ph.side, oldDpr = DPR;
  try { X = g; g.setTransform(sc, 0, 0, sc, -P.x * sc + 2, -P.y * sc + 2); ph.side = side; _drawPhone8(ph); } catch (e) { } finally { X = oldX; ph.side = oldS; } void m; void oldDpr; return c.toDataURL('image/png'); }
function open3D() {
  const ph = PH(); if (!ph) { toast(tr('Положи устройство на стол', 'Put a device on the desk')); return; } const m = MODEL(ph.model), P = phoneRect(ph), f = snapSide(ph, 'front'), b = snapSide(ph, 'back'), k = Math.min(1, 380 / P.h), w = P.w * k, h = P.h * k, d = Math.max(14, Math.min(40, (m.type === 'tv' || m.type === 'laptop' ? 40 : 18))), fr = m.frame || '#8c8fa0';
  modal(`<h2>🧊 ${tr('3D-вид', '3D view')}: ${esc(m.name)}</h2><p class="dim">${tr('Тяни мышью, чтобы вращать. Колесо — приблизить.', 'Drag to rotate. Wheel to zoom.')}</p><div class="v3w" id="v3w"><div class="v3" id="v3" style="width:${w}px;height:${h}px">
    <div class="v3f" style="background-image:url(${f});border-radius:${m.r * k}px;transform:translateZ(${d / 2}px)"></div><div class="v3f" style="background-image:url(${b});border-radius:${m.r * k}px;transform:rotateY(180deg) translateZ(${d / 2}px)"></div>
    <div class="v3s" style="width:${d}px;height:${h - m.r * k}px;top:${m.r * k / 2}px;left:${(w - d) / 2}px;background:linear-gradient(90deg,${shade(fr, -.3)},${shade(fr, .25)},${shade(fr, -.3)});transform:rotateY(90deg) translateZ(${w / 2 - 1}px)"></div><div class="v3s" style="width:${d}px;height:${h - m.r * k}px;top:${m.r * k / 2}px;left:${(w - d) / 2}px;background:linear-gradient(90deg,${shade(fr, -.3)},${shade(fr, .25)},${shade(fr, -.3)});transform:rotateY(-90deg) translateZ(${w / 2 - 1}px)"></div>
    <div class="v3s" style="width:${w - m.r * k}px;height:${d}px;left:${m.r * k / 2}px;top:${(h - d) / 2}px;background:linear-gradient(0deg,${shade(fr, -.3)},${shade(fr, .25)},${shade(fr, -.3)});transform:rotateX(90deg) translateZ(${h / 2 - 1}px)"></div><div class="v3s" style="width:${w - m.r * k}px;height:${d}px;left:${m.r * k / 2}px;top:${(h - d) / 2}px;background:linear-gradient(0deg,${shade(fr, -.3)},${shade(fr, .25)},${shade(fr, -.3)});transform:rotateX(-90deg) translateZ(${h / 2 - 1}px)"></div>
    </div><div class="v3sh"></div></div><div class="row3"><button class="btn sm" id="v3A">⟳ ${tr('Автоповорот', 'Auto spin')}</button><button class="btn sm" id="v3P">📸 ${tr('Снимок', 'Photo')}</button></div>`, () => {
    unlock('view3d'); const v = $('#v3'), wrap = $('#v3w'); let ry = -25, rx = 12, z = 1, auto = true, drag = null; v._state = () => ({ ry, rx });
    const ap = () => v.style.transform = `scale(${z}) rotateX(${rx}deg) rotateY(${ry}deg)`;
    wrap.onmousedown = e => { drag = { x: e.clientX, y: e.clientY, ry, rx }; auto = false; }; addEventListener('mousemove', e => { if (!drag) return; ry = drag.ry + (e.clientX - drag.x) * .5; rx = clamp(drag.rx - (e.clientY - drag.y) * .4, -70, 70); ap(); }); addEventListener('mouseup', () => drag = null);
    wrap.onwheel = e => { e.preventDefault(); z = clamp(z - e.deltaY * .001, .6, 1.8); ap(); }; $('#v3A').onclick = () => auto = !auto; $('#v3P').onclick = () => photoMode();
    const lp = () => { if (!document.body.contains(v)) return; if (auto) { ry += .5; ap(); } requestAnimationFrame(lp); }; ap(); lp(); });
}
// ---- photo mode with filters ----
const PFILT = [['none', ['Без фильтра', 'No filter'], 'none'], ['warm', ['Тёплый', 'Warm'], 'sepia(.25) saturate(1.2) brightness(1.04)'], ['cool', ['Холодный', 'Cool'], 'hue-rotate(15deg) saturate(.9) brightness(1.03)'], ['vivid', ['Яркий', 'Vivid'], 'saturate(1.5) contrast(1.1)'], ['noir', ['Нуар', 'Noir'], 'grayscale(1) contrast(1.25)'], ['film', ['Плёнка', 'Film'], 'sepia(.5) contrast(1.1) brightness(.95)'], ['dream', ['Мечта', 'Dream'], 'blur(1px) brightness(1.1) saturate(1.3)']];
photoMode = function () {
  const src = document.getElementById('cv'); if (!src) return; const W = 1280, H = 720, base = document.createElement('canvas'); base.width = W; base.height = H; base.getContext('2d').drawImage(src, 0, 0, W, H);
  const wasModal = UI.modal; let filt = 'none', vig = 1, frame = 0, stamp = 1;
  modal(`<h2>📸 ${tr('Фоторежим', 'Photo mode')}</h2><canvas id="pmC" width="${W}" height="${H}" style="width:100%;border-radius:10px"></canvas><div class="bnT">${PFILT.map(f => `<button class="btn sm" data-pf="${f[0]}">${esc(tr(...f[1]))}</button>`).join('')}</div><div class="row3"><label><input type="checkbox" id="pmV" checked> ${tr('Виньетка', 'Vignette')}</label><label><input type="checkbox" id="pmF"> ${tr('Рамка-полароид', 'Polaroid frame')}</label><label><input type="checkbox" id="pmS" checked> ${tr('Подпись', 'Caption')}</label><button class="btn pri" id="pmD">⬇️ ${tr('Сохранить PNG', 'Save PNG')}</button></div>`, () => {
    const c = $('#pmC'), g = c.getContext('2d');
    const draw = () => { g.save(); g.clearRect(0, 0, W, H); g.filter = PFILT.find(f => f[0] === filt)[2]; const pad = frame ? 40 : 0; if (frame) { g.filter = 'none'; g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, W, H); g.filter = PFILT.find(f => f[0] === filt)[2]; } g.drawImage(base, pad, pad, W - pad * 2, H - pad * (frame ? 3 : 2)); g.filter = 'none';
      if (vig) { const v = g.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, W * .65); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.5)'); g.fillStyle = v; g.fillRect(pad, pad, W - pad * 2, H - pad * (frame ? 3 : 2)); }
      if (stamp) { g.fillStyle = frame ? '#3a2a1e' : 'rgba(255,255,255,.85)'; g.font = '800 26px Nunito'; g.textAlign = frame ? 'center' : 'right'; g.fillText(`PhoneLogy · ${tr('день', 'day')} ${S.day} · ${(S.ws && S.ws.sign && S.ws.sign.text) || S.name || ''}`, frame ? W / 2 : W - 24, frame ? H - 40 : H - 24); }
      g.restore(); };
    draw(); document.querySelectorAll('[data-pf]').forEach(b => b.onclick = () => { filt = b.dataset.pf; draw(); });
    $('#pmV').onchange = e => { vig = e.target.checked; draw(); }; $('#pmF').onchange = e => { frame = e.target.checked; draw(); }; $('#pmS').onchange = e => { stamp = e.target.checked; draw(); };
    $('#pmD').onclick = () => { try { const a = document.createElement('a'); a.download = `PhoneLogy_day${S.day}_${Date.now() % 100000}.png`; a.href = c.toDataURL('image/png'); a.click(); unlock('photo'); if (filt !== 'none') unlock('filter'); tone(1500, .04, 'square', .05); toast('📸 ' + tr('Снимок сохранён', 'Photo saved')); } catch (e) { toast(tr('Не удалось сохранить снимок', 'Could not save the photo')); } };
  }); void wasModal;
};
// ---- richer tool sounds ----
SFX.screwOut = function () { for (let i = 0; i < 3; i++) noiseHit(.03, 3200 + i * 400, 4, .1, 'bandpass', i * .035); tone(1900, .05, 'triangle', .05, -400, .1); noiseHit(.12, 6000, 1, .05, 'highpass', .12); tone(2600, .25, 'sine', .025, 0, .14); };
SFX.screwIn = function () { for (let i = 0; i < 3; i++) noiseHit(.03, 2600 - i * 200, 4, .1, 'bandpass', i * .04); tone(220, .06, 'sine', .12, -60, .13); };
const _tick8 = SFX.tick; SFX.tick = function () { noiseHit(.018, 4200, 6, .06, 'bandpass'); tone(3200, .015, 'square', .015); };
const _place8 = SFX.place; SFX.place = function () { noiseHit(.05, 900, 1.5, .14, 'lowpass'); tone(160, .08, 'sine', .14, -40); };
// ---- street ambience ----
const AMB = { on: false, g: null, traffic: null, rain: null, lastBird: 0, lastCr: 0,
  start() { const A = Audio0; if (!A.ctx || this.on) return; this.on = true; const c = A.ctx; this.g = c.createGain(); this.g.gain.value = 0; this.g.connect(A.master);
    const mk = (f, q, type) => { const s = c.createBufferSource(); s.buffer = A.noise(3); s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const gg = c.createGain(); gg.gain.value = 0; s.connect(fl); fl.connect(gg); gg.connect(this.g); s.start(); return gg; };
    this.traffic = mk(220, .4, 'lowpass'); this.rain = mk(3000, .3, 'bandpass'); },
  tick() { const A = Audio0, s = S.set; if (!A.ctx || !s) return; if (!this.on) this.start(); const v = UI.screen === 'game' ? (s.amb || 0) * (s.sfx || 0) : 0, c = A.ctx, now = c.currentTime;
    this.g.gain.setTargetAtTime(v, now, .8); const ph = typeof dayPhase === 'function' ? dayPhase() : .4, night = ph > .82 || ph < .08, wet = /rain|storm/.test(S.wx || '');
    this.traffic.gain.setTargetAtTime(night ? .06 : .16, now, 1); this.rain.gain.setTargetAtTime(wet ? .12 : 0, now, 1.5);
    if (!v) return; const t = performance.now();
    if (!night && t - this.lastBird > 2500 + Math.random() * 6000 && SEASON8() !== 3) { this.lastBird = t; const f = 2400 + Math.random() * 1600; for (let i = 0; i < 3; i++) this.chirp(f + i * 120, .07, i * .09); }
    if (night && t - this.lastCr > 900) { this.lastCr = t; for (let i = 0; i < 4; i++) this.chirp(4300, .03, i * .06, .012); } },
  chirp(f, d, delay, vol = .02) { const c = Audio0.ctx, t = c.currentTime + delay, o = c.createOscillator(), gg = c.createGain(); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.3, t + d); gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(vol, t + .01); gg.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(gg); gg.connect(this.g); o.start(t); o.stop(t + d + .02); } };
setInterval(() => { try { if (typeof S !== 'undefined' && S && S.set) { G8(); AMB.tick(); adaptMusic(); } } catch (e) {} }, 1000);
// ---- adaptive music: quieter while people talk, tense tracks for hacks/court/story ----
let duckUntil = 0, tenseOn = false, tenseBack = null;
const _say8 = say; say = function () { duckUntil = performance.now() + 4500; return _say8.apply(this, arguments); };
function adaptMusic() { const s = S.set; if (!Radio.el || !s) return; let v = (s.music || 0) * .8; if (s.adapt) { if (performance.now() < duckUntil) v *= .45; const tense = !!document.querySelector('#stG .hkh, #hkG .hkh, #csCv, #snCv, #mdI'); if (tense && !tenseOn && Radio.playing && !Radio.list[Radio.idx].mine) { tenseOn = true; tenseBack = Radio.idx; const i = Radio.list.findIndex(t => t.id === 'b8' || t.id === 'b4'); if (i >= 0 && i !== Radio.idx) { Radio.idx = i; Radio.el.dataset.id = ''; Radio.play(); } } else if (!tense && tenseOn) { tenseOn = false; if (tenseBack !== null && Radio.playing) { Radio.idx = tenseBack; Radio.el.dataset.id = ''; Radio.play(); } } } Radio.el.volume = clamp(v, 0, 1); }
// ---- radio DJ between tracks ----
const DJL = [['Это «Радио Винтик», с вами ведущий Паяльников. ', 'This is Radio Screw, with your host Solderman. '], ['Доброго дня всем мастерам района! ', 'Good day to every repairer in the district! '], ['Не забывайте делать перерывы и разминаться. ', 'Remember to take breaks and stretch. '], ['А теперь — немного музыки для работы. ', 'And now, some music to work to. ']];
const _next8 = Radio.next;
Radio.next = function () { const s = S.set; if (!s || !s.dj || !s.voice || !window.speechSynthesis || R() < .5 || Radio.list[Radio.idx] && Radio.list[Radio.idx].mine) return _next8.apply(this, arguments);
  const self = this, wx = { sun: tr('солнечно', 'sunny'), rain: tr('дождь', 'rainy'), storm: tr('гроза', 'stormy'), cloud: tr('облачно', 'cloudy'), snow: tr('снег', 'snowy') }[S.wx] || tr('тепло', 'mild'), d = new Date();
  const nt = Radio.list[(Radio.idx + 1) % Radio.list.length];
  const line = tr(...pick(DJL)) + tr(`Сейчас ${d.getHours()} ${d.getHours() % 10 === 1 && d.getHours() !== 11 ? 'час' : 'часов'} ${d.getMinutes()} минут, за окном ${wx}. В мастерской день ${S.day}. Дальше в эфире — «${nt ? nt.t : ''}».`, `It is ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}, outside it's ${wx}. Day ${S.day} at the workshop. Up next: "${nt ? nt.t : ''}".`);
  unlock('dj'); toast('📻 ' + line); speak(line, { pitch: .8, rate: 1.08, vol: 1, male: 1 }, () => _next8.apply(self)); };
// ---- settings modal (key X) ----
function openLook() { const s = G8();
  const sel = (k, opts) => `<select data-gs="${k}">${opts.map(o => `<option value="${o[0]}" ${String(s[k]) === String(o[0]) ? 'selected' : ''}>${esc(tr(...o[1]))}</option>`).join('')}</select>`, chk = (k, t) => `<label class="lk8"><input type="checkbox" data-gc="${k}" ${s[k] ? 'checked' : ''}> ${t}</label>`;
  modal(`<h2>🎨 ${tr('Вид и звук', 'Look & sound')}</h2><div class="look8">${GSTYLES.map(g => `<button class="lkS ${s.gstyle === g[0] ? 'on' : ''}" data-st="${g[0]}"><i style="filter:${g[2]}"></i>${esc(tr(...g[1]))}</button>`).join('')}</div>
    <div class="calr"><b>🖥 ${tr('Чёткость', 'Resolution')}</b>${sel('res', [['auto', ['Авто', 'Auto']], ['high', ['Высокая', 'High']], ['ultra', ['4K', '4K']]])}</div>
    <div class="calr"><b>✨ ${tr('Частицы', 'Particles')}</b>${sel('fxLvl', [[0, ['Выкл', 'Off']], [1, ['Обычно', 'Normal']], [2, ['Много', 'Lots']]])}</div>
    <div class="calr"><b>🌫 ${tr('Эмбиент улицы', 'Street ambience')}</b><input type="range" min="0" max="1" step=".05" value="${s.amb}" data-gr="amb"></div>
    <div>${chk('g14', tr('Новая графика v14 (на слабом компьютере можно выключить)', 'New v14 graphics (turn off on a slow computer)'))}${chk('care14', tr('Аккуратный ремонт: шлейфы под стеклом, перегрев батареи, шкала аккуратности', 'Careful repair: ribbons under glass, battery heat, care meter'))}${chk('anim15', tr('Анимации: искры, монетки, вспышка при включении', 'Animations: sparks, coins, power-on flash'))}${chk('lite15', tr('⚡ Лёгкая графика: быстрее на слабом компьютере', '⚡ Light graphics: faster on a slow computer'))}${chk('fps16', tr('Показывать FPS в углу', 'Show FPS in the corner'))}${chk('glare', tr('Блики и свет на устройстве', 'Glare & light on the device'))}${chk('seasons', tr('Времена года в окне', 'Seasons in the window'))}${chk('people', tr('Очередь людей в мастерской', 'People waiting in the shop'))}${chk('adapt', tr('Музыка подстраивается под ситуацию', 'Adaptive music'))}${chk('dj', tr('Ведущий радио между треками', 'Radio host between tracks'))}${chk('voiceStory', tr('Озвучка сюжета и писем', 'Voiced story and letters'))}</div>
    <div class="row3"><button class="btn" id="lk3d">🧊 ${tr('3D-вид устройства (V)', '3D device view (V)')}</button><button class="btn" id="lkPh">📸 ${tr('Фоторежим (F2)', 'Photo mode (F2)')}</button></div>`, () => {
    document.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { s.gstyle = b.dataset.st; applyStyle(); unlock('gstyle'); save(); openLook(); });
    document.querySelectorAll('[data-gs]').forEach(b => b.onchange = () => { const k = b.dataset.gs; s[k] = k === 'fxLvl' ? +b.value : b.value; if (k === 'res') fit(); save(); });
    document.querySelectorAll('[data-gc]').forEach(b => b.onchange = () => { s[b.dataset.gc] = b.checked; if (b.dataset.gc === 'g14') { deskCache = null; deskKey = ''; } if (b.dataset.gc === 'lite15' && typeof applyLite15 === 'function') { if (!b.checked) s.lite15auto = false; applyLite15(); } save(); });
    document.querySelectorAll('[data-gr]').forEach(b => b.oninput = () => { s[b.dataset.gr] = +b.value; save(); });
    $('#lk3d').onclick = () => { closeModal(); open3D(); }; $('#lkPh').onclick = () => { closeModal(); setTimeout(photoMode, 50); };
  }); }
try { if (S.set && S.set.voiceStory === undefined) S.set.voiceStory = true; } catch (e) {}
addEventListener('keydown', e => { if (UI.screen !== 'game' || UI.modal || (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName))) return; if ('xXчЧ'.includes(e.key)) openLook(); if ('vVмМ'.includes(e.key)) open3D(); });
setInterval(() => { const j = document.getElementById('bJournal'); if (j && !document.getElementById('bLook')) { j.insertAdjacentHTML('beforebegin', '<button class="tb" id="bLook" title="Look & sound (X)" style="font-size:19px">🎨</button>'); document.getElementById('bLook').onclick = () => openLook(); } }, 1000);
setTimeout(() => { try { G8(); applyStyle(); if (S.set.res && S.set.res !== 'auto') fit(); } catch (e) {} }, 800);
document.head.insertAdjacentHTML('beforeend', `<style>.v3w{perspective:1400px;height:470px;display:flex;align-items:center;justify-content:center;cursor:grab;position:relative;background:radial-gradient(ellipse at 50% 40%,#3a4a5a,#121820);border-radius:16px;overflow:hidden}.v3{position:relative;transform-style:preserve-3d}.v3f{position:absolute;inset:0;background-size:100% 100%;backface-visibility:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}.v3s{position:absolute}.v3sh{position:absolute;bottom:26px;left:50%;width:260px;height:26px;margin-left:-130px;background:radial-gradient(ellipse,rgba(0,0,0,.55),transparent 70%)}
.look8{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px}.lkS{border:2px solid transparent;border-radius:12px;padding:6px;background:#fff;cursor:pointer;font-weight:800}.lkS.on{border-color:#e8743b}.lkS i{display:block;height:54px;border-radius:8px;margin-bottom:4px;background:linear-gradient(135deg,#6e4428 0 30%,#2f6157 30% 70%,#e8743b 70%)}.lk8{display:block;margin:4px 0}
body.g-neon #stage{box-shadow:0 0 80px rgba(120,80,255,.35)}body.g-retro #stage:after{content:'';position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(0,0,0,.08) 0 2px,transparent 2px 4px);z-index:5}</style>`);
