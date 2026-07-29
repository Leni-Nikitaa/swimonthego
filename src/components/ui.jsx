// Small shared building blocks: section shell, buttons and the wave divider.

export function Section({ id, children, className = '', tone = 'shell' }) {
  const tones = {
    shell: 'bg-shell',
    card: 'bg-card',
    mist: 'bg-mist/50',
    deep: 'bg-deep text-white',
  }
  return (
    <section id={id} className={`${tones[tone]} ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        {children}
      </div>
    </section>
  )
}

export function SectionHead({ heading, line, align = 'left', invert = false }) {
  return (
    <div
      className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}
    >
      <h2
        className={`text-3xl font-extrabold sm:text-4xl lg:text-[2.75rem] ${
          invert ? 'text-white' : 'text-deep'
        }`}
      >
        {heading}
      </h2>
      {line && (
        <p
          className={`mt-4 text-[17px] sm:text-lg ${
            invert ? 'text-sky' : 'text-muted'
          }`}
        >
          {line}
        </p>
      )}
    </div>
  )
}

const baseButton =
  'inline-flex items-center justify-center gap-2 rounded-2xl border-2 px-6 py-3.5 text-[17px] font-bold transition-all duration-150 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none'

export function ButtonLink({ href, children, variant = 'primary', className = '', ...rest }) {
  return (
    <a href={href} className={`${baseButton} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </a>
  )
}

export function Button({ children, variant = 'primary', className = '', ...rest }) {
  return (
    <button className={`${baseButton} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  )
}

const variants = {
  primary:
    'border-deep bg-teal text-white shadow-[var(--shadow-block)] hover:bg-tealdark',
  dark: 'border-deep bg-deep text-white shadow-[4px_4px_0_0_var(--color-teal)] hover:bg-deepink',
  outline:
    'border-deep bg-card text-deep shadow-[var(--shadow-block)] hover:bg-mist',
  ghost:
    'border-white/40 bg-white/10 text-white hover:bg-white/20 active:translate-x-0 active:translate-y-0',
}

export function WaveDivider({ from = 'shell', to = 'card', flip = false }) {
  const fills = {
    shell: 'var(--color-shell)',
    card: 'var(--color-card)',
    mist: 'color-mix(in srgb, var(--color-mist) 50%, var(--color-shell))',
    deep: 'var(--color-deep)',
  }
  return (
    <div aria-hidden="true" className="relative" style={{ background: fills[from] }}>
      <svg
        className={`block h-[60px] w-full sm:h-[90px] ${flip ? 'rotate-180' : ''}`}
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        role="presentation"
      >
        <path
          d="M0,40 C180,88 340,4 520,26 C700,48 820,92 1000,74 C1160,58 1300,14 1440,34 L1440,90 L0,90 Z"
          fill={fills[to]}
        />
      </svg>
    </div>
  )
}

export function WhatsAppIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z" />
      <path d="M12.04 2C6.6 2 2.18 6.42 2.18 11.86c0 1.74.46 3.44 1.32 4.94L2 22l5.34-1.4a9.83 9.83 0 0 0 4.7 1.2h.01c5.43 0 9.85-4.42 9.85-9.86 0-2.63-1.02-5.11-2.88-6.97A9.79 9.79 0 0 0 12.04 2zm0 17.94h-.01a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.1.81.83-3.02-.2-.31a8.15 8.15 0 0 1-1.25-4.35c0-4.52 3.68-8.2 8.2-8.2 2.19 0 4.25.86 5.8 2.41a8.15 8.15 0 0 1 2.4 5.8c0 4.52-3.68 8.18-8.2 8.18z" />
    </svg>
  )
}
