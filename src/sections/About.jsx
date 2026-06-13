import { ArrowUpRight } from 'lucide-react'
import AnimatedCounter from '../components/AnimatedCounter'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { stats } from '../data/portfolio'

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <SectionHeading index="02" eyebrow="About" title={<>Ideas are easy.<br /><em>Execution is everything.</em></>} />
        <div className="about__grid">
          <Reveal className="about__statement">
            <span className="about__dropcap">I</span>
            <p>build complete digital products, from secure backend services and intuitive interfaces to interactive 3D experiences and browser games. My work lives where imagination and reliable engineering meet.</p>
          </Reveal>
          <Reveal className="about__copy" delay={0.12}>
            <p>Across the backend, I build APIs, authentication, authorization, payment flows, automation, blockchain integrations, and data systems with Node.js, Express.js, Laravel, PHP, MySQL, MongoDB, and Redis.</p>
            <p>On the frontend, I use React and Tailwind CSS for responsive product experiences, and Three.js with React Three Fiber to build immersive 3D interfaces and browser-based games.</p>
            <a href="#contact">More about working together <ArrowUpRight /></a>
          </Reveal>
        </div>
        <div className="about__stats">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} className="stat" delay={index * 0.08}>
              <strong><AnimatedCounter value={stat.value} suffix={stat.suffix} /></strong>
              <span className="font-mono">{stat.label}</span>
            </Reveal>
          ))}
          <Reveal className="stat stat--location" delay={0.3}>
            <div className="pulse-map"><i /><span /></div>
            <span className="font-mono">Based in Lagos<br />Working worldwide</span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
