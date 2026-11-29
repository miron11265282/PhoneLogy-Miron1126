import json,sys,html,re
d=json.load(open(sys.argv[1])); out=sys.argv[2]
E=html.escape
CSS=""":root{--bg:#f7f1e7;--wood:#ffffff;--cream:#22302c;--paper:#efe6d6;--ink:#22302c;--mut:#6c776f;--or:#e8743b;--or2:#e8743b}
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Nunito,system-ui,"Segoe UI",sans-serif;background:var(--bg);color:var(--cream);line-height:1.5}
a{color:var(--or2)}.wrap{max-width:1180px;margin:0 auto;padding:0 28px}nav{display:flex;align-items:center;gap:22px;padding:22px 0}.logo{font-weight:900;font-size:26px;text-decoration:none;color:var(--cream)}.logo b{color:var(--or2)}
nav .sp{flex:1}nav a.l{text-decoration:none;font-weight:800;opacity:.85}nav a.l.on{color:var(--or2);opacity:1}.lang{background:#fff;box-shadow:0 2px 10px rgba(34,48,44,.1);color:var(--cream);border:0;border-radius:10px;padding:8px 12px;font-weight:800;cursor:pointer}
h1{font-size:40px;margin:10px 0 6px}h2{margin:34px 0 12px;font-size:26px}p.mut{color:var(--mut)}
input.q{width:100%;padding:14px 18px;border-radius:999px;border:0;box-shadow:0 6px 20px rgba(34,48,44,.08);background:#fff;color:var(--cream);font:700 17px Nunito,system-ui;margin:18px 0}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}.c{background:#fff;border-radius:16px;padding:12px 14px;box-shadow:0 6px 20px rgba(34,48,44,.06)}.c b{display:block}.c span{color:var(--mut);font-size:14px}
.tag{display:inline-block;background:#eef5f2;border-radius:8px;padding:1px 8px;font-size:12px;margin:4px 4px 0 0;color:var(--cream)}
.rel{background:#fff;box-shadow:0 6px 20px rgba(34,48,44,.06);border-radius:16px;padding:18px 22px;margin:12px 0}.rel h3{color:var(--or2);margin-bottom:6px}.rel li{margin:4px 0 4px 18px}
footer{color:var(--mut);padding:40px 0;text-align:center}"""
def page(title,active,body):
    nav=f'<nav><a class="logo" href="./">Phone<b>Logy</b></a><span class="sp"></span><a class="l" href="./">{T("Главная","Home")}</a><a class="l {"on" if active=="wiki" else ""}" href="wiki.html">{T("Вики","Wiki")}</a><a class="l {"on" if active=="notes" else ""}" href="patch-notes.html">{T("Обновления","Updates")}</a><a class="l" href="community.html">{T("Сообщество","Community")}</a><a class="l" href="play/">▶ {T("Играть","Play")}</a><button class="lang" id="lang">EN</button></nav>'
    js="""<script>let lg=localStorage.getItem('plLang')||'ru';function ap(){document.querySelectorAll('[data-ru]').forEach(e=>e.textContent=e.dataset[lg]);document.getElementById('lang').textContent=lg==='ru'?'EN':'RU';document.documentElement.lang=lg;const q=document.getElementById('q');if(q)q.placeholder=lg==='ru'?'Поиск: модель, поломка, инструмент…':'Search: model, fault, tool…'}
document.getElementById('lang').onclick=()=>{lg=lg==='ru'?'en':'ru';localStorage.setItem('plLang',lg);ap()};ap();
const q=document.getElementById('q');if(q)q.oninput=()=>{const v=q.value.toLowerCase();document.querySelectorAll('.c').forEach(c=>c.style.display=c.textContent.toLowerCase().includes(v)?'':'none');document.querySelectorAll('.grid').forEach(g=>{const h=g.previousElementSibling;if(h&&h.tagName==='H2')h.style.display=[...g.children].some(c=>c.style.display!=='none')?'':'none'})}</script>"""
    return f'<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><link rel="icon" href="img/logo.svg" type="image/svg+xml"><style>{CSS}</style></head><body><div class="wrap">{nav}{body}<footer>PhoneLogy · Miron1126</footer></div>{js}</body></html>'
def T(r,e): return f'<span data-ru="{E(r)}" data-en="{E(e)}">{E(r)}</span>'
FIX={'clean':('чистить','clean'),'replace':('менять','replace'),'bench':('стенд или замена','bench or replace')}
VIS={'meter':('мультиметр','multimeter'),'power':('при включении','on power-up'),'edge':('на торце','on the edge'),'look':('на глаз','by eye'),'open':('при вскрытии','when opened')}
cards=lambda items: '<div class="grid">'+''.join(items)+'</div>'
b=f'<h1>{T("Вики PhoneLogy","PhoneLogy Wiki")}</h1><p class="mut">{T("Все устройства, поломки, инструменты и достижения. Данные взяты прямо из игры.","Every device, fault, tool and achievement, taken straight from the game.")}</p><input class="q" id="q">'
b+=f'<h2>{T("Инструменты","Tools")}</h2>'+cards([f'<div class="c"><b>{E(t["k"])} · {T(t["ru"],t["en"])}</b><span>{T(t["d"],t["de"])}</span></div>' for t in d['tools']])
b+=f'<h2>{T("Оборудование в магазине","Shop equipment")}</h2>'+cards([f'<div class="c"><b>{T(u["ru"],u["en"])}</b><span>{T(u["d"],u["de"])}</span><br><i class="tag">${u["price"]}</i><i class="tag">{T("ур.","lv")} {u.get("lvl") or 1}</i></div>' for u in d['upg']])
b+=f'<h2>{T("Поломки","Faults")} ({len(d["faults"])})</h2>'+cards([f'<div class="c"><b>{T(f["ru"],f["en"])}</b><span>{T("Деталь: "+f["p"],"Part: "+f["pe"])}</span><br><i class="tag">{T(*FIX.get(f["fix"],FIX["replace"]))}</i><i class="tag">{T(*VIS.get(f["vis"],VIS["look"]))}</i><i class="tag">${f["labor"]}</i></div>' for f in d['faults']])
b+=f'<h2>{T("Устройства","Devices")} ({len(d["models"])})</h2>'+cards([f'<div class="c"><b>{E(m["n"])}</b><span>{T(m["t"],m["te"])}</span><br><i class="tag">{"★"*m["tier"]}</i><i class="tag">${m["val"]}</i></div>' for m in d['models']])
b+=f'<h2>{T("Мини-игры","Mini-games")} ({len(d["mg"])})</h2>'+cards([f'<div class="c"><b>{g["ic"]} {T(g["ru"],g["en"])}</b></div>' for g in d['mg']])
b+=f'<h2>{T("Достижения","Achievements")} ({len(d["ach"])} + {T("скрытые","hidden")})</h2>'+cards([f'<div class="c"><b>🏆 {T(a["ru"],a["en"])}</b><span>{T(a["d"],a["de"])}</span></div>' for a in d['ach']])
open(out+'/wiki.html','w').write(page('PhoneLogy — вики','wiki',b))
# patch notes from RELEASE_NOTES.md
md=open(sys.argv[3]).read()
rels=re.split(r'\n(?=\*\*PhoneLogy v)',md)
h=f'<h1>{T("История обновлений","Update history")}</h1><p class="mut">{T("Игра обновляется сама. Скачать последнюю версию:","The game updates itself. Get the latest version:")} <a href="https://github.com/miron11265282/PhoneLogy-Miron1126/releases/latest">GitHub Releases</a></p>'
for r in rels:
    lines=[l for l in r.strip().split('\n') if l.strip()]
    if not lines: continue
    t=re.sub(r'\*\*','',lines[0]); items=[]
    for l in lines[1:]:
        if l.startswith('- '):
            s=E(l[2:]); s=re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',s); s=re.sub(r'`(.+?)`',r'<code>\1</code>',s); items.append(f'<li>{s}</li>')
    h+=f'<div class="rel"><h3>{E(t)}</h3><ul>{"".join(items)}</ul></div>'
open(out+'/patch-notes.html','w').write(page('PhoneLogy — обновления','notes',h))
