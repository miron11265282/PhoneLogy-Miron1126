// ===== v11.1: slow motion while soldering, fine board details =====
// ---- slow motion: hold Space or Shift during bench soldering / reballing; a focus bar limits it ----
const SLOW11 = { on: false, f: 1, key: false, last: 0 };
addEventListener('keydown', e => { if ((e.code === 'Space' || e.key === 'Shift') && (document.getElementById('soCv') || document.getElementById('bgCv') || document.getElementById('trCv'))) { SLOW11.key = true; if (e.code === 'Space') e.preventDefault(); } }, true);
addEventListener('keyup', e => { if (e.code === 'Space' || e.key === 'Shift') SLOW11.key = false; }, true);
function slow11(id) { const now = performance.now(), dt = Math.min(.1, (now - (SLOW11.last || now)) / 1000); SLOW11.last = now; const want = SLOW11.key && SLOW11.f > 0;
  if (want !== SLOW11.on) { SLOW11.on = want; try { tone(want ? 220 : 330, .18, 'sine', .05); } catch (e) {} if (typeof duck10 === 'function') try { duck10(want); } catch (e) {} }
  SLOW11.f = clamp(SLOW11.f + (want ? -dt / 3 : dt / 6), 0, 1);
  const cv = document.getElementById(id); if (cv) { cv.style.filter = want ? 'saturate(.55) contrast(1.15) brightness(1.08)' : ''; cv.style.transition = 'filter .2s'; let b = document.getElementById('sl11'); if (!b) { cv.insertAdjacentHTML('afterend', `<div id="sl11" class="sl11"><span>${tr('Пробел или Shift — замедление', 'Space or Shift: slow motion')}</span><i><b></b></i></div>`); b = document.getElementById('sl11'); } b.classList.toggle('on', want); b.querySelector('b').style.width = Math.round(SLOW11.f * 100) + '%'; }
  return want ? .3 : 1; }
document.head.insertAdjacentHTML('beforeend', `<style>.sl11{display:flex;align-items:center;gap:10px;margin:6px 0;font:700 12px Nunito;color:#7a6a58}.sl11 i{flex:1;max-width:180px;height:8px;border-radius:4px;background:#e6dac4;overflow:hidden}.sl11 b{display:block;height:100%;background:#7fb3d5;transition:width .1s}.sl11.on{color:#2f6157}.sl11.on b{background:#3f9a5e}</style>`);

// ---- fine board details: SMD resistors and capacitors, test pads, vias, silkscreen labels, a crystal, shields ----
const BRD11 = (ph, c, it, P, small) => {
  if (P.w < 60 || P.h < 60) return; const rd = rng(((ph && ph.seed) || 7) + (c ? c.length || 0 : 0) * 13 + (small ? 99 : 0)); X.save(); rr(P.x, P.y, P.w, P.h, 6); X.clip();
  const sc = Math.max(.7, Math.min(1.4, P.w / 220));
  // copper traces
  X.strokeStyle = 'rgba(214,170,90,.22)'; X.lineWidth = 1.2 * sc; for (let i = 0; i < 10; i++) { let x = P.x + rd() * P.w, y = P.y + rd() * P.h; X.beginPath(); X.moveTo(x, y); for (let k = 0; k < 3; k++) { if (k % 2) y += (rd() - .5) * P.h * .4; else x += (rd() - .5) * P.w * .4; X.lineTo(x, y); } X.stroke(); }
  // vias
  X.fillStyle = 'rgba(230,200,130,.45)'; for (let i = 0; i < 26; i++) { X.beginPath(); X.arc(P.x + rd() * P.w, P.y + rd() * P.h, 1.4 * sc, 0, 7); X.fill(); }
  // SMD clusters
  const lab = ['R', 'C', 'L', 'U', 'Q', 'D', 'FB'];
  for (let cl = 0; cl < (small ? 2 : 4); cl++) { const bx = P.x + 10 + rd() * (P.w - 50), by = P.y + 10 + rd() * (P.h - 40), n = 3 + Math.floor(rd() * 5), vert = rd() < .5;
    for (let i = 0; i < n; i++) { const w = (rd() < .5 ? 7 : 5) * sc, h = 3.4 * sc, x = bx + (vert ? 0 : i * (w + 3 * sc)), y = by + (vert ? i * (h + 3 * sc) : 0), cap = rd() < .5;
      X.fillStyle = cap ? '#b98a5a' : '#1f1f22'; X.fillRect(x, y, w, h); X.fillStyle = '#d9dde4'; X.fillRect(x, y, 1.3 * sc, h); X.fillRect(x + w - 1.3 * sc, y, 1.3 * sc, h); }
    if (sc > .85) { X.fillStyle = 'rgba(255,255,255,.55)'; X.font = `700 ${Math.round(6 * sc)}px Nunito`; X.textAlign = 'left'; X.fillText(lab[Math.floor(rd() * lab.length)] + (1 + Math.floor(rd() * 40)), bx, by - 2); } }
  // test pads
  for (let i = 0; i < 5; i++) { const x = P.x + 8 + rd() * (P.w - 16), y = P.y + 8 + rd() * (P.h - 16); X.fillStyle = '#e0b85a'; X.beginPath(); X.arc(x, y, 2.6 * sc, 0, 7); X.fill(); X.fillStyle = 'rgba(255,255,255,.4)'; X.beginPath(); X.arc(x - .8, y - .8, 1 * sc, 0, 7); X.fill(); }
  if (!small) { // crystal and a little shield can
    const x = P.x + P.w * (.2 + rd() * .5), y = P.y + P.h * (.15 + rd() * .6); X.fillStyle = '#c9ccd2'; rr(x, y, 12 * sc, 7 * sc, 2); X.fill(); X.fillStyle = 'rgba(0,0,0,.25)'; X.fillRect(x + 2, y + 2, 8 * sc, 1);
    if (sc > .9) { const sx = P.x + P.w * (.08 + rd() * .3), sy = P.y + P.h * (.55 + rd() * .3), sw = 34 * sc, sh = 24 * sc; X.fillStyle = 'rgba(200,205,212,.85)'; rr(sx, sy, sw, sh, 3); X.fill(); X.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { X.beginPath(); X.arc(sx + 6 * sc + i * 7 * sc, sy + 6 * sc + j * 6 * sc, 1.1 * sc, 0, 7); X.fill(); } } }
  if (sc > .9) { X.fillStyle = 'rgba(255,255,255,.35)'; X.font = `800 ${Math.round(6.5 * sc)}px Nunito`; X.textAlign = 'right'; X.fillText('PL-' + (100 + Math.floor(rd() * 899)) + ' REV' + (1 + Math.floor(rd() * 4)), P.x + P.w - 6, P.y + P.h - 6); }
  X.restore(); };
{ const _b11 = DR.board; DR.board = (ph, c, it, P, m) => { _b11(ph, c, it, P, m); try { BRD11(ph, c, it, P, false); } catch (e) {} }; }
if (DR.subboard) { const _sb11 = DR.subboard; DR.subboard = (ph, c, it, P, m) => { _sb11(ph, c, it, P, m); try { BRD11(ph, c, it, P, true); } catch (e) {} }; }
