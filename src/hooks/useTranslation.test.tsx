import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, beforeEach } from 'vitest'
import { useTranslation } from '../hooks/useTranslation'
import { LanguageProvider } from '../contexts/LanguageContext'

function TestComponent() {
  const { language, setLanguage, t } = useTranslation()
  return (
    <div>
      <span data-testid="language">{language}</span>
      <span data-testid="greeting">{t.hero.greeting}</span>
      <button onClick={() => setLanguage('en-US')}>Switch</button>
    </div>
  )
}

function renderWithProvider(ui: React.ReactElement) {
  return render(<LanguageProvider>{ui}</LanguageProvider>)
}

describe('useTranslation hook', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('is a re-export of useLanguage', () => {
    expect(useTranslation).toBeDefined()
  })

  it('provides language, setLanguage, and t', () => {
    renderWithProvider(<TestComponent />)

    expect(screen.getByTestId('language')).toHaveTextContent('pt-BR')
    expect(screen.getByTestId('greeting')).toHaveTextContent('Olá, eu sou Luis Felipe.')
  })

  it('updates translations when language changes', async () => {
    const user = userEvent.setup()
    renderWithProvider(<TestComponent />)

    await user.click(screen.getByRole('button', { name: /switch/i }))

    expect(screen.getByTestId('language')).toHaveTextContent('en-US')
    expect(screen.getByTestId('greeting')).toHaveTextContent("Hi, I'm Luis Felipe.")
  })
})
