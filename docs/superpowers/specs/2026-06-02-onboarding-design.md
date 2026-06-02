# Onboarding Flow — Design Spec

**Date:** 2026-06-02  
**Status:** Approved

---

## Overview

Реалізувати 3-кроковий онбордінг у Next.js + Tailwind CSS v4 додатку. Користувач обирає бажання, вводить цільову вагу, бачить анімований прогрес завантаження. Стан зберігається в localStorage і відновлюється після перезавантаження.

---

## Stack

- Next.js 16 (App Router)
- React 19 (functional components + hooks)
- Tailwind CSS v4
- TypeScript

---

## File Structure

```
app/
├── onboarding/
│   └── page.tsx              # Головна сторінка — рендерить поточний крок
├── globals.css
└── layout.tsx

components/
└── onboarding/
    ├── OnboardingProvider.tsx # Context + localStorage sync
    ├── ProgressBar.tsx        # Верхній лінійний прогрес-бар
    ├── ContinueButton.tsx     # Кнопка Continue (active/disabled)
    ├── Step1.tsx              # Вибір бажання
    ├── Step2.tsx              # Введення ваги
    ├── Step3.tsx              # Анімований прогрес + Reset
    └── WishCard.tsx           # Картка варіанту (emoji + label)
```

---

## State

### OnboardingState type

```typescript
type OnboardingState = {
  step: 1 | 2 | 3
  selectedWish: string | null
  weight: string
  unit: 'lbs' | 'kg'
}

type OnboardingContextValue = OnboardingState & {
  setSelectedWish: (wish: string) => void
  setWeight: (weight: string) => void
  setUnit: (unit: 'lbs' | 'kg') => void
  goTo: (step: 1 | 2 | 3) => void
  reset: () => void
}
```

### localStorage key: `onboarding`

```json
{
  "step": 1,
  "selectedWish": null,
  "weight": "",
  "unit": "lbs"
}
```

При mount `OnboardingProvider` зчитує з localStorage → ініціалізує стан. При кожній зміні стану — записує в localStorage.

---

## Navigation Flow

```
Step 1 → (вибрано варіант) → Continue → Step 2
Step 2 → (валідна вага) → Continue → Step 3
Step 3 → (анімація завершена) → Reset → Step 1
Step 2 → ← (назад) → Step 1
```

- Кнопка `←` присутня тільки на кроці 2 (прихована на кроці 1)
- На кроці 3 кнопка "назад" відсутня

---

## Screen 1 — What is your main wish?

### Wish options

| Emoji | Label |
|-------|-------|
| 😊 | Lose weight |
| 🥰 | Get fit |
| ⚖️ | Balance my diet |
| 💚 | Feel healthier |
| 🙂 | Boost energy |

### Behavior

- Single select: клік на картку встановлює `selectedWish`
- Активна картка: зелена рамка + зелений фон (підсвічування)
- Continue: активна тільки якщо `selectedWish !== null`
- Continue disabled: сірий колір, не клікабельна
- Кнопка `←` прихована (Step 1 — перший крок, нікуди повертатись)

### WishCard

- Білий фон, заокруглені кути, тінь
- Emoji зліва, текст справа
- Hover ефект
- Active state: зелена рамка `border-green-500`

---

## Screen 2 — What is your goal weight?

### Validation ranges

| Unit | Min | Max |
|------|-----|-----|
| lbs  | 22  | 485 |
| kg   | 10  | 220 |

### Unit conversion

При перемиканні lbs↔kg, якщо поле не пусте — перераховує значення:
- lbs → kg: `Math.round(value / 2.205)`
- kg → lbs: `Math.round(value * 2.205)`

### Behavior

- Toggle lbs/kg: активна вкладка — зелений pill
- Input: числовий, placeholder "Weight"
- Валідація в реальному часі (при зміні значення)
- Помилка під полем: "Please enter a value between X and Y"
- Continue активна тільки при `weight` у допустимому діапазоні
- Кнопка `←` повертає на Step 1

### Title

"What is your **goal** weight?" — слово "goal" виділено зеленим кольором

---

## Screen 3 — Creating something good for you...

### Layout

- Кругова SVG-анімація прогресу (0→100%)
- Відсоток по центру кола
- Заголовок: "Creating something good for you..."
- Підзаголовок: "This will only take a moment — your item is almost ready."
- Testimonial картка внизу: 5 зірок, ім'я "John", цитата
- Кнопки "назад" немає

### Progress animation

- Тривалість: 3 секунди
- `useEffect` + `setInterval` (крок ~30ms, приріст ~1%)
- SVG `stroke-dashoffset` анімує дугу
- Колір: зелений (`#10b981` або Tailwind `emerald-500`)

### After completion

- Після досягнення 100% з'являється кнопка **"Reset and start over"**
- Клік: викликає `reset()` → очищає localStorage → переходить на Step 1

### Testimonial card

- Фіксована внизу сторінки
- 5 жовтих зірок ⭐
- Ім'я: "John"
- Текст: "I love this website! It makes practicing so easy and relaxing."
- Зелений фон картки

---

## Progress Bar (top)

Лінійний прогрес-бар у верхньому хедері:

| Step | Fill % |
|------|--------|
| 1    | 20%    |
| 2    | 50%    |
| 3    | 100%   |

- Зелений колір заповнення
- Сірий фон треку
- Smooth transition між кроками

---

## General Requirements

- Всі компоненти — functional з hooks
- Без зовнішніх UI-бібліотек (тільки Tailwind + SVG)
- Базова верстка (не pixel-perfect), відповідає дизайну з Figma
- Сірий фон сторінки, білий хедер з прогрес-баром
- Responsive (мобільний + десктоп)

---

## Success Criteria

- [ ] Step 1: вибір одного варіанту, підсвічування, Continue активна після вибору
- [ ] Step 2: валідація ваги, перерахунок при зміні одиниці, Continue активна при валідному значенні
- [ ] Step 3: анімація 0→100%, після завершення — кнопка Reset
- [ ] Reset повертає на Step 1 і очищає localStorage
- [ ] Після reload: відновлюється крок і дані з localStorage
- [ ] Кнопка `←` на Step 2 повертає на Step 1