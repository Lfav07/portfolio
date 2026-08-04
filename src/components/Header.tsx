import { links } from '../data/links'
import { useTranslation } from '../hooks/useTranslation'
import { Icon } from './Icon'
import { LanguageSwitcher } from './LanguageSwitcher'

export function Header() {
  const { t } = useTranslation()

  const navItems = [
    { label: t.header.nav.sobre, href: '#sobre' },
    { label: t.header.nav.skills, href: '#skills' },
    { label: t.header.nav.projetos, href: '#projetos' },
    { label: t.header.nav.contato, href: '#contato' },
  ]

  return (
    <header className="site-header">
      <a className="brand" href="#sobre" aria-label={t.header.brandLabel}>
        LF
      </a>

      <nav className="main-nav" aria-label="Navegação principal">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <LanguageSwitcher />

      <a className="github-link" href={links.github} aria-label="GitHub">
        <Icon name="github" />
        <span>GitHub</span>
      </a>
    </header>
  )
}
