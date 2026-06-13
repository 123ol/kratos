import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import SectionHeading from '../components/SectionHeading'
import { categories, projects } from '../data/projects'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const visible = filter === 'All' ? projects : projects.filter((project) => project.category === filter)

  return (
    <section className="section projects" id="work">
      <div className="container">
        <SectionHeading index="03" eyebrow="Selected work" title={<>Products built to<br /><em>move people forward.</em></>} description="A selection of platforms across finance, property, blockchain, operations, and collaborative work." />
        <div className="project-filters font-mono" role="tablist" aria-label="Filter projects">
          {categories.map((category) => (
            <button key={category} className={filter === category ? 'active' : ''} onClick={() => setFilter(category)} role="tab" aria-selected={filter === category}>
              {category}<span>{category === 'All' ? projects.length : projects.filter((project) => project.category === category).length}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="projects__grid">
          <AnimatePresence mode="sync">
            {visible.map((project, index) => <ProjectCard key={project.id} project={project} onOpen={setSelected} featured={filter === 'All' && index < 2} />)}
          </AnimatePresence>
        </motion.div>
      </div>
      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  )
}
