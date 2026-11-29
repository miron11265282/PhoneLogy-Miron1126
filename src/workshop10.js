// ===== v10.3 cozy workshop: night city and passers-by in the window, raindrops on the glass, a desk radio with a knob, the cat that lies down in the tray =====
const _drawWindowSky10 = drawWindowSky; drawWindowSky = function (g, x, y, w, h, t) { _drawWindowSky10.apply(this, arguments); if (S.set && S.set.win10 === false) return; const ph = UI.screen === 'game' ? dayPhase() : .3, wx = S.wx || 'sun', night = ph > .85;
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  // city skyline, lit windows at night
  const base = y + h; for (let i = 0; i < 7; i++) { const bw = w / 6, bx = x + i * bw * .9 - 8, bh = h * (.22 + ((i * 37) % 5) * .06); g.fillStyle = night ? 'rgba(22,26,44,.92)' : 'rgba(120,110,120,.28)'; g.fillRect(bx, base - bh, bw * .8, bh);
    if (night) for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) { if (((i * 13 + r * 7 + c * 3) % 5) > 1) continue; g.fillStyle = (r + c + i) % 3 ? 'rgba(255,214,120,.9)' : 'rgba(255,240,200,.75)'; g.fillRect(bx + 5 + c * (bw * .8 - 10) / 3, base - bh + 6 + r * 11, 5, 6); } }
  // passers-by on the pavement
  for (let i = 0; i < 2; i++) { const sp = 22 + i * 9, px = x + ((t / sp + i * 230) % (w + 80)) - 40, py = base - 4, dir = 1, k = Math.sin(t / 160 + i * 2); g.fillStyle = night ? 'rgba(10,12,20,.9)' : 'rgba(60,50,60,.55)';
    g.beginPath(); g.arc(px, py - 38, 6, 0, 7); g.fill(); g.fillRect(px - 5, py - 32, 10, 18); g.fillRect(px - 4 + k * 3, py - 14, 3, 14); g.fillRect(px + 1 - k * 3, py - 14, 3, 14);
    if (wx === 'rain' || wx === 'storm') { g.fillStyle = ['#c9472a', '#2a6fc0'][i]; g.beginPath(); g.arc(px, py - 46, 14, Math.PI, 0); g.fill(); g.fillStyle = '#222'; g.fillRect(px - .5, py - 46, 1.5, 12); } }
  g.restore();
  // raindrops running down the glass
  if (wx === 'rain' || wx === 'storm') { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); for (let i = 0; i < 14; i++) { const dx = x + (i * 53 % w), sp = 12 + (i % 5) * 4, dy = y + ((t / sp + i * 70) % (h + 40)) - 20; g.strokeStyle = 'rgba(230,240,255,.35)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(dx, dy - 18); g.lineTo(dx + Math.sin(i) * 2, dy); g.stroke(); g.fillStyle = 'rgba(240,248,255,.7)'; g.beginPath(); g.arc(dx + Math.sin(i) * 2, dy, 2.2, 0, 7); g.fill(); }
    for (let i = 0; i < 20; i++) { g.fillStyle = 'rgba(240,248,255,.45)'; g.beginPath(); g.arc(x + (i * 97 % w), y + (i * 61 % h), 1.4 + i % 2, 0, 7); g.fill(); } g.restore(); } };
// desk radio: click to change the song, the knob turns
const DR10 = { x: 990, y: 842, k: 0, kt: 0 };
const _drawDecor10 = drawDecor; drawDecor = function () { const cw = CATW10, d = S.owned; if (cw && d.catbed) { d.catbed = false; try { _drawDecor10.apply(this, arguments); } finally { d.catbed = true; }
    X.save(); X.fillStyle = '#b5838d'; X.beginPath(); X.ellipse(CAT.x, CAT.y, 92, 62, 0, 0, 7); X.fill(); X.fillStyle = '#e5c6c9'; X.beginPath(); X.ellipse(CAT.x, CAT.y + 4, 74, 46, 0, 0, 7); X.fill(); X.restore(); drawCat(cw.x, cw.y);
    X.save(); X.fillStyle = 'rgba(46,32,24,.75)'; rr(cw.x - 90, cw.y - 86, 180, 26, 13); X.fill(); X.fillStyle = '#fbf6ec'; X.font = '800 12px Nunito'; X.textAlign = 'center'; X.fillText(tr('Погладь, чтобы ушёл', 'Pet it to move it'), cw.x, cw.y - 68); X.restore(); }
  else _drawDecor10.apply(this, arguments);
  if (S.set && S.set.dradio10 === false) return; const { x, y } = DR10; DR10.k += (DR10.kt - DR10.k) * .15;
  X.save(); X.shadowColor = 'rgba(0,0,0,.4)'; X.shadowBlur = 10; X.shadowOffsetY = 5; X.fillStyle = '#c98a5a'; rr(x - 48, y - 30, 96, 58, 12); X.fill(); X.restore();
  X.fillStyle = '#a86c42'; rr(x - 48, y - 30, 96, 10, 6); X.fill(); X.fillStyle = '#f3e6cf'; rr(x - 40, y - 16, 50, 34, 6); X.fill(); X.strokeStyle = 'rgba(120,80,50,.5)'; X.lineWidth = 1; for (let i = 0; i < 5; i++) { X.beginPath(); X.moveTo(x - 36, y - 10 + i * 6); X.lineTo(x + 6, y - 10 + i * 6); X.stroke(); }
  X.fillStyle = '#e8743b'; X.fillRect(x - 36 + ((Radio.idx || 0) % 8) * 5, y - 14, 2, 30);
  X.save(); X.translate(x + 28, y + 1); X.rotate(DR10.k); X.fillStyle = '#4a2e1c'; X.beginPath(); X.arc(0, 0, 12, 0, 7); X.fill(); X.fillStyle = '#f2c14e'; X.fillRect(-1.5, -11, 3, 8); X.restore();
  X.fillStyle = Radio.playing ? '#7ee08a' : '#7a5236'; X.beginPath(); X.arc(x + 28, y - 20, 3, 0, 7); X.fill();
  X.strokeStyle = '#6a4529'; X.lineWidth = 2; X.beginPath(); X.moveTo(x + 30, y - 30); X.lineTo(x + 44, y - 56); X.stroke(); };
document.addEventListener('mousedown', e => { if (e.button !== 0 || UI.screen !== 'game' || UI.modal) return; const st = document.getElementById('stage'); if (!st || !st.contains(e.target) || e.target.closest('#top,#side,#rail,#modal,#pbtns')) return; const p = toStage(e);
  if (CATW10 && Math.hypot(p.x - CATW10.x, p.y - CATW10.y) < 70) { e.stopImmediatePropagation(); CATW10 = null; if (SFX.purr) SFX.purr(); fxText(p.x, p.y - 30, '♥', '#e8743b'); toast(tr('Мур! Кот вернулся на лежанку.', 'Purr! The cat went back to its bed.')); return; }
  if (S.set && S.set.dradio10 === false) return; if (Math.abs(p.x - DR10.x) < 50 && Math.abs(p.y - DR10.y) < 32) { e.stopImmediatePropagation(); DR10.kt += 1.2; SFX.key(); try { if (!Radio.playing) Radio.play(); else Radio.next(); } catch (er) {} setTimeout(() => { const tr0 = Radio.list && Radio.list[Radio.idx]; if (tr0) toast('📻 ' + tr0.t); }, 200); } }, true);
// the cat sometimes curls up right in the parts tray
let CATW10 = null; setInterval(() => { if (CATW10 || UI.screen !== 'game' || UI.modal || !S.owned.catbed || !PH() || (S.set && S.set.catw10 === false)) return; if (R() < 1 / 240) { CATW10 = { x: TRAY.x + TRAY.w / 2, y: TRAY.y + 150 }; toast(tr('Кот улёгся прямо в лоток с деталями. Погладь его рукой.', 'The cat curled up in the parts tray. Pet it.')); } }, 1000);
