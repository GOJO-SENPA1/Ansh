import { useEffect, useRef } from 'react'

const TEXT = 'ANSH BOHARA'

export default function FooterWordmark() {
  const wrapRef = useRef(null)
  const textRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const text = textRef.current
    const canvas = canvasRef.current
    if (!wrap || !text || !canvas) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let dpr = 1
    let dots = []
    let ctx = null
    let raf = 0
    let running = false
    let visible = false
    let started = false
    let startedAt = 0
    let last = 0
    let pointer = null
    let splitX = 0

    const fit = () => {
      let size = 100
      for (let i = 0; i < 6; i += 1) {
        text.style.fontSize = `${size}px`
        const measured = text.getBoundingClientRect().width
        if (!measured) break
        const next = size * (wrap.clientWidth / measured)
        if (Math.abs(next - size) < 0.5) {
          size = next
          break
        }
        size = next
      }
      text.style.fontSize = `${Math.max(24, size)}px`
    }

    const paint = (final = false) => {
      if (!ctx) return
      ctx.clearRect(0, 0, width, height)
      if (!dots.length) return

      const elapsed = final || reduce.matches ? 2.2 : started ? (performance.now() - startedAt) / 1000 : 0

      for (const dot of dots) {
        const local = Math.min(1, Math.max(0, (elapsed - dot.delay) / 1.1))
        const eased = 1 - Math.pow(1 - local, 3)
        const x = dot.sx + (dot.x - dot.sx) * eased
        const y = dot.sy + (dot.y - dot.sy) * eased
        let radius = dot.r * (0.25 + 0.75 * eased)

        if (eased > 0.98) {
          radius += Math.sin(elapsed * 1.3 + dot.x * 0.03 + dot.y * 0.02) * 0.32
          if (pointer) {
            const pull = Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / 120)
            radius += pull * 1.8
          }
        }

        const alpha = Math.max(0, Math.min(1, eased * (0.55 + dot.r * 0.2)))
        ctx.fillStyle = dot.accent
          ? `rgba(228, 105, 79, ${alpha})`
          : `rgba(244, 241, 232, ${alpha})`
        ctx.beginPath()
        ctx.arc(x, y, Math.max(0.1, radius), 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = (time) => {
      if (!running) return
      if (time - last > 33) {
        paint()
        last = time
      }
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      if (running || !visible || reduce.matches) return
      running = true
      if (!started) {
        started = true
        startedAt = performance.now()
      }
      last = 0
      raf = requestAnimationFrame(loop)
    }

    const stop = () => {
      running = false
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    }

    const build = () => {
      fit()
      const rect = wrap.getBoundingClientRect()
      width = Math.max(1, Math.round(rect.width))
      height = Math.max(1, Math.round(rect.height))
      dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      if (!ctx) ctx = canvas.getContext('2d')
      if (!ctx) return
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const computed = getComputedStyle(text)
      const size = parseFloat(computed.fontSize)
      const family = computed.fontFamily
      const off = document.createElement('canvas')
      off.width = Math.round(width * dpr)
      off.height = Math.round(height * dpr)
      const octx = off.getContext('2d')
      if (!octx) return
      octx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const font = (fs) => `500 ${fs}px ${family}`
      let fs = size
      octx.font = font(fs)
      octx.letterSpacing = `${-0.045 * fs}px`
      let measured = octx.measureText(TEXT).width
      if (measured > width && measured > 0) {
        fs *= width / measured
        octx.font = font(fs)
        octx.letterSpacing = `${-0.045 * fs}px`
        measured = octx.measureText(TEXT).width
      }

      octx.fillStyle = '#fff'
      octx.textBaseline = 'alphabetic'
      octx.fillText(TEXT, 0, height * 0.9)
      splitX = octx.measureText('ANSH ').width

      const data = octx.getImageData(0, 0, off.width, off.height).data
      const step = width < 640 ? 2 : 4
      dots = []

      for (let y = step / 2; y < height; y += step) {
        for (let x = step / 2; x < width; x += step) {
          const alpha = data[(Math.round(y * dpr) * off.width + Math.round(x * dpr)) * 4 + 3]
          if (alpha < 120) continue
          const seed = ((x * 73856093) ^ (y * 19349663)) >>> 0
          const rnd = (seed % 1000) / 1000
          dots.push({
            x,
            y,
            sx: x + (rnd - 0.5) * 110,
            sy: y - 40 - rnd * 90,
            delay: (x / width) * 0.25 + rnd * 0.2,
            r: 0.45 + (alpha / 255) * 1.35,
            accent: x > splitX,
          })
        }
      }

      wrap.classList.add('halftone-ready')
      paint(reduce.matches)
      if (visible && !reduce.matches) start()
    }

    const onPointer = (event) => {
      if (reduce.matches) return
      if (event.pointerType !== 'mouse' && event.pointerType !== 'touch' && event.pointerType !== 'pen') return
      const rect = wrap.getBoundingClientRect()
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top }
      start()
    }

    const onLeave = () => { pointer = null }
    const onUp = () => { pointer = null }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else stop()
    }, { threshold: 0.2 })
    observer.observe(wrap)

    const resizeObserver = new ResizeObserver(() => {
      if (!document.hidden) build()
    })
    resizeObserver.observe(wrap)

    const onReduce = () => {
      if (reduce.matches) {
        stop()
        pointer = null
        paint(true)
      } else {
        start()
      }
    }

    build()
    if (document.fonts?.ready) document.fonts.ready.then(() => build())

    wrap.addEventListener('pointermove', onPointer, { passive: true })
    wrap.addEventListener('pointerdown', onPointer, { passive: true })
    wrap.addEventListener('pointerleave', onLeave)
    wrap.addEventListener('pointerup', onUp)
    wrap.addEventListener('pointercancel', onUp)
    reduce.addEventListener?.('change', onReduce)

    return () => {
      stop()
      observer.disconnect()
      resizeObserver.disconnect()
      wrap.removeEventListener('pointermove', onPointer)
      wrap.removeEventListener('pointerdown', onPointer)
      wrap.removeEventListener('pointerleave', onLeave)
      wrap.removeEventListener('pointerup', onUp)
      wrap.removeEventListener('pointercancel', onUp)
      reduce.removeEventListener?.('change', onReduce)
    }
  }, [])

  return (
    <p className="footer-mark" ref={wrapRef}>
      <span className="sr-only">Ansh Bohara</span>
      <span className="footer-mark-text" ref={textRef} aria-hidden="true">ANSH <em>BOHARA</em></span>
      <canvas className="footer-mark-canvas" ref={canvasRef} aria-hidden="true" />
    </p>
  )
}
