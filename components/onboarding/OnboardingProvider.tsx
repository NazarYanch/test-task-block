'use client'

import { createContext, useContext, useEffect, useState } from 'react'

export enum Step {
  WISH = 1,
  WEIGHT = 2,
  LOADING = 3,
}

type Unit = 'lbs' | 'kg'

type OnboardingState = {
  step: Step
  selectedWish: string | null
  weight: string
  unit: Unit
}

type OnboardingContextValue = OnboardingState & {
  setSelectedWish: (wish: string) => void
  setWeight: (weight: string) => void
  setUnit: (unit: Unit) => void
  goTo: (step: Step) => void
  reset: () => void
}

const STORAGE_KEY = 'onboarding'

const defaultState: OnboardingState = {
  step: Step.WISH,
  selectedWish: null,
  weight: '',
  unit: 'lbs',
}

const isValidState = (obj: unknown): obj is OnboardingState => {
  if (!obj || typeof obj !== 'object') return false
  const s = obj as Record<string, unknown>
  return (
    (s.step === Step.WISH || s.step === Step.WEIGHT || s.step === Step.LOADING) &&
    (s.selectedWish === null || typeof s.selectedWish === 'string') &&
    typeof s.weight === 'string' &&
    (s.unit === 'lbs' || s.unit === 'kg')
  )
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null)

export const OnboardingProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, setState] = useState<OnboardingState>(defaultState)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (isValidState(parsed)) setState(parsed)
      }
    } catch (e) {
      console.warn('Failed to restore onboarding state from localStorage:', e)
    }
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state, isMounted])

  const setSelectedWish = (wish: string) =>
    setState(s => ({ ...s, selectedWish: wish }))

  const setWeight = (weight: string) =>
    setState(s => ({ ...s, weight }))

  const setUnit = (unit: Unit) =>
    setState(s => ({ ...s, unit }))

  const goTo = (step: Step) =>
    setState(s => ({ ...s, step }))

  const reset = () => {
    localStorage.removeItem(STORAGE_KEY)
    setState(defaultState)
  }

  if (!isMounted) return null

  return (
    <OnboardingContext.Provider
      value={{ ...state, setSelectedWish, setWeight, setUnit, goTo, reset }}
    >
      {children}
    </OnboardingContext.Provider>
  )
}

export const useOnboarding = () => {
  const ctx = useContext(OnboardingContext)
  if (!ctx) throw new Error('useOnboarding must be used within OnboardingProvider')
  return ctx
}
