import { useId } from 'react'

type Glyph = 'check' | 'lock' | 'eye' | 'key'

/** Soft-3D security shield; inner glyph varies per compliance badge */
export function ShieldLock({ size = 96, glyph = 'check' }: { size?: number; glyph?: Glyph }) {
  const id = useId()
  const shield = 'M32 5l19 6.6a3 3 0 0 1 2 2.9V28c0 12.8-8.3 21.5-20 27-11.7-5.5-20-14.2-20-27V14.5a3 3 0 0 1 2-2.9z'
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-face`} x1="14" y1="8" x2="50" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#A8F0E6" />
          <stop offset="0.55" stopColor="#00C9B3" />
          <stop offset="1" stopColor="#0E7C7B" />
        </linearGradient>
      </defs>

      {/* extrusion */}
      <path d={shield} fill="#0A5C5B" transform="translate(2.2 2.8)" />
      {/* face */}
      <path d={shield} fill={`url(#${id}-face)`} />
      {/* inner panel */}
      <path
        d="M32 11l14 4.9a2 2 0 0 1 1.4 1.9V28c0 9.8-6.3 16.7-15.4 21.3C22.9 44.7 16.6 37.8 16.6 28V17.8a2 2 0 0 1 1.4-1.9z"
        fill="#FFFFFF"
        opacity="0.16"
      />

      {glyph === 'check' && (
        <path d="M23 31.5l6.5 6.5L41 25.5" stroke="#FFFFFF" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      )}
      {glyph === 'lock' && (
        <g>
          <rect x="24" y="28" width="16" height="13" rx="3.4" fill="#FFFFFF" />
          <path d="M27.5 28v-4a4.5 4.5 0 0 1 9 0v4" stroke="#FFFFFF" strokeWidth="3.4" fill="none" strokeLinecap="round" />
          <circle cx="32" cy="34.5" r="2" fill="#0E7C7B" />
        </g>
      )}
      {glyph === 'eye' && (
        <g>
          <path d="M20 32c3.6-5.4 7.6-8 12-8s8.4 2.6 12 8c-3.6 5.4-7.6 8-12 8s-8.4-2.6-12-8z" fill="#FFFFFF" />
          <circle cx="32" cy="32" r="3.6" fill="#0E7C7B" />
          <circle cx="33.2" cy="30.8" r="1.1" fill="#FFFFFF" />
        </g>
      )}
      {glyph === 'key' && (
        <g stroke="#FFFFFF" strokeWidth="3.6" strokeLinecap="round" fill="none">
          <circle cx="26.5" cy="28.5" r="5" />
          <path d="M30.5 32.5 39 41M36 38l3.4-3.4M39.5 41.5l2.8-2.8" />
        </g>
      )}

      {/* specular */}
      <ellipse cx="24" cy="12.5" rx="6.5" ry="2.6" fill="#FFFFFF" opacity="0.6" transform="rotate(-24 24 12.5)" />
    </svg>
  )
}
