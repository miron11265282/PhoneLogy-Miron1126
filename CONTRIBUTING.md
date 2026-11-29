# 🤝 Как помочь PhoneLogy · Contributing

Спасибо, что заглянул! ☕ Thanks for stopping by!

## 🇷🇺 По-русски

- 🐞 **Нашёл баг?** Открой [задачу «Баг»](https://github.com/miron11265282/PhoneLogy-Miron1126/issues/new?template=bug_report.yml): что случилось, как повторить, скриншот (F2 в игре).
- 💡 **Есть идея?** Устройство, поломка, клиент, музыка: [задача «Идея»](https://github.com/miron11265282/PhoneLogy-Miron1126/issues/new?template=feature_request.yml).
- 🧩 **Хочешь сделать мод?** В игре: Меню → Удобство → Моды. Мод — это .json с устройствами и клиентами, без кода.
- 💬 **Просто поболтать:** [Telegram](https://t.me/miron1126).
- ⭐ **Поставь звезду** репозиторию, это очень мотивирует.

### Код

1. `python3 build.py` склеивает `src/*.js` в `out/index.html`.
2. `cd out && python3 -m http.server 8765` и открой http://localhost:8765.
3. Тесты: `node tests/tNN.js` (Playwright).
4. Все тексты в двух языках: `tr('Русский', 'English')`.
5. Глобальные имена общие для всех модулей: перед новым `const` проверь `grep`, чтобы не было дубля.
6. Никаких настоящих логотипов и реальных людей: всё в игре вымышлено.

## 🇬🇧 In English

- 🐞 Found a bug? Open a **Bug** issue with steps and a screenshot (F2 in game).
- 💡 Have an idea? Open an **Idea** issue.
- 🧩 Mods: Menu → Comfort → Mods (JSON data only, no code).
- 💬 Chat: [Telegram](https://t.me/miron1126). ⭐ Stars are very welcome!

Build with `python3 build.py`, serve `out/` on port 8765, run Playwright tests in `tests/`. Keep every string bilingual with `tr(ru, en)`. Everything in the game is fictional: no real logos or real people.
