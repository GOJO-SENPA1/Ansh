const ITEMS = [
  'Authentication',
  'Access control',
  'SSRF',
  'XSS',
  'Business logic',
  'MCP security',
  'PII exposure',
  'GraphQL',
  'Race conditions',
]

export default function Marquee() {
  const items = [...ITEMS, ...ITEMS]

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((item, index) => (
          <span className="marquee-item" key={`${item}-${index}`}>
            {item}
            <i>✳</i>
          </span>
        ))}
      </div>
    </div>
  )
}
