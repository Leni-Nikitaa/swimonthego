import { useState } from 'react'
import { gallery as copy } from '../content.js'
import { Section, SectionHead } from './ui.jsx'

export default function Gallery() {
  return (
    <Section id="gallery" tone="card">
      <SectionHead heading={copy.heading} line={copy.line} />

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {copy.items.map((item) => (
          <GalleryItem key={item.file} {...item} />
        ))}
      </ul>
    </Section>
  )
}

// Shows the real photo once the file exists in public/images/.
// Until then it shows a placeholder with the file name to drop in.
function GalleryItem({ caption, file }) {
  const [missing, setMissing] = useState(false)

  return (
    <li className="overflow-hidden rounded-3xl border-2 border-deep bg-shell shadow-[var(--shadow-blocksm)]">
      <div className="relative aspect-4/3 w-full bg-mist/60">
        {missing ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4 text-center">
            <svg viewBox="0 0 24 24" className="h-9 w-9 text-teal/60" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="3" y="4" width="18" height="16" rx="3" />
              <circle cx="8.5" cy="9.5" r="1.6" />
              <path d="m4 17 4.5-4.5 3.5 3.5 3-2.5L20 18" />
            </svg>
            <code className="text-[13px] break-all text-deep/70">
              public{file}
            </code>
          </div>
        ) : (
          <img
            src={file}
            alt={caption}
            loading="lazy"
            onError={() => setMissing(true)}
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <p className="border-t-2 border-deep bg-card px-5 py-4 text-[17px] font-bold text-deep">
        {caption}
      </p>
    </li>
  )
}
