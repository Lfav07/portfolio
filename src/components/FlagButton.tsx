import type { Language } from '../locales/types'

interface FlagButtonProps {
  lang: Language
  isActive: boolean
  onClick: () => void
  label: string
}

export function FlagButton({ lang, isActive, onClick, label }: FlagButtonProps) {
  const displayCode = lang === 'pt-BR' ? 'PT' : 'EN'

  return (
    <button
      type="button"
      className={`flag-button ${isActive ? 'flag-button--active' : ''}`}
      onClick={onClick}
      aria-label={label}
      aria-pressed={isActive}
    >
      {displayCode}
    </button>
  )
}
