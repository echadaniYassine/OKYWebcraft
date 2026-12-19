import SplitWords from './SplitWords'

export default function SectionHeading({ id, eyebrow, title, children, dark = false }) {
  return (
    <div>
      <p className={`mb-3 text-sm font-semibold tracking-[0.16em] uppercase ${dark ? 'text-saffron-bright' : 'text-accent-text'}`}>
        {eyebrow}
      </p>
      <h2 id={id} data-split aria-label={title} className="font-display text-4xl leading-[1.02] font-bold md:text-6xl">
        <span aria-hidden="true">
          <SplitWords text={title} />
        </span>
      </h2>
      {children}
    </div>
  )
}
