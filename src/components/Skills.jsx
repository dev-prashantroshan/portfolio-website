import { skills } from '../data/portfolioData'

export function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="section__inner">
        <header className="section__head">
          <h2 className="section__title">Skills</h2>
          <p className="section__subtitle">Tools and technologies I use regularly</p>
        </header>
        <ul className="skills__grid">
          {skills.map((skill) => (
            <li key={skill.name}>
              <div className="skill-chip glass-panel tilt-hover">
                <span className="skill-chip__name">{skill.name}</span>
                <span className="skill-chip__cat">{skill.category}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
