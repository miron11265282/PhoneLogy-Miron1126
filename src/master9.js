// ===== v9.4 the master: pick who you are on first launch, see yourself in the profile, and your master reacts to the repair =====
function masterChar9() { const M = WS().master || { male: 1, skin: SKINS[2], hc: '#3b2a1e', hair: 'short', top: '#2f6157', glasses: 0, beard: 0 };
  return { male: !!M.male, look: { skin: M.skin, hc: M.hc, hair: M.hair, top: M.top, glasses: M.glasses, beard: M.beard && M.male ? M.hc : 0, eye: 'round', eyeC: '#3b2a1e', nose: 'line', brow: 5, mouthW: 1, fw: 1, fh: 1, tie: 0 }, cloth: 'shirt', id: 'master' }; }
const M9C = document.createElement('canvas'); M9C.width = 760; M9C.height = 500;
function masterFace9(cv, mood, t) { const g = M9C.getContext('2d'); g.clearRect(0, 0, 760, 500); try { drawPortrait(g, masterChar9(), mood || 'happy', false, t || 0); } catch (e) { return; } const o = cv.getContext('2d'); o.clearRect(0, 0, cv.width, cv.height); o.drawImage(M9C, 210, 30, 340, 340, 0, 0, cv.width, cv.height); }
// first launch after the update: ask who the master is
setInterval(() => { if (UI.screen !== 'game' || UI.modal || !S.started || S.tut !== 1 || S.m9 || UI.counterBusy) return; S.m9 = 1; save();
  modal(`<h2>${icon9('prof', 30)} ${tr('Кто работает в мастерской?', 'Who runs the workshop?')}</h2><p>${tr('Выбери, как выглядит твой мастер. Он будет радоваться удачному ремонту и переживать за ошибки. Поменять можно в любой момент в профиле (P).', 'Pick how your master looks. They cheer good repairs and wince at mistakes. Change it any time in the profile (P).')}</p><div class="row3"><button class="btn pri" id="m9Go">${tr('Выбрать мастера', 'Choose my master')}</button><button class="btn" id="m9No">${tr('Потом', 'Later')}</button></div>`, () => {
    $('#m9Go').onclick = () => { closeModal(); openWorkshop('me'); }; $('#m9No').onclick = closeModal; }); }, 1500);
// profile shows the master instead of an emoji
const _openProfile94 = openProfile; openProfile = function () { _openProfile94.apply(this, arguments); const pa = document.querySelector('.prof .pava'); if (!pa) return;
  pa.innerHTML = '<canvas id="m9P" width="140" height="140" style="width:110px;height:110px;border-radius:50%;background:#f3ebdc"></canvas>'; masterFace9($('#m9P'), 'happy', 0);
  const av = document.querySelector('.prof .avs'); if (av) av.outerHTML = `<button class="btn sm" id="m9Ed">${tr('Изменить мастера', 'Edit master')}</button>`; const e = $('#m9Ed'); if (e) e.onclick = () => { closeModal(); openWorkshop('me'); }; };
// reactions: a small card slides in with the master's face and one line
(function () { const st = document.createElement('style'); st.textContent = '#m9R{position:fixed;left:124px;bottom:30px;transform:translateY(160%);display:flex;align-items:center;gap:12px;background:#fbf6ec;border-radius:20px;padding:8px 18px 8px 8px;box-shadow:0 5px 0 #e6dac4,0 14px 30px rgba(0,0,0,.3);font:800 15px Nunito,sans-serif;color:#2e2018;z-index:60;transition:transform .35s cubic-bezier(.2,1.4,.4,1);pointer-events:none}#m9R.on{transform:translateY(0)}#m9R canvas{width:64px;height:64px;border-radius:50%;background:#f3ebdc}'; document.head.appendChild(st);
  document.body.insertAdjacentHTML('beforeend', '<div id="m9R"><canvas width="128" height="128"></canvas><span></span></div>'); })();
let m9T = 0, m9Last = 0;
function masterSay9(mood, ru, en) { if (S.set && S.set.master9 === false) return; const now = performance.now(); if (now - m9Last < 4000) return; m9Last = now; const el = $('#m9R'); el.querySelector('span').textContent = tr(ru, en); const cv = el.querySelector('canvas'), t0 = now;
  const anim = () => { if (!el.classList.contains('on')) return; masterFace9(cv, mood, performance.now() - t0); requestAnimationFrame(anim); }; el.classList.add('on'); anim(); clearTimeout(m9T); m9T = setTimeout(() => el.classList.remove('on'), 3200); }
const M9_GOOD = [['Чисто сделано!', 'Clean job!'], ['Вот это я понимаю ремонт.', 'Now that is a repair.'], ['Клиент будет доволен.', 'The customer will be happy.'], ['Руки помнят!', 'The hands remember!']];
const M9_OK = [['Сойдёт, но можно лучше.', 'It will do, but could be better.'], ['В следующий раз аккуратнее.', 'Be more careful next time.']];
const _onRet94 = onJobReturn; onJobReturn = function (c, ph, res) { _onRet94.apply(this, arguments); if (!res) return; const l = pick(res.stars >= 3 ? M9_GOOD : M9_OK); masterSay9(res.stars >= 3 ? 'happy' : 'sad', l[0], l[1]); };
const _crack94 = SFX.crack; SFX.crack = function () { _crack94.apply(this, arguments); masterSay9('sad', 'Ай! Батарею надо было отключить первой.', 'Ouch! The battery should have been unplugged first.'); };
