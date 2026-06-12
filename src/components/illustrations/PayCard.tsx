import { useId } from 'react'

/** Soft-3D payment card, slightly rotated, with chip + contactless waves */
export function PayCard({ size = 110 }: { size?: number }) {
  const id = useId()
  return (
    <svg width={size} height={size * 0.8} viewBox="0 0 80 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-face`} x1="14" y1="14" x2="66" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.6" stopColor="#EDF8F6" />
          <stop offset="1" stopColor="#C9ECE6" />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x1="14" y1="20" x2="70" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#27B5A4" />
          <stop offset="1" stopColor="#0A5C5B" />
        </linearGradient>
        <linearGradient id={`${id}-chip`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE9BE" />
          <stop offset="1" stopColor="#DD9C3C" />
        </linearGradient>
      </defs>

      <g transform="rotate(-7 40 32)">
        {/* extrusion */}
        <rect x="12.5" y="16.5" width="58" height="38" rx="9" fill={`url(#${id}-edge)`} />
        {/* face */}
        <rect x="10" y="13" width="58" height="38" rx="9" fill={`url(#${id}-face)`} />
        <rect x="10.6" y="13.6" width="56.8" height="36.8" rx="8.4" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1.2" />

        {/* brand dot */}
        <circle cx="20" cy="22.5" r="3.4" fill="#00B4A0" />
        <circle cx="19" cy="21.4" r="1.2" fill="#A8F0E6" />

        {/* contactless */}
        <g stroke="#0E7C7B" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.8">
          <path d="M56 20a6.5 6.5 0 0 1 0 7" />
          <path d="M59.5 18a10 10 0 0 1 0 11" />
        </g>

        {/* chip */}
        <rect x="16" y="29" width="11" height="8.5" rx="2.2" fill={`url(#${id}-chip)`} />
        <path d="M16 33.2h11M21.5 29v8.5" stroke="#B97E20" strokeWidth="0.9" opacity="0.7" />

        {/* number dots */}
        <g fill="#42566B" opacity="0.75">
          {[0, 1, 2, 3].map((g) => (
            <g key={g} transform={`translate(${16 + g * 12} 44)`}>
              <circle cx="0" cy="0" r="1.3" />
              <circle cx="3.6" cy="0" r="1.3" />
              <circle cx="7.2" cy="0" r="1.3" />
            </g>
          ))}
        </g>

        {/* sheen */}
        <rect x="14" y="10" width="14" height="46" rx="7" fill="#FFFFFF" opacity="0.22" transform="rotate(18 21 33)" />
      </g>
    </svg>
  )
}
