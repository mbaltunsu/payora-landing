import { clsx } from 'clsx'
import type { ReactNode } from 'react'

/**
 * CSS/DOM phone device. Children render inside the screen viewport
 * (absolute inset-0 layers welcome).
 */
export function PhoneFrame({
  children,
  className,
  width = 290,
}: {
  children: ReactNode
  className?: string
  width?: number
}) {
  return (
    <div
      className={clsx('relative select-none', className)}
      style={{ width, height: width * 2.05 }}
    >
      {/* body */}
      <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-[#2C415C] via-ink to-[#0B1524] shadow-phone">
        {/* side buttons */}
        <div className="absolute top-[18%] -left-[2.5px] h-12 w-[3px] rounded-full bg-[#33486499]" aria-hidden="true" />
        <div className="absolute top-[30%] -left-[2.5px] h-8 w-[3px] rounded-full bg-[#33486499]" aria-hidden="true" />
        <div className="absolute top-[22%] -right-[2.5px] h-16 w-[3px] rounded-full bg-[#33486499]" aria-hidden="true" />
      </div>

      {/* screen */}
      <div className="absolute inset-[10px] overflow-hidden rounded-[2.45rem] bg-mist">
        {children}
      </div>

      {/* notch */}
      <div className="absolute top-[18px] left-1/2 z-20 h-[22px] w-[88px] -translate-x-1/2 rounded-full bg-ink" aria-hidden="true">
        <div className="absolute top-1/2 right-[14px] size-[7px] -translate-y-1/2 rounded-full bg-[#2C415C]" />
      </div>

      {/* screen edge light */}
      <div className="pointer-events-none absolute inset-[10px] z-20 rounded-[2.45rem] ring-1 ring-white/10 ring-inset" aria-hidden="true" />
    </div>
  )
}
