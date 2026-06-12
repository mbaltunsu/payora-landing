import { useMemo, useRef } from 'react'
import { useInView } from 'motion/react'
import { clsx } from 'clsx'
import { mulberry32 } from '@/lib/rand'

const GRID = 25
const FINDER = 7

function isFinderZone(x: number, y: number) {
  return (
    (x < FINDER + 1 && y < FINDER + 1) ||
    (x >= GRID - FINDER - 1 && y < FINDER + 1) ||
    (x < FINDER + 1 && y >= GRID - FINDER - 1)
  )
}

function isCenterZone(x: number, y: number) {
  const c0 = (GRID - 7) / 2
  return x >= c0 && x < c0 + 7 && y >= c0 && y < c0 + 7
}

/**
 * Deterministic fake TR Karekod. `animated` enables the radial draw-in
 * (CSS transition-delay stagger toggled by one data attribute).
 */
export function QRCodeSVG({
  size = 280,
  seed = 7,
  animated = true,
  className,
}: {
  size?: number
  seed?: number
  animated?: boolean
  className?: string
}) {
  const ref = useRef<SVGSVGElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })

  const modules = useMemo(() => {
    const rand = mulberry32(seed)
    const cells: { x: number; y: number; d: number }[] = []
    const mid = (GRID - 1) / 2
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        if (isFinderZone(x, y) || isCenterZone(x, y)) continue
        if (rand() < 0.46) {
          const dist = Math.abs(x - mid) + Math.abs(y - mid)
          cells.push({ x, y, d: dist * 16 + Math.floor(rand() * 60) })
        }
      }
    }
    return cells
  }, [seed])

  const u = 4 // unit
  const total = GRID * u

  const finders: [number, number][] = [
    [0, 0],
    [GRID - FINDER, 0],
    [0, GRID - FINDER],
  ]

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${total} ${total}`}
      width={size}
      height={size}
      className={clsx(animated && 'qr-grid', className)}
      data-inview={!animated || inView}
      role="img"
      aria-label="TR Karekod"
    >
      {/* data modules */}
      <g fill="#15273C">
        {modules.map((m) => (
          <rect
            key={`${m.x}-${m.y}`}
            className={animated ? 'qr-module' : undefined}
            x={m.x * u + 0.35}
            y={m.y * u + 0.35}
            width={u - 0.7}
            height={u - 0.7}
            rx={1}
            style={animated ? ({ '--d': m.d } as React.CSSProperties) : undefined}
          />
        ))}
      </g>

      {/* finder rings (draw via pathLength dash) */}
      {finders.map(([fx, fy]) => (
        <g key={`${fx}-${fy}`} transform={`translate(${fx * u} ${fy * u})`}>
          <rect
            className={animated ? 'qr-finder' : undefined}
            x={u * 0.5}
            y={u * 0.5}
            width={u * 6}
            height={u * 6}
            rx={u * 1.4}
            fill="none"
            stroke="#15273C"
            strokeWidth={u * 0.95}
            pathLength={1}
          />
          <rect x={u * 2} y={u * 2} width={u * 3} height={u * 3} rx={u * 0.9} fill="#00B4A0" />
        </g>
      ))}

      {/* center ₺ plaque */}
      <g transform={`translate(${((GRID - 7) / 2) * u} ${((GRID - 7) / 2) * u})`}>
        <rect x={0} y={0} width={u * 7} height={u * 7} rx={u * 1.6} fill="#00B4A0" />
        <rect x={u * 0.5} y={u * 0.5} width={u * 6} height={u * 6} rx={u * 1.3} fill="#FFFFFF" />
        <path
          d={`M${u * 3.1} ${u * 1.6}v${u * 3.8}c${u * 1.5} 0 ${u * 2.3}-${u * 0.85} ${u * 2.3}-${u * 2.1}M${u * 1.9} ${u * 3.4}l${u * 2.2}-${u * 0.95}M${u * 1.9} ${u * 4.5}l${u * 2.2}-${u * 0.95}`}
          stroke="#0E7C7B"
          strokeWidth={u * 0.62}
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  )
}
