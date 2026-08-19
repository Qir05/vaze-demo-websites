import { databaseHealth } from '../../data/observability-data'
import { StatusBadge } from './StatusBadge'

function Gauge({ label, value }: { label: string; value: number }) {
  const color = value >= 80 ? 'bg-rose-400' : value >= 70 ? 'bg-amber-400' : 'bg-cyan-400'
  return (
    <div>
      <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
        <span>{label}</span>
        <span className="font-mono text-slate-300">{value}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/8 overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.min(value, 100)}%` }} />
      </div>
    </div>
  )
}

export function DatabaseHealthPanel() {
  const db = databaseHealth
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <div className="rounded-lg border border-white/8 bg-white/[0.03] p-4 lg:col-span-1">
        <div className="flex items-center justify-between gap-2 mb-1">
          <div className="font-mono text-sm font-semibold text-white">{db.name}</div>
          <StatusBadge status={db.status} />
        </div>
        <div className="text-[11px] text-slate-500 mb-3">Primary relational database</div>
        <div className="space-y-2.5">
          <Gauge label="Connection Utilization" value={db.connectionUtilizationPct} />
          <Gauge label="Storage Utilization" value={db.storageUtilizationPct} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:col-span-2">
        <div className="rounded-lg border border-white/8 bg-white/[0.03] p-4">
          <div className="text-[11px] text-slate-500 mb-1">Avg Query Latency</div>
          <div className="text-xl font-bold text-white font-mono">{db.queryLatencyMsAvg}ms</div>
        </div>
        <div className="rounded-lg border border-white/8 bg-white/[0.03] p-4">
          <div className="text-[11px] text-slate-500 mb-1">Slow Query Count</div>
          <div className="text-xl font-bold text-white font-mono">{db.slowQueryCount}</div>
          <div className="text-[11px] text-amber-300/80 mt-0.5">last hour</div>
        </div>
        <div className="rounded-lg border border-white/8 bg-white/[0.03] p-4">
          <div className="text-[11px] text-slate-500 mb-1">Active Sessions</div>
          <div className="text-xl font-bold text-white font-mono">{db.activeSessions}</div>
        </div>
        <div className="rounded-lg border border-white/8 bg-white/[0.03] p-4">
          <div className="text-[11px] text-slate-500 mb-1">Replication</div>
          <div className="text-sm font-semibold text-emerald-300">{db.replicationStatus}</div>
        </div>
        <div className="rounded-lg border border-white/8 bg-white/[0.03] p-4 col-span-2">
          <div className="text-[11px] text-slate-500 mb-1">Backup Status</div>
          <div className="text-sm font-semibold text-slate-200">{db.backupStatus}</div>
        </div>
      </div>

      <div className="lg:col-span-3 rounded-lg border border-white/8 bg-white/[0.02] p-4">
        <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-2">
          Recent Database Alerts
        </div>
        <ul className="space-y-1.5">
          {db.recentAlerts.map((a) => (
            <li key={a} className="text-sm text-slate-300 flex items-start gap-2">
              <span className="text-amber-400 mt-0.5">•</span> {a}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
