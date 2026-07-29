import { plan as copy } from '../content.js'
import { Section, SectionHead } from './ui.jsx'

// Vertical timeline on mobile, two column grid on desktop.
export default function Plan() {
  return (
    <Section id="plan" tone="mist">
      <SectionHead heading={copy.heading} line={copy.line} />

      <ol className="mt-12 grid gap-4 border-l-2 border-deep/20 pl-6 md:grid-cols-2 md:gap-5 md:border-l-0 md:pl-0">
        {copy.days.map((item) => (
          <li
            key={item.day}
            className="relative rounded-2xl border-2 border-line bg-card p-5 shadow-[var(--shadow-soft)] sm:p-6"
          >
            <span
              aria-hidden="true"
              className="absolute top-7 -left-[2.06rem] h-3.5 w-3.5 rounded-full border-2 border-deep bg-teal md:hidden"
            />
            <p className="text-[14px] font-extrabold tracking-widest text-teal uppercase">
              {item.day}
            </p>
            <h3 className="mt-1.5 text-lg font-extrabold text-deep sm:text-xl">
              {item.title}
            </h3>
            <p className="mt-2 text-[17px] text-muted">{item.text}</p>
          </li>
        ))}
      </ol>

      <p className="mt-10 text-center text-lg font-semibold text-deep">
        {copy.closing}
      </p>
    </Section>
  )
}
