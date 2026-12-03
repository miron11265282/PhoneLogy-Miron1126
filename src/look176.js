// ===== v17.6: дизайнерский стиль «мастерская на бумаге»: плоские бирки с жёсткой тенью вместо глянцевых таблеток, шрифты Onest + Unbounded =====
document.head.insertAdjacentHTML('beforeend', `<style id="look176">
:root{--paper:#f7f1e3;--paper2:#ece2cb;--ink:#1d2a22;--dim:#6a6a58;--acc:#f26b2a;--acc2:#f26b2a;--accd:#b8480f;--edge:#1d2a22;--bd:#1d2a22;--tag:#ffc93c;--mat:#2f6f57;--i2:#ffc93c;--teal:#2f6f57}
body.dark17{--paper:#243229;--paper2:#2f4036;--ink:#f3ecd9;--dim:#b7b8a2;--edge:#0c120e;--bd:#0c120e;--i2:#ffc93c55}
html body,html body button,html body input,html body select,html body textarea{font-family:Onest,Nunito,"Segoe UI",system-ui,sans-serif}
html body h1,html body h2,html body .tkh,html body #pname,html body #top .logo{font-family:Unbounded,Onest,sans-serif!important;font-weight:800!important;letter-spacing:-.01em}
/* top bar: flat orange with a ruler edge */
html body #top{background:var(--acc);color:var(--bd);box-shadow:none;border-bottom:3px solid var(--bd);background-image:repeating-linear-gradient(90deg,var(--bd) 0 2px,transparent 2px 10px);background-size:100% 6px;background-repeat:no-repeat;background-position:0 100%}
html body.dark17 #top{background-color:#c4551c}
html body #top .logo{font-size:19px;color:var(--bd);text-shadow:none}html body #top .logo i{color:#fff7e6;text-shadow:none}
html body #top .pill,html body .pill{background:var(--paper)!important;color:var(--bd)!important;border:2px solid var(--bd);border-radius:8px;box-shadow:none;font-weight:700}
html body #top #money{background:var(--tag)!important;font-weight:800}
html body .xp{background:var(--paper2);border:1.5px solid var(--bd)}html body #xpb{background:var(--acc)}
html body #np{background:var(--paper);color:var(--bd);border:2px solid var(--bd);border-radius:8px}html body #np.on span{color:var(--bd)}
/* controls: flat paper tags with a hard shadow */
html body .tb,html body .btn,html body .pbtn,html body .tool{background:var(--paper);color:var(--ink);border:2px solid var(--bd);border-radius:10px;box-shadow:0 3px 0 var(--bd);font-weight:700;text-shadow:none;transform:none}
html body .btn{padding:9px 16px}html body .btn.sm{padding:5px 11px;border-radius:8px}html body .pbtn{height:38px;border-radius:10px}html body .tool{border-radius:10px}
html body .tb:hover,html body .btn:hover,html body .pbtn:hover,html body .tool:hover{background:#fff;transform:translateY(-1px);box-shadow:0 4px 0 var(--bd)}
html body .tb:active,html body .btn:active,html body .pbtn:active,html body .tool:active{transform:translateY(3px);box-shadow:0 0 0 var(--bd)}
html body.dark17 .tb:hover,html body.dark17 .btn:hover,html body.dark17 .pbtn:hover,html body.dark17 .tool:hover{background:var(--paper2)}
html body .btn.pri,html body .tool.on{background:var(--acc);color:var(--bd);text-shadow:none;box-shadow:0 3px 0 var(--bd)}
html body .tool.on span,html body .tool.on kbd{color:var(--bd)}html body .tool.on svg{filter:none}
html body .btn.pri:not(:disabled):hover{filter:none;background:#ff7d3f}
html body .btn.danger{background:#c63d33;color:#fff7e6;box-shadow:0 3px 0 var(--bd)}html body .btn.hack{background:#17201b;color:#9fe7b4;box-shadow:0 3px 0 #000}
html body .btn:disabled{opacity:.5;box-shadow:none;transform:none}
html body .tb,html body .btn,html body .pbtn,html body .tool,html body .ib{transition:transform .1s,box-shadow .1s,background .1s}
html body .btn:focus-visible,html body .tb:focus-visible,html body .pbtn:focus-visible,html body .tool:focus-visible{outline:3px solid var(--tag);outline-offset:2px;box-shadow:0 3px 0 var(--bd)}
html body .ib{background:var(--paper);color:var(--bd);border:2px solid var(--bd);border-radius:8px}
html body .chip{background:var(--tag);color:var(--bd);border-radius:6px;padding:3px 9px;font-weight:700}
/* windows */
html body .mbox{border-radius:16px;background:var(--paper);padding-top:22px;border:3px solid var(--bd);box-shadow:8px 8px 0 var(--bd);color:var(--ink);animation:pop176 .18s ease-out both}
@keyframes pop176{from{transform:translateY(8px);opacity:0}to{transform:none;opacity:1}}
html body .mbox h2{font-size:21px;margin:0 0 14px 0;padding:0 56px 10px 0!important;background:none!important;box-shadow:none!important;border-radius:0!important;border-bottom:3px solid var(--bd)}html body .mbox h2 small{overflow:visible;max-width:none;font-family:Onest,sans-serif}
html body .mbox h2::after{content:'';flex:1 0 24px;height:12px;margin-left:6px;background:var(--tag);border:2px solid var(--bd);border-radius:3px;max-width:120px;display:none}
html body .mbox h3{font-size:14px;font-weight:800;color:var(--ink);text-transform:none;border-bottom:2px solid var(--bd);padding-bottom:4px}
html body .mx{background:var(--paper);color:var(--bd);border:2px solid var(--bd);border-radius:8px;box-shadow:0 3px 0 var(--bd)}html body .mx:hover{transform:translateY(-1px)}
html body .tab{background:var(--paper2);color:var(--ink);border:2px solid var(--bd);border-radius:8px;box-shadow:none;font-weight:700}html body .tab.on{background:var(--bd);color:var(--paper)}
html body .card{background:var(--paper);border:2px solid var(--bd);border-radius:12px;box-shadow:3px 3px 0 var(--bd)}
html body .mbox .grid .card::after{display:none}html body .mbox .grid{row-gap:14px}html body .mbox .grid .card:hover{transform:translate(-1px,-1px);box-shadow:4px 4px 0 var(--bd)}
html body .card.own{box-shadow:3px 3px 0 var(--mat);border-color:var(--mat)}
html body #pcard,html body #ticket,html body #bubble{background:var(--paper);color:var(--ink);border:2px solid var(--bd);border-radius:14px;box-shadow:4px 4px 0 var(--bd)}
html body #pcard{padding:0;overflow:hidden}html body #bubble::before{display:none}
html body #pname{font-size:15px}
html body #hint{background:var(--bd);color:var(--paper);border-radius:10px;padding:8px 14px;font-weight:600}html body #hint::after{display:none}
html body #hint.tut{background:var(--tag);color:var(--bd);box-shadow:3px 3px 0 var(--bd);border:2px solid var(--bd)}
/* tool dock: a paper tray */
html body.dock11 #rail{background:var(--paper);backdrop-filter:none;border:3px solid var(--bd);border-radius:16px;box-shadow:4px 4px 0 var(--bd);padding:8px 10px 20px}
html body.dark17.dock11 #rail{background:var(--paper)}
html body.dock11 #rail .tool{width:54px}html body #rail .tool span{font-size:9.5px;letter-spacing:-.2px}
/* counters over the desk */
html body .stm span,html body .krow{border-radius:6px}
/* title */
html body #title .tcard{background:var(--paper);border:3px solid var(--bd);border-radius:18px;box-shadow:10px 10px 0 var(--bd);overflow:visible}
html body #title .tcard::before{display:none}
html body #title .tcard h1{font:800 50px/1.05 Unbounded,Onest,sans-serif!important;letter-spacing:-.03em}
html body #title .tcard h1 i{color:var(--acc)}
html body #title .tcard #tPlay{animation:none;font-size:19px;padding:14px;border-radius:12px;box-shadow:0 4px 0 var(--bd)}
html body #title .tcard #tPlay:active{box-shadow:0 0 0 var(--bd)}
/* little module bits that used gradients */
html body .pod17 .pb{background:var(--acc);border:2px solid var(--bd);border-bottom:0;filter:none!important}
html body .pad17{box-shadow:inset 0 0 0 5px #6f6f6f,0 4px 0 var(--bd)}
html body .alb17 .al,html body .wel17 .wc17{background:var(--paper);border:2px solid var(--bd);border-radius:12px;box-shadow:3px 3px 0 var(--bd)}
html body.dark17 .mn12 nav{background:var(--paper2)}
html body input,html body textarea,html body select{border:2px solid var(--bd);border-radius:8px;background:#fffdf6;color:#1d2a22}
html body.dark17 input,html body.dark17 textarea,html body.dark17 select{background:#1a2620;color:var(--ink)}
@media (prefers-reduced-motion:reduce){html body .mbox{animation:none}html body .tb,html body .btn,html body .pbtn,html body .tool{transition:none}}
</style>`);
