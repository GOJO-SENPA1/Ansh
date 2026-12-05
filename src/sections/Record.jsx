import { findings } from '../data/content'

export default function Record() {
  return (
    <section className="section" id="record">
      <div className="wrap">
        <div className="record-intro">
          <div>
            <p className="kicker"><b>01</b> Findings</p>
            <h2 className="h2" style={{ marginTop: 'var(--s-4)' }}>The record.</h2>
            <p className="lede" style={{ marginTop: 'var(--s-4)' }}>
              {findings.length} finding titles. The details, targets, severities, and
              per-program outcomes stay private.
            </p>
          </div>
          <p className="small" style={{ maxWidth: '34ch' }}>
            Public open-source disclosures are named below. Private-program results are not.
          </p>
        </div>

        <div className="cases">
          {findings.map((f, index) => (
            <article
              className="case"
              id={`case-${f.id}`}
              key={f.id}
              aria-labelledby={`case-title-${f.id}`}
              style={{ '--i': index }}
            >
              <div className="case-row">
                <span className="case-idx">{f.id}</span>
                <h3 className="case-title" id={`case-title-${f.id}`}>{f.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
