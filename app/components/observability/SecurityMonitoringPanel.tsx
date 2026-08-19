import { securityMonitoring } from '../../data/observability-data'
import { StatusBadge } from './StatusBadge'

export function SecurityMonitoringPanel() {
  return (
    <div>
      <p className="text-xs text-slate-500 mb-4">
        Operational observability concepts only. This is not a penetration testing or security assessment demo.
      </p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {securityMonitoring.map((m) => (
          <li key={m.label} className="rounded-lg border border-white/8 bg-white/[0.03] p-3.5 flex items-start justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-white">{m.label}</div>
              <div className="text-xs text-slate-400 mt-0.5">{m.value}</div>
            </div>
            <StatusBadge status={m.status} className="shrink-0" />
          </li>
        ))}
      </ul>
    </div>
  )
}
