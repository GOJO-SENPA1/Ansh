import { writeups } from '../data/content'
import { formatDate } from '../lib'

export default function Writing() {
  return (
    <section className="section" id="writing">
      <div className="wrap">
        <p className="kicker"><b>05</b> Writing</p>
        <h2 className="h2" style={{ marginTop: 'var(--s-4)' }}>Field notes.</h2>
        <p className="lede" style={{ marginTop: 'var(--s-4)' }}>
          Published on Medium. Titles only here. The articles carry the detail.
        </p>

        <div className="write-list" style={{ marginTop: 'var(--s-12)' }}>
          {writeups.map((item, index) => (
            <a
              className="write-row"
              key={item.href}
              style={{ '--i': index }}
              href={item.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className="write-date">
                {formatDate(item.date)}
                {item.kind === 'essay' ? ' · essay' : ''}
              </span>
              <h3 className="write-title">{item.title}</h3>
              <span className="write-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
