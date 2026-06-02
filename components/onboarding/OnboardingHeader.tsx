'use client'

import { Step, useOnboarding } from './OnboardingProvider'
import { ProgressBar } from './ProgressBar'

export const OnboardingHeader = () => {
  const { step, goTo } = useOnboarding()

  if (step === Step.LOADING) return null

  return (
    <header className="flex items-center gap-4 bg-white px-6 py-4 shadow-sm">
      {step === Step.WEIGHT ? (
        <button
          onClick={() => goTo(Step.WISH)}
          className="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800"
          aria-label="Go back"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      ) : (
        <div className="w-8" />
      )}
      <div className="flex-1">
        <ProgressBar step={step} />
      </div>
    </header>
  )
}
