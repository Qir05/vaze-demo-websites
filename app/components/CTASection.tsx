import Link from 'next/link'
import { type ReactNode } from 'react'

interface CTASectionProps {
  title?: string
  subtitle?: string
  primaryLabel?: string
  primaryHref?: string
  secondaryLabel?: string
  secondaryHref?: string
  gradientClass?: string
  primaryBtnClass?: string
  note?: string
  children?: ReactNode
}

export function CTASection({
  title,
  subtitle,
  primaryLabel = 'Get In Touch',
  primaryHref = 'mailto:ebberdos@gmail.com',
  secondaryLabel,
  secondaryHref = '/',
  gradientClass = 'from-slate-900 via-blue-950 to-slate-900',
  primaryBtnClass = 'bg-blue-500 hover:bg-blue-400',
  note,
  children,
}: CTASectionProps) {
  const isExternal =
    primaryHref.startsWith('mailto:') || primaryHref.startsWith('http')

  return (
    <section
      className={`py-20 sm:py-28 bg-gradient-to-br ${gradientClass} text-white relative overflow-hidden`}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-blue-600/8 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {children ? (
          children
        ) : (
          <div className="max-w-2xl mx-auto text-center">
            {title && (
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-lg text-slate-300 mb-10 leading-relaxed">{subtitle}</p>
            )}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isExternal ? (
                <a
                  href={primaryHref}
                  className={`${primaryBtnClass} text-white font-semibold px-8 py-4 rounded-xl transition-colors text-base`}
                >
                  {primaryLabel}
                </a>
              ) : (
                <Link
                  href={primaryHref}
                  className={`${primaryBtnClass} text-white font-semibold px-8 py-4 rounded-xl transition-colors text-base`}
                >
                  {primaryLabel}
                </Link>
              )}
              {secondaryLabel && (
                <Link
                  href={secondaryHref}
                  className="border border-white/20 text-white hover:bg-white/8 font-semibold px-8 py-4 rounded-xl transition-colors text-base"
                >
                  {secondaryLabel}
                </Link>
              )}
            </div>
            {note && <p className="mt-6 text-sm text-slate-400">{note}</p>}
          </div>
        )}
      </div>
    </section>
  )
}
