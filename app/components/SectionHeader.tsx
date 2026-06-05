interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  light?: boolean
  centered?: boolean
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  light = false,
  centered = true,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`${centered ? 'text-center' : ''} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-block text-xs font-bold uppercase tracking-[0.15em] mb-4 px-3 py-1.5 rounded-full ${
            light
              ? 'bg-white/10 text-blue-200 border border-white/15'
              : 'bg-blue-50 text-blue-600 border border-blue-100'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl font-bold tracking-tight leading-tight ${
          light ? 'text-white' : 'text-slate-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            centered ? 'max-w-2xl mx-auto' : 'max-w-xl'
          } ${light ? 'text-slate-300' : 'text-slate-500'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
