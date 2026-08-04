import './App.css'
import { Header } from './components/Header'
import { ContactSection } from './sections/ContactSection'
import { HeroSection } from './sections/HeroSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { SkillsSection } from './sections/SkillsSection'
import { links } from './data/links'
import { useTranslation } from './hooks/useTranslation'

function App() {
  const { t } = useTranslation()

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <footer className="site-footer">
        <div className="section-shell footer-inner">
          <span>&copy; {new Date().getFullYear()} {t.footer.copyright}</span>
          <a href={links.github} aria-label="GitHub">
            GitHub
          </a>
        </div>
      </footer>
    </>
  )
}

export default App
