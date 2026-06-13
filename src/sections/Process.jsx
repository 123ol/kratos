import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { process } from '../data/portfolio'

export default function Process() {
  return (
    <section className="section process" id="process">
      <div className="container">
        <SectionHeading index="06" eyebrow="Process" title={<>From ambiguity<br /><em>to shipped product.</em></>} />
        <div className="process__grid">
          {process.map((step, index) => (
            <motion.article key={step.number} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ delay: index * 0.1 }}>
              <span className="font-mono">{step.number}</span>
              <div className="process__symbol"><i /><i /></div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
