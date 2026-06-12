import { useId } from 'react'

/** Soft-3D wallet with card + coin — payouts */
export function WalletSplit({ size = 96 }: { size?: number }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-body`} x1="12" y1="22" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#27B5A4" />
          <stop offset="1" stopColor="#0A5C5B" />
        </linearGradient>
        <linearGradient id={`${id}-flap`} x1="12" y1="18" x2="50" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#A8F0E6" />
          <stop offset="1" stopColor="#00C9B3" />
        </linearGradient>
        <linearGradient id={`${id}-card`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#C9ECE6" />
        </linearGradient>
        <linearGradient id={`${id}-coin`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE9BE" />
          <stop offset="1" stopColor="#DD9C3C" />
        </linearGradient>
      </defs>

      {/* card peeking out */}
      <g transform="rotate(-9 34 18)">
        <rect x="20" y="11" width="26" height="17" rx="4" fill={`url(#${id}-card)`} />
        <rect x="23" y="15" width="6" height="4.5" rx="1.2" fill="#F5C97B" />
        <path d="M23 23.5h12" stroke="#42566B" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
      </g>

      {/* body extrusion + body */}
      <rect x="12.4" y="24.6" width="42" height="29" rx="9" fill="#07423F" />
      <rect x="10" y="22" width="42" height="29" rx="9" fill={`url(#${id}-body)`} />
      {/* flap highlight strip */}
      <path d="M10 31a9 9 0 0 1 9-9h24a9 9 0 0 1 9 9v.5H10z" fill={`url(#${id}-flap)`} opacity="0.55" />

      {/* clasp pocket */}
      <path d="M38 32h14v12h-14a6 6 0 0 1 0-12z" fill="#0A5C5B" />
      <path d="M38 32h14v12h-14a6 6 0 0 1 0-12z" fill="#FFFFFF" opacity="0.1" />
      <circle cx="40.5" cy="38" r="3" fill="#F5C97B" />
      <circle cx="39.6" cy="37" r="1" fill="#FFFFFF" opacity="0.8" />

      {/* coin escaping */}
      <g>
        <circle cx="55" cy="22" r="7.5" fill={`url(#${id}-coin)`} />
        <circle cx="55" cy="22" r="5.2" stroke="#C9821F" strokeWidth="1.1" fill="none" opacity="0.6" />
        <path d="M53.8 18.6v6.4c2.6 0 4-1.4 4-3.4M52 21.6l3.6-1.5" stroke="#A86F15" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <ellipse cx="52.5" cy="18.5" rx="2.4" ry="1" fill="#FFFFFF" opacity="0.7" transform="rotate(-24 52.5 18.5)" />
      </g>

      {/* specular on body */}
      <ellipse cx="18" cy="26" rx="6" ry="2" fill="#FFFFFF" opacity="0.4" transform="rotate(-12 18 26)" />
    </svg>
  )
}
