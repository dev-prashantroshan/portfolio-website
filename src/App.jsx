import { useActiveSection } from './hooks/useActiveSection'
import { useSectionWheelSnap } from './hooks/useSectionWheelSnap'
import { SECTION_IDS } from './sectionConfig'
import { FloatingBackground } from './components/FloatingBackground'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'

export default function App() {
  const activeId = useActiveSection(SECTION_IDS)
  useSectionWheelSnap(SECTION_IDS)

  return (
    <>
      <FloatingBackground />
      <Navbar activeId={activeId} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </>
  )
}
