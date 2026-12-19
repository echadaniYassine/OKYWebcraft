import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading'

const TOOLS = ['PHP', 'Laravel', 'React', 'WordPress', 'WooCommerce', 'Shopify', 'Figma', 'Photoshop', 'Illustrator', 'Premiere Pro']

export default function About() {
  const { t } = useTranslation()
  const points = t('about.points')
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-[7fr_5fr] lg:gap-12">
        <div>
          <SectionHeading id="about-title" eyebrow={t('about.eyebrow')} title={t('about.title')} />
          <p className="mt-6 text-lg leading-relaxed text-muted">{t('about.text')}</p>
          <h3 className="mt-8 text-sm font-semibold tracking-[0.16em] text-accent-text uppercase">{t('about.tools')}</h3>
          <ul className="mt-3 flex flex-wrap gap-2" dir="ltr">
            {TOOLS.map((tool) => (
              <li key={tool} className="rounded-lg border border-line px-3 py-1.5 text-sm font-medium">
                {tool}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {points.map((p) => (
            <div key={p.title} data-reveal className="rounded-md bg-ink p-6 text-sand transition-transform duration-500 hover:-translate-y-1.5 hover:-rotate-1 dark:bg-surface">
              <p className="font-display text-xl font-bold text-saffron-bright">{p.title}</p>
              <p className="mt-2 text-sm leading-relaxed">{p.text}</p>
            </div>
          ))}
          <p lang="mul" className="font-display col-span-2 rounded-md bg-saffron p-6 text-xl font-bold text-ink">
            {t('about.languages')}
          </p>
        </div>
      </div>
    </section>
  )
}
