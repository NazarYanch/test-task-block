# Next.js + Tailwind Template — Design Spec

**Date:** 2026-06-02  
**Status:** Approved

---

## Overview

Налаштувати стандартний Next.js шаблон з App Router, TypeScript, Tailwind CSS, ESLint та Prettier у порожній директорії `Test_task`.

---

## Stack

| Інструмент                  | Версія               | Призначення                    |
| --------------------------- | -------------------- | ------------------------------ |
| Next.js                     | 15 (latest)          | React framework з App Router   |
| TypeScript                  | 5.x                  | Типізація                      |
| Tailwind CSS                | v4                   | Utility-first CSS              |
| ESLint                      | вбудований в Next.js | Лінтинг коду                   |
| Prettier                    | latest               | Форматування коду              |
| prettier-plugin-tailwindcss | latest               | Автосортування Tailwind класів |

---

## Project Structure

```
Test_task/
├── app/
│   ├── layout.tsx        # Root layout з metadata
│   ├── page.tsx          # Головна сторінка
│   └── globals.css       # Tailwind directives (@import "tailwindcss")
├── public/               # Статичні файли
├── docs/                 # Документація
├── .eslintrc.json        # ESLint конфіг
├── .prettierrc           # Prettier конфіг
├── .prettierignore       # Виключення для Prettier
├── tailwind.config.ts    # Tailwind конфіг
├── tsconfig.json         # TypeScript конфіг
├── next.config.ts        # Next.js конфіг
└── package.json
```

---

## Implementation Steps

1. **Scaffold проекту** — запустити `create-next-app` з прапорами:
   - `--typescript` — TypeScript підтримка
   - `--tailwind` — Tailwind CSS
   - `--eslint` — ESLint
   - `--app` — App Router
   - `--no-src-dir` — без папки `src/`
   - `--no-import-alias` — без кастомних alias (простіший tsconfig)

2. **Встановити Prettier** — додати `prettier` та `prettier-plugin-tailwindcss`

3. **Налаштувати `.prettierrc`** — підключити плагін для сортування Tailwind класів

4. **Налаштувати `.prettierignore`** — виключити `node_modules`, `.next`, `public`

5. **Перевірка** — запустити `npm run dev` і переконатись що проект стартує без помилок

---

## Prettier Config

```json
{
  "semi": false,
  "singleQuote": true,
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

---

## Success Criteria

- `npm run dev` запускається без помилок
- `npm run lint` не повертає помилок
- Tailwind класи застосовуються на головній сторінці
- Prettier форматує файли і сортує Tailwind класи
