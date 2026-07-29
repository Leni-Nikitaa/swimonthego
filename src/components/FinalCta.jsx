import { finalCta as copy, WHATSAPP_URL } from '../content.js'
import { ButtonLink, WhatsAppIcon } from './ui.jsx'

export default function FinalCta() {
  return (
    <section id="start" className="bg-card">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="rounded-[2rem] border-2 border-deep bg-mist/60 px-6 py-14 text-center shadow-[8px_8px_0_0_var(--color-deep)] sm:px-12 sm:py-16">
          <h2 className="text-3xl font-extrabold text-deep sm:text-4xl lg:text-[2.75rem]">
            {copy.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[17px] text-muted sm:text-lg">
            {copy.line}
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row">
            <ButtonLink href="#book">{copy.primary}</ButtonLink>
            <ButtonLink
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
            >
              <WhatsAppIcon />
              {copy.secondary}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
