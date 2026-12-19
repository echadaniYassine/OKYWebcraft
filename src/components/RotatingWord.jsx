import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

/* Cycles through words with a slide. Screen readers get the full list once, not the changes. */
export default function RotatingWord({ words, interval = 2200 }) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (prefersReducedMotion() || words.length < 2) return
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval)
    return () => clearInterval(id)
  }, [words, interval])
  const safe = index % words.length
  return (
    <>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true" className="relative inline-grid overflow-hidden align-bottom">
        {words.map((word, i) => (
          <span
            key={word}
            className="col-start-1 row-start-1 whitespace-nowrap transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)]"
            style={{
              transform: `translateY(${i === safe ? 0 : i === (safe - 1 + words.length) % words.length ? -110 : 110}%)`,
              opacity: i === safe ? 1 : 0,
            }}
          >
            {word}
          </span>
        ))}
      </span>
    </>
  )
}
