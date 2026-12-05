import { useRef } from 'react'
import { useWordFill } from '../hooks'

const TEXT = 'A finding is not the bug. It is the sentence that starts with “which lets an attacker”.'
const ACCENT = new Set(['which', 'lets', 'an', 'attacker'])
const words = TEXT.split(' ')

export default function Statement() {
  const pinRef = useRef(null)
  const wordsRef = useRef(null)

  useWordFill(pinRef, wordsRef)

  return (
    <section className="statement" aria-label="How I judge a finding">
      <div className="statement-pin" ref={pinRef}>
        <div className="statement-sticky">
          <div className="wrap">
            <p className="statement-text" ref={wordsRef}>
              {words.map((word, i) => {
                const clean = word.replace(/[^a-zA-Z]/g, '').toLowerCase()
                const accent = ACCENT.has(clean) ? ' accent' : ''
                return (
                  <span className={`word${accent}`} key={`${word}-${i}`}>
                    {word}{i < words.length - 1 ? ' ' : ''}
                  </span>
                )
              })}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
