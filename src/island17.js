// ===== v17.7: «динамический остров» — снизу капсула с текущим инструментом; при наведении раскрывается в панель инструментов и действий =====
document.head.insertAdjacentHTML('beforeend', `<style id="islandCss17">
#island17{position:absolute;left:641px;bottom:14px;width:318px;transform:translateX(-50%);z-index:6;background:#121b16;color:#f7f1e3;border-radius:26px;border:2px solid #121b16;box-shadow:0 10px 28px rgba(0,0,0,.45),inset 0 0 0 1.5px rgba(255,255,255,.07);transition:width .42s cubic-bezier(.2,1.25,.4,1),border-radius .3s,box-shadow .3s;overflow:hidden}
#island17.open,#island17:focus-within{width:792px;border-radius:30px;box-shadow:0 18px 44px rgba(0,0,0,.55),inset 0 0 0 1.5px rgba(255,255,255,.08)}
#island17 .isH{display:flex;align-items:center;gap:10px;height:46px;padding:0 16px 0 10px;cursor:pointer;white-space:nowrap}
#island17 .isI{width:34px;height:34px;border-radius:50%;background:#f7f1e3;display:flex;align-items:center;justify-content:center;flex:none}
#island17 .isI svg{width:26px;height:26px}
#island17 .isN{font:800 14px Onest,sans-serif;letter-spacing:.01em}
#island17 .isK{font:700 11px Onest,sans-serif;background:rgba(255,255,255,.14);border-radius:5px;padding:1px 6px;color:#f7f1e3}
#island17 .isS{flex:1}
#island17 .isC{width:8px;height:8px;border-radius:50%;background:#f26b2a;flex:none;box-shadow:0 0 0 0 rgba(242,107,42,.6);animation:isp17 2.4s ease-out infinite}
@keyframes isp17{0%{box-shadow:0 0 0 0 rgba(242,107,42,.55)}70%,100%{box-shadow:0 0 0 9px rgba(242,107,42,0)}}
#island17 .isHint{font:600 12px Onest,sans-serif;opacity:.6;transition:opacity .2s}
#island17.open .isHint{opacity:0}
#island17 .isB{display:grid;grid-template-rows:0fr;transition:grid-template-rows .42s cubic-bezier(.2,1.1,.4,1),opacity .25s;opacity:0}
#island17.open .isB,#island17:focus-within .isB{grid-template-rows:1fr;opacity:1}
#island17 .isBi{overflow:hidden;min-height:0}
#island17 .isBi>div{padding:2px 14px 0}
#island17 #rail{position:static!important;transform:none!important;left:auto!important;bottom:auto!important;top:auto!important;width:auto!important;display:flex!important;flex-direction:row!important;gap:5px!important;padding:6px 0 10px!important;background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;backdrop-filter:none!important;justify-content:center}
#island17 #rail .tool{position:relative!important;top:0!important;width:54px!important;height:62px;background:#f7f1e3;border:2px solid #f7f1e3;box-shadow:0 3px 0 #05080a;border-radius:12px}
#island17 #rail .tool.on{background:#f26b2a;border-color:#f26b2a}
#island17 #rail .tool:hover{transform:translateY(-3px);box-shadow:0 6px 0 #05080a}
#island17 .isA{display:flex;gap:8px;align-items:center;justify-content:center;padding:0 0 14px;flex-wrap:nowrap}
#island17 .isA .pbtn,#island17 .isA .isZ{position:static!important;left:auto!important;top:auto!important;width:auto!important;height:36px;padding:0 14px;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;font-size:13px;background:#243229;color:#f7f1e3;border:2px solid #3a4a40;box-shadow:0 3px 0 #05080a;border-radius:10px;margin:0}
#island17 .isA .pbtn:hover{background:#2f4036}
#island17 .isA .pbtn.rot16{padding:0 10px}
#island17 .isA .pbtn svg{width:18px;height:18px}
#island17 .isA .pbtn *{color:inherit}
#island17 .isA .pbtn kbd{background:rgba(255,255,255,.14);color:#f7f1e3;border-radius:5px;padding:0 5px;font-size:11px}
#island17 .isZ{background:none!important;border:0!important;box-shadow:none!important;opacity:.7;font-weight:700}
body[data-scr=title] #island17{display:none}
body.island17off #island17{display:none}
@media (prefers-reduced-motion:reduce){#island17,#island17 .isB{transition:none}#island17 .isC{animation:none}}
</style>`);
{ let isl = null, tmo = 0, lastTool = '';
  const build = () => { const st = document.getElementById('stage'), rail = document.getElementById('rail'); if (!st || !rail || document.getElementById('island17')) return !!document.getElementById('island17');
    isl = document.createElement('div'); isl.id = 'island17'; isl.setAttribute('role', 'toolbar'); isl.setAttribute('aria-label', 'Tools');
    isl.innerHTML = '<div class="isH" tabindex="0" role="button" aria-label="Tools"><span class="isI"></span><b class="isN"></b><kbd class="isK"></kbd><span class="isS"></span><span class="isHint"></span><i class="isC"></i></div><div class="isB"><div class="isBi"><div><div class="isR"></div><div class="isA"></div></div></div></div>';
    st.appendChild(isl); isl.querySelector('.isR').appendChild(rail);
    const open = () => { clearTimeout(tmo); isl.classList.add('open'); }, close = () => { clearTimeout(tmo); tmo = setTimeout(() => { if (!isl.matches(':focus-within') || true) isl.classList.remove('open'); }, 380); };
    isl.addEventListener('mouseenter', open); isl.addEventListener('mouseleave', close);
    isl.querySelector('.isH').addEventListener('click', () => isl.classList.toggle('open'));
    isl.querySelector('.isH').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); isl.classList.toggle('open'); } });
    document.addEventListener('keydown', e => { if (e.key === 'Tab' && UI.screen === 'game' && !UI.modal && !(e.target && /INPUT|TEXTAREA/.test(e.target.tagName))) { e.preventDefault(); isl.classList.toggle('open'); } });
    return true; };
  const sweep = () => { try { if (!build() || !isl) return; const A = isl.querySelector('.isA'), R = isl.querySelector('.isR'), rl = document.getElementById('rail'); if (rl && rl.parentNode !== R) R.appendChild(rl);
    ['bPsu14', 'bFlip', 'bRotL16', 'bRotR16', 'bPow', 'bNext9'].forEach(id => { const b = document.getElementById(id); if (b && b.parentNode !== A) A.appendChild(b); });
    document.querySelectorAll('.pbtn.rot16').forEach(b => { if (b.parentNode !== A) A.appendChild(b); });
    if (!A.querySelector('.isZ')) A.insertAdjacentHTML('beforeend', '<span class="isZ" id="isZ17"></span>');
    const z = document.getElementById('isZ17'), zo = document.getElementById('zoomLbl') || [...document.querySelectorAll('#stage *')].find(x => x.children.length === 0 && /^\s*\S*\d+%\s*·\s*Z/.test(x.textContent || '') && !isl.contains(x)); if (zo && z) { z.textContent = zo.textContent; zo.style.display = 'none'; }
    const t = TOOLS.find(x => x.id === UI.tool) || TOOLS[0]; if (t && (t.id + S.lang) !== lastTool) { lastTool = t.id + S.lang; isl.querySelector('.isI').innerHTML = svgTool(t.id); isl.querySelector('.isN').textContent = tr(t.ru, t.en); isl.querySelector('.isK').textContent = t.key.toUpperCase(); isl.querySelector('.isHint').textContent = tr('наведи — все инструменты', 'hover for all tools'); }
  } catch (e) {} };
  setInterval(sweep, 400); }
