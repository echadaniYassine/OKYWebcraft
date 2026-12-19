import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion'

/* Smooth, eased scrolling tied to GSAP's clock so scroll animations stay in sync. */
export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion() || typeof window.IntersectionObserver === 'undefined') return
    const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -80 } })
    window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])
}
