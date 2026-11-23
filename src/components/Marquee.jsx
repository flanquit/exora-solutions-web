import { pillars } from '../data.js'

export default function Marquee() {
  const items = [...pillars, ...pillars]
  return (
    <div className="marquee" aria-label="Our seven solution pillars">
      <div className="marquee__track">
        {items.map((pillar, i) => (
          <span className="marquee__item" key={`${pillar.number}-${i}`}>
            <span className="marquee__dot" />
            {pillar.short}
          </span>
        ))}
      </div>
    </div>
  )
}
