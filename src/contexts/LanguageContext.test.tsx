import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { LanguageProvider, useLanguage } from '../contexts/LanguageContext'

function TestComponent() {
  const { language, setLanguage, t } = useLanguage()
  return (
    <div>
      <span data-testid="language">{language}</span>
      <span data-testid="greeting">{t.hero.greeting}</span>
      <button onClick={() => setLanguage('en-US')}>Switch to English</button>
      <button onClick={() => setLanguage('pt-BR')}>Switch to Portuguese</button>
    </div>
  )
}

describe('LanguageContext', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('provides default language as pt-BR when localStorage is empty', () => {
    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>
    )
    expect(screen.getByTestId('language')).toHaveTextContent('pt-BR')
  })

  it('provides Portuguese greeting by default', () => {
    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>
    )
    expect(screen.getByTestId('greeting')).toHaveTextContent('Olá, eu sou Luis Felipe.')
  })

  it('switches to English when setLanguage is called with en-US', async () => {
    const user = userEvent.setup()
    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>
    )

    await user.click(screen.getByRole('button', { name: /switch to english/i }))

    expect(screen.getByTestId('language')).toHaveTextContent('en-US')
    expect(screen.getByTestId('greeting')).toHaveTextContent("Hi, I'm Luis Felipe.")
  })

  it('switches back to Portuguese when setLanguage is called with pt-BR', async () => {
    const user = userEvent.setup()
    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>
    )

    await user.click(screen.getByRole('button', { name: /switch to english/i }))
    await user.click(screen.getByRole('button', { name: /switch to portuguese/i }))

    expect(screen.getByTestId('language')).toHaveTextContent('pt-BR')
    expect(screen.getByTestId('greeting')).toHaveTextContent('Olá, eu sou Luis Felipe.')
  })

  it('persists language to localStorage', async () => {
    const user = userEvent.setup()
    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>
    )

    await user.click(screen.getByRole('button', { name: /switch to english/i }))

    expect(localStorage.getItem('portfolio-lang')).toBe('en-US')
  })

  it('restores language from localStorage on mount', () => {
    localStorage.setItem('portfolio-lang', 'en-US')

    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>
    )

    expect(screen.getByTestId('language')).toHaveTextContent('en-US')
    expect(screen.getByTestId('greeting')).toHaveTextContent("Hi, I'm Luis Felipe.")
  })

  it('defaults to pt-BR when localStorage has invalid value', () => {
    localStorage.setItem('portfolio-lang', 'invalid-lang')

    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>
    )

    expect(screen.getByTestId('language')).toHaveTextContent('pt-BR')
  })

  it('handles localStorage.getItem throwing an error', () => {
    const spy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('localStorage not available')
    })

    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>
    )

    expect(screen.getByTestId('language')).toHaveTextContent('pt-BR')
    spy.mockRestore()
  })

  it('handles localStorage.setItem throwing an error', async () => {
    const user = userEvent.setup()
    const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('localStorage not available')
    })

    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>
    )

    await user.click(screen.getByRole('button', { name: /switch to english/i }))

    expect(screen.getByTestId('language')).toHaveTextContent('en-US')
    spy.mockRestore()
  })

  it('sets document.documentElement.lang to the current language', () => {
    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>
    )

    expect(document.documentElement.lang).toBe('pt-BR')
  })

  it('updates document.documentElement.lang when language changes', async () => {
    const user = userEvent.setup()
    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>
    )

    await user.click(screen.getByRole('button', { name: /switch to english/i }))

    expect(document.documentElement.lang).toBe('en-US')
  })

  it('throws when useLanguage is used outside LanguageProvider', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    function BadComponent() {
      useLanguage()
      return null
    }

    expect(() => render(<BadComponent />)).toThrow('useLanguage must be used within a LanguageProvider')
    consoleSpy.mockRestore()
  })
})
