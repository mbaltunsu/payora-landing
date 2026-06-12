import { useId } from 'react'

/** Soft-3D phone slab with a tiny success screen */
export function PhoneClay({ size = 96 }: { size?: number }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-body`} x1="20" y1="6" x2="46" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#33486499" />
          <stop offset="0.4" stopColor="#15273C" />
          <stop offset="1" stopColor="#0B1524" />
        </linearGradient>
        <linearGradient id={`${id}-screen`} x1="22" y1="12" x2="42" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D8F2EE" />
        </linearGradient>
      </defs>

      {/* extrusion */}
      <rect x="20.2" y="8.6" width="28" height="50" rx="9" fill="#06101C" />
      {/* body */}
      <rect x="18" y="6" width="28" height="50" rx="9" fill={`url(#${id}-body)`} />
      {/* screen */}
      <rect x="21" y="10.5" width="22" height="41" rx="5.5" fill={`url(#${id}-screen)`} />
      {/* notch */}
      <rect x="28" y="8" width="8" height="2" rx="1" fill="#0B1524" />

      {/* success UI */}
      <circle cx="32" cy="24" r="6.5" fill="#00B4A0" />
      <path d="M29 24l2.3 2.3 4-4.4" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M26 36h12" stroke="#15273C" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
      <path d="M28 41.5h8" stroke="#42566B" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <rect x="25" y="45" width="14" height="3.4" rx="1.7" fill="#BFEAE4" />

      {/* edge light + specular */}
      <rect x="18.6" y="6.6" width="26.8" height="48.8" rx="8.4" stroke="#5B7C9B" strokeOpacity="0.5" strokeWidth="1.2" />
      <ellipse cx="25" cy="9.5" rx="4.5" ry="1.6" fill="#FFFFFF" opacity="0.35" transform="rotate(-16 25 9.5)" />
    </svg>
  )
}
