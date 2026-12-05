import { useEffect, useRef, useState } from 'react'
import { social } from '../data/content'
import Halftone from '../components/Halftone'
import Magnetic from '../components/Magnetic'
import FooterWordmark from '../components/FooterWordmark'

const EMAIL = 'anshbohara10@proton.me'
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('Reaching out')}`

export default function Contact() {
  const [copyState, setCopyState] = useState('idle')
  const timer = useRef(null)

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
    if (timer.current) clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopyState('idle'), 5000)
  }

  return (
    <section className="contact" id="contact">
      <Halftone tone="dark" className="contact-halftone" />
      <div className="wrap">
        <p className="kicker"><b>06</b> Contact</p>
        <h2 style={{ marginTop: 'var(--s-4)' }}>
          Let’s find what’s <span className="cut">missing</span>.
        </h2>
        <p className="contact-sub">
          Hiring, a research collaboration, a private program invite, or a good argument
          about an auth flow. I read everything. Based in Nepal, working remote.
        </p>

        <div className="contact-actions">
          <Magnetic as="a" className="btn btn-paper" href={MAILTO}>Email me</Magnetic>
          <Magnetic as="button" className="btn btn-outline-paper" type="button" onClick={copy}>
            {copyState === 'copied' ? 'Copied' : copyState === 'error' ? 'Copy failed' : 'Copy email'}
          </Magnetic>
          <span className="sr-only" role="status">
            {copyState === 'copied'
              ? 'Email copied to clipboard'
              : copyState === 'error'
                ? 'Copy failed. Email anshbohara10@proton.me.'
                : ''}
          </span>
        </div>

        <nav className="social" aria-label="Profiles">
          {social.map((item) => (
            <a
              key={item.label}
              href={item.href}
              {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              {item.label}
              <span>{item.handle}</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <FooterWordmark />
        <div className="footer-bottom">
          <span>© 2026 Ansh Bohara</span>
          <span>React and Vite. No trackers, no cookies.</span>
          <span>
            <a href="https://github.com/GOJO-SENPA1" target="_blank" rel="noreferrer">GitHub</a>
            {' · '}
            <a href="https://medium.com/@anshbohra10" target="_blank" rel="noreferrer">Medium</a>
            {' · '}
            <a href="#top">Back to top</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
