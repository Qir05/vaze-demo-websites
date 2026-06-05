import type { ReactNode } from 'react'

interface PhotoHeroProps {
  src: string
  alt: string
  overlay?: string
  minHeight?: string
  children: ReactNode
  className?: string
}

export function PhotoHero({
  src,
  alt,
  overlay = 'bg-gradient-to-r from-slate-950/92 via-slate-900/80 to-slate-800/60',
  children,
  className = '',
}: PhotoHeroProps) {
  return (
    <section className={`relative flex flex-col justify-center overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div className={`absolute inset-0 ${overlay}`} />
      <div className="relative z-10">{children}</div>
    </section>
  )
}
