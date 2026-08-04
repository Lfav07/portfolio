import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { FlagButton } from '../components/FlagButton'

describe('FlagButton', () => {
  it('renders Brazilian flag button with correct label', () => {
    render(
      <FlagButton lang="pt-BR" isActive={false} onClick={() => {}} label="Mudar para português" />
    )

    const button = screen.getByRole('button', { name: /mudar para português/i })
    expect(button).toBeInTheDocument()
  })

  it('renders American flag button with correct label', () => {
    render(
      <FlagButton lang="en-US" isActive={false} onClick={() => {}} label="Mudar para inglês" />
    )

    const button = screen.getByRole('button', { name: /mudar para inglês/i })
    expect(button).toBeInTheDocument()
  })

  it('sets aria-pressed to true when active', () => {
    render(
      <FlagButton lang="pt-BR" isActive={true} onClick={() => {}} label="Mudar para português" />
    )

    const button = screen.getByRole('button', { name: /mudar para português/i })
    expect(button).toHaveAttribute('aria-pressed', 'true')
  })

  it('sets aria-pressed to false when inactive', () => {
    render(
      <FlagButton lang="pt-BR" isActive={false} onClick={() => {}} label="Mudar para português" />
    )

    const button = screen.getByRole('button', { name: /mudar para português/i })
    expect(button).toHaveAttribute('aria-pressed', 'false')
  })

  it('applies active class when isActive is true', () => {
    render(
      <FlagButton lang="pt-BR" isActive={true} onClick={() => {}} label="Mudar para português" />
    )

    const button = screen.getByRole('button', { name: /mudar para português/i })
    expect(button).toHaveClass('flag-button--active')
  })

  it('does not apply active class when isActive is false', () => {
    render(
      <FlagButton lang="pt-BR" isActive={false} onClick={() => {}} label="Mudar para português" />
    )

    const button = screen.getByRole('button', { name: /mudar para português/i })
    expect(button).not.toHaveClass('flag-button--active')
  })

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    render(
      <FlagButton lang="pt-BR" isActive={false} onClick={handleClick} label="Mudar para português" />
    )

    await user.click(screen.getByRole('button', { name: /mudar para português/i }))

    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('has type="button" to prevent form submission', () => {
    render(
      <FlagButton lang="pt-BR" isActive={false} onClick={() => {}} label="Mudar para português" />
    )

    const button = screen.getByRole('button', { name: /mudar para português/i })
    expect(button).toHaveAttribute('type', 'button')
  })

  it('renders the Brazilian flag code for pt-BR', () => {
    render(
      <FlagButton lang="pt-BR" isActive={false} onClick={() => {}} label="Mudar para português" />
    )

    const button = screen.getByRole('button', { name: /mudar para português/i })
    expect(button).toHaveTextContent('PT')
  })

  it('renders the American flag code for en-US', () => {
    render(
      <FlagButton lang="en-US" isActive={false} onClick={() => {}} label="Mudar para inglês" />
    )

    const button = screen.getByRole('button', { name: /mudar para inglês/i })
    expect(button).toHaveTextContent('EN')
  })
})
