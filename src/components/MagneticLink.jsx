import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function MagneticLink({ children, className = '', href, onClick, download, target, type = 'button' }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 18 })
  const springY = useSpring(y, { stiffness: 260, damping: 18 })

  const move = (event) => {
    const rect = ref.current.getBoundingClientRect()
    x.set((event.clientX - rect.left - rect.width / 2) * 0.18)
    y.set((event.clientY - rect.top - rect.height / 2) * 0.18)
  }
  const reset = () => { x.set(0); y.set(0) }
  const props = { ref, className, onMouseMove: move, onMouseLeave: reset, style: { x: springX, y: springY }, onClick }

  if (href) return <motion.a {...props} href={href} download={download} target={target}>{children}</motion.a>
  return <motion.button {...props} type={type}>{children}</motion.button>
}
