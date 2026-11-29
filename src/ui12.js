// ===== v12.0 readable and cozy: every theme keeps dark ink on warm paper, evening themes only dim the room; tidy speech bubble, paper hint, cozy empty desk, falling event confetti stays inside the window =====
document.head.insertAdjacentHTML('beforeend', `<style>
:root{--acc:#d0602a}
body{--acc:#d0602a}
body[data-theme=dark]{--paper:#f1e6d0;--paper2:#e6d8bd;--ink:#2b2018;--dim:#6b5a48;--acc:#c0582a;--teal:#2f6157;color-scheme:light}
body[data-theme=neon]{--paper:#f7effc;--paper2:#ece0f6;--ink:#2a1838;--dim:#6a5480;--acc:#b8327e;--teal:#1f8f80;color-scheme:light}
body[data-theme=pastel]{--dim:#6c6184;--acc:#c0628c}
body[data-theme=forest]{--acc:#3f7d3f}
body[data-theme=dark] .btn,body[data-theme=neon] .btn{color:var(--ink)}
body[data-theme=dark] .btn.pri,body[data-theme=neon] .btn.pri{color:#fff}
body[data-theme=dark] #stage::after,body[data-theme=neon] #stage::after{content:'';position:absolute;inset:0;pointer-events:none;z-index:2;background:radial-gradient(ellipse at 40% 45%,rgba(255,190,110,.10),rgba(10,8,20,.38) 75%)}
body[data-theme=neon] #stage::after{background:radial-gradient(ellipse at 40% 45%,rgba(255,120,220,.08),rgba(20,6,30,.42) 75%)}
.btn.pri{background:var(--acc)!important;color:#fff!important}
.tool span{color:#2b2018!important}.tool{background:#fbf5ea!important}
#bubble{background:#fffaf0!important;color:#2b2018!important;border:2px solid #ead9bb;overflow:visible}
#bubble::before{content:'';position:absolute;left:46px;top:-10px;border:10px solid transparent;border-top:0;border-bottom-color:#ead9bb}
#bubble::after{content:'';position:absolute;left:48px;top:-7px;border:8px solid transparent;border-top:0;border-bottom-color:#fffaf0}
#ticket,#ticket *{color:inherit}#ticket{color:#2b2018;background:var(--paper)!important}
#ticket .sym,#ticket i,#ticket em{color:#5a4636!important}
#ticket .chip,.chip{color:#3a2a1e!important}
#hint{background:rgba(251,244,230,.95)!important;color:#2b2018!important;box-shadow:0 4px 0 rgba(0,0,0,.12),0 8px 18px rgba(0,0,0,.25)!important}
#hint .dim{color:#7a6a58;opacity:1}
#bCancel10{color:#f6e7cc!important;opacity:.9}
.dim{color:var(--dim)}
.mbox b,.mbox h2,.mbox h3,.mbox p,.mbox span,.mbox label,.mbox div{color:inherit}
.mbox{color:var(--ink)}
.cr11,.crow,.bk10>div,.nl11 div{color:#2b2018}
.flc.on,.colc.on{color:#2b2018}
kbd{color:#2b2018;background:#efe3cc;border-radius:5px;padding:1px 6px;font:800 12px Nunito}
#evt8{position:absolute!important;inset:0!important;z-index:1!important;border-radius:18px}#evt8 span{font-size:16px!important;opacity:.45!important}
#pcard{position:relative}
</style>`);
// the event confetti now falls only inside the portrait window, not over the whole screen
setInterval(() => { const e = document.getElementById('evt8'), pc = document.getElementById('pcard'); if (e && pc && e.parentElement !== pc) pc.appendChild(e); }, 500);
// auto night theme is off unless you switch it on
if (typeof S !== 'undefined' && S && S.set && S.set.autoDark11 === undefined) S.set.autoDark11 = false;
{ const _apT12 = applyTheme; applyTheme = function () { if (S && S.set && S.set.autoDark11 === undefined) S.set.autoDark11 = false; return _apT12.apply(this, arguments); }; }
// the radio moves off the cat bed into the free space of the left column
if (typeof DR10 !== 'undefined') { DR10.x = 216; DR10.y = 500; }
// the clock shows workshop time (follows the day), not the computer clock
function gameClock12() { let ph = .1; try { ph = typeof dayPhase === 'function' ? dayPhase() : .1; } catch (e) {} const m = Math.round((9 * 60 + ph * 11 * 60) / 5) * 5; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }
setInterval(() => { const c = document.getElementById('clk11'); if (c) { const t = gameClock12(); if (c.textContent !== t) c.textContent = t; } }, 500);
// a cozy empty desk instead of a dashed box
function drawEmpty12() { const x = PHC.x, y = PHC.y, t = performance.now() / 1000, st = (S && S.set) || {}, MUGC = typeof MUG12 !== 'undefined' ? MUG12[st.mug12 || 0] : '#e8743b', NBC = typeof NB12 !== 'undefined' ? NB12[st.nb12 || 0] : '#fbf3e1';
  X.save(); X.globalAlpha = 1;
  // soft lamp pool
  const g = X.createRadialGradient(x, y - 40, 20, x, y - 40, 330); g.addColorStop(0, 'rgba(255,220,160,.16)'); g.addColorStop(1, 'rgba(255,220,160,0)'); X.fillStyle = g; X.fillRect(x - 340, y - 380, 680, 680);
  // notebook
  X.save(); X.translate(x - 40, y + 10); X.rotate(-.06); X.shadowColor = 'rgba(0,0,0,.3)'; X.shadowBlur = 14; X.shadowOffsetY = 6; X.fillStyle = NBC; rr(-150, -110, 300, 210, 10); X.fill(); X.shadowColor = 'transparent';
  X.strokeStyle = 'rgba(120,150,200,.35)'; X.lineWidth = 1; for (let i = 0; i < 7; i++) { X.beginPath(); X.moveTo(-136, -70 + i * 26); X.lineTo(136, -70 + i * 26); X.stroke(); } X.strokeStyle = 'rgba(220,90,90,.4)'; X.beginPath(); X.moveTo(-110, -104); X.lineTo(-110, 94); X.stroke();
  X.fillStyle = '#d26a3a'; for (let i = 0; i < 6; i++) { X.beginPath(); X.arc(-150, -88 + i * 36, 5, 0, 7); X.fill(); }
  X.fillStyle = '#3a2a1e'; X.font = '700 21px "Comic Sans MS", Nunito'; X.textAlign = 'left'; X.fillText(tr('Сегодня:', 'Today:'), -96, -46); X.font = '600 18px "Comic Sans MS", Nunito';
  const C = typeof C12 === 'function' ? C12() : {}, bx = v => v ? '☑ ' : '☐ ';
  X.fillText(bx(C.dayCall) + tr('позвать клиента (справа)', 'call a customer (right)'), -96, -16); X.fillText(bx(C.dayFix >= (C.goal || 3)) + tr('починить ', 'fix ') + Math.min(C.dayFix || 0, C.goal || 3) + '/' + (C.goal || 3), -96, 12); X.fillText(bx(C.dayTea) + tr('налить чаю (Меню → Отдых)', 'pour tea (Menu → Leisure)'), -96, 40);
  X.fillStyle = '#7a5a3e'; X.font = 'italic 600 14px "Comic Sans MS", Nunito'; const q = typeof QUOTE12 !== 'undefined' ? QUOTE12[(S ? S.day : 0) % QUOTE12.length] : null; if (q) { const w = tr(q[0], q[1]); X.fillText(w.length > 36 ? w.slice(0, 35) + '…' : w, -96, 76); } X.restore();
  // dust motes in the lamp light
  X.fillStyle = 'rgba(255,240,200,.5)'; for (let i = 0; i < 14; i++) { const a = i * 2.4 + t * .15, rx = x + Math.sin(a * 1.3 + i) * 220, ry = y - 40 + Math.cos(a + i * .7) * 200; X.beginPath(); X.arc(rx, ry, 1.5 + (i % 3) * .6, 0, 7); X.fill(); }
  // pencil
  X.save(); X.translate(x + 120, y + 130); X.rotate(-.5); X.fillStyle = '#f2c14e'; rr(-70, -6, 120, 12, 3); X.fill(); X.fillStyle = '#e9a3a3'; rr(-82, -6, 14, 12, 3); X.fill(); X.fillStyle = '#e9cfa4'; X.beginPath(); X.moveTo(50, -6); X.lineTo(66, 0); X.lineTo(50, 6); X.fill(); X.fillStyle = '#3a2a1e'; X.beginPath(); X.moveTo(61, -2); X.lineTo(66, 0); X.lineTo(61, 2); X.fill(); X.restore();
  // mug with steam
  const mx = x + 150, my = y - 150; X.fillStyle = 'rgba(0,0,0,.18)'; X.beginPath(); X.ellipse(mx, my + 34, 40, 10, 0, 0, 7); X.fill(); X.fillStyle = MUGC; rr(mx - 30, my - 30, 60, 64, 12); X.fill(); X.strokeStyle = MUGC; X.lineWidth = 8; X.beginPath(); X.arc(mx + 32, my, 13, -1.3, 1.3); X.stroke(); X.fillStyle = '#6b3d1f'; X.beginPath(); X.ellipse(mx, my - 28, 26, 7, 0, 0, 7); X.fill();
  X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = 3; X.lineCap = 'round'; for (let i = 0; i < 3; i++) { X.beginPath(); for (let k = 0; k <= 10; k++) { const yy = my - 40 - k * 6, xx = mx - 12 + i * 12 + Math.sin(t * 2 + k * .6 + i) * 4; k ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.stroke(); }
  X.restore(); }
