import { Icon } from '../components/Icon'
import { useTranslation } from '../hooks/useTranslation'

const stackRows = [['Java', 'Spring Boot'], ['TypeScript', 'React'], ['JavaScript', 'Node.js']]

export function HeroSection() {
  const { t } = useTranslation()

  return (
    <section id="sobre" className="hero-section section-shell">
      <div className="hero-copy">
        <h1>{t.hero.greeting}</h1>
        <p className="hero-subtitle">{t.hero.subtitle}</p>
        <p className="hero-description">{t.hero.description}</p>
        <a className="primary-action" href="#projetos">
          {t.hero.cta}
          <Icon name="arrowRight" />
        </a>
      </div>

      <aside className="hero-panel" aria-label="Stack principal">
        <div className="panel-header">
          <span>Stack</span>
          <span>2026</span>
        </div>
        <div className="stack-orbit">
          {stackRows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="stack-row"
            >
              {row.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          ))}
        </div>
      </aside>
    </section>
  )
}
