import { useId } from 'react'

/** Soft-3D interlocked chain links — pay-by-link */
export function LinkChain({ size = 96 }: { size?: number }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-a`} x1="8" y1="18" x2="38" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#A8F0E6" />
          <stop offset="1" stopColor="#0E7C7B" />
        </linearGradient>
        <linearGradient id={`${id}-b`} x1="28" y1="26" x2="58" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFE9BE" />
          <stop offset="1" stopColor="#DD9C3C" />
        </linearGradient>
      </defs>

      <g transform="rotate(-18 32 34)">
        {/* link A shadow + face */}
        <rect x="7.5" y="22.5" width="29" height="20" rx="10" stroke="#0A5C5B" strokeWidth="7" transform="translate(1.6 2.2)" />
        <rect x="7.5" y="22.5" width="29" height="20" rx="10" stroke={`url(#${id}-a)`} strokeWidth="7" />

        {/* link B shadow + face */}
        <rect x="28.5" y="26.5" width="29" height="20" rx="10" stroke="#9C6312" strokeWidth="7" transform="translate(1.6 2.2)" />
        <rect x="28.5" y="26.5" width="29" height="20" rx="10" stroke={`url(#${id}-b)`} strokeWidth="7" />

        {/* re-draw a slice of link A over link B for interlock */}
        <path d="M36.5 26.5 a10 10 0 0 1 0 12" stroke={`url(#${id}-a)`} strokeWidth="7" strokeLinecap="butt" />

        {/* speculars */}
        <ellipse cx="14" cy="21.5" rx="5" ry="2" fill="#FFFFFF" opacity="0.65" transform="rotate(-12 14 21.5)" />
        <ellipse cx="37" cy="26" rx="4.5" ry="1.8" fill="#FFFFFF" opacity="0.6" transform="rotate(-12 37 26)" />
      </g>
    </svg>
  )
}
