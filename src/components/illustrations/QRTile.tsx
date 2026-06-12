import { useId } from 'react'

/** Soft-3D tile holding a mini TR Karekod */
export function QRTile({ size = 96 }: { size?: number }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-face`} x1="10" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#A8F0E6" />
          <stop offset="0.55" stopColor="#00C9B3" />
          <stop offset="1" stopColor="#0E7C7B" />
        </linearGradient>
      </defs>

      {/* extrusion */}
      <rect x="9" y="10.5" width="50" height="50" rx="14" fill="#0A5C5B" />
      {/* face */}
      <rect x="6" y="7" width="50" height="50" rx="14" fill={`url(#${id}-face)`} />
      <rect x="6.7" y="7.7" width="48.6" height="48.6" rx="13.3" stroke="#D2F7F1" strokeOpacity="0.55" strokeWidth="1.4" />

      {/* paper inset */}
      <rect x="14" y="15" width="34" height="34" rx="8" fill="#FFFFFF" />

      {/* mini QR */}
      <g fill="#15273C">
        {/* finders */}
        <path d="M19 20h8v8h-8z" opacity="0.92" />
        <rect x="21.4" y="22.4" width="3.2" height="3.2" fill="#00B4A0" />
        <path d="M35 20h8v8h-8z" opacity="0.92" />
        <rect x="37.4" y="22.4" width="3.2" height="3.2" fill="#00B4A0" />
        <path d="M19 36h8v8h-8z" opacity="0.92" />
        <rect x="21.4" y="38.4" width="3.2" height="3.2" fill="#00B4A0" />
        {/* data */}
        <g opacity="0.88">
          <rect x="31" y="20" width="3" height="3" rx="0.8" />
          <rect x="31" y="25" width="3" height="3" rx="0.8" />
          <rect x="35" y="31" width="3" height="3" rx="0.8" />
          <rect x="40" y="31" width="3" height="3" rx="0.8" />
          <rect x="31" y="36" width="3" height="3" rx="0.8" />
          <rect x="35" y="40" width="3" height="3" rx="0.8" />
          <rect x="40" y="36" width="3" height="3" rx="0.8" />
          <rect x="40" y="41" width="3" height="3" rx="0.8" />
          <rect x="31" y="41" width="3" height="3" rx="0.8" />
        </g>
      </g>

      {/* specular */}
      <ellipse cx="18" cy="11.5" rx="8" ry="3.4" fill="#FFFFFF" opacity="0.5" transform="rotate(-14 18 11.5)" />
    </svg>
  )
}
