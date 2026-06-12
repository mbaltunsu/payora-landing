import { useId } from 'react'

/** Soft-3D storefront with awning — in-store payments */
export function StoreClay({ size = 96 }: { size?: number }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-wall`} x1="14" y1="26" x2="50" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#C9ECE6" />
        </linearGradient>
        <linearGradient id={`${id}-awn`} x1="10" y1="12" x2="54" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#A8F0E6" />
          <stop offset="1" stopColor="#0E7C7B" />
        </linearGradient>
      </defs>

      {/* wall extrusion + wall */}
      <rect x="14.2" y="26.6" width="40" height="29" rx="6" fill="#74BFB4" />
      <rect x="12" y="24" width="40" height="29" rx="6" fill={`url(#${id}-wall)`} />

      {/* door */}
      <rect x="19" y="34" width="11" height="19" rx="3.5" fill="#15273C" />
      <rect x="19" y="34" width="11" height="19" rx="3.5" fill="#FFFFFF" opacity="0.06" />
      <circle cx="27" cy="44" r="1.2" fill="#F5C97B" />

      {/* QR plaque by the door */}
      <rect x="35" y="35" width="12" height="12" rx="2.5" fill="#FFFFFF" />
      <rect x="35" y="35" width="12" height="12" rx="2.5" stroke="#74BFB4" strokeWidth="1" />
      <g fill="#15273C">
        <rect x="37" y="37" width="3" height="3" rx="0.6" />
        <rect x="42" y="37" width="3" height="3" rx="0.6" />
        <rect x="37" y="42" width="3" height="3" rx="0.6" />
        <rect x="42" y="42" width="1.6" height="1.6" rx="0.4" fill="#00B4A0" />
        <rect x="44.4" y="44.4" width="1.6" height="1.6" rx="0.4" />
      </g>

      {/* awning */}
      <path d="M9 18a4 4 0 0 1 4-4h38a4 4 0 0 1 4 4l2.4 7.2A3 3 0 0 1 54.5 29h-45a3 3 0 0 1-2.9-3.8z" fill="#0A5C5B" transform="translate(1.6 2)" />
      <path d="M9 18a4 4 0 0 1 4-4h38a4 4 0 0 1 4 4l2.4 7.2A3 3 0 0 1 54.5 29h-45a3 3 0 0 1-2.9-3.8z" fill={`url(#${id}-awn)`} />
      {/* awning stripes */}
      <g fill="#FFFFFF" opacity="0.4">
        <path d="M17 14.5h7L22 29h-7z" />
        <path d="M33 14.5h7L39.5 29h-7z" />
        <path d="M49 14.5h2.2l3 14H47z" />
      </g>

      <ellipse cx="18" cy="16.5" rx="5" ry="1.8" fill="#FFFFFF" opacity="0.55" transform="rotate(-8 18 16.5)" />
    </svg>
  )
}
