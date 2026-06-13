import { useEffect, useRef } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery'

const COLORS = [
  [196, 181, 255],
  [151, 126, 255],
  [77, 232, 255],
  [184, 255, 101],
]

export default function ParticleField() {
  const canvasRef = useRef(null)
  const enabled = useMediaQuery('(min-width: 801px) and (pointer: fine) and (prefers-reduced-motion: no-preference)')

  useEffect(() => {
    if (!enabled) return undefined

    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    const pointer = { x: -1000, y: -1000, active: false }
    let particles = []
    let frameId
    let width = 0
    let height = 0
    let dpr = 1

    const createParticles = () => {
      const count = Math.min(54, Math.max(28, Math.round((width * height) / 31000)))
      particles = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        radius: Math.random() * 1.15 + 0.45,
        color: COLORS[index % COLORS.length],
        phase: Math.random() * Math.PI * 2,
      }))
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      createParticles()
    }

    const movePointer = (event) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.active = true
    }

    const clearPointer = () => {
      pointer.active = false
      pointer.x = -1000
      pointer.y = -1000
    }

    const draw = (time = 0) => {
      context.clearRect(0, 0, width, height)

      particles.forEach((particle) => {
        if (pointer.active) {
          const dx = pointer.x - particle.x
          const dy = pointer.y - particle.y
          const distance = Math.hypot(dx, dy)

          if (distance < 180 && distance > 0) {
            const pull = (1 - distance / 180) * 0.0022
            particle.vx += dx * pull
            particle.vy += dy * pull
          }
        }

        particle.vx *= 0.985
        particle.vy *= 0.985
        particle.vx += Math.sin(time * 0.00018 + particle.phase) * 0.0018
        particle.vy += Math.cos(time * 0.00014 + particle.phase) * 0.0018
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < -20) particle.x = width + 20
        if (particle.x > width + 20) particle.x = -20
        if (particle.y < -20) particle.y = height + 20
        if (particle.y > height + 20) particle.y = -20

        const [red, green, blue] = particle.color
        const shimmer = 0.42 + Math.sin(time * 0.001 + particle.phase) * 0.16
        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fillStyle = `rgba(${red}, ${green}, ${blue}, ${shimmer})`
        context.fill()
      })

      for (let first = 0; first < particles.length; first += 1) {
        for (let second = first + 1; second < particles.length; second += 1) {
          const a = particles[first]
          const b = particles[second]
          const distance = Math.hypot(a.x - b.x, a.y - b.y)

          if (distance < 105) {
            context.beginPath()
            context.moveTo(a.x, a.y)
            context.lineTo(b.x, b.y)
            context.strokeStyle = `rgba(166, 145, 255, ${(1 - distance / 105) * 0.11})`
            context.lineWidth = 0.55
            context.stroke()
          }
        }
      }

      if (pointer.active) {
        particles.forEach((particle) => {
          const distance = Math.hypot(pointer.x - particle.x, pointer.y - particle.y)
          if (distance < 135) {
            context.beginPath()
            context.moveTo(pointer.x, pointer.y)
            context.lineTo(particle.x, particle.y)
            context.strokeStyle = `rgba(184, 255, 101, ${(1 - distance / 135) * 0.16})`
            context.lineWidth = 0.6
            context.stroke()
          }
        })
      }

      frameId = window.requestAnimationFrame(draw)
    }

    const handleVisibility = () => {
      window.cancelAnimationFrame(frameId)
      if (!document.hidden) frameId = window.requestAnimationFrame(draw)
    }

    resize()
    frameId = window.requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', movePointer, { passive: true })
    document.documentElement.addEventListener('pointerleave', clearPointer)
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', movePointer)
      document.documentElement.removeEventListener('pointerleave', clearPointer)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [enabled])

  if (!enabled) return null
  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />
}
