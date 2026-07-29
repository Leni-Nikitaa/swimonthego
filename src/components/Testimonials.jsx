import { testimonials as copy } from '../content.js'
import { Section, SectionHead } from './ui.jsx'

export default function Testimonials() {
  return (
    <Section id="students" tone="shell">
      <SectionHead heading={copy.heading} />

      <ul className="mt-12 grid gap-5 lg:grid-cols-3 lg:gap-6">
        {copy.items.map((item) => (
          <li
            key={item.name}
            className="flex flex-col rounded-3xl border-2 border-line bg-card p-6 shadow-[var(--shadow-soft)] sm:p-7"
          >
            <svg viewBox="0 0 24 24" className="h-8 w-8 text-sky" fill="currentColor" aria-hidden="true">
              <path d="M9.5 5C6 6.6 4 9.7 4 13.4V19h6.6v-6.6H7.4c0-2.3 1-3.9 3-4.9L9.5 5zm9.6 0c-3.5 1.6-5.5 4.7-5.5 8.4V19H20v-6.6h-3.2c0-2.3 1-3.9 3-4.9L19.1 5z" />
            </svg>

            <p className="mt-4 grow text-[17px] leading-relaxed text-ink">{item.text}</p>

            <div className="mt-6 border-t-2 border-line pt-5">
              <p className="text-lg font-extrabold text-deep">{item.name}</p>
              <p className="text-[15px] text-muted">{item.line}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
