# Next.js + Tailwind Template Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Налаштувати чистий Next.js 15 шаблон з App Router, TypeScript, Tailwind CSS v4, ESLint та Prettier у директорії `Test_task`.

**Architecture:** Використовуємо офіційний `create-next-app` CLI для scaffolding, потім вручну додаємо Prettier з плагіном для Tailwind. Проект живе безпосередньо в `C:/Users/Home/Desktop/work/Test_task/`.

**Tech Stack:** Next.js 15, TypeScript 5, Tailwind CSS v4, ESLint (next/core-web-vitals), Prettier + prettier-plugin-tailwindcss

---

### Task 1: Scaffold Next.js проекту

**Files:**

- Create: `package.json`
- Create: `app/layout.tsx`
- Create: `app/page.tsx`
- Create: `app/globals.css`
- Create: `tailwind.config.ts`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `.eslintrc.json`

- [ ] **Step 1: Запустити create-next-app**

```bash
cd "C:/Users/Home/Desktop/work/Test_task" && npx create-next-app@latest . --typescript --tailwind --eslint --app --no-src-dir --no-import-alias --yes
```

Expected output: `Success! Created ... at C:\Users\Home\Desktop\work\Test_task`

- [ ] **Step 2: Перевірити структуру файлів**

```bash
ls -la "C:/Users/Home/Desktop/work/Test_task"
```

Expected: наявність `app/`, `public/`, `package.json`, `tailwind.config.ts`, `tsconfig.json`, `next.config.ts`, `.eslintrc.json`

---

### Task 2: Встановити та налаштувати Prettier

**Files:**

- Create: `.prettierrc`
- Create: `.prettierignore`
- Modify: `package.json` (нові dev dependencies)

- [ ] **Step 1: Встановити Prettier і плагін**

```bash
cd "C:/Users/Home/Desktop/work/Test_task" && npm install --save-dev prettier prettier-plugin-tailwindcss
```

Expected: `added 2 packages`

- [ ] **Step 2: Створити .prettierrc**

```json
{
  "semi": false,
  "singleQuote": true,
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

Зберегти у: `.prettierrc`

- [ ] **Step 3: Створити .prettierignore**

```
node_modules
.next
public
dist
```

Зберегти у: `.prettierignore`

- [ ] **Step 4: Додати скрипт format до package.json**

Відкрити `package.json` і додати до секції `"scripts"`:

```json
"format": "prettier --write ."
```

---

### Task 3: Верифікація

**Files:** без змін

- [ ] **Step 1: Запустити лінтер**

```bash
cd "C:/Users/Home/Desktop/work/Test_task" && npm run lint
```

Expected output: `✔ No ESLint warnings or errors`

- [ ] **Step 2: Запустити Prettier перевірку**

```bash
cd "C:/Users/Home/Desktop/work/Test_task" && npm run format
```

Expected output: файли відформатовано без помилок

- [ ] **Step 3: Запустити dev сервер**

```bash
cd "C:/Users/Home/Desktop/work/Test_task" && npm run build
```

Expected output: `✓ Compiled successfully` або `Route (app)` таблиця без помилок

---
