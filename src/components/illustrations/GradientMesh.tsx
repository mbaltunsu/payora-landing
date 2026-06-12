import { clsx } from 'clsx'

/**
 * Atmospheric background: three blurred gradient blobs drifting slowly.
 * Pure CSS — cheaper than an SVG mesh, compositor-only.
 */
export function GradientMesh({ className }: { className?: string }) {
  return (
    <div className={clsx('pointer-events-none absolute inset-0 overflow-hidden', className)} aria-hidden="true">
      <div
        className="absolute -top-[20%] -left-[10%] size-[55vw] min-w-[480px] rounded-full opacity-70 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgb(0 210 187 / 0.35), transparent 65%)',
          animation: 'mesh-a 38s ease-in-out infinite',
        }}
      />
      <div
        className="absolute top-[5%] -right-[15%] size-[50vw] min-w-[420px] rounded-full opacity-70 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgb(191 234 228 / 0.9), transparent 62%)',
          animation: 'mesh-b 44s ease-in-out infinite',
        }}
      />
      <div
        className="absolute -bottom-[25%] left-[28%] size-[42vw] min-w-[380px] rounded-full opacity-50 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgb(245 201 123 / 0.4), transparent 65%)',
          animation: 'mesh-c 50s ease-in-out infinite',
        }}
      />
    </div>
  )
}
