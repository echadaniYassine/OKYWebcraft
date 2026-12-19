import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading'
import WorkImage from '../components/WorkImage'
import { CloseIcon, PlusIcon } from '../components/icons'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { WORK, WORK_FILTERS } from '../data/work'

function WorkDialog({ item, onClose }) {
  const { t } = useTranslation()
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (item && dialog && !dialog.open) dialog.showModal?.()
  }, [item])

  if (!item) return null
  const copy = t(`work.items.${item.id}`)
  const images = item.gallery ?? [item.image]
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="work-dialog-title"
      className="m-auto w-[min(56rem,calc(100%-2rem))] rounded-xl bg-bg p-0 text-fg backdrop:bg-ink/70"
    >
      <div className="flex items-start justify-between gap-4 p-5 md:p-6">
        <div>
          <p className="text-sm font-semibold text-accent-text">
            {copy.kind}
            {item.sample && ` · ${t('work.sample')}`}
          </p>
          <h3 id="work-dialog-title" className="font-display mt-1 text-3xl font-bold">
            {copy.title}
          </h3>
          <p className="mt-2 max-w-xl leading-relaxed text-muted">{copy.text}</p>
        </div>
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label={t('work.close')}
          className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-fg"
        >
          <CloseIcon />
        </button>
      </div>
      <div className={`grid gap-2 px-5 pb-5 md:px-6 md:pb-6 ${images.length > 1 ? 'sm:grid-cols-3' : ''}`}>
        {images.map((image, i) => (
          <WorkImage
            key={image.src}
            image={image}
            alt={images.length > 1 ? `${copy.title} ${i + 1}` : copy.title}
            sizes="(min-width: 900px) 860px, 100vw"
            className="max-h-[70vh] w-full rounded-md object-contain"
          />
        ))}
      </div>
    </dialog>
  )
}

function WorkCard({ item, index, onOpen }) {
  const { t } = useTranslation()
  const copy = t(`work.items.${item.id}`)
  const tall = item.category === 'poster' || item.id === 'reel' || item.category === 'brand'
  return (
    <li data-work-card className={`shrink-0 snap-start ${tall ? 'w-[72vw] sm:w-[22rem] lg:w-[24rem]' : 'w-[86vw] sm:w-[34rem] lg:w-[44rem]'}`}>
      <button type="button" onClick={() => onOpen(item)} className="group block w-full text-start">
        <div className="relative h-[58vh] max-h-[34rem] min-h-80 overflow-hidden rounded-xl bg-surface">
          <WorkImage
            image={item.image}
            alt=""
            sizes={tall ? '(min-width: 1024px) 384px, 72vw' : '(min-width: 1024px) 704px, 86vw'}
            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            style={{ objectPosition: item.position }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 via-35% to-transparent transition-opacity duration-500" />
          <span className="font-display absolute start-4 top-4 rounded-full bg-ink/70 px-2.5 py-1 text-xs font-bold text-sand backdrop-blur">{String(index + 1).padStart(2, '0')}</span>
          {item.sample && (
            <span className="absolute end-4 top-4 rounded-full bg-saffron px-3 py-1.5 text-xs font-bold text-ink">{t('work.sample')}</span>
          )}
          <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-sand">
            <span>
              <span className="block text-sm text-sand/80">{copy.kind}</span>
              <strong className="font-display block text-2xl font-bold md:text-3xl">{copy.title}</strong>
            </span>
            <span className="flex size-12 shrink-0 translate-y-2 items-center justify-center rounded-full bg-saffron text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <PlusIcon />
            </span>
          </span>
        </div>
      </button>
    </li>
  )
}

export default function Work() {
  const { t, i18n } = useTranslation()
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const section = useRef(null)
  const track = useRef(null)
  const items = filter === 'all' ? WORK : WORK.filter((w) => w.category === filter)

  /* Desktop: the section pins and the row of work slides sideways as you scroll. */
  useLayoutEffect(() => {
    if (prefersReducedMotion() || typeof window.IntersectionObserver === 'undefined') return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const el = track.current
      const rtl = document.documentElement.dir === 'rtl'
      const distance = () => Math.max(0, el.scrollWidth - el.clientWidth)
      const tween = gsap.to(el, {
        x: () => (rtl ? distance() : -distance()),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })
      return () => tween.scrollTrigger?.kill()
    })
    return () => mm.revert()
  }, [filter, i18n.resolvedLanguage])

  return (
    <section id="work" ref={section} aria-labelledby="work-title" className="overflow-hidden py-20 md:py-24 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-16">
      <div className="mx-auto mb-10 flex w-full max-w-7xl flex-wrap items-end justify-between gap-6 px-5 md:px-8">
        <SectionHeading id="work-title" eyebrow={t('work.eyebrow')} title={t('work.title')} />
        <div role="group" aria-label={t('work.filter')} className="flex flex-wrap gap-2">
          {WORK_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`min-h-11 rounded-full border-2 px-5 font-semibold transition-colors ${
                filter === f ? 'border-fg bg-fg text-bg' : 'border-line hover:border-fg'
              }`}
            >
              {t(`work.${f}`)}
            </button>
          ))}
        </div>
      </div>
      <ul
        ref={track}
        className="flex snap-x snap-mandatory scroll-ps-5 gap-5 overflow-x-auto px-5 md:scroll-ps-8 pb-4 [scrollbar-width:none] md:px-8 lg:snap-none lg:overflow-visible lg:ps-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        {items.map((item, i) => (
          <WorkCard key={item.id} item={item} index={i} onOpen={setSelected} />
        ))}
      </ul>
      <WorkDialog item={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
