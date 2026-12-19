import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading'
import { StarMark } from '../components/icons'

export default function Process() {
  const { t } = useTranslation()
  const steps = t('process.steps')
  return (
    <section id="process" aria-labelledby="process-title" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
      <SectionHeading id="process-title" eyebrow={t('process.eyebrow')} title={t('process.title')} />
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((step, i) => (
          <li key={step.title} className="flex flex-col gap-3 rounded-md bg-surface p-6">
            <div className="flex items-center justify-between">
              <StarMark size={32} back="var(--color-saffron)" front="var(--color-saffron)" />
              <span className="font-display text-sm font-bold text-muted">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <h3 className="font-display text-2xl font-bold">{step.title}</h3>
            <p className="leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
