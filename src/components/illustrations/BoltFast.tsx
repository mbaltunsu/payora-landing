import { useId } from 'react'

/** Soft-3D lightning bolt — FAST instant payments */
export function BoltFast({ size = 96 }: { size?: number }) {
  const id = useId()
  const bolt = 'M37 4 13 35h13l-7 25 28-36H32l5-20z'
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-face`} x1="16" y1="8" x2="46" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#A8F0E6" />
          <stop offset="0.5" stopColor="#00D2BB" />
          <stop offset="1" stopColor="#0E7C7B" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#00D2BB" stopOpacity="0.45" />
          <stop offset="1" stopColor="#00D2BB" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* glow */}
      <ellipse cx="33" cy="33" rx="28" ry="26" fill={`url(#${id}-glow)`} />
      {/* extrusion */}
      <path d={bolt} fill="#0A5C5B" transform="translate(2.6 3.2)" />
      {/* face */}
      <path d={bolt} fill={`url(#${id}-face)`} />
      {/* edge light */}
      <path d="M37 4 13 35h6.5L36.5 8.5 37 4z" fill="#D9FBF5" opacity="0.75" />
      {/* specular */}
      <ellipse cx="29" cy="13" rx="4.5" ry="2.2" fill="#FFFFFF" opacity="0.7" transform="rotate(-32 29 13)" />
    </svg>
  )
}
