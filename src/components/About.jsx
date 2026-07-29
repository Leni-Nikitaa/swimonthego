import { about as copy } from '../content.js'
import { Section } from './ui.jsx'

export default function About() {
  return (
    <Section id="about" tone="card">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <h2 className="max-w-xl text-3xl font-extrabold text-deep sm:text-4xl lg:text-[2.75rem]">
            {copy.heading}
          </h2>
          <div className="mt-7 max-w-2xl space-y-5">
            {copy.body.map((para) => (
              <p key={para} className="text-[17px] text-muted sm:text-lg">
                {para}
              </p>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border-2 border-deep bg-mist/45 p-6 shadow-[var(--shadow-blocksm)] sm:p-8">
          <ol className="relative space-y-7 border-l-2 border-deep/25 pl-7">
            {copy.timeline.map((item) => (
              <li key={item.marker} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[2.31rem] h-4 w-4 rounded-full border-2 border-deep bg-sun"
                />
                <p className="text-[15px] font-extrabold tracking-wide text-teal uppercase">
                  {item.marker}
                </p>
                <p className="mt-1 text-[17px] font-medium text-deep">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
