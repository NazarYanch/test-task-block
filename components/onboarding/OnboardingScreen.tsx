'use client'

import { Step, useOnboarding } from './OnboardingProvider'
import { OnboardingHeader } from './OnboardingHeader'
import { Step1 } from './Step1'
import { Step2 } from './Step2'
import { Step3 } from './Step3'

export const OnboardingScreen = () => {
  const { step } = useOnboarding()

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <OnboardingHeader />
      <div key={step} className="flex flex-1 flex-col animate-fade-in">
        {step === Step.WISH && <Step1 />}
        {step === Step.WEIGHT && <Step2 />}
        {step === Step.LOADING && <Step3 />}
      </div>
    </div>
  )
}
