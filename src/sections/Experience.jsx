import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { experiences } from '../data/portfolio'

export default function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="container">
        <SectionHeading index="04" eyebrow="Experience" title={<>Building with teams.<br /><em>Owning the outcome.</em></>} />
        <div className="timeline">
          {experiences.map((experience, index) => (
            <motion.article className="timeline__item" key={experience.title} initial={{ opacity: 0, x: index % 2 ? 45 : -45 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7 }}>
              <div className="timeline__period font-mono">{experience.period}</div>
              <div className="timeline__dot"><i /></div>
              <div className="timeline__content">
                <small className="font-mono">{experience.company}</small>
                <h3>{experience.title}</h3>
                <p>{experience.description}</p>
                <ul>{experience.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </motion.article>
          ))}
          <div className="timeline__line" />
        </div>
        <a className="experience__link" href="/Fatoba-Olumide-CV.pdf" download>Download full résumé <ArrowUpRight /></a>
      </div>
    </section>
  )
}
