import { useEffect, useRef, useState } from 'react'

const INPUTS = [
  { k: 'Surface', t: 'Map the auth boundary', d: 'Roles, tenants, sessions.' },
  { k: 'Theory', t: 'Name the shortcut', d: 'The check that only runs on one path.' },
  { k: 'Proof', t: 'Two accounts', d: 'Cross the line, then re-check as the other user.' },
]

const OUTCOMES = [
  { k: 'Read', t: 'Data they did not own', d: 'Records, PII, tokens.' },
  { k: 'Write', t: 'State they should not change', d: 'Profile, order, permission.' },
  { k: 'Take over', t: 'Session, account, or tenant', d: 'The boundary is gone.' },
]

export default function Flow() {
  const ref = useRef(null)
  const [started, setStarted] = useState(false)
  const [run, setRun] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStarted(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setStarted(true)
      observer.disconnect()
    }, { threshold: 0.2 })

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const replay = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setRun((value) => value + 1)
  }

  return (
    <div className={`flow ${started ? 'is-playing' : ''}`} ref={ref}>
      <div className="flow-card">
        <div className="flow-head">
          <span className="flow-kicker">Case flow</span>
          <span className="flow-head-note">A finding, end to end</span>
        </div>

        <div className="flow-body" key={run}>
          <div className="flow-col flow-left">
            {INPUTS.map((item, i) => (
              <div className="flow-node" key={item.k} style={{ '--i': i }}>
                <span className="flow-node-k">{item.k}</span>
                <span className="flow-node-t">{item.t}</span>
                <span className="flow-node-d">{item.d}</span>
              </div>
            ))}
          </div>

          <div className="flow-wires flow-wires-left" aria-hidden="true">
            <svg viewBox="0 0 100 300" preserveAspectRatio="none">
              <path d="M0 50 C 55 50, 55 150, 100 150" pathLength="1" />
              <path d="M0 150 L 100 150" pathLength="1" />
              <path d="M0 250 C 55 250, 55 150, 100 150" pathLength="1" />
            </svg>
          </div>

          <span className="flow-line flow-line-a" aria-hidden="true" />

          <div className="flow-core">
            <span className="flow-core-k">The record</span>
            <b className="flow-core-t">ANSH</b>
            <span className="flow-core-d">which lets an attacker</span>
          </div>

          <span className="flow-line flow-line-b" aria-hidden="true" />

          <div className="flow-wires flow-wires-right" aria-hidden="true">
            <svg viewBox="0 0 100 300" preserveAspectRatio="none">
              <path d="M0 150 C 45 150, 45 50, 100 50" pathLength="1" />
              <path d="M0 150 L 100 150" pathLength="1" className="accent" />
              <path d="M0 150 C 45 150, 45 250, 100 250" pathLength="1" />
            </svg>
          </div>

          <div className="flow-col flow-right">
            {OUTCOMES.map((item, i) => (
              <div className="flow-node flow-node-out" key={item.k} style={{ '--i': i }}>
                <span className="flow-node-k">{item.k}</span>
                <span className="flow-node-t">{item.t}</span>
                <span className="flow-node-d">{item.d}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flow-foot">
          <button className="flow-replay" type="button" onClick={replay}>↻ Play again</button>
          <a className="flow-link" href="#record">Read the record</a>
        </div>
      </div>
    </div>
  )
}
