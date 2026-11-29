# Красивое описание релиза (RU + EN) из RELEASE_NOTES.md, src/assist.js (WHATS_NEW) и .github/release/notes.json
# usage: python .github/release/body.py v12.8.0 [--title]
import json, re, sys, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
R = lambda p: open(p, encoding='utf-8').read()
REPO = 'miron11265282/PhoneLogy-Miron1126'
RAW = f'https://raw.githubusercontent.com/{REPO}/main/'
SITE = 'https://miron11265282.github.io/PhoneLogy-Miron1126/'
DL = f'https://github.com/{REPO}/releases/download/'
tag = sys.argv[1]; ver = re.sub(r'^v|(\.0)$', '', tag) if tag.count('.') == 2 else tag.lstrip('v')
ex = json.loads(R('.github/release/notes.json'))
wn = re.findall(r'^  \[("(?:[^"\\]|\\.)*"), ("(?:[^"\\]|\\.)*"), ("(?:[^"\\]|\\.)*")\],?$', R('src/assist.js'), re.M)
EN = {json.loads(r): json.loads(e) for _, r, e in wn}

def section(v):
    for s in re.split(r'^(?=\*\*PhoneLogy )', R('RELEASE_NOTES.md'), flags=re.M):
        m = re.match(r'\*\*PhoneLogy v([\d.]+)(?: — ([^*]+))?\*\*', s)
        if m and m.group(1) == v:
            return m.group(2), [l[2:] for l in s.split('\n')[1:] if l.startswith('- ')]
    return None, []

title_ru, ru = section(ver)
if ver in ex['v5']: ru, en = ex['v5'][ver]['ru'], ex['v5'][ver]['en']
else:
    en = ex['items'].get(ver)
    if not en:
        en = []
        for l in ru:
            ic, _, rest = l.partition(' ')
            e = EN.get(rest) or EN.get(l)
            en.append(f'{ic} {e}' if e and rest in EN else (e or ''))
        if not any(en): en = []
title_ru = ex.get('titles_ru', {}).get(ver) or title_ru or ''
if title_ru == 'Windows': title_ru = ''
title_en = ex['titles'].get(ver, '')
if '--title' in sys.argv:
    t = f'PhoneLogy v{ver}'
    if title_ru: t += f' — {title_ru}'
    if title_en and title_en != title_ru: t += f' · {title_en}'
    print(t); sys.exit()

img = ex['images'].get(ver, 'media:banner')
img = RAW + ('.github/media/' + img[6:] + '.jpg' if img.startswith('media:') else 'docs/img/' + img[5:])
major = int(ver.split('.')[0]); minor = tuple(map(int, ver.split('.')))
files = [('🪟', 'PhoneLogy-Setup.exe', 'Установщик для Windows, обновляется сам', 'Windows installer, updates itself'),
         ('🎒', 'PhoneLogy-Portable.exe', 'Windows без установки', 'Windows, no install'),
         ('🌐', 'PhoneLogy-Web.zip', 'Для браузера без интернета: распакуй и открой index.html', 'Offline browser build: unzip and open index.html')]
if minor < (5, 1): files = [('📦', 'PhoneLogy.zip', 'Для браузера: распакуй и открой index.html', 'Browser build: unzip and open index.html')]
if minor in [(7, 8), (8, 5)] or os.environ.get('PL_OTHER_OS'):
    files += [('🤖', 'PhoneLogy-Android.apk', 'Android (разреши «неизвестные источники»)', 'Android (allow unknown sources)'),
              ('🍏', 'PhoneLogy-Mac-arm64.dmg', 'Mac M1–M4 (первый запуск: правый клик → Открыть)', 'Mac M1–M4 (first launch: right-click → Open)'),
              ('🍏', 'PhoneLogy-Mac-x64.dmg', 'Mac Intel', 'Mac Intel'),
              ('🐧', 'PhoneLogy-Linux.AppImage', 'Linux, любой дистрибутив', 'Linux, any distro'),
              ('🐧', 'PhoneLogy-Linux.deb', 'Ubuntu / Debian', 'Ubuntu / Debian')]
o = []
o.append(f'<p align="center"><img src="{RAW}.github/media/banner.jpg" alt="PhoneLogy" width="100%"></p>\n')
h = f'PhoneLogy v{ver}'
o.append(f'<h1 align="center">{h}</h1>')
if title_ru or title_en:
    o.append(f'<h3 align="center">🇷🇺 {title_ru or title_en} &nbsp;·&nbsp; 🇬🇧 {title_en or title_ru}</h3>')
o.append(f'<p align="center"><a href="{SITE}play/"><img src="https://img.shields.io/badge/▶_Играть_в_браузере-Play_in_browser-2f7d6d?style=for-the-badge" alt="Play"></a> '
         f'<a href="{DL}{tag}/{files[0][1]}"><img src="https://img.shields.io/badge/⬇_Скачать-Download-e07a3c?style=for-the-badge" alt="Download"></a> '
         f'<a href="{SITE}"><img src="https://img.shields.io/badge/🌐_Сайт-Website-8a5a3b?style=for-the-badge" alt="Website"></a></p>\n')
o.append(f'<p align="center"><img src="{img}" alt="v{ver}" width="88%"></p>\n')
o.append('## 🇷🇺 Что нового\n')
o += [f'- {l}' for l in ru] or ['- Исправления и улучшения']
o.append('')
if en:
    o.append("## 🇬🇧 What's new\n")
    o += [f'- {l}' for l in en if l]
    o.append('')
o.append('## ⬇ Скачать · Download\n')
o.append('| | Файл · File | Что это | What it is |\n|:-:|---|---|---|')
o += [f'| {i} | [**{f}**]({DL}{tag}/{f}) | {r} | {e} |' for i, f, r, e in files]
o.append(f'| ▶ | [**Играть онлайн · Play online**]({SITE}play/) | Сразу в браузере, всегда новая версия | Right in the browser, always the latest |')
o.append('')
if minor >= (5, 1):
    o.append('<details><summary><b>🪟 Как установить · How to install</b></summary>\n')
    o.append('**RU.** Скачай `PhoneLogy-Setup.exe` и запусти. Если Windows покажет «Windows защитила ваш компьютер» (exe без платной подписи), нажми **«Подробнее» → «Выполнить в любом случае»**. Игра откроется на весь экран (F11 — окно), работает без интернета, сохранения остаются при обновлении.\n')
    o.append('**EN.** Download `PhoneLogy-Setup.exe` and run it. If Windows shows “Windows protected your PC” (the exe is not code-signed), click **More info → Run anyway**. The game starts full screen (F11 for windowed), works offline and keeps your saves across updates.\n')
    o.append('</details>\n')
o.append('<details><summary><b>🎮 Управление · Controls</b></summary>\n')
o.append('| Клавиша · Key | Действие | Action |\n|:-:|---|---|\n| `1`–`0` | Инструменты: рука, отвёртка, фен, присоска, медиатор, кисть, изопропил, мультиметр, лупа, клей | Tools: hand, screwdriver, heat gun, suction cup, pick, brush, isopropyl, multimeter, magnifier, glue |\n| `F` | Перевернуть устройство | Flip the device |\n| `T` | Включить и проверить | Power on and test |\n| `Колесо · Wheel`, `Z` | Зум, сброс вида | Zoom, reset view |\n| `Tab` | Меню | Menu |\n| `J` | Журнал | Journal |\n| `Ctrl+Z` · `Ctrl+S` | Отменить · Сохранить | Undo · Save |\n| `F2` · `F11` | Фото стола · Полный экран | Photo mode · Full screen |\n')
o.append('</details>\n')
o.append(f'📜 **Все изменения · Full changelog:** [patch notes]({SITE}patch-notes.html) · [README](https://github.com/{REPO}#readme) · [вики · wiki]({SITE}wiki.html)\n')
o.append('<sub>Все устройства и люди в игре вымышлены, логотипов нет. Музыка — своя, CC0. · All devices and people are fictional, no logos. Original CC0 music.</sub>')
print('\n'.join(o))
