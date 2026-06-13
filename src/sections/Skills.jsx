import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { skills } from '../data/portfolio'

const orbitSkills = ['React', 'Node', 'Three.js', 'TypeScript', 'Laravel', '3D Games']

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="container">
        <SectionHeading index="05" eyebrow="Capabilities" title={<>A broad toolkit.<br /><em>A product mindset.</em></>} description="Technology is the medium. The goal is always a product that is useful, coherent, fast, and genuinely good to use." />
        <div className="skills__layout">
          <motion.div className="skill-orbit" initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}>
            <div className="skill-orbit__core"><b>FULL</b><b>STACK</b><span>PRODUCTS + 3D GAMES</span></div>
            <div className="orbit orbit--one" />
            <div className="orbit orbit--two" />
            <div className="orbit orbit--three" />
            {orbitSkills.map((skill, index) => <span key={skill} className={`orbit-skill orbit-skill--${index + 1}`}>{skill}</span>)}
          </motion.div>
          <div className="skills__list">
            {skills.map((skill, index) => (
              <motion.div key={skill} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (index % 6) * 0.04 }}>
                <span className="font-mono">{String(index + 1).padStart(2, '0')}</span>{skill}<i />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <div className="skills__marquee" aria-hidden="true"><div>REACT · NODE.JS · THREE.JS · WEB3 · 3D GAMES · LARAVEL · PRODUCT ENGINEERING ·&nbsp; REACT · NODE.JS · THREE.JS · WEB3 · 3D GAMES · LARAVEL · PRODUCT ENGINEERING ·&nbsp;</div></div>
    </section>
  )
}
