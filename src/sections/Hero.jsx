import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'
import HeroScene from '../components/HeroScene'
import MagneticLink from '../components/MagneticLink'
import { profile } from '../data/portfolio'

const words = ['Building', 'Digital', 'Products', 'That', 'Feel', 'Alive.']

export default function Hero() {
  return (
    <section className="hero" id="top">
      <HeroScene />
      <div className="hero__ambient" />
      <div className="container hero__content">
        <motion.div className="hero__kicker font-mono" initial={{ y: 12 }} animate={{ y: 0 }} transition={{ delay: 2.1, duration: 0.5 }}>
          <span>01</span> FULL STACK + BACKEND + 3D DEVELOPER · LAGOS
        </motion.div>
        <h1 className="hero__title">
          {words.map((word, index) => (
            <span className={word === 'Alive.' ? 'hero__title-accent' : ''} key={word}>
              <motion.i initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 1.9 + index * 0.07, ease: [0.22, 1, 0.36, 1] }}>{word}&nbsp;</motion.i>
            </span>
          ))}
        </h1>
        <motion.div className="hero__lower" initial={{ y: 30 }} animate={{ y: 0 }} transition={{ delay: 2.5, duration: 0.8 }}>
          <p>I turn ambitious ideas into reliable digital products, from scalable APIs and polished interfaces to immersive Three.js experiences and browser-based 3D games.</p>
          <div className="hero__actions">
            <MagneticLink href="#work" className="button button--primary">View projects <ArrowDown /></MagneticLink>
            <MagneticLink href="/Fatoba-Olumide-CV.pdf" download className="button button--ghost">Download CV <Download /></MagneticLink>
          </div>
        </motion.div>
      </div>
      <motion.div className="hero__rail font-mono" initial={{ y: 8 }} animate={{ y: 0 }} transition={{ delay: 2.8 }}>
        <span>{profile.title}</span><span>SCROLL TO EXPLORE <ArrowDown /></span>
      </motion.div>
      <a className="hero__contact" href={`mailto:${profile.email}`} aria-label="Contact me"><ArrowUpRight /></a>
    </section>
  )
}
