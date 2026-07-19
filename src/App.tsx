import './App.css'
import { Header } from './components/Header'
import { ContactSection } from './sections/ContactSection'
import { HeroSection } from './sections/HeroSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { SkillsSection } from './sections/SkillsSection'
import { links } from './data/links'

function App() {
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
          <span>&copy; {new Date().getFullYear()} Luis Felipe.</span>
          <a href={links.github} aria-label="GitHub">
            GitHub
          </a>
        </div>
      </footer>
    </>
  )
}

export default App
