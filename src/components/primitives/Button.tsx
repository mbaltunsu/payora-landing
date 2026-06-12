import { clsx } from 'clsx'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

type Variant = 'primary' | 'dark' | 'ghost' | 'light'
type Size = 'md' | 'lg'

const base =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl font-semibold transition-[background-color,color,translate,box-shadow] duration-300 ease-out active:scale-[0.98] active:duration-75'

const variants: Record<Variant, string> = {
  // turquoise bg demands ink text for contrast (white fails AA)
  primary:
    'bg-turquoise text-ink shadow-clay-sm hover:bg-turquoise-bright hover:-translate-y-0.5 hover:shadow-clay',
  dark: 'bg-ink text-white hover:bg-ink-2 hover:-translate-y-0.5 hover:shadow-clay',
  ghost:
    'border border-ink/15 bg-white/40 text-ink backdrop-blur-sm hover:border-ink/30 hover:bg-white',
  light: 'bg-white text-ink shadow-clay-sm hover:-translate-y-0.5 hover:shadow-clay',
}

const sizes: Record<Size, string> = {
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

interface CommonProps {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
}

type AnchorProps = CommonProps & ComponentPropsWithoutRef<'a'> & { href: string }
type NativeButtonProps = CommonProps & ComponentPropsWithoutRef<'button'> & { href?: undefined }

export function Button(props: AnchorProps | NativeButtonProps) {
  const { variant = 'primary', size = 'md', className, children, ...rest } = props
  const cls = clsx(base, variants[variant], sizes[size], className)

  if ('href' in rest && rest.href !== undefined) {
    return (
      <a className={cls} {...(rest as ComponentPropsWithoutRef<'a'>)}>
        {children}
      </a>
    )
  }
  return (
    <button className={cls} {...(rest as ComponentPropsWithoutRef<'button'>)}>
      {children}
    </button>
  )
}
