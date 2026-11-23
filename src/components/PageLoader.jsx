import { useEffect, useRef, useState } from 'react'

export default function PageLoader({ onDone, duration = 2000, compact = false }) {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const doneRef = useRef(false)

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const start = performance.now()
    let frame

    const finish = () => {
      if (doneRef.current) return
      doneRef.current = true
      document.body.style.overflow = previous
      onDone?.()
    }
    // Fallback for background tabs where requestAnimationFrame may be throttled.
    const fallback = window.setTimeout(finish, duration + 1600)

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1)
      setProgress(Math.round((1 - Math.pow(1 - t, 3)) * 100))
      if (t < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        setLeaving(true)
        window.setTimeout(finish, 520)
      }
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(fallback)
      document.body.style.overflow = previous
    }
  }, [duration, onDone])

  return (
    <div
      className={`loader ${compact ? 'loader--compact' : ''} ${leaving ? 'loader--leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="loader__halo" aria-hidden="true" />
      <div className="loader__inner">
        <div className="loader__mark" aria-hidden="true"><span /></div>
        <div className="loader__word">E<span>X</span>ORA</div>
        <div className="loader__sub">SOLUTIONS</div>
        {!compact && <p className="loader__tagline">ONE PARTNER. MULTIPLE SOLUTIONS. MEASURABLE RESULTS.</p>}
        <div className="loader__track"><span className="loader__fill" style={{ width: `${progress}%` }} /></div>
        <div className="loader__meta">
          <span>{compact ? 'Loading page' : 'Preparing your experience'}</span>
          <span>{progress}%</span>
        </div>
      </div>
    </div>
  )
}
