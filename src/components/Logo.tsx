import { clsx } from 'clsx'

/**
 * Payora wordmark: soft-clay squircle glyph with a ₺ cut + lowercase wordmark.
 */
export function Logo({
  size = 'md',
  dark = false,
  glyphOnly = false,
  className,
}: {
  size?: 'sm' | 'md' | 'lg'
  dark?: boolean
  glyphOnly?: boolean
  className?: string
}) {
  const glyphSize = { sm: 22, md: 28, lg: 36 }[size]
  const textSize = { sm: 'text-lg', md: 'text-[1.35rem]', lg: 'text-3xl' }[size]

  return (
    <span className={clsx('inline-flex items-center gap-2', className)}>
      <svg
        width={glyphSize}
        height={glyphSize}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="payora-glyph" x1="4" y1="2" x2="28" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#00D2BB" />
            <stop offset="1" stopColor="#0E7C7B" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="30" height="30" rx="10" fill="url(#payora-glyph)" />
        <ellipse cx="11" cy="8.5" rx="7" ry="4.5" fill="#fff" opacity="0.28" />
        <path
          d="M13 24V8.5m0 0c4.6 0 7.5 2.6 7.5 6.4 0 .8-.1 1.6-.35 2.3M9.5 14.5l8-3.4M9.5 19l8-3.4"
          stroke="#fff"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
      {!glyphOnly && (
        <span
          className={clsx(
            'leading-none font-extrabold tracking-tight select-none',
            textSize,
            dark ? 'text-white' : 'text-ink',
          )}
        >
          payora
        </span>
      )}
    </span>
  )
}
