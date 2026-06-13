import { motion } from 'framer-motion'
import { profile } from '../data/portfolio'

export default function Loader() {
  return (
    <motion.div
      className="loader"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="loader__top font-mono">
        <span>PORTFOLIO / 2026</span>
        <span>LAGOS, NG</span>
      </div>
      <div className="loader__center">
        <motion.div
          className="loader__mark"
          initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.6 }}
        >
          {profile.shortName}
        </motion.div>
        <div className="loader__line"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.45, ease: 'easeInOut' }} /></div>
      </div>
      <motion.span className="loader__status font-mono" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
        LOADING EXPERIENCE
      </motion.span>
    </motion.div>
  )
}
