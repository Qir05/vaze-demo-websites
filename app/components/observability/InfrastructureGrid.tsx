import { infrastructure } from '../../data/observability-data'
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

export function InfrastructureGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {infrastructure.map((r) => (
        <div key={r.name} className="rounded-lg border border-white/8 bg-white/[0.03] p-4">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div>
              <div className="font-mono text-sm font-semibold text-white">{r.name}</div>
              <div className="text-[11px] text-slate-500">{r.type}</div>
            </div>
            <StatusBadge status={r.status} />
          </div>
          <div className="text-[11px] text-slate-500 mb-3">
            {r.region} <span className="text-slate-700 mx-1">·</span> {r.instances}
          </div>
          <div className="space-y-2.5">
            <Gauge label="CPU" value={r.cpu} />
            <Gauge label={r.memOrConn.label} value={r.memOrConn.value} />
            <Gauge label={r.diskOrStorage.label} value={r.diskOrStorage.value} />
          </div>
          {r.network && (
            <div className="mt-3 pt-3 border-t border-white/6 text-[11px] text-slate-500">
              Network throughput: <span className="text-slate-300 font-mono">{r.network}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
