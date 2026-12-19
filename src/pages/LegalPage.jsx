import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { ArrowIcon, StarMark } from '../components/icons'
import { usePageMeta } from '../hooks/usePageMeta'

const UPDATED = '2026-12-19'

export default function LegalPage({ doc }) {
  const { t, i18n } = useTranslation()
  const page = t(`legal.${doc}`)
  const other = doc === 'privacy' ? 'terms' : 'privacy'
  const otherPath = other === 'privacy' ? '/privacy-policy' : '/terms-of-service'
  const date = new Intl.DateTimeFormat(i18n.resolvedLanguage, { dateStyle: 'long' }).format(new Date(UPDATED))
  usePageMeta(`${page.title} · OKY WebCraft`, page.summary)

  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[1fr_3fr]">
      <aside>
        <nav aria-label={t('legal.onPage')} className="flex flex-col gap-1 border-s-2 border-line ps-5 lg:sticky lg:top-28">
          <p className="mb-2 text-sm font-semibold tracking-[0.16em] text-accent-text uppercase">{t('legal.onPage')}</p>
          {page.sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="py-1.5 hover:underline">
              {s.title}
            </a>
          ))}
          <p className="mt-4 text-sm text-muted">
            {t('legal.also')}{' '}
            <Link to={otherPath} className="underline">
              {t(`legal.${other}.title`)}
            </Link>
          </p>
        </nav>
      </aside>
      <article className="max-w-2xl text-lg leading-relaxed">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 rounded-xl border-2 border-fg px-4 py-2.5 text-base font-semibold">
          <ArrowIcon className="rotate-180 rtl:rotate-0" />
          {t('legal.back')}
        </Link>
        <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-accent-text uppercase">{t('legal.label')}</p>
        <h1 className="font-display text-5xl leading-none font-bold md:text-6xl">{page.title}</h1>
        <p className="mt-3 mb-10 text-[15px] text-muted">{t('legal.updated', { date })}</p>
        <div className="mb-10 flex gap-4 rounded-md bg-surface p-6">
          <StarMark size={26} back="var(--color-saffron)" front="var(--color-saffron)" className="shrink-0" />
          <p>{page.summary}</p>
        </div>
        {page.sections.map((s) => (
          <section key={s.id} aria-labelledby={s.id} className="mb-10">
            <h2 id={s.id} className="font-display mb-3 scroll-mt-28 text-3xl font-bold">
              {s.title}
            </h2>
            {s.body.length > 1 ? (
              <ul className="list-disc space-y-2 ps-6 text-muted">
                {s.body.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            ) : (
              <p className="text-muted">{s.body[0]}</p>
            )}
          </section>
        ))}
      </article>
    </div>
  )
}
