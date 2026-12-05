import { identity, stats, findings } from '../data/content'

const PICKS = ['01', '05', '02']

export default function Hero() {
  const picks = PICKS
    .map((id) => ({ id, finding: findings.find((f) => f.id === id) }))
    .filter((p) => p.finding)

  return (
    <header className="hero" id="top">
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
              Authentication, access control, and server-side trust. I find the missing check,
              prove it with two accounts, and report only what an attacker can do with it.
            </p>

            <div className="hero-actions">
              <a className="btn" href="#record">Read the record</a>
              <a className="hero-link" href="#advisories">Public advisories</a>
            </div>
          </div>

          <aside className="ledger" aria-label="Selected cases">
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
