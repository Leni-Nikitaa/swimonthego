import { whyNicky as copy } from '../content.js'
import { Section, SectionHead } from './ui.jsx'

export default function WhyNicky() {
  return (
    <Section id="why" tone="shell">
      <SectionHead heading={copy.heading} line={copy.line} />

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {copy.cards.map((card) => (
          <li
            key={card.title}
            className="rounded-3xl border-2 border-line bg-card p-6 shadow-[var(--shadow-soft)] transition-transform duration-200 hover:-translate-y-1 sm:p-7"
          >
            <span
              aria-hidden="true"
              className="block h-1.5 w-12 rounded-full bg-teal"
            />
            <h3 className="mt-5 text-xl font-extrabold text-deep">{card.title}</h3>
            <p className="mt-2.5 text-[17px] text-muted">{card.text}</p>
          </li>
        ))}
      </ul>

      <p className="mx-auto mt-12 max-w-2xl rounded-3xl border-2 border-deep bg-mist/60 px-6 py-6 text-center text-lg font-semibold text-deep sm:text-xl">
        {copy.closing}
      </p>
    </Section>
  )
}
