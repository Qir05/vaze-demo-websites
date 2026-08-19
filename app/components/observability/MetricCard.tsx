import type { HealthStatus } from '../../data/observability-data'

const rail: Record<HealthStatus, string> = {
  healthy: 'border-l-emerald-400/70',
  warning: 'border-l-amber-400/70',
  critical: 'border-l-rose-400/70',
}

const subColor: Record<HealthStatus, string> = {
  healthy: 'text-emerald-300',
  warning: 'text-amber-300',
  critical: 'text-rose-300',
}

interface MetricCardProps {
  label: string
  value: string
  sub: string
  status: HealthStatus
}

export function MetricCard({ label, value, sub, status }: MetricCardProps) {
  return (
    <div
      className={`rounded-xl border border-white/8 border-l-2 ${rail[status]} bg-white/[0.03] p-4`}
    >
      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
        {label}
      </div>
      <div className="text-2xl font-bold text-white tracking-tight mb-1">{value}</div>
      <div className={`text-xs font-medium ${subColor[status]}`}>{sub}</div>
    </div>
  )
}
