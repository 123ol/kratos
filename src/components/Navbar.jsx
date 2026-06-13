import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navItems, profile } from '../data/portfolio'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goTo = (label) => {
    setOpen(false)
    document.querySelector(`#${label.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <a href="#top" className="nav__logo" aria-label="Back to top">
          <span>{profile.shortName}</span><i />
        </a>
        <nav className="nav__links" aria-label="Main navigation">
          {navItems.map((item, index) => (
            <button key={item} onClick={() => goTo(item)}>
              <span>0{index + 1}</span>{item}
            </button>
          ))}
        </nav>
        <a className="nav__availability" href={`mailto:${profile.email}`}>
          <span /> Available for select work
        </a>
        <button className="nav__menu" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ y: '-100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}>
            <div className="mobile-menu__header">
              <span className="nav__logo">{profile.shortName}<i /></span>
              <button onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
            </div>
            <div className="mobile-menu__links">
              {navItems.map((item, index) => (
                <motion.button key={item} onClick={() => goTo(item)} initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * index }}>
                  <small>0{index + 1}</small>{item}
                </motion.button>
              ))}
            </div>
            <p className="font-mono">LAGOS, NIGERIA · {new Date().getFullYear()}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
