import { useEffect } from 'react'
import Nav from './components/Nav'
import Marquee from './components/Marquee'
import Cursor from './components/Cursor'
import TapRipple from './components/TapRipple'
import Hero from './sections/Hero'
import Record from './sections/Record'
import Statement from './sections/Statement'
import Focus from './sections/Focus'
import Advisories from './sections/Advisories'
import Technical from './sections/Technical'
import Writing from './sections/Writing'
import Contact, { Footer } from './sections/Contact'

export default function App() {
  useEffect(() => {
    const sections = [...document.querySelectorAll('main .section, main .contact')]
    if (!sections.length) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('in'))
      return
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('in')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.01 })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Marquee />
        <Record />
        <Statement />
        <Focus />
        <Advisories />
        <Technical />
        <Writing />
        <Contact />
      </main>
      <Footer />
      <Cursor />
      <TapRipple />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
