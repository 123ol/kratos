import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, { stiffness: 600, damping: 45 })
  const springY = useSpring(y, { stiffness: 600, damping: 45 })

  useEffect(() => {
    const move = (event) => {
      x.set(event.clientX - 6)
      y.set(event.clientY - 6)
    }
    const over = (event) => {
      const interactive = event.target.closest('a, button, [data-cursor]')
      cursorRef.current?.classList.toggle('is-active', Boolean(interactive))
    }
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerover', over)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
    }
  }, [x, y])

  return <motion.div ref={cursorRef} className="custom-cursor" style={{ x: springX, y: springY }} />
}
