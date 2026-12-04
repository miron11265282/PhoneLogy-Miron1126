import json,sys,html,re
d=json.load(open(sys.argv[1])); out=sys.argv[2]
E=html.escape
CSS=""".page p.mut{color:var(--mut)}input.q{width:100%;padding:14px 18px;border-radius:14px;border:2px solid var(--line);background:#fff;color:var(--ink);font:700 17px var(--f);margin:16px 0}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}.c{background:#fff;border-radius:14px;padding:12px 14px;box-shadow:0 3px 0 var(--line)}.c b{display:block}.c span{color:var(--mut);font-size:14px}
.tag{display:inline-block;background:var(--paper);border-radius:8px;padding:1px 8px;font-size:12px;margin:4px 4px 0 0;color:var(--ink);font-style:normal}
.rel{background:#fff;box-shadow:0 3px 0 var(--line);border-radius:14px;padding:16px 20px;margin:12px 0}.rel h3{color:var(--or);margin-bottom:6px}.rel li{margin:4px 0 4px 18px;color:var(--mut)}"""
def page(title,active,body):
    nav=f'<header class="bar"><div class="wrap barin"><a class="logo" href="./"><img src="img/logo.svg" alt="">Phone<b>Logy</b></a><nav><a href="./">{T("Главная","Home")}</a><a href="guide.html">{T("Как играть","How to play")}</a><a href="people.html">{T("Персонажи","Characters")}</a><a class="{"on" if active=="wiki" else ""}" href="wiki.html">{T("Вики","Wiki")}</a><a class="{"on" if active=="notes" else ""}" href="patch-notes.html">{T("Обновления","Updates")}</a><a href="community.html">{T("Сообщество","Community")}</a></nav><button class="pill" id="lang">EN</button><a class="soc tg" href="https://t.me/miron1126" target="_blank" rel="noopener" aria-label="Telegram"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-5 9.2-8.3c.4-.4-.1-.6-.6-.2L6.2 13 1.3 11.5c-1-.3-1-1 .2-1.5L20.6 2.7c.9-.3 1.6.2 1.3 1.6z"/></svg></a><a class="soc gh" href="https://github.com/miron11265282" target="_blank" rel="noopener" aria-label="GitHub"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg></a><a class="btn play sm" href="play/">▶ {T("Играть","Play")}</a></div></header>'
    js="""<script>let lg=localStorage.getItem('plSiteLang')||'ru';function ap(){document.querySelectorAll('[data-ru]').forEach(e=>e.textContent=e.dataset[lg]);document.getElementById('lang').textContent=lg==='ru'?'EN':'RU';document.documentElement.lang=lg;const q=document.getElementById('q');if(q)q.placeholder=lg==='ru'?'Поиск: модель, поломка, инструмент…':'Search: model, fault, tool…'}
document.getElementById('lang').onclick=()=>{lg=lg==='ru'?'en':'ru';localStorage.setItem('plSiteLang',lg);ap()};ap();
const q=document.getElementById('q');if(q)q.oninput=()=>{const v=q.value.toLowerCase();document.querySelectorAll('.c').forEach(c=>c.style.display=c.textContent.toLowerCase().includes(v)?'':'none');document.querySelectorAll('.grid').forEach(g=>{const h=g.previousElementSibling;if(h&&h.tagName==='H2')h.style.display=[...g.children].some(c=>c.style.display!=='none')?'':'none'})}</script>"""
    return f'<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><link rel="icon" href="img/logo.svg" type="image/svg+xml"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&display=swap"><link rel="stylesheet" href="cozy.css"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;700;800&family=Unbounded:wght@600;800&display=swap"><link rel="stylesheet" href="site17.css"><style>{CSS}</style><link rel="stylesheet" href="studio-pages.css"></head><body>{nav}<div class="wrap"><div class="page">{body}</div></div><footer><img src="img/logo.svg" alt="" width="28"> <b>PhoneLogy</b> · Miron1126</footer>{js}</body></html>'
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
