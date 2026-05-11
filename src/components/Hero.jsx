import { useTypewriter } from '../hooks/useTypewriter'
import { profile } from '../data/portfolioData'

const base = import.meta.env.BASE_URL
const resumeHref = `${base}${profile.resumeFile}`

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Hero() {
  const { display: typed, done } = useTypewriter(profile.heroTagline, 38, 400)

  return (
    <section id="hero" className="section hero">
      <div className="section__inner hero__inner">
        <p className="hero__eyebrow fade-in">Portfolio</p>
        <h1 className="hero__title fade-in fade-in--2">{profile.name}</h1>
        <p className="hero__role fade-in fade-in--3">{profile.title}</p>
        <p className="hero__typed" aria-live="polite">
          <span className="hero__typed-text">{typed}</span>
          {!done && <span className="hero__cursor" aria-hidden="true" />}
        </p>
        <p className="hero__intro glass-panel hero__intro-panel fade-in fade-in--4">{profile.heroIntro}</p>
        <div className="hero__actions fade-in fade-in--5">
          <button type="button" className="btn btn--primary" onClick={() => scrollToId('projects')}>
            View Projects
          </button>
          <a className="btn btn--ghost" href={resumeHref} download>
            Download Resume
          </a>
          <button type="button" className="btn btn--ghost" onClick={() => scrollToId('contact')}>
            Contact Me
          </button>
        </div>
      </div>
    </section>
  )
}
