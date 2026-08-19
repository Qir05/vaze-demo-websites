import type { ReactNode } from 'react'

interface PanelProps {
  title: string
  description?: string
  eyebrow?: string
  actions?: ReactNode
  children: ReactNode
  className?: string
  id?: string
}

export function Panel({ title, description, eyebrow, actions, children, className = '', id }: PanelProps) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-heading` : undefined}
      className={`rounded-xl border border-white/8 bg-white/[0.02] p-4 sm:p-5 ${className}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          {eyebrow && (
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              {eyebrow}
            </div>
          )}
          <h2 id={id ? `${id}-heading` : undefined} className="text-base font-bold text-white">
            {title}
          </h2>
          {description && <p className="text-sm text-slate-400 mt-1 max-w-2xl">{description}</p>}
        </div>
        {actions && <div className="shrink-0">{actions}</div>}
      </div>
      {children}
    </section>
  )
}
