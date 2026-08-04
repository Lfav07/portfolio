import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, beforeEach } from 'vitest'
import { LanguageSwitcher } from '../components/LanguageSwitcher'
import { LanguageProvider } from '../contexts/LanguageContext'

function renderWithProvider(ui: React.ReactElement) {
  return render(<LanguageProvider>{ui}</LanguageProvider>)
}

describe('LanguageSwitcher', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders a group with accessible label', () => {
    renderWithProvider(<LanguageSwitcher />)

    const group = screen.getByRole('group', { name: /selecionar idioma/i })
    expect(group).toBeInTheDocument()
  })

  it('renders two flag buttons', () => {
    renderWithProvider(<LanguageSwitcher />)

    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(2)
  })

  it('marks pt-BR as active by default', () => {
    renderWithProvider(<LanguageSwitcher />)

    const ptButton = screen.getByRole('button', { name: /mudar para português/i })
    expect(ptButton).toHaveAttribute('aria-pressed', 'true')
  })

  it('marks en-US as inactive by default', () => {
    renderWithProvider(<LanguageSwitcher />)

    const enButton = screen.getByRole('button', { name: /mudar para inglês/i })
    expect(enButton).toHaveAttribute('aria-pressed', 'false')
  })

  it('switches to English when English flag is clicked', async () => {
    const user = userEvent.setup()
    renderWithProvider(<LanguageSwitcher />)

    await user.click(screen.getByRole('button', { name: /mudar para inglês/i }))

    const enButton = screen.getByRole('button', { name: /mudar para inglês/i })
    const ptButton = screen.getByRole('button', { name: /mudar para português/i })

    expect(enButton).toHaveAttribute('aria-pressed', 'true')
    expect(ptButton).toHaveAttribute('aria-pressed', 'false')
  })

  it('switches back to Portuguese after switching to English', async () => {
    const user = userEvent.setup()
    renderWithProvider(<LanguageSwitcher />)

    await user.click(screen.getByRole('button', { name: /mudar para inglês/i }))
    await user.click(screen.getByRole('button', { name: /mudar para português/i }))

    const ptButton = screen.getByRole('button', { name: /mudar para português/i })
    const enButton = screen.getByRole('button', { name: /mudar para inglês/i })

    expect(ptButton).toHaveAttribute('aria-pressed', 'true')
    expect(enButton).toHaveAttribute('aria-pressed', 'false')
  })

  it('applies active class to the active flag button', async () => {
    const user = userEvent.setup()
    renderWithProvider(<LanguageSwitcher />)

    const ptButton = screen.getByRole('button', { name: /mudar para português/i })
    expect(ptButton).toHaveClass('flag-button--active')

    await user.click(screen.getByRole('button', { name: /mudar para inglês/i }))

    const enButton = screen.getByRole('button', { name: /mudar para inglês/i })
    expect(enButton).toHaveClass('flag-button--active')
    expect(ptButton).not.toHaveClass('flag-button--active')
  })
})
