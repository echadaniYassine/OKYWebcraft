/* Wraps each word in a mask so it can slide up. Words are never cut, so Arabic letters stay joined. */
export default function SplitWords({ text }) {
  return text.split(' ').map((word, i, all) => (
    <span key={`${word}-${i}`} className="word inline-block overflow-hidden pb-[0.12em] align-top">
      <span className="inline-block">
        {word}
        {i < all.length - 1 ? '\u00a0' : ''}
      </span>
    </span>
  ))
}
