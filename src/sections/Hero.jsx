import { useRef } from 'react'
import { identity, stats, findings } from '../data/content'
import Halftone from '../components/Halftone'
import Magnetic from '../components/Magnetic'

const PICKS = ['01', '05', '02']

export default function Hero() {
  const ledgerRef = useRef(null)

  const picks = PICKS
    .map((id) => ({ id, finding: findings.find((f) => f.id === id) }))
    .filter((p) => p.finding)

  const onLedgerMove = (event) => {
    if (event.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ledgerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${(-py * 4).toFixed(2)}deg) rotateY(${(px * 4).toFixed(2)}deg)`
  }

  const resetLedger = () => {
    if (ledgerRef.current) ledgerRef.current.style.transform = ''
  }

  return (
    <header className="hero" id="top">
      <Halftone tone="light" className="hero-halftone" />
      <div className="wrap">
        <div className="hero-meta">
          <span>Security researcher</span>
          <span className="dot" aria-hidden="true">/</span>
          <span>Bug-bounty hunter</span>
          <span className="dot" aria-hidden="true">/</span>
          <span>{identity.location}</span>
          <span className="dot" aria-hidden="true">/</span>
          <span>{identity.started}</span>
          <span className="open">Open to work</span>
        </div>

        <h1 className="h1 hero-title">
          I break the trust{' '}
          <br />
          between <span className="cut">services</span>.
        </h1>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-sub">
              I’m {identity.fullName}, a cybersecurity researcher and bug bounty hunter based in Nepal.
              I focus on web and API security, authentication, access control, and server-side trust.
              I test within authorized research programs and report findings responsibly.
            </p>

            <div className="hero-actions">
              <Magnetic as="a" className="btn" href="#record">Read the record</Magnetic>
              <Magnetic as="a" className="hero-link" href="#advisories">Public advisories</Magnetic>
            </div>
          </div>

          <aside
            className="ledger"
            aria-label="Selected cases"
            ref={ledgerRef}
            onPointerMove={onLedgerMove}
            onPointerLeave={resetLedger}
          >
            <div className="ledger-head">
              <span>Case file / 2026</span>
              <b>{findings.length} findings</b>
            </div>

            {picks.map((pick) => (
              <a className="ledger-row" key={pick.id} href={`#case-${pick.id}`}>
                <span className="ledger-idx">{pick.id}</span>
                <span className="ledger-title">{pick.finding.title}</span>
              </a>
            ))}

            <div className="ledger-foot">
              <span>{findings.length} findings, titles only</span>
              <a href="#record">Open the record</a>
            </div>
            <div className="ledger-note">
              Published advisory:{' '}
              <a
                href="https://github.com/sidclawhq/mcp-guard/security/advisories/GHSA-3wv6-xgp3-3g62"
                target="_blank"
                rel="noreferrer"
              >
                GHSA-3wv6-xgp3-3g62
              </a>
            </div>
          </aside>

          <div className="hero-stats">
            {stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <b>{stat.value}</b>
                <span>{stat.label}</span>
                <small>{stat.sub}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
