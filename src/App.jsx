import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import CustomCursor from './components/CustomCursor'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import ParticleField from './components/ParticleField'
import About from './sections/About'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Footer from './sections/Footer'
import Hero from './sections/Hero'
import Process from './sections/Process'
import Projects from './sections/Projects'
import Skills from './sections/Skills'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1900)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence mode="wait">{loading && <Loader key="loader" />}</AnimatePresence>
      <CustomCursor />
      <ParticleField />
      <div className="site-shell">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Skills />
          <Process />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
