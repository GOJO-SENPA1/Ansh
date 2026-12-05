import { useEffect, useRef, useState } from 'react'
import { useNavState } from '../hooks'
import Magnetic from './Magnetic'

const LINKS = [
  { id: 'record', label: 'Record' },
  { id: 'method', label: 'Method' },
  { id: 'advisories', label: 'Advisories' },
  { id: 'writing', label: 'Writing' },
]

const MAIL = 'mailto:anshbohara10@proton.me?subject=Reaching%20out'

export default function Nav() {
  const { scrolled, hidden, progress, active } = useNavState()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)
  const navRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButton.current?.focus()
    }
    const onOutside = (event) => {
      if (!navRef.current?.contains(event.target)) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('click', onOutside)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onOutside)
    }
  }, [menuOpen])

  return (
    <nav
      ref={navRef}
      className={`nav ${scrolled ? 'scrolled' : ''} ${hidden && !menuOpen ? 'hidden' : ''}`}
      aria-label="Primary"
    >
      <div className="wrap nav-inner">
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
          Ansh Bohara<em>.</em>
        </a>

        <div className="nav-links">
          {LINKS.map((link) => (
            <a
              key={link.id}
              className={`nav-link ${active === link.id ? 'active' : ''}`}
              href={`#${link.id}`}
              aria-current={active === link.id ? 'location' : undefined}
            >
              {link.label}
            </a>
          ))}
          <Magnetic as="a" className="nav-cta" href={MAIL}>Email me</Magnetic>
        </div>

        <div className="nav-mobile">
          <a className="nav-mobile-mail" href={MAIL} onClick={() => setMenuOpen(false)}>Email</a>
          <button
            ref={menuButton}
            type="button"
            className="nav-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="nav-sheet"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <div className="nav-sheet" id="nav-sheet" hidden={!menuOpen}>
        <div className="wrap">
            {LINKS.map((link) => (
              <a
                key={link.id}
                className={`nav-sheet-link ${active === link.id ? 'active' : ''}`}
                href={`#${link.id}`}
                aria-current={active === link.id ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          <a className="nav-sheet-link" href={MAIL} onClick={() => setMenuOpen(false)}>
            Email me
          </a>
        </div>
      </div>

      <span
        className="nav-progress"
        style={{ '--progress': `${progress}%` }}
        aria-hidden="true"
      />
    </nav>
  )
}
