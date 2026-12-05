import { useEffect, useRef } from 'react'

export default function Cursor() {
  const ringRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ring = ringRef.current
    const dot = dotRef.current
    if (!ring || !dot) return

    let tx = -100
    let ty = -100
    let rx = tx
    let ry = ty
    let dx = tx
    let dy = ty
    let raf = 0

    const render = () => {
      rx += (tx - rx) * 0.16
      ry += (ty - ry) * 0.16
      dx += (tx - dx) * 0.52
      dy += (ty - dy) * 0.52
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      dot.style.transform = `translate3d(${dx}px, ${dy}px, 0)`
      const settled = Math.abs(tx - rx) < 0.15 && Math.abs(ty - ry) < 0.15
        && Math.abs(tx - dx) < 0.15 && Math.abs(ty - dy) < 0.15
      raf = settled ? 0 : requestAnimationFrame(render)
    }

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(render)
    }

    const onMove = (event) => {
      tx = event.clientX
      ty = event.clientY
      ring.classList.add('is-visible')
      dot.classList.add('is-visible')
      wake()
    }

    const onOver = (event) => {
      const target = event.target
      const active = target instanceof Element
        && !!target.closest('a, button, summary, [data-magnetic]')
      ring.classList.toggle('is-active', active)
    }

    const onDown = () => ring.classList.add('is-down')
    const onUp = () => ring.classList.remove('is-down')
    const onLeave = () => {
      ring.classList.remove('is-visible', 'is-down')
      dot.classList.remove('is-visible')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('pointerup', onUp)
    document.documentElement.addEventListener('pointerleave', onLeave)

    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div className="cursor" aria-hidden="true">
      <span ref={ringRef} className="cursor-ring" />
      <span ref={dotRef} className="cursor-dot" />
    </div>
  )
}
