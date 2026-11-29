// ===== v7.8 TOUCH: play on phones & tablets (tap = click, drag = hold, long press = context menu, two fingers = zoom / pan) =====
const TOUCH = { on: false, lp: 0, pinch: null, moved: 0, start: null };
function touchEv(t, extra) { return Object.assign({ clientX: t.clientX, clientY: t.clientY, button: 0, buttons: 1, preventDefault() {}, stopPropagation() {}, target: t.target }, extra || {}); }
function initTouch() {
  const st = document.getElementById('stage'); if (!st || st._touch) return; st._touch = 1;
  st.addEventListener('touchstart', e => {
    TOUCH.on = true; document.body.classList.add('touch'); if (typeof Audio0 !== 'undefined') Audio0.unlock();
    if (e.touches.length === 2) { clearTimeout(TOUCH.lp); if (UI.mouse.down) onUp(touchEv(e.touches[0])); const [a, b] = e.touches; TOUCH.pinch = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), cx: (a.clientX + b.clientX) / 2, cy: (a.clientY + b.clientY) / 2 }; e.preventDefault(); return; }
    if (e.touches.length > 2) return;
    const t = e.touches[0]; TOUCH.moved = 0; TOUCH.start = { x: t.clientX, y: t.clientY };
    onMove(touchEv(t)); onDown(touchEv(t));
    clearTimeout(TOUCH.lp); TOUCH.lp = setTimeout(() => { if (!TOUCH.moved && UI.mouse.down) { onUp(touchEv(t)); onContext(touchEv(t, { button: 2 })); if (navigator.vibrate) navigator.vibrate(25); } }, 550);
    e.preventDefault();
  }, { passive: false });
  st.addEventListener('touchmove', e => {
    if (TOUCH.pinch && e.touches.length === 2) {
      const [a, b] = e.touches, d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), cx = (a.clientX + b.clientX) / 2, cy = (a.clientY + b.clientY) / 2, P = TOUCH.pinch;
      const m = toStage({ clientX: cx, clientY: cy }); if (Math.abs(d / P.d - 1) > .04) { zoomAt(m, d / P.d); P.d = d; }
      VIEW.px += (cx - P.cx) / SCALE; VIEW.py += (cy - P.cy) / SCALE; P.cx = cx; P.cy = cy; if (typeof clampView === 'function') clampView();
      e.preventDefault(); return;
    }
    const t = e.touches[0]; if (!t) return; if (TOUCH.start && Math.hypot(t.clientX - TOUCH.start.x, t.clientY - TOUCH.start.y) > 10) TOUCH.moved = 1;
    onMove(touchEv(t)); e.preventDefault();
  }, { passive: false });
  const end = e => { clearTimeout(TOUCH.lp); if (TOUCH.pinch) { if (e.touches.length < 2) TOUCH.pinch = null; return; } const t = e.changedTouches[0]; if (t && UI.mouse.down) onUp(touchEv(t)); UI.mouse.in = false; const tip = document.getElementById('tip'); if (tip) tip.style.display = 'none'; e.preventDefault(); };
  st.addEventListener('touchend', end, { passive: false }); st.addEventListener('touchcancel', end, { passive: false });
}
setInterval(initTouch, 1000);
// on-screen help for touch devices
addEventListener('touchstart', () => { if (S && S.set && !S.set.touchHelp && UI.screen === 'game') { S.set.touchHelp = 1; save(); setTimeout(() => toast(tr('Сенсорное управление: тап — клик, держи и веди — откручивать и тянуть, долгое нажатие — меню детали, два пальца — зум.', 'Touch controls: tap = click, hold and drag = unscrew and pull, long press = part menu, two fingers = zoom.')), 800); } }, { passive: true, once: false });
