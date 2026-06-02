'use client'

type Props = {
  onClick: () => void
  disabled: boolean
  label?: string
}

export function ContinueButton({ onClick, disabled, label = 'Continue' }: Props) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full max-w-xs rounded-full px-8 py-3 font-medium text-white transition-colors ${
        disabled
          ? 'cursor-not-allowed bg-emerald-200'
          : 'cursor-pointer bg-emerald-500 hover:bg-emerald-600'
      }`}
    >
      {label}
    </button>
  )
}
