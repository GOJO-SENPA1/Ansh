import { useEffect, useRef } from 'react'

const smoothstep = (edge0, edge1, value) => {
  const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

export default function Halftone({ tone = 'light', className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const parent = canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    if (!canvas || !parent || !ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let dpr = 1
    let raf = 0
    let running = false
    let visible = false
    let pointer = null
    let last = 0

    const resize = () => {
      const rect = parent.getBoundingClientRect()
      width = Math.max(1, Math.round(rect.width))
      height = Math.max(1, Math.round(rect.height))
      dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(0)
    }

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height)
      const step = width < 640 ? 18 : 14
      const dark = tone === 'dark'

      for (let y = step / 2; y < height; y += step) {
        for (let x = step / 2; x < width; x += step) {
          const nx = x / width
          const ny = y / height
          const edge = Math.max(Math.abs(nx - 0.5), Math.abs(ny - 0.5)) * 2
          const edgeFactor = smoothstep(0.38, 0.95, edge)
          const wave = 0.5 + 0.5 * Math.sin(nx * 8.5 + time * 0.00024) * Math.cos(ny * 7.2 - time * 0.00018)

          let radius = 0.55 + wave * 2.1 * (0.35 + 0.65 * edgeFactor)
          let alpha = 0.26 * edgeFactor

          if (pointer) {
            const pull = Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / 260)
            radius += pull * 2.4
            alpha = Math.max(alpha, pull * 0.6)
          }

          if (alpha < 0.012) continue

          const accent = (Math.floor(x / step) * 7 + Math.floor(y / step) * 13) % 31 === 0
          const base = dark ? 0.5 : 0.44
          const a = Math.min(0.55, alpha * base * (accent ? 1.55 : 1))
          ctx.fillStyle = accent
            ? dark
              ? `rgba(228, 105, 79, ${a})`
              : `rgba(194, 58, 34, ${a})`
            : dark
              ? `rgba(244, 241, 232, ${a})`
              : `rgba(23, 21, 18, ${a})`
          ctx.beginPath()
          ctx.arc(x, y, Math.min(radius, 4), 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const loop = (time) => {
      if (!running) return
      if (time - last > 33) {
        draw(time)
        last = time
      }
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      if (running || !visible || reduce.matches) return
      running = true
      last = 0
      raf = requestAnimationFrame(loop)
    }

    const stop = () => {
      running = false
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    }

    const onPointer = (event) => {
      if (reduce.matches) return
      if (event.pointerType !== 'mouse' && event.pointerType !== 'touch' && event.pointerType !== 'pen') return
      const rect = parent.getBoundingClientRect()
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top }
      start()
    }

    const onLeave = () => { pointer = null }
    const onUp = () => { pointer = null }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else stop()
    }, { threshold: 0 })

    const resizeObserver = new ResizeObserver(resize)
    const onVisibility = () => {
      if (document.hidden) stop()
      else if (visible) start()
    }
    const onReduce = () => {
      if (reduce.matches) {
        stop()
        pointer = null
        draw(0)
      } else {
        start()
      }
    }

    resize()
    observer.observe(parent)
    resizeObserver.observe(parent)
    parent.addEventListener('pointermove', onPointer, { passive: true })
    parent.addEventListener('pointerdown', onPointer, { passive: true })
    parent.addEventListener('pointerleave', onLeave)
    parent.addEventListener('pointerup', onUp)
    parent.addEventListener('pointercancel', onUp)
    document.addEventListener('visibilitychange', onVisibility)
    reduce.addEventListener?.('change', onReduce)

    return () => {
      stop()
      observer.disconnect()
      resizeObserver.disconnect()
      parent.removeEventListener('pointermove', onPointer)
      parent.removeEventListener('pointerdown', onPointer)
      parent.removeEventListener('pointerleave', onLeave)
      parent.removeEventListener('pointerup', onUp)
      parent.removeEventListener('pointercancel', onUp)
      document.removeEventListener('visibilitychange', onVisibility)
      reduce.removeEventListener?.('change', onReduce)
    }
  }, [tone])

  return <canvas ref={canvasRef} className={`halftone ${className}`} aria-hidden="true" />
}
