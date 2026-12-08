import { useEffect, useRef, useState } from 'react'

export default function PageLoader({ onDone, onReveal, duration = 2000, compact = false }) {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const doneRef = useRef(false)
  const revealRef = useRef(false)

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const start = performance.now()
    let frame
    let leaveTimer

    const finish = () => {
      if (doneRef.current) return
      doneRef.current = true
      document.body.style.overflow = previous
      onDone?.()
    }

    const reveal = () => {
      if (revealRef.current) return
      revealRef.current = true
      setLeaving(true)
      onReveal?.()
      leaveTimer = window.setTimeout(finish, 520)
    }

    // Fallback for background tabs where requestAnimationFrame may be throttled.
    const fallback = window.setTimeout(() => {
      if (!revealRef.current) {
        revealRef.current = true
        onReveal?.()
      }
      finish()
    }, duration + 1600)

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1)
      setProgress(Math.round((1 - Math.pow(1 - t, 3)) * 100))
      if (t < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        reveal()
      }
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(fallback)
      window.clearTimeout(leaveTimer)
      document.body.style.overflow = previous
    }
  }, [duration, onDone, onReveal])

  return (
    <div
      className={`loader ${compact ? 'loader--compact' : ''} ${leaving ? 'loader--leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="loader__halo" aria-hidden="true" />
      <div className="loader__inner">
        <img className="loader__icon" src="/favicon.png" alt="Exora Solutions" />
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
