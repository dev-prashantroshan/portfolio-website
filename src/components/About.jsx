import { profile } from '../data/portfolioData'

export function About() {
  return (
    <section id="about" className="section about">
      <div className="section__inner">
        <header className="section__head">
          <h2 className="section__title">About</h2>
          <p className="section__subtitle">Background and focus areas</p>
        </header>
        <div className="about__grid">
          <article className="glass-panel about__card tilt-hover">
            <h3 className="about__card-title">Overview</h3>
            <p className="about__text">{profile.aboutLead}</p>
            <p className="about__text">{profile.aboutBody}</p>
          </article>
          <div className="about__highlights">
            <article className="glass-panel about__pill tilt-hover">
              <h3 className="about__pill-title">Backend</h3>
              <p className="about__pill-text">{profile.backendHighlight}</p>
            </article>
            <article className="glass-panel about__pill tilt-hover">
              <h3 className="about__pill-title">Frontend</h3>
              <p className="about__pill-text">{profile.frontendHighlight}</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
