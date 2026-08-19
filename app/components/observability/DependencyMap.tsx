import { dependencyChains, type HealthStatus } from '../../data/observability-data'

const dotColor: Record<HealthStatus, string> = {
  healthy: 'bg-emerald-400',
  warning: 'bg-amber-400',
  critical: 'bg-rose-400',
}

const borderColor: Record<HealthStatus, string> = {
  healthy: 'border-white/12',
  warning: 'border-amber-500/30',
  critical: 'border-rose-500/40',
}

export function DependencyMap() {
  return (
    <div className="space-y-4">
      {dependencyChains.map((chain) => (
        <div
          key={chain.label}
          className={`rounded-lg border p-4 ${
            chain.highlighted ? 'border-rose-500/30 bg-rose-500/[0.04]' : 'border-white/8 bg-white/[0.02]'
          }`}
        >
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-3 flex items-center gap-2">
            {chain.label}
            {chain.highlighted && (
              <span className="text-[10px] font-bold text-rose-300 bg-rose-500/15 border border-rose-500/30 px-1.5 py-0.5 rounded normal-case tracking-normal">
                Active incident on this path
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-3">
            {chain.nodes.map((node, i) => (
              <div key={node.name} className="flex items-center gap-2">
                <div
                  className={`flex items-center gap-2 rounded-md border ${borderColor[node.status]} bg-white/[0.03] px-3 py-2`}
                >
                  <span className={`size-1.5 rounded-full ${dotColor[node.status]}`} aria-hidden="true" />
                  <span className="text-xs font-semibold text-slate-200 whitespace-nowrap">{node.name}</span>
                  <span className="text-[10px] text-slate-500 capitalize">{node.status}</span>
                </div>
                {i < chain.nodes.length - 1 && (
                  <span className="text-slate-600 text-sm" aria-hidden="true">→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
