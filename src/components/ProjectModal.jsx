import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import ProjectVisual from './ProjectVisual'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const closeOnEscape = (event) => event.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [onClose])

  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
      <motion.div className="project-modal" style={{ '--accent': project.accent }} role="dialog" aria-modal="true" aria-label={`${project.title} project details`} initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} onMouseDown={(event) => event.stopPropagation()}>
        <button className="project-modal__close" onClick={onClose} aria-label="Close project details"><X /></button>
        <ProjectVisual project={project} large />
        <div className="project-modal__content">
          <div className="project-modal__title">
            <p className="font-mono">{project.category} / {project.role}</p>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
          </div>
          <div className="project-modal__details">
            <div><span className="font-mono">CONTRIBUTIONS</span>{project.highlights.map((item) => <p key={item}><Check />{item}</p>)}</div>
            <div><span className="font-mono">TECHNOLOGY</span><div className="modal-tech">{project.tech.map((tech) => <i key={tech}>{tech}</i>)}</div></div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
