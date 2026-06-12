import { useId } from 'react'

/** Soft-3D bank facade with pediment + columns */
export function BankColumns({ size = 96 }: { size?: number }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-roof`} x1="12" y1="8" x2="50" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#A8F0E6" />
          <stop offset="1" stopColor="#0E7C7B" />
        </linearGradient>
        <linearGradient id={`${id}-col`} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#9AD8CF" />
        </linearGradient>
        <linearGradient id={`${id}-base`} x1="8" y1="50" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#27B5A4" />
          <stop offset="1" stopColor="#0A5C5B" />
        </linearGradient>
      </defs>

      {/* pediment */}
      <path
        d="M30.2 7.3a4 4 0 0 1 3.6 0l20.4 11.2c3.1 1.7 1.9 6.5-1.8 6.5H11.6c-3.7 0-4.9-4.8-1.8-6.5z"
        fill="#0A5C5B"
        transform="translate(1.6 2)"
      />
      <path
        d="M30.2 7.3a4 4 0 0 1 3.6 0l20.4 11.2c3.1 1.7 1.9 6.5-1.8 6.5H11.6c-3.7 0-4.9-4.8-1.8-6.5z"
        fill={`url(#${id}-roof)`}
      />
      <circle cx="32" cy="16.5" r="3" fill="#FFE9BE" />
      <circle cx="31.2" cy="15.6" r="1" fill="#FFFFFF" opacity="0.8" />

      {/* columns */}
      {[15, 28.75, 42.5].map((x) => (
        <g key={x}>
          <rect x={x + 1.4} y="30" width="6.5" height="20" rx="3.2" fill="#74BFB4" />
          <rect x={x} y="28.5" width="6.5" height="20" rx="3.2" fill={`url(#${id}-col)`} />
        </g>
      ))}

      {/* base */}
      <rect x="9.5" y="52" width="48" height="7.5" rx="3.75" fill="#0A5C5B" transform="translate(1.2 1.6)" />
      <rect x="8" y="50.5" width="48" height="7.5" rx="3.75" fill={`url(#${id}-base)`} />

      {/* specular on pediment */}
      <ellipse cx="24" cy="12.5" rx="6" ry="2" fill="#FFFFFF" opacity="0.55" transform="rotate(-22 24 12.5)" />
    </svg>
  )
}
