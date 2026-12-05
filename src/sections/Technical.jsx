import { capabilities, tools, platforms, current, identity } from '../data/content'

const MAX = Math.max(...capabilities.map((c) => c.count))

export default function Technical() {
  return (
    <section className="section" id="technical">
      <div className="wrap">
        <p className="kicker"><b>04</b> Technical</p>
        <h2 className="h2" style={{ marginTop: 'var(--s-4)' }}>What I actually work on.</h2>
        <p className="lede" style={{ marginTop: 'var(--s-4)' }}>
          The bars are aggregate counts from the private record. No per-program breakdown.
        </p>

        <div className="tech-grid" style={{ marginTop: 'var(--s-12)' }}>
          <div>
            <p className="tech-sub">Classes, aggregate counts</p>
            {capabilities.map((item, i) => (
              <div className="cap-row" key={item.key} style={{ '--i': i }}>
                <div className="cap-top">
                  <span className="cap-label">{item.label}</span>
                  <span className="cap-count">{item.count}</span>
                </div>
                <div className="cap-track" aria-hidden="true">
                  <div className="cap-fill" style={{ '--w': `${(item.count / MAX) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div>
            <div className="tech-block">
              <h3>Toolkit</h3>
              <p className="tool-line">{tools.join(', ')}.</p>
            </div>
            <div className="tech-block">
              <h3>Platforms</h3>
              <p className="platform-line">{platforms.join(' · ')}</p>
            </div>
            <div className="tech-block">
              <h3>Focus</h3>
              <p className="platform-line">
                Authentication and JWT, access control, tenant isolation, XSS,
                SSRF and cloud metadata, business logic, command injection,
                and the security of AI tooling.
              </p>
            </div>
            <div className="tech-block">
              <h3>Based</h3>
              <p className="platform-line">{identity.location}. {identity.started}.</p>
            </div>
          </div>
        </div>

        <div className="current">
          <div className="current-head">
            <h3>In flight</h3>
            <p className="small">Program names withheld until disclosure clears.</p>
          </div>

          {current.map((item, i) => (
            <article className="cur-row" key={`${item.surface}-${item.platform}`} aria-labelledby={`cur-${i}`} style={{ '--i': i }}>
              <h4 className="cur-surface" id={`cur-${i}`}>{item.surface}</h4>
              <span className="cur-meta">{item.platform}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
