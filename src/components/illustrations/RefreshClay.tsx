import { useId } from 'react'

/** Soft-3D circular arrows — recurring payments */
export function RefreshClay({ size = 96 }: { size?: number }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-a`} x1="10" y1="10" x2="50" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#A8F0E6" />
          <stop offset="1" stopColor="#0E7C7B" />
        </linearGradient>
        <linearGradient id={`${id}-b`} x1="20" y1="30" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFE9BE" />
          <stop offset="1" stopColor="#DD9C3C" />
        </linearGradient>
      </defs>

      {/* top arc (turquoise) */}
      <g>
        <path d="M14 30a18 18 0 0 1 31-10.5" stroke="#0A5C5B" strokeWidth="7.5" strokeLinecap="round" fill="none" transform="translate(1.8 2.4)" />
        <path d="M14 30a18 18 0 0 1 31-10.5" stroke={`url(#${id}-a)`} strokeWidth="7.5" strokeLinecap="round" fill="none" />
        <path d="M45 7.5 47.5 21l-13-3.5z" fill="#0A5C5B" transform="translate(1.6 2)" />
        <path d="M45 7.5 47.5 21l-13-3.5z" fill="#0E9C8A" />
      </g>

      {/* bottom arc (sand) */}
      <g>
        <path d="M50 34a18 18 0 0 1-31 10.5" stroke="#9C6312" strokeWidth="7.5" strokeLinecap="round" fill="none" transform="translate(1.8 2.4)" />
        <path d="M50 34a18 18 0 0 1-31 10.5" stroke={`url(#${id}-b)`} strokeWidth="7.5" strokeLinecap="round" fill="none" />
        <path d="M19 56.5 16.5 43l13 3.5z" fill="#9C6312" transform="translate(1.6 2)" />
        <path d="M19 56.5 16.5 43l13 3.5z" fill="#EBB45A" />
      </g>

      {/* center coin */}
      <circle cx="32" cy="32" r="6" fill="#FFFFFF" />
      <path d="M30.8 28.4v7.2c2.9 0 4.5-1.6 4.5-3.9M28.8 31.8l4-1.7" stroke="#0E7C7B" strokeWidth="1.7" strokeLinecap="round" fill="none" />

      <ellipse cx="20" cy="15" rx="5" ry="2" fill="#FFFFFF" opacity="0.65" transform="rotate(-28 20 15)" />
    </svg>
  )
}
