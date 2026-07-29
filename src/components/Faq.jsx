import { faq as copy } from '../content.js'
import { Section, SectionHead } from './ui.jsx'

export default function Faq() {
  return (
    <Section id="faq" tone="shell">
      <SectionHead heading={copy.heading} />

      <div className="mt-12 space-y-3">
        {copy.items.map((item) => (
          <details
            key={item.q}
            className="group rounded-2xl border-2 border-line bg-card px-5 py-4 shadow-[var(--shadow-soft)] open:border-deep sm:px-6"
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[17px] font-bold text-deep sm:text-lg">
              {item.q}
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-deep bg-mist transition-transform duration-200 group-open:rotate-45"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-deep" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="mt-3 pr-10 text-[17px] text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
