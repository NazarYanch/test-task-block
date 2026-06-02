'use client'

import { useEffect, useState } from 'react'

import { ContinueButton } from './ContinueButton'
import { useOnboarding } from './OnboardingProvider'

const RADIUS = 45
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export const Step3 = () => {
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
      <div className="mt-12 flex flex-col items-center gap-6">
        <div className="relative h-30 w-30">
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
          &quot;I love this website! It makes practicing so easy and relaxing.&quot;
        </p>
      </div>
    </div>
  )
}
