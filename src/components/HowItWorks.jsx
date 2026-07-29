import { howItWorks as copy } from '../content.js'
import { Section, SectionHead } from './ui.jsx'

export default function HowItWorks() {
  return (
    <Section id="how" tone="shell">
      <SectionHead heading={copy.heading} line={copy.line} />

      <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {copy.steps.map((step, i) => (
          <li
            key={step.title}
            className="rounded-3xl border-2 border-deep bg-card p-6 shadow-[var(--shadow-blocksm)]"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-deep bg-sky text-[19px] font-extrabold text-deep">
              {i + 1}
            </span>
            <h3 className="mt-5 text-xl font-extrabold text-deep">{step.title}</h3>
            <p className="mt-2 text-[17px] text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
