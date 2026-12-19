import { useTranslation } from 'react-i18next'

/* Two rows of words sliding in opposite directions. Pauses on hover and stops for reduced motion. */
function Row({ items, reverse }) {
  const list = [...items, ...items]
  return (
    <div className="group flex overflow-hidden" dir="ltr">
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1 || undefined}
          className={`flex shrink-0 items-center gap-8 pe-8 ${reverse ? 'animate-[marquee-rev_38s_linear_infinite]' : 'animate-[marquee_32s_linear_infinite]'} group-hover:[animation-play-state:paused] motion-reduce:animate-none`}
        >
          {list.map((item, i) => (
            <li key={`${item}-${i}`} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <svg viewBox="0 0 100 100" className="size-[0.55em] shrink-0" aria-hidden="true">
                <rect x="18" y="18" width="64" height="64" fill="currentColor" />
                <rect x="18" y="18" width="64" height="64" fill="currentColor" transform="rotate(45 50 50)" />
              </svg>
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}

export default function Marquee() {
  const { t } = useTranslation()
  const services = t('services.items').flatMap((s) => s.includes)
  const tools = ['React', 'Laravel', 'PHP', 'WordPress', 'WooCommerce', 'Shopify', 'Figma', 'Photoshop', 'Illustrator', 'Premiere Pro']
  return (
    <div className="font-display overflow-hidden border-y-2 border-ink bg-saffron py-5 text-ink dark:border-saffron">
      <p className="sr-only">{services.join(', ')}</p>
      <div aria-hidden="true" className="flex flex-col gap-3">
        <div className="text-3xl font-extrabold md:text-5xl">
          <Row items={services.slice(0, 8)} />
        </div>
        <div className="text-xl font-bold opacity-80 md:text-2xl">
          <Row items={tools} reverse />
        </div>
      </div>
    </div>
  )
}
