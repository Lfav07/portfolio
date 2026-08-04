import { Icon } from '../components/Icon'
import { useTranslation } from '../hooks/useTranslation'
import { links } from '../data/links'

export function ContactSection() {
  const { t } = useTranslation()

  return (
    <section id="contato" className="contact-section">
      <div className="section-shell contact-inner">
        <h2 className="contact-heading">{t.contact.heading}</h2>
        <p className="contact-text">{t.contact.text}</p>
        <div className="contact-actions">
          <a href={links.linkedin}>
            <Icon name="linkedin" />
            LinkedIn
          </a>
          <a href={links.email}>
            <Icon name="mail" />
            Email
          </a>
        </div>
      </div>
    </section>
  )
}
