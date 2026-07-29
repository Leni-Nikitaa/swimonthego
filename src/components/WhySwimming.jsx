import { whySwimming as copy } from '../content.js'
import { Section, SectionHead } from './ui.jsx'

export default function WhySwimming() {
  return (
    <Section id="benefits" tone="deep">
      <SectionHead heading={copy.heading} line={copy.body} invert />

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {copy.items.map((item) => (
          <li
            key={item.title}
            className="rounded-3xl border-2 border-white/20 bg-white/10 p-6"
          >
            <h3 className="text-xl font-extrabold text-sky">{item.title}</h3>
            <p className="mt-2 text-[17px] text-mist">{item.text}</p>
          </li>
        ))}
      </ul>

      <p className="mt-12 text-lg font-semibold text-white sm:text-xl">
        {copy.closing}
      </p>
    </Section>
  )
}
