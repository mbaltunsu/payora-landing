import { useId } from 'react'

/** Soft-3D receipt with zigzag tear — fiscalization */
export function ReceiptDoc({ size = 96 }: { size?: number }) {
  const id = useId()
  const zigzag =
    'M18 8a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4v44l-4.7-3.4-4.6 3.4-4.7-3.4-4.6 3.4-4.7-3.4L18 52z'
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-paper`} x1="20" y1="6" x2="46" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D9F1EC" />
        </linearGradient>
      </defs>

      {/* extrusion */}
      <path d={zigzag} fill="#74BFB4" transform="translate(2.4 3)" />
      {/* paper */}
      <path d={zigzag} fill={`url(#${id}-paper)`} />

      {/* print lines */}
      <g stroke="#42566B" strokeWidth="2.2" strokeLinecap="round" opacity="0.55">
        <path d="M24 14h12" />
        <path d="M24 20h16" />
        <path d="M24 26h10" />
        <path d="M24 32h16" />
      </g>
      <path d="M24 39h16" stroke="#0E7C7B" strokeWidth="2.6" strokeLinecap="round" />

      {/* stamp */}
      <circle cx="41.5" cy="44" r="7.5" fill="#F5C97B" />
      <circle cx="41.5" cy="44" r="7.5" stroke="#DD9C3C" strokeWidth="1.4" />
      <path d="M38.4 44.2l2.2 2.2 4-4.4" stroke="#7A4D0B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <ellipse cx="39" cy="40.5" rx="2.6" ry="1.1" fill="#FFFFFF" opacity="0.65" transform="rotate(-20 39 40.5)" />

      {/* specular */}
      <ellipse cx="25" cy="9" rx="5.5" ry="2" fill="#FFFFFF" opacity="0.8" transform="rotate(-10 25 9)" />
    </svg>
  )
}
