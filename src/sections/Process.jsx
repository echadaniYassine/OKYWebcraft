import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading'
import { StarMark } from '../components/icons'

export default function Process() {
  const { t } = useTranslation()
  const steps = t('process.steps')
  return (
    <section id="process" aria-labelledby="process-title" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
      <SectionHeading id="process-title" eyebrow={t('process.eyebrow')} title={t('process.title')} />
      <div className="relative mt-14">
        <div aria-hidden="true" className="absolute inset-x-0 top-6 hidden h-0.5 bg-line lg:block" />
        <div
          aria-hidden="true"
          data-draw
          className="absolute inset-x-0 top-6 hidden h-0.5 origin-left bg-saffron lg:block rtl:origin-right"
        />
        <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {steps.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              className="group flex flex-col gap-3 rounded-xl bg-surface p-6 transition-all duration-500 hover:-translate-y-2 hover:bg-saffron hover:text-ink lg:bg-transparent lg:p-0 lg:pt-0 lg:hover:bg-transparent lg:hover:text-fg"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full transition-transform duration-700 group-hover:rotate-[135deg] lg:bg-bg lg:p-0.5">
                  <StarMark size={32} back="var(--color-saffron)" front="var(--color-saffron)" />
                </span>
                <span aria-hidden="true" className="font-display lg:bg-bg lg:ps-3 text-5xl font-bold text-line transition-colors lg:leading-none duration-500 group-hover:text-saffron md:text-6xl">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="font-display mt-2 text-2xl font-bold">{step.title}</h3>
              <p className="leading-relaxed text-muted group-hover:text-current lg:group-hover:text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
