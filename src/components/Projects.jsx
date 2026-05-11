import { projects } from '../data/portfolioData'

export function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="section__inner">
        <header className="section__head">
          <h2 className="section__title">Projects</h2>
          <p className="section__subtitle">Highlights from Channel 4 and Bounteous x Accolite engagements</p>
        </header>
        <ul className="projects__grid">
          {projects.map((project) => (
            <li key={project.name}>
              <article className="glass-panel project-card tilt-hover">
                <h3 className="project-card__title">{project.name}</h3>
                <p className="project-card__desc">{project.description}</p>
                <ul className="project-card__stack">
                  {project.stack.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
