import { profile } from '../data/portfolioData'

const links = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

function scrollToId(id) {
  const el = document.getElementById(id)
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Navbar({ activeId }) {
  return (
    <header className="nav-shell">
      <nav className="nav glass-panel" aria-label="Primary">
        <button type="button" className="nav__brand" onClick={() => scrollToId('hero')}>
          <span className="nav__brand-mark" />
          <span className="nav__brand-text">{profile.name.split(' ')[0]}</span>
        </button>
        <ul className="nav__links">
          {links.map(({ id, label }) => (
            <li key={id}>
              <button
                type="button"
                className={`nav__link${activeId === id ? ' nav__link--active' : ''}`}
                onClick={() => scrollToId(id)}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
