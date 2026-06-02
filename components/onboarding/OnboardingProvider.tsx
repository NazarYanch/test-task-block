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
