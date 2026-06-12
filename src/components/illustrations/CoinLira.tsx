import { useId } from 'react'

/** Soft-3D Turkish lira coin — tilted disc with embossed ₺ */
export function CoinLira({ size = 96 }: { size?: number }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-face`} x1="14" y1="12" x2="50" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFE9BE" />
          <stop offset="0.55" stopColor="#F5C97B" />
          <stop offset="1" stopColor="#E0A040" />
        </linearGradient>
        <linearGradient id={`${id}-wall`} x1="10" y1="36" x2="54" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#C9821F" />
          <stop offset="1" stopColor="#9C6312" />
        </linearGradient>
        <radialGradient id={`${id}-inner`} cx="0.38" cy="0.34" r="0.75">
          <stop offset="0" stopColor="#FFF3D6" />
          <stop offset="1" stopColor="#F0BC65" />
        </radialGradient>
      </defs>

      {/* coin thickness */}
      <ellipse cx="32" cy="35" rx="23" ry="19.5" fill={`url(#${id}-wall)`} />
      {/* face */}
      <ellipse cx="32" cy="29.5" rx="23" ry="19.5" fill={`url(#${id}-face)`} />
      {/* inner dish */}
      <ellipse cx="32" cy="29.5" rx="17.5" ry="14.5" fill={`url(#${id}-inner)`} />
      <ellipse cx="32" cy="29.5" rx="17.5" ry="14.5" stroke="#C9821F" strokeOpacity="0.45" strokeWidth="1" />

      {/* embossed ₺ — light catch above, shade below */}
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path
          d="M30 19.5v19c6.5 0 10-3.6 10-9M25.5 28.5l9.5-4M25.5 33.5l9.5-4"
          stroke="#FFF6E2"
          strokeWidth="3.4"
          opacity="0.85"
          transform="translate(0 -0.9)"
        />
        <path
          d="M30 19.5v19c6.5 0 10-3.6 10-9M25.5 28.5l9.5-4M25.5 33.5l9.5-4"
          stroke="#A86F15"
          strokeWidth="3.4"
        />
      </g>

      {/* specular */}
      <ellipse cx="22" cy="17" rx="9" ry="4.5" fill="#FFFFFF" opacity="0.55" transform="rotate(-18 22 17)" />
    </svg>
  )
}
