import { useLayoutEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { HERO_IMAGES } from '../data/work'
import WorkImage from '../components/WorkImage'
import ZelligeCanvas from '../components/ZelligeCanvas'
import SplitWords from '../components/SplitWords'
import RotatingWord from '../components/RotatingWord'
import Magnetic from '../components/Magnetic'
import { ArrowIcon } from '../components/icons'
import { gsap, finePointer, prefersReducedMotion } from '../lib/motion'

const FLOATS = [
  { key: 'coffee', className: 'end-[3%] top-[9%] w-40 xl:w-48 rotate-[-7deg]', depth: 40, pos: 'center' },
  { key: 'smartpath', className: 'end-[12%] top-[50%] w-64 xl:w-72 rotate-[4deg]', depth: 70, pos: 'left center', wide: true },
  { key: 'rimberio', className: 'end-[1.5%] bottom-[5%] w-36 xl:w-40 rotate-[6deg]', depth: 25, pos: 'top' },
]

export default function Hero() {
  const { t, i18n } = useTranslation()
  const root = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion() || typeof window.IntersectionObserver === 'undefined') return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      // The text stays painted from the first frame (it only slides), so the page shows content right away.
      tl.from('[data-hero-eyebrow]', { y: 20, duration: 0.6 })
        .from('[data-hero-title] .word > span', { yPercent: 115, duration: 1, stagger: 0.05 }, 0)
        .from('[data-hero-fade]', { y: 28, duration: 0.9, stagger: 0.08 }, 0.15)
        .from('[data-float]', { y: 80, opacity: 0, rotate: 0, duration: 1.2, stagger: 0.12 }, '-=1')

      gsap.to('[data-hero-content]', {
        yPercent: -12,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })

      if (finePointer()) {
        const movers = gsap.utils.toArray('[data-float]').map((el) => ({
          depth: Number(el.dataset.depth),
          x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3.out' }),
          y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3.out' }),
        }))
        const onMove = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5
          const ny = e.clientY / window.innerHeight - 0.5
          movers.forEach((m) => {
            m.x(nx * m.depth)
            m.y(ny * m.depth)
          })
        }
        root.current.addEventListener('pointermove', onMove)
        return () => root.current?.removeEventListener('pointermove', onMove)
      }
    }, root)
    return () => ctx.revert()
  }, [i18n.resolvedLanguage])

  return (
    <section
      id="top"
      ref={root}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden bg-ink text-sand"
    >
      <ZelligeCanvas />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-0 bg-[radial-gradient(ellipse_at_30%_45%,transparent_0%,rgba(28,22,16,0.55)_55%,rgba(28,22,16,0.95)_100%)]"
      />

      <div aria-hidden="true" className="absolute inset-0 hidden lg:block">
        {FLOATS.map((f) => (
          <div key={f.key} data-float data-depth={f.depth} className={`absolute ${f.className}`}>
            <WorkImage
              image={HERO_IMAGES[f.key]}
              alt=""
              eager={f.key === 'smartpath'}
              sizes="320px"
              className={`w-full rounded-lg border-4 border-ink-soft object-cover shadow-2xl shadow-black/50 ${f.wide ? 'aspect-[16/10]' : 'aspect-[4/5]'}`}
              style={{ objectPosition: f.pos }}
            />
          </div>
        ))}
      </div>

      <div data-hero-content className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-16 md:px-8">
        <p data-hero-eyebrow className="mb-6 inline-flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-saffron-bright uppercase">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-saffron-bright opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2.5 rounded-full bg-saffron-bright" />
          </span>
          {t('hero.eyebrow')}
        </p>
        <h1
          id="hero-title"
          data-hero-title
          aria-label={t('hero.title')}
          className="font-display max-w-[14ch] text-[clamp(3rem,7vw,7.25rem)] leading-[0.92] font-extrabold tracking-tight lg:max-w-[62%]"
        >
          <span aria-hidden="true">
            <SplitWords text={t('hero.title')} />
          </span>
        </h1>
        <p data-hero-fade className="font-display mt-6 text-2xl font-bold md:text-4xl">
          {t('hero.make')}{' '}
          <span className="text-saffron-bright">
            <RotatingWord words={t('hero.words')} />
          </span>
        </p>
        <p data-hero-fade className="mt-6 max-w-xl text-lg leading-relaxed text-sand/75">
          {t('hero.text')}
        </p>
        <div data-hero-fade className="mt-9 flex flex-wrap gap-3">
          <Magnetic>
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-saffron px-8 py-4 text-lg font-semibold text-ink transition hover:bg-saffron-bright"
            >
              {t('hero.start')}
              <ArrowIcon className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#work" className="inline-flex rounded-full border-2 border-sand/40 px-8 py-4 text-lg font-semibold transition-colors hover:border-sand hover:bg-white/5">
              {t('hero.seeWork')}
            </a>
          </Magnetic>
        </div>
      </div>

      <a
        href="#services"
        data-hero-fade
        className="relative mx-auto mb-6 flex flex-col items-center gap-2 text-xs font-semibold tracking-[0.2em] text-sand/70 uppercase"
      >
        {t('hero.scroll')}
        <span className="relative h-10 w-px overflow-hidden bg-sand/20">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_1.8s_ease-in-out_infinite] bg-saffron-bright" />
        </span>
      </a>
    </section>
  )
}
