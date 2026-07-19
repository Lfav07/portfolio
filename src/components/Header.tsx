import { links } from '../data/links'
import { Icon } from './Icon'

const navItems = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
]

export function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#sobre" aria-label="Ir para o início">
        LF
      </a>

      <nav className="main-nav" aria-label="Navegação principal">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <a className="github-link" href={links.github} aria-label="GitHub">
        <Icon name="github" />
        <span>GitHub</span>
      </a>
    </header>
  )
}
