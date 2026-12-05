import { disclosures } from '../data/content'

export default function Advisories() {
  return (
    <section className="section" id="advisories">
      <div className="wrap">
        <p className="kicker"><b>03</b> Advisories</p>
        <h2 className="h2" style={{ marginTop: 'var(--s-4)' }}>Public disclosures.</h2>
        <p className="lede" style={{ marginTop: 'var(--s-4)' }}>
          Published open-source work is named and linked. Private-program results stay private.
        </p>

        <div className="adv-list" style={{ marginTop: 'var(--s-12)' }}>
          {disclosures.map((item, index) => (
            <article className="adv" key={item.id} style={{ '--i': index }}>
              <div>
                <div className="adv-id">
                  {item.href
                    ? <a href={item.href} target="_blank" rel="noreferrer">{item.id}</a>
                    : item.id}
                </div>
                <div className="adv-pkg">{item.pkg}</div>
                <div className="adv-eco">{item.eco}</div>
              </div>

              <div>
                <h3 className="adv-title">{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
