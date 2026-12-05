import { about, method, platforms, identity } from '../data/content'
import Flow from '../components/Flow'

export default function Focus() {
  return (
    <section className="section" id="method">
      <div className="wrap">
        <p className="kicker"><b>02</b> Method</p>
        <h2 className="h2" style={{ marginTop: 'var(--s-4)', marginBottom: 'var(--s-12)' }}>
          Model first. Then break one assumption.
        </h2>

        <div className="focus-grid">
          <div className="about">
            {about.map((paragraph, i) => <p key={paragraph} style={{ '--i': i }}>{paragraph}</p>)}
            <div className="about-meta">
              <span>{platforms.slice(0, 4).join(' · ')}</span>
              <span>{identity.location}</span>
              <span>{identity.started}</span>
            </div>
          </div>

          <div className="method">
            {method.map((step, i) => (
              <div className="method-row" key={step.k} style={{ '--i': i }}>
                <span className="method-k">{step.k}</span>
                <div>
                  <h3 className="method-t">{step.title}</h3>
                  <p className="method-b">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Flow />
      </div>
    </section>
  )
}
