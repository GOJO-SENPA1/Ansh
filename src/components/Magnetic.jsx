import { useRef } from 'react'

export default function Magnetic({ as: Tag = 'a', className = '', children, ...props }) {
  const ref = useRef(null)

  const onPointerMove = (event) => {
    if (event.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.22
    const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.3
    el.style.transform = `translate(${dx}px, ${dy}px)`
  }

  const reset = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <Tag
      ref={ref}
      className={className}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      {...props}
    >
      {children}
    </Tag>
  )
}
