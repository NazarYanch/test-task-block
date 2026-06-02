# Onboarding Flow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Реалізувати 3-кроковий онбордінг (вибір бажання → ціль по вазі → анімований прогрес) зі збереженням стану в localStorage.

**Architecture:** Єдина сторінка `/onboarding` з `OnboardingProvider` (React Context + localStorage) і клієнтськими компонентами для кожного кроку. Навігація між кроками — через `goTo(step)` з контексту, без зміни URL.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4

---

## File Map

| File | Дія | Відповідальність |
|------|-----|-----------------|
| `components/onboarding/OnboardingProvider.tsx` | Create | Context, стан, localStorage sync |
| `components/onboarding/ProgressBar.tsx` | Create | Лінійний прогрес-бар вгорі |
| `components/onboarding/ContinueButton.tsx` | Create | Кнопка Continue (active/disabled) |
| `components/onboarding/WishCard.tsx` | Create | Картка варіанту (emoji + label) |
| `components/onboarding/Step1.tsx` | Create | Екран вибору бажання |
| `components/onboarding/Step2.tsx` | Create | Екран введення ваги |
| `components/onboarding/Step3.tsx` | Create | Анімований прогрес + Reset |
| `components/onboarding/OnboardingScreen.tsx` | Create | Хедер + рендер поточного кроку |
| `app/onboarding/page.tsx` | Create | Entry point сторінки |
| `app/globals.css` | Modify | Додати fade-in анімацію |

---

## Task 1: OnboardingProvider — Context + localStorage

**Files:**
- Create: `components/onboarding/OnboardingProvider.tsx`

- [ ] **Step 1: Створити файл з контекстом**

```tsx
'use client'

import { createContext, useContext, useEffect, useState } from 'react'

type Unit = 'lbs' | 'kg'

type OnboardingState = {
  step: 1 | 2 | 3
  selectedWish: string | null
  weight: string
  unit: Unit
}

type OnboardingContextValue = OnboardingState & {
  setSelectedWish: (wish: string) => void
  setWeight: (weight: string) => void
  setUnit: (unit: Unit) => void
  goTo: (step: 1 | 2 | 3) => void
  reset: () => void
}

const STORAGE_KEY = 'onboarding'

const defaultState: OnboardingState = {
  step: 1,
  selectedWish: null,
  weight: '',
  unit: 'lbs',
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null)

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<OnboardingState>(defaultState)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) setState(JSON.parse(stored))
    } catch {}
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const setSelectedWish = (wish: string) =>
    setState(s => ({ ...s, selectedWish: wish }))

  const setWeight = (weight: string) =>
    setState(s => ({ ...s, weight }))

  const setUnit = (unit: Unit) =>
    setState(s => ({ ...s, unit }))

  const goTo = (step: 1 | 2 | 3) =>
    setState(s => ({ ...s, step }))

  const reset = () => {
    localStorage.removeItem(STORAGE_KEY)
    setState(defaultState)
  }

  return (
    <OnboardingContext.Provider
      value={{ ...state, setSelectedWish, setWeight, setUnit, goTo, reset }}
    >
      {children}
    </OnboardingContext.Provider>
  )
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext)
  if (!ctx) throw new Error('useOnboarding must be used within OnboardingProvider')
  return ctx
}
```

- [ ] **Step 2: Commit**

```bash
git add components/onboarding/OnboardingProvider.tsx
git commit -m "feat: add OnboardingProvider with localStorage sync"
```

---

## Task 2: ProgressBar

**Files:**
- Create: `components/onboarding/ProgressBar.tsx`

- [ ] **Step 1: Створити компонент**

```tsx
'use client'

const STEP_PROGRESS: Record<number, number> = { 1: 20, 2: 50, 3: 100 }

export function ProgressBar({ step }: { step: 1 | 2 | 3 }) {
  const progress = STEP_PROGRESS[step]
  return (
    <div className="h-1.5 w-full rounded-full bg-gray-200">
      <div
        className="h-full rounded-full bg-emerald-500 transition-all duration-500"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/onboarding/ProgressBar.tsx
git commit -m "feat: add ProgressBar component"
```

---

## Task 3: ContinueButton

**Files:**
- Create: `components/onboarding/ContinueButton.tsx`

- [ ] **Step 1: Створити компонент**

```tsx
'use client'

type Props = {
  onClick: () => void
  disabled: boolean
  label?: string
}

export function ContinueButton({ onClick, disabled, label = 'Continue' }: Props) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full max-w-xs rounded-full px-8 py-3 font-medium text-white transition-colors ${
        disabled
          ? 'cursor-not-allowed bg-emerald-200'
          : 'cursor-pointer bg-emerald-500 hover:bg-emerald-600'
      }`}
    >
      {label}
    </button>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/onboarding/ContinueButton.tsx
git commit -m "feat: add ContinueButton component"
```

---

## Task 4: WishCard

**Files:**
- Create: `components/onboarding/WishCard.tsx`

- [ ] **Step 1: Створити компонент**

```tsx
'use client'

type Props = {
  emoji: string
  label: string
  selected: boolean
  onClick: () => void
}

export function WishCard({ emoji, label, selected, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-4 rounded-2xl border-2 bg-white px-5 py-4 text-left shadow-sm transition-colors ${
        selected
          ? 'border-emerald-500 bg-emerald-50'
          : 'border-transparent hover:border-gray-200'
      }`}
    >
      <span className="text-2xl">{emoji}</span>
      <span className="text-base font-medium text-gray-800">{label}</span>
    </button>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/onboarding/WishCard.tsx
git commit -m "feat: add WishCard component"
```

---

## Task 5: Step1 — Вибір бажання

**Files:**
- Create: `components/onboarding/Step1.tsx`

- [ ] **Step 1: Створити компонент**

```tsx
'use client'

import { ContinueButton } from './ContinueButton'
import { useOnboarding } from './OnboardingProvider'
import { WishCard } from './WishCard'

const WISHES = [
  { id: 'lose-weight', emoji: '😊', label: 'Lose weight' },
  { id: 'get-fit', emoji: '🥰', label: 'Get fit' },
  { id: 'balance-diet', emoji: '⚖️', label: 'Balance my diet' },
  { id: 'feel-healthier', emoji: '💚', label: 'Feel healthier' },
  { id: 'boost-energy', emoji: '🙂', label: 'Boost energy' },
]

export function Step1() {
  const { selectedWish, setSelectedWish, goTo } = useOnboarding()

  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center gap-8 px-4 py-12">
      <h1 className="text-center text-2xl font-bold text-gray-900">
        What is your main wish?
      </h1>
      <div className="flex w-full flex-col gap-3">
        {WISHES.map(wish => (
          <WishCard
            key={wish.id}
            emoji={wish.emoji}
            label={wish.label}
            selected={selectedWish === wish.id}
            onClick={() => setSelectedWish(wish.id)}
          />
        ))}
      </div>
      <ContinueButton disabled={selectedWish === null} onClick={() => goTo(2)} />
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/onboarding/Step1.tsx
git commit -m "feat: add Step1 wish selection screen"
```

---

## Task 6: Step2 — Введення ваги

**Files:**
- Create: `components/onboarding/Step2.tsx`

- [ ] **Step 1: Створити компонент**

```tsx
'use client'

import { ContinueButton } from './ContinueButton'
import { useOnboarding } from './OnboardingProvider'

const RANGES = {
  lbs: { min: 22, max: 485 },
  kg: { min: 10, max: 220 },
}

function isValid(weight: string, unit: 'lbs' | 'kg'): boolean {
  const num = parseFloat(weight)
  if (isNaN(num) || weight.trim() === '') return false
  const { min, max } = RANGES[unit]
  return num >= min && num <= max
}

export function Step2() {
  const { weight, unit, setWeight, setUnit, goTo } = useOnboarding()
  const valid = isValid(weight, unit)
  const showError = weight.trim() !== '' && !valid
  const { min, max } = RANGES[unit]

  const handleUnitChange = (newUnit: 'lbs' | 'kg') => {
    if (newUnit === unit) return
    if (weight.trim() !== '') {
      const num = parseFloat(weight)
      if (!isNaN(num)) {
        const converted =
          newUnit === 'kg'
            ? Math.round(num / 2.205)
            : Math.round(num * 2.205)
        setWeight(String(converted))
      }
    }
    setUnit(newUnit)
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center gap-8 px-4 py-12">
      <h1 className="text-center text-2xl font-bold text-gray-900">
        What is your{' '}
        <span className="text-emerald-500">goal</span> weight?
      </h1>

      {/* Unit toggle */}
      <div className="flex rounded-full bg-gray-100 p-1">
        {(['lbs', 'kg'] as const).map(u => (
          <button
            key={u}
            onClick={() => handleUnitChange(u)}
            className={`rounded-full px-6 py-1.5 text-sm font-medium transition-colors ${
              unit === u ? 'bg-emerald-500 text-white' : 'text-gray-600'
            }`}
          >
            {u}
          </button>
        ))}
      </div>

      {/* Weight input */}
      <div className="flex flex-col items-center gap-2 w-full">
        <div className="flex items-baseline gap-2">
          <input
            type="number"
            value={weight}
            onChange={e => setWeight(e.target.value)}
            placeholder="Weight"
            className="w-36 bg-transparent text-right text-3xl text-gray-400 placeholder-gray-300 outline-none"
          />
          <span className="text-3xl font-semibold text-gray-800">{unit}</span>
        </div>
        <p className={`text-center text-sm ${showError ? 'text-red-500' : 'text-gray-400'}`}>
          Please enter a value between{' '}
          <span className="font-semibold">{min} {unit}</span> and{' '}
          <span className="font-semibold">{max} {unit}</span>
        </p>
      </div>

      <ContinueButton disabled={!valid} onClick={() => goTo(3)} />
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/onboarding/Step2.tsx
git commit -m "feat: add Step2 weight input with unit toggle and validation"
```

---

## Task 7: Step3 — Анімований прогрес

**Files:**
- Create: `components/onboarding/Step3.tsx`

SVG параметри:
- `width/height`: 120px, `cx/cy`: 60, `r`: 45
- `CIRCUMFERENCE = 2 × π × 45 ≈ 282.74`
- `stroke-dashoffset = CIRCUMFERENCE × (1 - progress / 100)`
- Анімація: `setInterval` кожні 30ms, приріст 1%, загалом ~3 секунди

- [ ] **Step 1: Створити компонент**

```tsx
'use client'

import { useEffect, useState } from 'react'

import { ContinueButton } from './ContinueButton'
import { useOnboarding } from './OnboardingProvider'

const RADIUS = 45
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export function Step3() {
  const { reset } = useOnboarding()
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (progress >= 100) {
      setDone(true)
      return
    }
    const timer = setTimeout(() => setProgress(p => p + 1), 30)
    return () => clearTimeout(timer)
  }, [progress])

  const offset = CIRCUMFERENCE * (1 - progress / 100)

  return (
    <div className="flex min-h-screen flex-col items-center justify-between px-4 py-12">
      <div className="flex flex-col items-center gap-6 mt-12">
        {/* Circular progress */}
        <div className="relative h-[120px] w-[120px]">
          <svg
            width="120"
            height="120"
            viewBox="0 0 120 120"
            className="-rotate-90"
          >
            <circle
              cx="60"
              cy="60"
              r={RADIUS}
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="8"
            />
            <circle
              cx="60"
              cy="60"
              r={RADIUS}
              fill="none"
              stroke="#10b981"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={offset}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-bold text-gray-800">{progress}%</span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 text-center">
          <p className="text-lg font-bold text-gray-900">
            Creating something good for you...
          </p>
          <p className="text-sm text-gray-500">
            This will only take a moment — your item is almost ready.
          </p>
        </div>

        {done && (
          <ContinueButton
            disabled={false}
            onClick={reset}
            label="Reset and start over"
          />
        )}
      </div>

      {/* Testimonial */}
      <div className="w-full max-w-sm rounded-2xl bg-emerald-50 p-4">
        <div className="mb-1 flex items-center justify-between">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="text-yellow-400">★</span>
            ))}
          </div>
          <span className="text-sm font-medium text-gray-700">John</span>
        </div>
        <p className="text-sm italic text-gray-600">
          "I love this website! It makes practicing so easy and relaxing."
        </p>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/onboarding/Step3.tsx
git commit -m "feat: add Step3 animated circular progress with reset"
```

---

## Task 8: OnboardingScreen — Хедер + рендер кроків

**Files:**
- Create: `components/onboarding/OnboardingScreen.tsx`

- [ ] **Step 1: Створити компонент**

```tsx
'use client'

import { useOnboarding } from './OnboardingProvider'
import { ProgressBar } from './ProgressBar'
import { Step1 } from './Step1'
import { Step2 } from './Step2'
import { Step3 } from './Step3'

export function OnboardingScreen() {
  const { step, goTo } = useOnboarding()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      {step !== 3 && (
        <header className="flex items-center gap-4 bg-white px-6 py-4 shadow-sm">
          {step === 2 ? (
            <button
              onClick={() => goTo(1)}
              className="text-xl text-gray-500 hover:text-gray-800"
              aria-label="Go back"
            >
              ←
            </button>
          ) : (
            <div className="w-6" />
          )}
          <div className="flex-1">
            <ProgressBar step={step} />
          </div>
        </header>
      )}

      {/* Step content with fade transition */}
      <div key={step} className="animate-fade-in">
        {step === 1 && <Step1 />}
        {step === 2 && <Step2 />}
        {step === 3 && <Step3 />}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/onboarding/OnboardingScreen.tsx
git commit -m "feat: add OnboardingScreen with header and step routing"
```

---

## Task 9: Сторінка + CSS анімація

**Files:**
- Create: `app/onboarding/page.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Додати fade-in анімацію в globals.css**

Додати в кінець файлу `app/globals.css`:

```css
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.3s ease-out;
}
```

- [ ] **Step 2: Створити сторінку**

```tsx
import { OnboardingProvider } from '../../components/onboarding/OnboardingProvider'
import { OnboardingScreen } from '../../components/onboarding/OnboardingScreen'

export default function OnboardingPage() {
  return (
    <OnboardingProvider>
      <OnboardingScreen />
    </OnboardingProvider>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add app/onboarding/page.tsx app/globals.css
git commit -m "feat: add onboarding page and fade-in animation"
```

---

## Task 10: Ручне тестування

- [ ] **Step 1: Запустити dev server**

```bash
npm run dev
```

Відкрити `http://localhost:3000/onboarding`

- [ ] **Step 2: Перевірити Step 1**
  - [ ] 5 карток відображаються
  - [ ] Клік на картку підсвічує її зеленою рамкою
  - [ ] Continue задизейблена без вибору
  - [ ] Continue активна після вибору → перехід на Step 2

- [ ] **Step 3: Перевірити Step 2**
  - [ ] Поле ваги відображається
  - [ ] Toggle lbs/kg перемикає одиниці та перераховує значення
  - [ ] Значення поза діапазоном → підказка червона
  - [ ] Continue задизейблена при невалідному значенні
  - [ ] Continue активна при валідному → перехід на Step 3
  - [ ] Кнопка `←` повертає на Step 1

- [ ] **Step 4: Перевірити Step 3**
  - [ ] Кругова анімація від 0% до 100%
  - [ ] Testimonial картка внизу
  - [ ] Після завершення з'являється "Reset and start over"
  - [ ] Клік Reset → повертає на Step 1, дані очищені

- [ ] **Step 5: Перевірити localStorage**
  - [ ] Заповнити Step 1 і Step 2
  - [ ] Перезавантажити сторінку
  - [ ] Переконатись що крок і дані відновились

- [ ] **Step 6: Перевірити lint**

```bash
npm run lint
```

Очікувано: 0 помилок

- [ ] **Step 7: Фінальний commit**

```bash
git add -A
git commit -m "feat: complete 3-step onboarding flow"
```
