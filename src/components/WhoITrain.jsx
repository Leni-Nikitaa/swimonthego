import { whoITrain as copy } from '../content.js'
import { Section, SectionHead } from './ui.jsx'

export default function WhoITrain() {
  return (
    <Section id="who" tone="card">
      <SectionHead heading={copy.heading} line={copy.line} />

      <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {copy.items.map((item) => (
          <li key={item.title} className="flex gap-4">
            <span
              aria-hidden="true"
              className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 border-deep bg-sky"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-deep" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12.5 9.5 18 20 6.5" />
              </svg>
            </span>
            <div>
              <h3 className="text-lg font-extrabold text-deep">{item.title}</h3>
              <p className="mt-1 text-[17px] text-muted">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
