'use client'

import { Step } from './OnboardingProvider'

const STEP_PROGRESS: Record<Step, number> = {
  [Step.WISH]: 20,
  [Step.WEIGHT]: 50,
  [Step.LOADING]: 100,
}

export const ProgressBar = ({ step }: { step: Step }) => {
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
