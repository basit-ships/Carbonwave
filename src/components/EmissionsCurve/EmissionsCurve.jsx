import { useEffect, useRef } from 'react'
import styles from './EmissionsCurve.module.css'

/**
 * SIGNATURE ELEMENT.
 * A line that starts jagged and red on the left (unmanaged emissions)
 * and settles into the smooth CarbonWave curve, in brand green, on the
 * right (the charted path to net-zero). It draws itself in as it
 * scrolls into view. Used as the divider between major sections instead
 * of a plain hairline.
 */
export default function EmissionsCurve({ flip = false }) {
  const pathRef = useRef(null)
  const wrapRef = useRef(null)

  useEffect(() => {
    const path = pathRef.current
    const wrap = wrapRef.current
    if (!path || !wrap) return

    const length = path.getTotalLength()
    path.style.strokeDasharray = `${length}`
    path.style.strokeDashoffset = `${length}`

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          path.style.transition = 'stroke-dashoffset 1.8s cubic-bezier(0.4, 0, 0.2, 1)'
          path.style.strokeDashoffset = '0'
          observer.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    observer.observe(wrap)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={wrapRef}
      className={styles.wrap}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      role="presentation"
      aria-hidden="true"
    >
      <svg viewBox="0 0 1200 120" className={styles.svg} preserveAspectRatio="none">
        <defs>
          <linearGradient id="curveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--red-warn)" />
            <stop offset="45%" stopColor="var(--green-600)" />
            <stop offset="100%" stopColor="var(--green-300)" />
          </linearGradient>
        </defs>
        <path
          ref={pathRef}
          d="M0,60 L40,35 L80,85 L120,20 L160,70 L200,45
             C 320,15 380,95 500,60
             C 620,25 680,60 780,55
             C 900,50 980,58 1080,58
             C 1130,58 1160,58 1200,58"
          fill="none"
          stroke="url(#curveGradient)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
