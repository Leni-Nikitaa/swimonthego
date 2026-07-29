import {
  EMAIL,
  footer as copy,
  INSTAGRAM_URL,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
} from '../content.js'

export default function Footer() {
  return (
    <footer className="border-t-2 border-deepink bg-deep text-white">
      {/* extra bottom room on mobile so the sticky WhatsApp button clears the text */}
      <div className="mx-auto w-full max-w-6xl px-5 pt-16 pb-28 sm:px-8 md:pb-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="text-xl font-extrabold">{copy.brand}</p>
            <p className="mt-3 max-w-sm text-[17px] text-mist">{copy.tagline}</p>
          </div>

          <div>
            <p className="text-[14px] font-extrabold tracking-widest text-sky uppercase">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-[17px]">
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-mist underline-offset-4 hover:text-white hover:underline"
                >
                  Instagram: swimonthego
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-mist underline-offset-4 hover:text-white hover:underline"
                >
                  WhatsApp: {WHATSAPP_NUMBER}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="break-all text-mist underline-offset-4 hover:text-white hover:underline"
                >
                  Email: {EMAIL}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[14px] font-extrabold tracking-widest text-sky uppercase">
              {copy.serviceAreaLabel}
            </p>
            <p className="mt-4 text-[17px] text-mist">{copy.serviceArea}</p>

            <p className="mt-7 text-[14px] font-extrabold tracking-widest text-sky uppercase">
              {copy.timingsLabel}
            </p>
            <ul className="mt-4 space-y-1.5 text-[17px] text-mist">
              {copy.timings.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-14 border-t-2 border-white/15 pt-7 text-[15px] text-mist/80">
          {copy.copyright}
        </p>
      </div>
    </footer>
  )
}
