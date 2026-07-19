import { Icon } from '../components/Icon'

const stackRows = [['Java', 'Spring Boot'], ['React', 'TypeScript']]

export function HeroSection() {
  return (
    <section id="sobre" className="hero-section section-shell">
      <div className="hero-copy">
        <h1>Olá, eu sou Luis Felipe.</h1>
        <p className="hero-subtitle">Desenvolvedor Full Stack</p>
        <p className="hero-description">
          Desenvolvo APIs escaláveis com Java e Spring Boot e aplicações web
          modernas com React e TypeScript. Software limpo,
          confiável e de fácil manutenção.
        </p>
        <a className="primary-action" href="#projetos">
          Ver Projetos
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
              style={{ '--row': rowIndex } as React.CSSProperties}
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
