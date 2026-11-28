# PhoneLogy — Miron1126

Уютная мастерская по ремонту телефонов (RU/EN). A cozy phone repair workshop game.

- 🌐 Сайт / Site: https://miron11265282.github.io/PhoneLogy-Miron1126/
- ▶ Играть / Play: https://miron11265282.github.io/PhoneLogy-Miron1126/play/
- ⬇ Скачать для Windows / Download: [PhoneLogy-Setup.exe](https://github.com/miron11265282/PhoneLogy-Miron1126/releases/latest/download/PhoneLogy-Setup.exe) · [Portable.exe](https://github.com/miron11265282/PhoneLogy-Miron1126/releases/latest/download/PhoneLogy-Portable.exe)
- Сборка exe: `desktop/` (Electron), workflow «Windows EXE».
- Сайт лежит в `docs/` (GitHub Pages: main → /docs).

## v5
- 175 устройств: смартфоны, кнопочные, раскладушки, складные, планшеты, часы, ноутбуки, консоли, ретро
- 245 клиентов с разными лицами и голосами; торг, болтовня, отзывы, постоянные клиенты, скрытые поломки
- Зум колёсиком (Z — сброс), закручивание винтов проведением мыши, ошибки с последствиями
- Заставка, название мастерской, погода, день и ночь, праздники, питомцы
- Журнал: задания, навыки, отзывы, коллекция, альбом, энциклопедия, статистика; аукцион, банк, помощник, песочница
- 48 достижений, общий рейтинг

## Сборка / Build
`python3 build.py` → `out/index.html` и `site/PhoneLogy.zip`. Тесты: `tests/t*.js` (Playwright) против `python3 -m http.server 8765` в `out/`.

Все модели вымышлены, без логотипов. Музыка — своя, CC0.
