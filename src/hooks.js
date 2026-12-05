import { useEffect, useRef, useState } from 'react'

// Nav: border on scroll, hide on scroll down, progress line.
export function useNavState() {
  const [state, setState] = useState({ scrolled: false, hidden: false, progress: 0 })
  const [active, setActive] = useState('')

  useEffect(() => {
    let lastY = window.scrollY
    let frame = 0

    const read = () => {
      frame = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0
      const down = y > lastY + 4
      const up = y < lastY - 4

      setState((prev) => {
        const hidden = y < 120 ? false : down ? true : up ? false : prev.hidden
        if (prev.scrolled === (y > 8) && prev.hidden === hidden && Math.abs(prev.progress - progress) < 0.5) {
          return prev
        }
        return { scrolled: y > 8, hidden, progress }
      })

      lastY = y
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    read()

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    const ids = ['record', 'method', 'advisories', 'writing']
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        setActive(visible[0]?.target.id || '')
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5, 1] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return { ...state, active }
}

// Statement: on desktop the pinned section lights each word as it scrolls.
// On mobile the statement is static, so the words light in sequence when it
// enters. Reduced motion lights everything at once.
export function useWordFill(pinRef, wordsRef) {
  const litCount = useRef(-1)

  useEffect(() => {
    const pin = pinRef.current
    const words = wordsRef.current
    if (!pin || !words) return

    const nodes = Array.from(words.querySelectorAll('.word'))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let mobileTimer = 0
    let mobileObserver = null

    const lightAll = () => nodes.forEach((n) => n.classList.add('lit'))

    const read = () => {
      frame = 0
      if (reduce.matches) return

      const rect = pin.getBoundingClientRect()
      const travel = rect.height - window.innerHeight
      const progress = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0
      const eased = Math.min(1, progress / 0.88)
      const count = Math.min(nodes.length, Math.floor(eased * nodes.length))

      if (count === litCount.current) return
      nodes.forEach((n, i) => n.classList.toggle('lit', i < count))
      litCount.current = count
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }

    const lightSequence = () => {
      nodes.forEach((n) => n.classList.remove('lit'))
      litCount.current = 0
      let index = 0
      mobileTimer = window.setInterval(() => {
        if (index >= nodes.length) {
          window.clearInterval(mobileTimer)
          mobileTimer = 0
          return
        }
        nodes[index].classList.add('lit')
        index += 1
        litCount.current = index
      }, 70)
    }

    if (reduce.matches) {
      lightAll()
    } else if (window.innerWidth < 1024) {
      if (typeof IntersectionObserver === 'undefined') {
        lightAll()
      } else {
        mobileObserver = new IntersectionObserver(([entry]) => {
          if (!entry.isIntersecting) return
          lightSequence()
          mobileObserver.disconnect()
        }, { threshold: 0.35 })
        mobileObserver.observe(words)
      }
    } else {
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onScroll, { passive: true })
      read()
    }

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (mobileObserver) mobileObserver.disconnect()
      if (mobileTimer) clearInterval(mobileTimer)
    }
  }, [pinRef, wordsRef])
}
