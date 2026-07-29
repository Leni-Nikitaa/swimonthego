import { hero, quickStrip } from '../content.js'
import LeadForm from './LeadForm.jsx'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-deep text-white">
      <Ripples />

      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch lg:gap-14 lg:pt-20 lg:pb-24">
        <div className="flex flex-col">
          <p className="inline-flex items-center rounded-full border-2 border-sky/60 bg-white/10 px-4 py-1.5 text-[15px] font-semibold text-sky">
            {hero.label}
          </p>

          <h1 className="mt-6 text-[2.6rem] font-extrabold sm:text-6xl lg:text-[4rem]">
            {hero.heading}
          </h1>

          <p className="mt-6 max-w-xl text-[18px] text-mist sm:text-xl">
            {hero.sub}
          </p>

          <ul className="mt-8 flex flex-wrap gap-2.5">
            {hero.badges.map((badge) => (
              <li
                key={badge}
                className="inline-flex items-center gap-2 rounded-xl border-2 border-white/25 bg-white/10 px-3.5 py-2 text-[15px] font-semibold text-white"
              >
                <span className="h-2 w-2 rounded-full bg-sky" aria-hidden="true" />
                {badge}
              </li>
            ))}
          </ul>

          {/* on desktop the photo grows to end exactly level with the form card */}
          <figure className="relative mt-9 aspect-16/10 overflow-hidden rounded-3xl border-2 border-white/25 bg-white/10 lg:aspect-auto lg:min-h-64 lg:grow lg:basis-0">
            <img
              src="/images/nicky.jpg"
              alt="Nicky standing at the pool"
              width={1023}
              height={728}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-[48%_38%]"
            />
          </figure>
        </div>

        <div id="book" className="scroll-mt-24">
          <LeadForm />
        </div>
      </div>

      <QuickStrip />
    </section>
  )
}

function QuickStrip() {
  return (
    <div className="relative border-t-2 border-white/15 bg-deepink">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ul className="grid grid-cols-2 gap-px bg-white/15 lg:grid-cols-4">
          {quickStrip.map((item) => (
            <li
              key={item}
              className="bg-deepink px-3 py-6 text-center text-[16px] font-bold text-white sm:text-[17px]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// Soft water rings in the background of the hero.
function Ripples() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-32 -right-24 h-[26rem] w-[26rem] rounded-full bg-teal/25 blur-3xl" />
      <div className="absolute -bottom-40 -left-32 h-[30rem] w-[30rem] rounded-full bg-sky/15 blur-3xl" />
      <svg
        className="absolute inset-x-0 bottom-0 h-40 w-full opacity-20"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        role="presentation"
      >
        <path d="M0,90 C220,140 420,40 660,70 C900,100 1120,150 1440,80" fill="none" stroke="var(--color-sky)" strokeWidth="2" />
        <path d="M0,120 C240,60 460,150 700,110 C940,70 1180,110 1440,60" fill="none" stroke="var(--color-sky)" strokeWidth="2" />
      </svg>
    </div>
  )
}
