import re, json, shutil, os, zipfile
order=['data','engine','content','social','draw','draw2','variants','gadgets','icons','portrait','input','audio','hack','ui','extra','people','phoneos','phoneos2','assist','bench','city','ui6','gfx','miron','online','workshop','story','comfort','life','rest','mobile','repair2','people2','biz8','gfx8','modes8','prog8','credits8','ui86','feel9','icons9','content9','devices11','master9','comfort9','remind9','repair10','help10','feel10','customers10','workshop10','story10','games10','progress10','extra10','ui11','repair11','career11','story11','coop11','polish11','ui12','cozy12','work12','menu12','deco12','ease12','fix12','plan12','ui13','dev13','town13','tales13','fun13','quests13','atmo13','ease13','friends13','polish13','radio13','gfx14','care14','psu14','periph15','projects15','tree15','tech15','radio15','content15','perf15','ux16','hub16','fix16','dev16','gfx16','social16','voice16','plus16','mech17','content17','shop17','late17','ui17','look176','island17','ui178','main']
js='\n'.join(open(f'src/{n}.js').read() for n in order)
html=open('src/shell.html').read()
fonts=open('fonts/fonts.css').read()
html=re.sub(r'<link rel="preconnect"[^\n]*\n<link href="https://fonts.googleapis.com[^\n]*\n', '<style>'+fonts+'</style>\n', html)
html=html.replace('/*JS*/',js)
open('out/play.html','w').write(html); open('out/index.html','w').write(html)
open('out/game.js','w').write(js)
man={"name":"PhoneLogy — мастерская телефонов","short_name":"PhoneLogy","start_url":"./index.html","display":"standalone","background_color":"#1d140f","theme_color":"#2e2018","orientation":"landscape",
 "icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]}
open('out/manifest.webmanifest','w').write(json.dumps(man,ensure_ascii=False,indent=1))
tracks=sorted(os.listdir('out/music'))
sw="""const C='phonelogy-v9';const F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',%s];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const html=e.request.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/');if(html){e.respondWith(fetch(e.request).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));return n;}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));return;}e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));return n;})));});
""" % ','.join("'./music/%s'"%t for t in tracks if not t.startswith(('r13-','r15-')))
open('out/sw.js','w').write(sw)
readme="""PhoneLogy — уютная мастерская по ремонту телефонов (Miron1126PhoneLogy)
=====================================================================
КАК ИГРАТЬ БЕЗ ИНТЕРНЕТА
1. Распакуй архив в любую папку.
2. Открой файл index.html двойным щелчком (лучше в Chrome, Edge или Firefox).
3. Всё: игра работает офлайн, прогресс хранится в браузере.

КАК СДЕЛАТЬ ПРИЛОЖЕНИЕМ (PWA)
Если папку выложить на любой хостинг (например GitHub Pages) и открыть сайт в Chrome/Edge,
в адресной строке появится кнопка «Установить». Игра откроется в своём окне, как программа.

МУЗЫКА
Встроенные треки написаны для игры и отданы в общественное достояние (CC0 1.0).
В «Радио» можно добавить свои mp3 — файлы остаются только на твоём компьютере.

-------------------------------------------------------------
PhoneLogy — a cozy phone repair workshop
PLAY OFFLINE: unzip, double-click index.html (Chrome, Edge or Firefox). Progress is saved in the browser.
INSTALL AS APP: host the folder on any static host and use the browser's "Install" button.
MUSIC: built-in tracks are original and released as CC0. Add your own mp3s in the Radio; they never leave your computer.
"""
os.makedirs('site',exist_ok=True)
with zipfile.ZipFile('site/PhoneLogy.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in ['index.html','manifest.webmanifest','sw.js','icon-192.png','icon-512.png']: z.write('out/'+f,'PhoneLogy/'+f)
    for t in tracks: z.write('out/music/'+t,'PhoneLogy/music/'+t)
    z.writestr('PhoneLogy/README.txt',readme)
print('html',len(html),'zip',os.path.getsize('site/PhoneLogy.zip'))
