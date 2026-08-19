import Link from 'next/link'
import { ScrollReveal } from './ScrollReveal'

interface IndustryCardProps {
  href: string
  src: string
  alt: string
  tag: string
  title: string
  brand: string
  desc: string
  delay?: number
  tags?: string[]
  cta?: string
}

export function IndustryCard({
  href,
  src,
  alt,
  tag,
  title,
  brand,
  desc,
  delay = 0,
  tags,
  cta = 'View Demo',
}: IndustryCardProps) {
  return (
    <ScrollReveal delay={delay} scale>
      <Link
        href={href}
        className="group block relative h-80 rounded-2xl overflow-hidden border border-white/8 hover:border-white/20 transition-colors"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/40 to-black/10" />

        <div className="absolute top-4 left-4">
          <span className="text-[11px] font-bold text-white px-3 py-1.5 rounded-full bg-white/15 border border-white/20 backdrop-blur-sm">
            {tag}
          </span>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="text-white/50 text-[10px] font-semibold uppercase tracking-widest mb-1">
            {brand}
          </div>
          <h3 className="text-white font-bold text-lg mb-2 leading-tight">{title}</h3>
          <p className="text-white/65 text-sm leading-relaxed mb-3 line-clamp-2">{desc}</p>
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {tags.map((t) => (
                <span
                  key={t}
                  className="text-[10px] font-semibold text-white/80 bg-white/10 border border-white/15 px-2 py-0.5 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
          <div className="text-white text-sm font-semibold bg-white/12 border border-white/20 px-4 py-2 rounded-xl inline-block group-hover:bg-white/22 transition-colors backdrop-blur-sm">
            {cta}
          </div>
        </div>
      </Link>
    </ScrollReveal>
  )
}
