
# Dream Threshold

**На пороге сна** — браузерная 2D narrative platformer о ребёнке Алексе, застрявшем в цикле снов. Исследуйте сюрреалистичные локации, решайте головоломки, собирайте предметы и ищите дверь пробуждения. С каждой главой сон и реальность всё сильнее переплетаются.

## О проекте

- **Жанр:** 2D бродилка с квестами и головоломками
- **Платформа:** веб (desktop)
- **Стек:** React, Phaser 3, TypeScript, Vite, Zustand, i18next
- **Язык:** русский (основной), заготовка для EN
- **Статус:** Sprint 1 завершён (Foundation)

**Референсы:** Limbo, Inside, Fran Bow, Sally Face, Little Misfortune

## Главный герой

**Алекс** — умный, но инфантильный ребёнок с baby face. Пол намеренно не конкретизирован.

## Запуск

```bash
npm install
npm run dev
```

Откройте http://localhost:5173 — главное меню → «Новая игра» → тестовая Phaser-сцена.

```bash
npm run build   # production-сборка в dist/
npm run lint    # проверка кода
```

> **Node.js:** работает на v16+; рекомендуется v18+.

## Структура

| Папка | Назначение |
|-------|------------|
| `src/app/` | Корень React-приложения |
| `src/game/phaser/` | Phaser: сцены, config, React-bridge |
| `src/ui/` | React UI: меню, HUD |
| `src/store/` | Zustand — состояние игры |
| `src/locales/` | RU / EN переводы |
| `public/assets/` | Игровые ассеты |

Подробный план — [DEVELOPMENT_PLAN.md](./DEVELOPMENT_PLAN.md).
