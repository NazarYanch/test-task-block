'use client'

import { ContinueButton } from './ContinueButton'
import { Step, useOnboarding } from './OnboardingProvider'
import { WishCard } from './WishCard'

const WISHES = [
  { id: 'lose-weight', emoji: '😊', label: 'Lose weight' },
  { id: 'get-fit', emoji: '🥰', label: 'Get fit' },
  { id: 'balance-diet', emoji: '⚖️', label: 'Balance my diet' },
  { id: 'feel-healthier', emoji: '💚', label: 'Feel healthier' },
  { id: 'boost-energy', emoji: '🙂', label: 'Boost energy' },
]

export const Step1 = () => {
  const { selectedWish, setSelectedWish, goTo } = useOnboarding()

  return (
    <div className="flex flex-1 flex-col px-4 pt-12 pb-8">
      <div className="mx-auto flex w-full max-w-md flex-col items-center gap-8">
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
      </div>
      <div className="mt-auto flex justify-center pt-8">
        <ContinueButton disabled={selectedWish === null} onClick={() => goTo(Step.WEIGHT)} />
      </div>
    </div>
  )
}
