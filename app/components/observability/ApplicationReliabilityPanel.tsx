import { applicationReliability } from '../../data/observability-data'
import { MetricCard } from './MetricCard'
import { Badge } from './StatusBadge'

export function ApplicationReliabilityPanel() {
  const r = applicationReliability

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <MetricCard
          label="Successful Request Rate"
          value={`${r.successRatePct}%`}
          sub="Last 24 hours"
          status={r.successRatePct >= 99 ? 'healthy' : r.successRatePct >= 97 ? 'warning' : 'critical'}
        />
        <MetricCard
          label="Failed Request Rate"
          value={`${r.failedRatePct}%`}
          sub="Last 24 hours"
          status={r.failedRatePct <= 1 ? 'healthy' : r.failedRatePct <= 3 ? 'warning' : 'critical'}
        />
        <MetricCard label="Background Job Health" value={r.backgroundJobHealth === 'healthy' ? 'Healthy' : r.backgroundJobHealth === 'warning' ? 'Degraded' : 'Critical'} sub="Notification & sync workers" status={r.backgroundJobHealth} />
        <MetricCard
          label="Queue Depth"
          value={String(r.queueDepth)}
          sub={`${r.retryCount} retries queued`}
          status={r.queueDepth <= 100 ? 'healthy' : r.queueDepth <= 500 ? 'warning' : 'critical'}
        />
      </div>

      <div className="rounded-lg border border-white/8 bg-white/[0.03] p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[11px] text-slate-500 uppercase tracking-wide mb-1">Recent Deployment</div>
          <div className="text-sm font-mono text-slate-200">{r.recentDeployment.version}</div>
          <div className="text-xs text-slate-500">{r.recentDeployment.time}</div>
        </div>
        <Badge tone="healthy">{r.recentDeployment.status}</Badge>
      </div>
    </div>
  )
}
