import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion'

/*
  Animates, inside `scope`:
  - [data-reveal]       fade and rise into view
  - [data-split] .word  words slide up from a mask
  - [data-draw]         a line that grows with the scroll
  Re-runs when `key` changes (for example the language).
*/
export function useReveal(scope, key) {
  useLayoutEffect(() => {
    if (!scope.current || prefersReducedMotion() || typeof window.IntersectionObserver === 'undefined') return
    const ctx = gsap.context(() => {
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%',
        once: true,
        onEnter: (els) =>
          gsap.fromTo(els, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true }),
      })
      gsap.set('[data-reveal]', { opacity: 0 })
      gsap.utils.toArray('[data-split]').forEach((el) => {
        gsap.from(el.querySelectorAll('.word > span'), {
          yPercent: 110,
          duration: 1,
          ease: 'power4.out',
          stagger: 0.06,
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        })
      })
      gsap.utils.toArray('[data-draw]').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top 80%', end: 'bottom 60%', scrub: 0.5 } },
        )
      })
    }, scope)
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [scope, key])
}
