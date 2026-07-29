import { pricing as copy } from '../content.js'
import { ButtonLink, Section, SectionHead } from './ui.jsx'

export default function Pricing() {
  return (
    <Section id="pricing" tone="card">
      <SectionHead heading={copy.heading} line={copy.line} align="center" />

      <div className="mx-auto mt-12 max-w-2xl rounded-[2rem] border-2 border-deep bg-shell shadow-[8px_8px_0_0_var(--color-teal)]">
        <div className="rounded-t-[1.8rem] border-b-2 border-deep bg-deep px-6 py-9 text-center text-white sm:px-10">
          <p className="text-4xl font-extrabold sm:text-5xl">{copy.price}</p>
          <p className="mt-3 inline-flex rounded-full border-2 border-sun bg-sun/20 px-4 py-1.5 text-[16px] font-bold text-sun">
            {copy.priceNote}
          </p>
        </div>

        <div className="px-6 py-8 sm:px-10 sm:py-10">
          <p className="text-[15px] font-extrabold tracking-widest text-teal uppercase">
            {copy.includedLabel}
          </p>
          <ul className="mt-5 space-y-3.5">
            {copy.included.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[17px] text-ink sm:text-lg">
                <svg viewBox="0 0 24 24" className="mt-1 h-5 w-5 shrink-0 text-teal" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 12.5 9.5 18 20 6.5" />
                </svg>
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-7 rounded-2xl border-2 border-line bg-card px-5 py-4 text-[17px] text-muted">
            {copy.belowList}
          </p>

          <ButtonLink href="#book" className="mt-7 w-full">
            {copy.button}
          </ButtonLink>
          <p className="mt-3 text-center text-[15px] text-muted">{copy.buttonNote}</p>
        </div>
      </div>
    </Section>
  )
}
