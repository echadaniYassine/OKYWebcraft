import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading'
import WorkImage from '../components/WorkImage'
import { CloseIcon } from '../components/icons'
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

function WorkCard({ item, onOpen, wide }) {
  const { t } = useTranslation()
  const copy = t(`work.items.${item.id}`)
  return (
    <li className={wide ? 'sm:col-span-2' : ''}>
      <button type="button" onClick={() => onOpen(item)} className="group block w-full text-start" aria-label={t('work.open', { name: copy.title })}>
        <div className="relative overflow-hidden rounded-md bg-surface">
          <WorkImage
            image={item.image}
            alt=""
            sizes={wide ? '(min-width: 1024px) 800px, 100vw' : '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw'}
            className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] md:h-96"
            style={{ objectPosition: item.position }}
          />
          {item.sample && (
            <span className="absolute start-3 top-3 rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-sand">
              {t('work.sample')}
            </span>
          )}
        </div>
        <span className="flex justify-between gap-3 pt-3 text-[15px]">
          <strong className="font-semibold">{copy.title}</strong>
          <span className="text-muted">{copy.kind}</span>
        </span>
      </button>
    </li>
  )
}

export default function Work() {
  const { t } = useTranslation()
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const items = filter === 'all' ? WORK : WORK.filter((w) => w.category === filter)

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading id="work-title" eyebrow={t('work.eyebrow')} title={t('work.title')} />
        <div role="group" aria-label={t('work.filter')} className="flex flex-wrap gap-2">
          {WORK_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`min-h-11 rounded-xl border-2 px-4 font-semibold transition-colors ${
                filter === f ? 'border-fg bg-fg text-bg' : 'border-line hover:border-fg'
              }`}
            >
              {t(`work.${f}`)}
            </button>
          ))}
        </div>
      </div>
      <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <WorkCard key={item.id} item={item} onOpen={setSelected} wide={filter === 'all' && i === 0} />
        ))}
      </ul>
      <WorkDialog item={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
