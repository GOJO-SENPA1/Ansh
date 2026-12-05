import { useEffect, useRef } from 'react'

export default function TapRipple() {
  const layerRef = useRef(null)

  useEffect(() => {
    const layer = layerRef.current
    if (!layer) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(hover: none)').matches) return

    const onPointerDown = (event) => {
      if (event.pointerType !== 'touch') return
      const ripple = document.createElement('span')
      ripple.className = 'tap-ripple'
      ripple.style.left = `${event.clientX}px`
      ripple.style.top = `${event.clientY}px`
      layer.appendChild(ripple)
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true })
    }

    document.addEventListener('pointerdown', onPointerDown, { passive: true })
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [])

  return <div className="tap-layer" ref={layerRef} aria-hidden="true" />
}
