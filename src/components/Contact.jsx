import { profile } from '../data/portfolioData'

const { contact } = profile

export function Contact() {
  const mailHref = `mailto:${contact.email}`
  const telHref = `tel:${contact.phone.replace(/[^\d+]/g, '')}`

  return (
    <section id="contact" className="section contact">
      <div className="section__inner">
        <header className="section__head">
          <h2 className="section__title">Contact</h2>
          <p className="section__subtitle">Let&apos;s connect</p>
        </header>
        <div className="contact__grid">
          <a className="glass-panel contact__card tilt-hover" href={mailHref}>
            <span className="contact__label">Email</span>
            <span className="contact__value">{contact.email}</span>
          </a>
          <a className="glass-panel contact__card tilt-hover" href={telHref}>
            <span className="contact__label">Phone</span>
            <span className="contact__value">{contact.phone}</span>
          </a>
          <a
            className="glass-panel contact__card tilt-hover"
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer noopener"
          >
            <span className="contact__label">LinkedIn</span>
            <span className="contact__value contact__value--truncate">{contact.linkedin}</span>
          </a>
          <a
            className="glass-panel contact__card tilt-hover"
            href={contact.github}
            target="_blank"
            rel="noreferrer noopener"
          >
            <span className="contact__label">GitHub</span>
            <span className="contact__value contact__value--truncate">{contact.github}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
