import { experiences } from '../data/portfolioData'

export function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="section__inner">
        <header className="section__head">
          <h2 className="section__title">Experience</h2>
          <p className="section__subtitle">Roles, impact, and ownership</p>
        </header>
        <ol className="timeline">
          {experiences.map((job) => (
            <li key={`${job.company}-${job.start}`} className="timeline__item">
              <div className="timeline__marker" aria-hidden="true" />
              <article className="glass-panel timeline__card tilt-hover">
                <div className="timeline__meta">
                  <h3 className="timeline__role">{job.role}</h3>
                  <p className="timeline__company">{job.company}</p>
                  <p className="timeline__when">
                    {job.start} — {job.end}
                    <span className="timeline__loc"> · {job.location}</span>
                  </p>
                </div>
                <p className="timeline__summary">{job.summary}</p>
                <div className="timeline__columns">
                  <div>
                    <h4 className="timeline__h4">Responsibilities</h4>
                    <ul className="timeline__list">
                      {job.responsibilities.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="timeline__h4">Achievements</h4>
                    <ul className="timeline__list">
                      {job.achievements.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
