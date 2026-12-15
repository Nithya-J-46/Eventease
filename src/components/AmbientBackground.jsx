import { useEffect, useRef } from 'react'

const MAX_PARTICLES = 42
const MOBILE_PARTICLES = 14
const FRAME_INTERVAL = 1000 / 30

export default function AmbientBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: true })
    const root = document.documentElement
    if (!canvas || !context) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointerFine = window.matchMedia('(pointer: fine)')
    let width = 0
    let height = 0
    let frame = 0
    let lastFrame = 0
    let particles = []

    const resize = () => {
      const nextWidth = window.innerWidth
      const nextHeight = window.innerHeight
      const previousWidth = width || nextWidth
      const previousHeight = height || nextHeight
      const ratio = Math.min(window.devicePixelRatio || 1, 1.35)
      width = nextWidth
      height = nextHeight
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)

      const particleLimit = width < 700 ? MOBILE_PARTICLES : MAX_PARTICLES
      const targetCount = Math.min(particleLimit, Math.max(12, Math.round(width * height / 42000)))
      particles = particles.slice(0, targetCount)
      for (const particle of particles) {
        particle.x = (particle.x / previousWidth) * width
        particle.y = (particle.y / previousHeight) * height
      }
      while (particles.length < targetCount) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.85 + Math.random() * 1.35,
          alpha: 0.24 + Math.random() * 0.24,
          vx: (Math.random() - 0.5) * 0.13,
          vy: (Math.random() - 0.5) * 0.13,
          phase: Math.random() * Math.PI * 2,
        })
      }
      paint(0, false)
    }

    const paint = (time, animate = true) => {
      context.clearRect(0, 0, width, height)
      const dark = root.dataset.theme === 'dark'
      const color = dark ? '246, 159, 122' : '184, 105, 78'
      const linkDistance = width < 700 ? 78 : 112

      for (let index = 0; index < particles.length; index += 1) {
        const particle = particles[index]
        if (animate) {
          particle.x += particle.vx + Math.sin(time / 5200 + particle.phase) * 0.012
          particle.y += particle.vy + Math.cos(time / 6800 + particle.phase) * 0.012
          particle.phase += 0.002
          if (particle.x < 3 || particle.x > width - 3) particle.vx *= -1
          if (particle.y < 3 || particle.y > height - 3) particle.vy *= -1
          particle.x = Math.max(3, Math.min(width - 3, particle.x))
          particle.y = Math.max(3, Math.min(height - 3, particle.y))
        }

        const alpha = particle.alpha * (0.78 + Math.sin(particle.phase + time / 1900) * 0.22)
        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fillStyle = `rgba(${color}, ${alpha})`
        context.fill()

        for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) {
          const other = particles[otherIndex]
          const distance = Math.hypot(particle.x - other.x, particle.y - other.y)
          if (distance < linkDistance) {
            context.beginPath()
            context.moveTo(particle.x, particle.y)
            context.lineTo(other.x, other.y)
            context.strokeStyle = `rgba(${color}, ${(1 - distance / linkDistance) * (dark ? 0.11 : 0.085)})`
            context.lineWidth = 0.75
            context.stroke()
          }
        }
      }
    }

    const tick = (time) => {
      if (document.hidden || reducedMotion.matches) {
        frame = 0
        return
      }
      if (time - lastFrame >= FRAME_INTERVAL) {
        paint(time)
        lastFrame = time
      }
      frame = window.requestAnimationFrame(tick)
    }

    const start = () => {
      if (!reducedMotion.matches && !document.hidden && !frame) frame = window.requestAnimationFrame(tick)
      if (reducedMotion.matches) paint(0, false)
    }
    const onVisibilityChange = () => {
      if (document.hidden) {
        if (frame) window.cancelAnimationFrame(frame)
        frame = 0
      } else start()
    }
    const onMotionPreferenceChange = () => {
      if (reducedMotion.matches) {
        if (frame) window.cancelAnimationFrame(frame)
        frame = 0
        paint(0, false)
      } else start()
    }
    const onPointerMove = (event) => {
      if (!pointerFine.matches || reducedMotion.matches) return
      const horizontal = event.clientX / width - 0.5
      const vertical = event.clientY / height - 0.5
      root.style.setProperty('--ambient-pointer-x', `${event.clientX}px`)
      root.style.setProperty('--ambient-pointer-y', `${event.clientY}px`)
      root.style.setProperty('--ambient-shift-x', `${horizontal * -7}px`)
      root.style.setProperty('--ambient-shift-y', `${vertical * -5}px`)
      root.style.setProperty('--ambient-orb-one-x', `${horizontal * -18}px`)
      root.style.setProperty('--ambient-orb-one-y', `${vertical * -13}px`)
      root.style.setProperty('--ambient-orb-two-x', `${horizontal * 15}px`)
      root.style.setProperty('--ambient-orb-two-y', `${vertical * 11}px`)
      root.style.setProperty('--ambient-wave-x', `${horizontal * -9}px`)
      root.style.setProperty('--ambient-wave-y', `${vertical * -6}px`)
    }

    resize()
    start()
    const themeObserver = new MutationObserver(() => {
      if (reducedMotion.matches) paint(0, false)
    })
    themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    window.addEventListener('resize', resize, { passive: true })
    document.addEventListener('visibilitychange', onVisibilityChange)
    reducedMotion.addEventListener?.('change', onMotionPreferenceChange)
    if (pointerFine.matches) window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      themeObserver.disconnect()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      reducedMotion.removeEventListener?.('change', onMotionPreferenceChange)
      window.removeEventListener('pointermove', onPointerMove)
      for (const property of [
        '--ambient-pointer-x', '--ambient-pointer-y', '--ambient-shift-x', '--ambient-shift-y',
        '--ambient-orb-one-x', '--ambient-orb-one-y', '--ambient-orb-two-x', '--ambient-orb-two-y',
        '--ambient-wave-x', '--ambient-wave-y',
      ]) root.style.removeProperty(property)
    }
  }, [])

  return (
    <div className="ambient-background" aria-hidden="true">
      <canvas ref={canvasRef} className="ambient-background__particles" />
      <span className="ambient-background__orb ambient-background__orb--one" />
      <span className="ambient-background__orb ambient-background__orb--two" />
      <svg className="ambient-background__waves" viewBox="0 0 1440 900" preserveAspectRatio="none" focusable="false">
        <path d="M-80 620 C 185 430 330 790 610 640 S 1030 440 1520 590" />
        <path d="M-80 680 C 230 500 410 830 720 685 S 1150 515 1520 660" />
        <path d="M-80 545 C 240 385 440 715 750 560 S 1160 410 1520 535" />
      </svg>
      <span className="ambient-background__pointer" />
    </div>
  )
}