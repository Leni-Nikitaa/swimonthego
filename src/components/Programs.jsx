import { programs as copy } from '../content.js'
import { Section, SectionHead } from './ui.jsx'

export default function Programs() {
  return (
    <Section id="programs" tone="shell">
      <SectionHead heading={copy.heading} />

      <ul className="mt-12 grid gap-5 lg:grid-cols-3 lg:gap-6">
        {copy.cards.map((card) => (
          <li
            key={card.title}
            className="flex flex-col rounded-3xl border-2 border-deep bg-card p-6 shadow-[var(--shadow-blocksm)] sm:p-7"
          >
            <h3 className="text-xl font-extrabold text-deep sm:text-2xl">{card.title}</h3>
            <p className="mt-2 text-[17px] text-muted">{card.line}</p>

            <ul className="mt-6 space-y-3 border-t-2 border-line pt-6">
              {card.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[17px] text-ink">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-teal"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}
