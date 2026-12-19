export default function SectionHeading({ id, eyebrow, title, children, dark = false }) {
  return (
    <div>
      <p className={`mb-3 text-sm font-semibold tracking-[0.16em] uppercase ${dark ? 'text-saffron-bright' : 'text-accent-text'}`}>
        {eyebrow}
      </p>
      <h2 id={id} className="font-display text-4xl leading-[1.02] font-bold md:text-5xl">
        {title}
      </h2>
      {children}
    </div>
  )
}
