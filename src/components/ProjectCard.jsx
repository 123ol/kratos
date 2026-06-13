import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import ProjectVisual from './ProjectVisual'

export default function ProjectCard({ project, onOpen, featured }) {
  return (
    <motion.article
      layout
      className={`project-card ${featured ? 'project-card--featured' : ''}`}
      style={{ '--accent': project.accent }}
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5 }}
      onClick={() => onOpen(project)}
      tabIndex={0}
      role="button"
      onKeyDown={(event) => event.key === 'Enter' && onOpen(project)}
    >
      <ProjectVisual project={project} />
      <div className="project-card__copy">
        <div className="project-card__meta font-mono"><span>{project.index}</span><span>{project.category}</span></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-card__footer">
          <div>{project.tech.slice(0, 3).map((tech) => <span key={tech}>{tech}</span>)}</div>
          <button aria-label={`View ${project.title} details`}><ArrowUpRight /></button>
        </div>
      </div>
    </motion.article>
  )
}
