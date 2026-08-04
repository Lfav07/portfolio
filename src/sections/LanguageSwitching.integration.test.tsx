import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, beforeEach } from 'vitest'
import { LanguageProvider } from '../contexts/LanguageContext'
import { Header } from '../components/Header'
import { LanguageSwitcher } from '../components/LanguageSwitcher'
import { HeroSection } from '../sections/HeroSection'
import { SkillsSection } from '../sections/SkillsSection'
import { ProjectsSection } from '../sections/ProjectsSection'
import { ContactSection } from '../sections/ContactSection'
import App from '../App'

function renderWithProvider(ui: React.ReactElement) {
  return render(<LanguageProvider>{ui}</LanguageProvider>)
}

function renderSectionWithSwitcher(section: React.ReactElement) {
  return render(
    <LanguageProvider>
      <LanguageSwitcher />
      {section}
    </LanguageProvider>
  )
}

describe('Language Switching Integration', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('Header translations', () => {
    it('renders Portuguese nav items by default', () => {
      renderWithProvider(<Header />)

      expect(screen.getByRole('link', { name: /sobre/i })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /skills/i })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /projetos/i })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /contato/i })).toBeInTheDocument()
    })

    it('renders English nav items after switching language', async () => {
      const user = userEvent.setup()
      renderWithProvider(<Header />)

      await user.click(screen.getByRole('button', { name: /mudar para inglês/i }))

      expect(screen.getByRole('link', { name: /about/i })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /skills/i })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /projects/i })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /contact/i })).toBeInTheDocument()
    })

    it('updates brand aria-label on language switch', async () => {
      const user = userEvent.setup()
      renderWithProvider(<Header />)

      expect(screen.getByRole('link', { name: /ir para o início/i })).toBeInTheDocument()

      await user.click(screen.getByRole('button', { name: /mudar para inglês/i }))

      expect(screen.getByRole('link', { name: /go to top/i })).toBeInTheDocument()
    })
  })

  describe('HeroSection translations', () => {
    it('renders Portuguese hero text by default', () => {
      renderSectionWithSwitcher(<HeroSection />)

      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Olá, eu sou Luis Felipe.')
      expect(screen.getByText('Desenvolvedor Full Stack')).toBeInTheDocument()
      expect(screen.getByText(/Desenvolvo APIs escaláveis/)).toBeInTheDocument()
    })

    it('renders English hero text after switching language', async () => {
      const user = userEvent.setup()
      renderSectionWithSwitcher(<HeroSection />)

      await user.click(screen.getByRole('button', { name: /mudar para inglês/i }))

      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("Hi, I'm Luis Felipe.")
      expect(screen.getByText('Full Stack Developer')).toBeInTheDocument()
      expect(screen.getByText(/I build scalable APIs/)).toBeInTheDocument()
    })

    it('updates CTA button text on language switch', async () => {
      const user = userEvent.setup()
      renderSectionWithSwitcher(<HeroSection />)

      expect(screen.getByRole('link', { name: /ver projetos/i })).toBeInTheDocument()

      await user.click(screen.getByRole('button', { name: /mudar para inglês/i }))

      expect(screen.getByRole('link', { name: /view projects/i })).toBeInTheDocument()
    })
  })

  describe('SkillsSection translations', () => {
    it('renders Portuguese skill group titles by default', () => {
      renderSectionWithSwitcher(<SkillsSection />)

      expect(screen.getByText('Linguagens')).toBeInTheDocument()
      expect(screen.getByText('Backend')).toBeInTheDocument()
      expect(screen.getByText('Frontend')).toBeInTheDocument()
      expect(screen.getByText('Databases')).toBeInTheDocument()
      expect(screen.getByText('DevOps & Cloud')).toBeInTheDocument()
      expect(screen.getByText('Mensageria')).toBeInTheDocument()
    })

    it('renders English skill group titles after switching language', async () => {
      const user = userEvent.setup()
      renderSectionWithSwitcher(<SkillsSection />)

      await user.click(screen.getByRole('button', { name: /mudar para inglês/i }))

      expect(screen.getByText('Languages')).toBeInTheDocument()
      expect(screen.getByText('Backend')).toBeInTheDocument()
      expect(screen.getByText('Frontend')).toBeInTheDocument()
      expect(screen.getByText('Databases')).toBeInTheDocument()
      expect(screen.getByText('DevOps & Cloud')).toBeInTheDocument()
      expect(screen.getByText('Messaging')).toBeInTheDocument()
    })
  })

  describe('ProjectsSection translations', () => {
    it('renders Portuguese project descriptions by default', () => {
      renderSectionWithSwitcher(<ProjectsSection />)

      expect(screen.getByText(/Plataforma full-stack que gera estruturas/)).toBeInTheDocument()
      expect(screen.getByText(/Sistema bancário baseado em microsserviços/)).toBeInTheDocument()
      expect(screen.getByText(/Plataforma de pedidos de pizza/)).toBeInTheDocument()
    })

    it('renders English project descriptions after switching language', async () => {
      const user = userEvent.setup()
      renderSectionWithSwitcher(<ProjectsSection />)

      await user.click(screen.getByRole('button', { name: /mudar para inglês/i }))

      expect(screen.getByText(/Full-stack platform that generates/)).toBeInTheDocument()
      expect(screen.getByText(/Microservices-based banking system/)).toBeInTheDocument()
      expect(screen.getByText(/Pizza ordering platform/)).toBeInTheDocument()
    })
  })

  describe('ContactSection translations', () => {
    it('renders Portuguese contact text by default', () => {
      renderSectionWithSwitcher(<ContactSection />)

      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Contato')
      expect(screen.getByText(/Quer conversar sobre um projeto/)).toBeInTheDocument()
    })

    it('renders English contact text after switching language', async () => {
      const user = userEvent.setup()
      renderSectionWithSwitcher(<ContactSection />)

      await user.click(screen.getByRole('button', { name: /mudar para inglês/i }))

      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Contact')
      expect(screen.getByText(/Want to discuss a project/)).toBeInTheDocument()
    })
  })

  describe('App footer translations', () => {
    it('renders footer with default language', () => {
      renderWithProvider(<App />)

      expect(screen.getByText(/© Luis Felipe\./)).toBeInTheDocument()
    })
  })

  describe('Full app language switch', () => {
    it('updates all sections when language is switched in the full app', async () => {
      const user = userEvent.setup()
      renderWithProvider(<App />)

      await user.click(screen.getByRole('button', { name: /mudar para inglês/i }))

      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("Hi, I'm Luis Felipe.")
      expect(screen.getByRole('heading', { name: 'Contact' })).toBeInTheDocument()
      expect(screen.getByText('Languages')).toBeInTheDocument()
      expect(screen.getByText(/Full-stack platform that generates/)).toBeInTheDocument()
    })
  })
})
