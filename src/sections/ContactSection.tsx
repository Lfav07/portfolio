import { Icon } from '../components/Icon'
import { links } from '../data/links'

export function ContactSection() {
  return (
    <section id="contato" className="contact-section">
      <div className="section-shell contact-inner">
        <h2 className="contact-heading">Contato</h2>
        <p className="contact-text">
        </p>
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
