import { useTranslation } from 'react-i18next'
import { HERO_IMAGES } from '../data/work'
import WorkImage from '../components/WorkImage'

function Star({ filled, color }) {
  return (
    <svg viewBox="0 0 100 100" className="w-3/5" aria-hidden="true" focusable="false">
      <rect x="18" y="18" width="64" height="64" fill={filled ? color : 'none'} stroke={color} strokeWidth="3" />
      <rect
        x="18"
        y="18"
        width="64"
        height="64"
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth="3"
        transform="rotate(45 50 50)"
      />
      {filled && <circle cx="50" cy="50" r="14" fill="var(--color-henna)" />}
    </svg>
  )
}

const tile = 'tile-in aspect-square overflow-hidden rounded-md'

export default function Hero() {
  const { t } = useTranslation()
  const label = 'font-display text-base leading-none font-extrabold xs:text-lg sm:text-2xl'
  return (
    <section id="top" aria-labelledby="hero-title" className="mx-auto max-w-7xl px-5 pt-14 pb-16 md:px-8 md:pt-20 md:pb-20">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="mb-5 text-sm font-semibold tracking-[0.16em] text-accent-text uppercase">{t('hero.eyebrow')}</p>
          <h1 id="hero-title" className="font-display text-5xl leading-none font-extrabold tracking-tight sm:text-6xl xl:text-7xl">
            {t('hero.title')}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t('hero.text')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="rounded-2xl bg-saffron px-7 py-4 text-lg font-semibold text-ink transition hover:brightness-105">
              {t('hero.start')}
            </a>
            <a href="#work" className="rounded-2xl border-2 border-fg px-7 py-4 text-lg font-semibold transition-colors hover:bg-surface">
              {t('hero.seeWork')}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-2.5" aria-hidden="true">
          <div className={`${tile} flex items-center justify-center bg-ink`} style={{ '--i': 0 }}>
            <Star color="var(--color-saffron)" />
          </div>
          <div className={tile} style={{ '--i': 1 }}>
            <WorkImage image={HERO_IMAGES.coffee} alt="" eager sizes="(min-width: 1024px) 200px, 33vw" className="size-full object-cover" />
          </div>
          <div className={`${tile} flex items-end bg-saffron p-3 text-ink sm:p-4`} style={{ '--i': 2 }}>
            <span className={label}>{t('hero.tileWeb')}</span>
          </div>
          <div className={tile} style={{ '--i': 3 }}>
            <WorkImage image={HERO_IMAGES.rimberio} alt="" eager sizes="(min-width: 1024px) 200px, 33vw" className="size-full object-cover object-top" />
          </div>
          <div className={`${tile} flex items-center justify-center bg-henna`} style={{ '--i': 4 }}>
            <Star filled color="var(--color-sand)" />
          </div>
          <div className={tile} style={{ '--i': 5 }}>
            <WorkImage image={HERO_IMAGES.smartpath} alt="" eager sizes="(min-width: 1024px) 200px, 33vw" className="size-full object-cover object-[30%_center]" />
          </div>
          <div className={`${tile} flex items-end bg-tile p-3 text-ink sm:p-4`} style={{ '--i': 6 }}>
            <span className={label}>{t('hero.tileVideo')}</span>
          </div>
          <div className={tile} style={{ '--i': 7 }}>
            <WorkImage image={HERO_IMAGES.logo} alt="" sizes="(min-width: 1024px) 200px, 33vw" className="size-full object-cover" />
          </div>
          <div className={`${tile} flex items-end bg-ink p-3 text-saffron sm:p-4`} style={{ '--i': 8 }}>
            <span className={label}>{t('hero.tileBrand')}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
