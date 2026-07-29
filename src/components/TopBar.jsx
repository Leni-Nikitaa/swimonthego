import { WHATSAPP_URL } from '../content.js'
import { WhatsAppIcon } from './ui.jsx'

// Sticky bar on desktop, sticky WhatsApp button on mobile.
export default function TopBar() {
  return (
    <>
      <header className="sticky top-0 z-40 hidden border-b-2 border-deep bg-card/90 backdrop-blur md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-8 py-3.5">
          <a href="#top" className="flex items-center gap-2.5 text-[19px] font-extrabold text-deep">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-deep bg-sky">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-deep" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M2 17c2.5 0 2.5 1.6 5 1.6S9.5 17 12 17s2.5 1.6 5 1.6S19.5 17 22 17" />
                <path d="M2 12c2.5 0 2.5 1.6 5 1.6S9.5 12 12 12s2.5 1.6 5 1.6S19.5 12 22 12" />
                <circle cx="15.5" cy="6" r="1.6" fill="currentColor" stroke="none" />
                <path d="M6 9.5 10.5 7l3.5 1.5" />
              </svg>
            </span>
            Swim On The Go with Nicky
          </a>
          <a
            href="#book"
            className="inline-flex items-center rounded-xl border-2 border-deep bg-teal px-5 py-2.5 text-[16px] font-bold text-white shadow-[var(--shadow-blocksm)] transition-all duration-150 hover:bg-tealdark active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
          >
            Book a Class
          </a>
        </div>
      </header>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Nicky on WhatsApp"
        className="fixed right-4 bottom-4 z-50 flex h-14 w-14 items-center justify-center rounded-full border-2 border-deep bg-[#25D366] text-deep shadow-[var(--shadow-block)] transition-all duration-150 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none md:hidden"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  )
}
