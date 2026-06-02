'use client'

import { useOnboarding } from './OnboardingProvider'
import { ProgressBar } from './ProgressBar'
import { Step1 } from './Step1'
import { Step2 } from './Step2'
import { Step3 } from './Step3'

export const OnboardingScreen = () => {
  const { step, goTo } = useOnboarding()

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      {step !== 3 && (
        <header className="flex items-center gap-4 bg-white px-6 py-4 shadow-sm">
          {step === 2 ? (
            <button
              onClick={() => goTo(1)}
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
      )}

      <div key={step} className="flex flex-1 flex-col animate-fade-in">
        {step === 1 && <Step1 />}
        {step === 2 && <Step2 />}
        {step === 3 && <Step3 />}
      </div>
    </div>
  )
}
