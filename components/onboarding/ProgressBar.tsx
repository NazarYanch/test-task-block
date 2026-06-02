'use client'

const STEP_PROGRESS: Record<number, number> = { 1: 20, 2: 50, 3: 100 }

export const ProgressBar = ({ step }: { step: 1 | 2 | 3 }) => {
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
