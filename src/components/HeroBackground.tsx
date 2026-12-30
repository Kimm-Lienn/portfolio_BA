import { useEffect, useRef } from 'react'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  alpha: number
  color: string
  phase: number
  twinkleSpeed: number
  curvePhase: number
  curveSpeed: number
  curveStrength: number
  trail: boolean
}

type Point = {
  x: number
  y: number
}

const linkDistance = 140

function createParticle(width: number, height: number): Particle {
  const angle = Math.random() * Math.PI * 2
  const speed = 0.035 + Math.random() * 0.16
  const sizeRoll = Math.random()
  const colorRoll = Math.random()

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    radius: sizeRoll > 0.9
      ? 2.6 + Math.random() * 0.5
      : sizeRoll > 0.58
        ? 1.8 + Math.random() * 0.6
        : 1.3 + Math.random() * 0.5,
    alpha: sizeRoll > 0.9 ? 0.2 + Math.random() * 0.16 : 0.15 + Math.random() * 0.2,
    color: colorRoll < 0.4
      ? '121, 231, 242'
      : colorRoll < 0.75
        ? '94, 151, 255'
        : '176, 146, 255',
    phase: Math.random() * Math.PI * 2,
    twinkleSpeed: 0.012 + Math.random() * 0.023,
    curvePhase: Math.random() * Math.PI * 2,
    curveSpeed: 0.008 + Math.random() * 0.02,
    curveStrength: 0.00025 + Math.random() * 0.001,
    trail: Math.random() > 0.72,
  }
}

export default function HeroBackground({ global = false }: { global?: boolean }) {
  const backgroundRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const background = backgroundRef.current
    const heroSection = background?.parentElement
    const canvas = background?.querySelector('canvas')
    const context = canvas?.getContext('2d')
    if (!background || !heroSection || !canvas || !context) {
      console.error('Unable to initialize the Hero background canvas.')
      return
    }

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const desktopPointerQuery = window.matchMedia(
      '(min-width: 701px) and (hover: hover) and (pointer: fine)',
    )
    let width = 0
    let height = 0
    let particles: Particle[] = []
    let isInView = false
    let frameId = 0
    let pointerFrameId = 0
    let lastFrameTime = 0
    let pointer: Point | null = null

    const draw = (animate: boolean, frameScale = 1) => {
      context.clearRect(0, 0, width, height)

      if (animate) {
        particles.forEach((particle) => {
          particle.phase += particle.twinkleSpeed * frameScale

          if (pointer && desktopPointerQuery.matches) {
            const dx = particle.x - pointer.x
            const dy = particle.y - pointer.y
            const distance = Math.hypot(dx, dy)
            if (distance > 0 && distance < 170) {
              const force = (1 - distance / 170) * 0.005 * frameScale
              particle.vx += (dx / distance) * force
              particle.vy += (dy / distance) * force
            }
          }

          particle.curvePhase += particle.curveSpeed * frameScale
          particle.vx += Math.cos(particle.curvePhase) * particle.curveStrength * frameScale
          particle.vy += Math.sin(particle.curvePhase * 0.83) * particle.curveStrength * frameScale
          const damping = Math.pow(0.999, frameScale)
          particle.vx = Math.max(-0.32, Math.min(0.32, particle.vx * damping))
          particle.vy = Math.max(-0.32, Math.min(0.32, particle.vy * damping))
          particle.x += particle.vx * frameScale
          particle.y += particle.vy * frameScale

          if (particle.x < 0 || particle.x > width) particle.vx *= -1
          if (particle.y < 0 || particle.y > height) particle.vy *= -1
          particle.x = Math.max(0, Math.min(width, particle.x))
          particle.y = Math.max(0, Math.min(height, particle.y))
        })
      }

      for (let first = 0; first < particles.length; first += 1) {
        const particle = particles[first]
        const color = particle.color

        for (let second = first + 1; second < particles.length; second += 1) {
          const other = particles[second]
          const distance = Math.hypot(particle.x - other.x, particle.y - other.y)
          if (distance >= linkDistance) continue

          const opacity = (1 - distance / linkDistance) * 0.18
          context.beginPath()
          context.moveTo(particle.x, particle.y)
          context.lineTo(other.x, other.y)
          context.strokeStyle = `rgba(${color}, ${opacity})`
          context.lineWidth = 0.7
          context.stroke()
        }

        if (animate && particle.trail) {
          context.beginPath()
          context.moveTo(particle.x - particle.vx * 12, particle.y - particle.vy * 12)
          context.lineTo(particle.x, particle.y)
          context.strokeStyle = `rgba(${color}, ${particle.alpha * 0.16})`
          context.lineWidth = Math.max(0.65, particle.radius * 0.35)
          context.stroke()
        }

        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        const twinkle = 0.68 + (Math.sin(particle.phase) + 1) * 0.16
        context.fillStyle = `rgba(${color}, ${particle.alpha * twinkle})`
        if (particle.radius > 2.4) {
          context.shadowColor = `rgba(${color}, .45)`
          context.shadowBlur = 7
        }
        context.fill()
        context.shadowBlur = 0
      }
    }

    const canAnimate = () =>
      !reducedMotionQuery.matches && isInView && !document.hidden

    const animate = (timestamp: number) => {
      frameId = 0
      if (!canAnimate()) return
      const frameScale = lastFrameTime === 0
        ? 1
        : Math.min((timestamp - lastFrameTime) / (1000 / 60), 2.5)
      lastFrameTime = timestamp
      draw(true, frameScale)
      frameId = window.requestAnimationFrame(animate)
    }

    const startAnimation = () => {
      if (frameId === 0 && canAnimate()) {
        frameId = window.requestAnimationFrame(animate)
      }
    }

    const stopAnimation = () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      }
      lastFrameTime = 0
    }

    const resizeCanvas = () => {
      const bounds = background.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

      const isMobile = window.matchMedia('(max-width: 700px)').matches
      const particleCount = global
        ? isMobile ? 38 : 76
        : isMobile ? 25 : 60
      particles = particles.slice(0, particleCount)
      while (particles.length < particleCount) {
        particles.push(createParticle(width, height))
      }

      draw(false)
      startAnimation()
    }

    const updatePointerSpotlight = (event: PointerEvent) => {
      if (
        !desktopPointerQuery.matches ||
        event.pointerType !== 'mouse' ||
        reducedMotionQuery.matches ||
        width === 0 ||
        height === 0
      ) return

      const bounds = background.getBoundingClientRect()
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
      if (pointerFrameId !== 0) return

      pointerFrameId = window.requestAnimationFrame(() => {
        pointerFrameId = 0
        if (!pointer) return
        background.style.setProperty('--mx', `${pointer.x}px`)
        background.style.setProperty('--my', `${pointer.y}px`)
        background.style.setProperty('--px', `${((pointer.x / width) - 0.5) * 18}px`)
        background.style.setProperty('--py', `${((pointer.y / height) - 0.5) * 14}px`)
        background.style.setProperty('--px-soft', `${((pointer.x / width) - 0.5) * 7}px`)
        background.style.setProperty('--py-soft', `${((pointer.y / height) - 0.5) * 5}px`)
      })
    }

    const clearPointerSpotlight = () => {
      pointer = null
      if (pointerFrameId !== 0) {
        window.cancelAnimationFrame(pointerFrameId)
        pointerFrameId = 0
      }
      background.style.setProperty('--mx', '50%')
      background.style.setProperty('--my', '50%')
      background.style.setProperty('--px', '0px')
      background.style.setProperty('--py', '0px')
      background.style.setProperty('--px-soft', '0px')
      background.style.setProperty('--py-soft', '0px')
    }

    const updateMotionPreference = () => {
      if (reducedMotionQuery.matches) {
        stopAnimation()
        clearPointerSpotlight()
        draw(false)
      } else {
        startAnimation()
      }
    }

    const updateVisibility = () => {
      if (document.hidden) {
        stopAnimation()
      } else if (reducedMotionQuery.matches) {
        draw(false)
      } else {
        startAnimation()
      }
    }

    const resizeObserver = new ResizeObserver(resizeCanvas)
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting
        if (isInView) {
          if (reducedMotionQuery.matches) draw(false)
          else startAnimation()
        } else {
          stopAnimation()
        }
      },
      { threshold: 0.01 },
    )

    resizeObserver.observe(background)
    intersectionObserver.observe(background)
    heroSection.addEventListener('pointermove', updatePointerSpotlight, { passive: true })
    heroSection.addEventListener('pointerleave', clearPointerSpotlight, { passive: true })
    document.addEventListener('visibilitychange', updateVisibility)
    reducedMotionQuery.addEventListener('change', updateMotionPreference)
    window.addEventListener('resize', resizeCanvas, { passive: true })

    return () => {
      stopAnimation()
      if (pointerFrameId !== 0) window.cancelAnimationFrame(pointerFrameId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      heroSection.removeEventListener('pointermove', updatePointerSpotlight)
      heroSection.removeEventListener('pointerleave', clearPointerSpotlight)
      document.removeEventListener('visibilitychange', updateVisibility)
      reducedMotionQuery.removeEventListener('change', updateMotionPreference)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [global])

  return (
    <div className={`hero-background${global ? ' hero-background-global' : ''}`} ref={backgroundRef} aria-hidden="true">
      {!global && (
        <>
          <span className="hero-galaxy" />
          <span className="hero-blob hero-blob-violet" />
          <span className="hero-blob hero-blob-cyan" />
          <span className="hero-blob hero-blob-blue" />
          <span className="hero-blob hero-blob-left" />
          <span className="hero-galaxy-sphere sphere-cyan-top" />
          <span className="hero-galaxy-sphere sphere-violet-left" />
          <span className="hero-galaxy-sphere sphere-cyan-bottom" />
          <span className="hero-galaxy-sphere sphere-blue-right" />
          <span className="hero-galaxy-sphere hero-extra-planet hero-extra-planet-one" />
          <span className="hero-galaxy-sphere hero-extra-planet hero-extra-planet-two" />
          <span className="hero-galaxy-sphere hero-extra-planet hero-extra-planet-three" />
          <span className="hero-galaxy-sphere hero-extra-planet hero-extra-planet-four" />
          <span className="hero-galaxy-sphere hero-extra-planet hero-extra-planet-five" />
        </>
      )}
      <canvas className="hero-background-canvas" />
    </div>
  )
}
