// ===== MAIN =====
let lastTs = 0;
function frame(ts) {
  const dt = Math.min(.1, (ts - lastTs) / 1000 || 0); lastTs = ts; tNow = ts;
  frame.n = (frame.n || 0) + 1;
  if (!(UI.modal || (typeof HK !== 'undefined' && HK)) || frame.n % 6 === 0) { try { render(dt); } catch (e) { console.error(e); } }
  requestAnimationFrame(frame);
}
function render(dt) {
  const ph = UI.screen === 'game' ? PH() : demoPhone();
  if (UI.screen === 'game') { tickSpin(dt); tickHeat(dt); } tickExtra(dt);
  if (!(UI.tool === 'heat' && UI.mouse.down && UI.screen === 'game')) { if (Audio0._hissOn) SFX.hiss(false); UI.heatInfo = null; }
  X.setTransform(DPR, 0, 0, DPR, 0, 0);
  buildDesk(); X.drawImage(deskCache, 0, 0, SW, SH);
  drawLights();
  if (ph) {
    X.save(); X.beginPath(); X.rect(CLIP.x, CLIP.y, CLIP.w, CLIP.h); X.clip();
    X.translate(PHC.x + VIEW.px, PHC.y + VIEW.py); X.scale(VIEW.z, VIEW.z); X.translate(-PHC.x, -PHC.y);
    if (VIEW.rot) { const c = rotC16(); X.translate(c.x, c.y); X.rotate(VIEW.rot); X.translate(-c.x, -c.y); }
    if (typeof pre16 === 'function') pre16(ph, dt); else if (UI.flipAnim > 0) { UI.flipAnim -= dt * 4; const sx = Math.max(.04, Math.abs(Math.cos((1 - Math.max(0, UI.flipAnim)) * Math.PI))); X.translate(PHC.x, 0); X.scale(sx, 1); X.translate(-PHC.x, 0); }
    drawPhone(ph);
    if (typeof post16 === 'function') post16(ph, dt);
    if (UI.drag && UI.drag.from === 'tray') { const it = ph.items[UI.drag.item]; if (it) { const c = compDef(ph, it.comp); if (inR(UI.mouse, CLIP) && inR(UI.pm || UI.mouse, phoneRect(ph), 10) && c.side === ph.side) { const ok = !installBlockers(ph, c.id).length; X.strokeStyle = ok ? '#9ff0b8' : '#ff8a8a'; X.lineWidth = 3; X.setLineDash([8, 6]); const gr = c.hinge ? hingeRect(ph) : compRect(ph, c); rr(gr.x, gr.y, gr.w, gr.h, 10); X.stroke(); X.setLineDash([]); } } }
    if (UI.tabPull && UI.tabPull.prog !== undefined) { const b = compRect(ph, compDef(ph, 'battery')); const tx = b.x + b.w * (.3 + UI.tabPull.i * .4); const q = UI.pm || UI.mouse; X.strokeStyle = 'rgba(240,240,240,.9)'; X.lineWidth = 6; X.beginPath(); X.moveTo(tx, b.y + b.h); X.lineTo(q.x, q.y); X.stroke(); }
    if (UI.spin) { const c = compDef(ph, UI.spin.c); const q = screwPos(ph, c, UI.spin.i); X.strokeStyle = 'rgba(0,0,0,.35)'; X.lineWidth = 4; X.beginPath(); X.arc(q.x, q.y, 15, 0, 7); X.stroke(); X.strokeStyle = UI.spin.dir === 'out' ? '#ffd27a' : '#9ff0b8'; X.lineWidth = 3.5; X.lineCap = 'round'; X.beginPath(); X.arc(q.x, q.y, 15, -Math.PI / 2, -Math.PI / 2 + UI.spin.p * Math.PI * 2); X.stroke(); X.lineCap = 'butt'; }
    X.restore();
    if (VIEW.z > 1.01 && !document.getElementById('island17')) { const zd = document.body.classList.contains('dock11'), zx = zd ? 158 : 800, zy = zd ? 748 : 846; X.fillStyle = 'rgba(0,0,0,.45)'; rr(zx, zy, 128, 26, 13); X.fill(); X.fillStyle = '#fff'; X.font = '800 12px Nunito'; X.textAlign = 'left'; X.fillText('🔍 ' + Math.round(VIEW.z * 100) + '%  ·  Z', zx + 12, zy + 17); }
  } else {
    if (typeof drawEmpty12 === 'function') drawEmpty12();
  }
  drawOrganizer(ph); drawTray(ph); drawMeter();
  drawDecor();
  // dragged item
  if (UI.drag && ph) {
    const it = ph.items[UI.drag.item]; if (it) {
      const c = compDef(ph, it.comp), m = MODEL(ph.model), r0 = compRect(ph, c);
      const sc = UI.drag.from === 'tray' ? Math.min(1, 260 / Math.max(r0.w, r0.h)) * (inR(UI.mouse, CLIP) ? VIEW.z : 1) : VIEW.z;
      X.save(); X.translate(UI.mouse.x - r0.w * sc / 2, UI.mouse.y - r0.h * sc / 2 - 10); X.scale(sc, sc);
      X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 24; X.shadowOffsetY = 16;
      const R0 = { x: 0, y: 0, w: r0.w, h: r0.h, r: m.r };
      if (it.kind === 'display' && ph.fam !== 'cl') drawScreenFront(ph, it, R0, m, false); else (DR[it.kind] || DR._)(ph, c, it, R0, m, {});
      X.shadowBlur = 0; drawDirt(it, R0, false); X.restore();
    }
  }
  drawTutArrow();
  drawLamp();
  drawFX(dt);
  drawCursor();
  // portrait
  if (pctx) { const tk = performance.now() < talkUntil; if (tk || frame.n % 2 === 0) drawPortrait(pctx, panelChar(), curMood, tk, ts0()); } // v17.10: a quiet portrait is drawn every second frame
}
const ts0 = () => performance.now();
let _demo = null;
function demoPhone() { if (UI.screen !== 'title') return null; if (!_demo) { _demo = makePhone('a13', ['screen_crack'], { grime: 0 }); _demo.side = 'back'; _demo.custom = { wrap: null, finish: 'gloss', stickers: [{ s: 'heart', x: .7, y: .55, rot: .2, sc: 1.3 }, { s: 'star', x: .3, y: .7, rot: -.3, sc: 1 }] }; } return _demo; }

// ---------- leaderboard (shared) ----------
let DB = null, USERID = null;
async function initCloud() {
  try {
    if (!window.claude || !window.claude.use) return;
    const db = await claude.use('db'); if (!db) return; DB = db;
    const u = await claude.use('user'); if (u && u.id) USERID = await u.id();
    $('#bBoard').style.display = '';
  } catch (e) {}
  desktopInstallRow();
}
async function submitScore() {
  if (!DB || !USERID || !S.name) return;
  try { await DB.doc('scores/' + USERID).set({ name: S.name.slice(0, 24), earned: Math.round(S.earned), fixed: S.stats.fixed, level: S.level, day: S.day, ts: Date.now() }); } catch (e) {}
}
function openBoard() {
  modal(`<h2>${svgUI('chart', 26)} ${tr('Рейтинг мастерских', 'Workshop leaderboard')}</h2>
   <div class="set"><label>${tr('Название мастерской', 'Workshop name')}</label><div><input id="bName" maxlength="24" value="${esc(S.name || '')}" placeholder="${tr('например, У Мирона', 'e.g. Miron\'s')}"><button class="btn sm pri" id="bSave">${tr('Сохранить', 'Save')}</button></div></div>
   <ol class="board" id="bList"><li class="dim">${tr('Загрузка…', 'Loading…')}</li></ol>`, async () => {
    $('#bSave').onclick = async () => { S.name = $('#bName').value.trim(); save(); await submitScore(); load2(); };
    const load2 = async () => {
      const el = $('#bList'); if (!el) return;
      if (!DB) { el.innerHTML = `<li class="dim">${tr('Общий рейтинг доступен в онлайн-версии игры.', 'The shared leaderboard works in the online version.')}</li>`; return; }
      const timer = setTimeout(() => { if ($('#bList')) $('#bList').innerHTML = `<li class="dim">${tr('Не удалось связаться с рейтингом.', 'Could not reach the leaderboard.')}</li>`; }, 10000);
      try {
        const q = await DB.collection('scores').orderBy('earned', 'desc').limit(30).get(); clearTimeout(timer);
        const el2 = $('#bList'); if (!el2) return; el2.innerHTML = '';
        if (q.empty) { el2.innerHTML = `<li class="dim">${tr('Пока пусто — будь первым!', 'Empty — be the first!')}</li>`; return; }
        q.docs.forEach((d, i) => { const v = d.data() || {}; const li = document.createElement('li'); if (d.id === USERID) li.className = 'me'; const a = document.createElement('b'); a.textContent = (i + 1) + '. ' + String(v.name || '—'); const s = document.createElement('span'); s.textContent = money(+v.earned || 0) + ' · ' + tr('ур. ', 'lv ') + (+v.level || 1) + ' · ' + (+v.fixed || 0) + tr(' починок', ' fixes'); li.append(a, s); el2.appendChild(li); });
      } catch (e) { clearTimeout(timer); const el2 = $('#bList'); if (el2) el2.innerHTML = `<li class="dim">${tr('Рейтинг недоступен', 'Leaderboard unavailable')}</li>`; }
    };
    load2();
  });
}
async function desktopInstallRow() {
  try {
    if (!window.claude || !window.claude.use) return;
    const d = await claude.use('desktop'); if (!d || !d.install) return;
    const st = await d.install.state(); const row = $('#instRow'); if (!row) return;
    if (st === 'available') { row.style.display = ''; $('#sInst').onclick = () => d.install.request().catch(() => {}); }
  } catch (e) {}
}

// ---------- title ----------
function showTitle() {
  UI.screen = 'title'; $('#title').classList.add('on');
  $('#tPlay').textContent = S.started ? tr('Продолжить', 'Continue') : tr('Открыть мастерскую', 'Open the workshop');
  $('#tNew').style.display = S.started ? '' : 'none';
}
function startGame(fresh) {
  if (fresh) { const lang = S.lang; S = newSave(); S.lang = lang; }
  if (!S.started) { S.started = true; S.today = { earned: 0, served: 0 }; newDay(); }
  UI.screen = 'game'; $('#title').classList.remove('on'); Audio0.unlock();
  if (!Radio.playing && S.set.music > 0) Radio.play();
  save(); applyLang(); refreshPanel();
  const go = () => { if (S.day === 1 && !S.counter && S.queue.length && S.queue[0].tut) setTimeout(() => callCustomer(0), 600); dayIntro(); };
  if (!S.name) askWorkshopName(go); else go();
}

// ---------- boot ----------
function boot() {
  load();
  cv = $('#cv'); X = cv.getContext('2d');
  pctx = $('#portrait').getContext('2d');
  loadToolImages(); fit(); addEventListener('resize', fit);
  // rail
  $('#rail').innerHTML = TOOLS.map(t => `<button class="tool ${t.id === 'hand' ? 'on' : ''}" data-t="${t.id}">${svgTool(t.id)}<span></span><kbd>${t.key}</kbd></button>`).join('');
  document.querySelectorAll('.tool').forEach(b => b.onclick = () => setTool(b.dataset.t));
  // top buttons
  const tb = [['bJournal', 'book', () => openJournal()], ['bFull', 'full', toggleFull], ['bShop', 'shop', () => openShop()], ['bFlea', 'flea', openFlea], ['bShelf', 'shelf', openShelf], ['bRadio', 'radio', openRadio], ['bAch', 'trophy', openAch], ['bBoard', 'chart', openBoard], ['bSet', 'gear', openSettings], ['bHelp', 'help', openHelp]];
  for (const [id, ic, f] of tb) { const b = $('#' + id); b.innerHTML = svgUI(ic, 22); b.onclick = () => { Audio0.unlock(); SFX.click(); f(); }; }
  $('#bBoard').style.display = 'none';
  $('#bFlip').innerHTML = svgUI('flip', 20) + '<span data-i18n="Перевернуть|Flip"></span><kbd>F</kbd>'; $('#bFlip').onclick = flipPhone;
  $('#bPow').innerHTML = svgUI('power', 20) + '<span data-i18n="Включить|Power"></span><kbd>T</kbd>'; $('#bPow').onclick = powerTest;
  const st = $('#stage');
  st.addEventListener('wheel', onWheel, { passive: false }); st.addEventListener('mousemove', onMove); st.addEventListener('mousedown', onDown); addEventListener('mouseup', onUp);
  st.addEventListener('contextmenu', onContext); st.addEventListener('mouseleave', () => { UI.mouse.in = false; $('#tip').style.display = 'none'; });
  addEventListener('keydown', onKey);
  // title
  $('#tPlay').onclick = () => startGame(false);
  let armed = 0; $('#tNew').onclick = e => { if (!armed) { armed = 1; e.target.textContent = tr('Точно? Прогресс сотрётся', 'Sure? Progress will be lost'); return; } startGame(true); };
  $('#tLang').onclick = () => { S.lang = S.lang === 'ru' ? 'en' : 'ru'; save(); applyLang(); showTitle(); };
  $('#tMoon').onclick = () => { S.stats.moon++; SFX.ding(); if (S.stats.moon >= 7) unlock('moon'); save(); };
  Radio.init().then(updRadio);
  applyLang(); showTitle(); updTop(); if (!navigator.webdriver || location.search.includes('splash')) showSplash();
  $('#tSand').onclick = startSandbox;
  requestAnimationFrame(frame);
  initCloud();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !/claude|claudeusercontent/.test(location.host)) navigator.serviceWorker.register('sw.js').catch(() => {});
}
addEventListener('DOMContentLoaded', boot);
