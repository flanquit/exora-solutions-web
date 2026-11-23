import { useEffect, useRef, useState } from 'react'
import { Award, Layers3, ShieldCheck, Target } from 'lucide-react'
import Reveal from './Reveal.jsx'

const stats = [
  { value: 7, suffix: '', label: 'Solution Pillars', sub: 'One Partner', icon: Layers3 },
  { value: 1, suffix: '', label: 'Point of Accountability', sub: 'One Relationship', icon: Target },
  { value: 100, suffix: '%', label: 'Compliance-First Delivery', sub: 'Embedded by Design', icon: ShieldCheck },
  { value: 5, suffix: '', label: 'Reasons to Partner', sub: 'Measurable Outcomes', icon: Award },
]

function Counter({ value, suffix, start }) {
  const [count, setCount] = useState(start ? 0 : value)

  useEffect(() => {
    if (!start) return undefined
    const duration = 1400
    const begun = performance.now()
    let frame
    const tick = (now) => {
      const t = Math.min((now - begun) / duration, 1)
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * value))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [start, value])

  return <>{String(count).padStart(2, '0')}{suffix}</>
}

export default function Stats() {
  const ref = useRef(null)
  const [start, setStart] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setStart(true)
      return undefined
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStart(true)
        observer.disconnect()
      }
    }, { threshold: 0.3 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="stats-wrap" ref={ref}>
      <div className="container stats">
        {stats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <Reveal className="stat" key={stat.label} delay={i * 90}>
              <span className="stat__icon"><Icon size={20} strokeWidth={1.9} /></span>
              <div className="stat__value"><Counter value={stat.value} suffix={stat.suffix} start={start} /></div>
              <p className="stat__label">{stat.label}</p>
              <p className="stat__sub">{stat.sub}</p>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
