import type { HealthStatus } from '../../data/observability-data'

const statusConfig: Record<HealthStatus, { label: string; dot: string; text: string; bg: string }> = {
  healthy: { label: 'Healthy', dot: 'bg-emerald-400', text: 'text-emerald-300', bg: 'bg-emerald-500/10 border-emerald-500/25' },
  warning: { label: 'Warning', dot: 'bg-amber-400', text: 'text-amber-300', bg: 'bg-amber-500/10 border-amber-500/25' },
  critical: { label: 'Critical', dot: 'bg-rose-400', text: 'text-rose-300', bg: 'bg-rose-500/10 border-rose-500/25' },
}

interface StatusBadgeProps {
  status: HealthStatus
  className?: string
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const c = statusConfig[status]
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${c.bg} ${c.text} ${className}`}
    >
      <span className={`size-1.5 rounded-full ${c.dot}`} aria-hidden="true" />
      {c.label}
    </span>
  )
}

export type BadgeTone = 'healthy' | 'warning' | 'critical' | 'neutral' | 'info'

const toneConfig: Record<BadgeTone, string> = {
  healthy: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300',
  warning: 'bg-amber-500/10 border-amber-500/25 text-amber-300',
  critical: 'bg-rose-500/10 border-rose-500/25 text-rose-300',
  neutral: 'bg-white/6 border-white/12 text-slate-300',
  info: 'bg-sky-500/10 border-sky-500/25 text-sky-300',
}

interface BadgeProps {
  tone: BadgeTone
  children: React.ReactNode
  className?: string
}

export function Badge({ tone, children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full border whitespace-nowrap ${toneConfig[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
