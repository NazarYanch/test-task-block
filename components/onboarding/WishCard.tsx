'use client'

type Props = {
  emoji: string
  label: string
  selected: boolean
  onClick: () => void
}

export function WishCard({ emoji, label, selected, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-4 rounded-2xl border-2 bg-white px-5 py-4 text-left shadow-sm transition-colors ${
        selected
          ? 'border-emerald-500 bg-emerald-50'
          : 'border-transparent hover:border-gray-200'
      }`}
    >
      <span className="text-2xl">{emoji}</span>
      <span className="text-base font-medium text-gray-800">{label}</span>
    </button>
  )
}
