'use client'

import { ContinueButton } from './ContinueButton'
import { Step, useOnboarding } from './OnboardingProvider'

const LBS_PER_KG = 2.205

const RANGES = {
  lbs: { min: 22, max: 485 },
  kg: { min: 10, max: 200 },
}

const isValid = (weight: string, unit: 'lbs' | 'kg'): boolean => {
  const num = parseFloat(weight)
  if (isNaN(num) || weight.trim() === '') return false
  const { min, max } = RANGES[unit]
  return num >= min && num <= max
}

export const Step2 = () => {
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
            ? Math.round(num / LBS_PER_KG)
            : Math.round(num * LBS_PER_KG)
        setWeight(String(converted))
      }
    }
    setUnit(newUnit)
  }

  return (
    <div className="flex flex-1 flex-col px-4 pt-12 pb-8">
      <div className="mx-auto flex w-full max-w-md flex-col items-center gap-8">
        <h1 className="text-center text-2xl font-bold text-gray-900">
          What is your{' '}
          <span className="text-emerald-500">goal</span> weight?
        </h1>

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

        <div className="flex w-full flex-col items-center gap-2">
          <div className={`flex items-baseline gap-2 border-b-2 pb-2 ${showError ? 'border-red-500' : 'border-gray-200'}`}>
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
            Please enter a value from{' '}
            <span className="font-semibold">{min} {unit}</span> to{' '}
            <span className="font-semibold">{max} {unit}</span>
          </p>
        </div>

        {valid && (
          <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm">
            <p className="mb-2 font-semibold text-gray-900">⚖️ Goal: Lose 5% of your weight</p>
            <p className="text-sm text-gray-500">
              Even small, steady changes can make a meaningful difference.
              We&apos;ll support you with a balanced plan to help you feel
              lighter, healthier, and more confident over time.
            </p>
          </div>
        )}
      </div>

      <div className="mt-auto flex justify-center pt-8">
        <ContinueButton disabled={!valid} onClick={() => goTo(Step.LOADING)} />
      </div>
    </div>
  )
}
