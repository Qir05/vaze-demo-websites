import { integrationMonitoring } from '../../data/observability-data'
import { MetricCard } from './MetricCard'
import { StatusBadge } from './StatusBadge'

export function IntegrationMonitoringPanel() {
  const m = integrationMonitoring

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <MetricCard
          label="Webhook Delivery Health"
          value={`${m.webhookDeliveryHealthPct}%`}
          sub="Last 24 hours"
          status={m.webhookDeliveryHealthPct >= 98 ? 'healthy' : m.webhookDeliveryHealthPct >= 90 ? 'warning' : 'critical'}
        />
        <MetricCard
          label="Failed Automation Jobs"
          value={String(m.failedAutomationJobs)}
          sub="Last 24 hours"
          status={m.failedAutomationJobs === 0 ? 'healthy' : m.failedAutomationJobs <= 20 ? 'warning' : 'critical'}
        />
        <MetricCard
          label="Retry Queue Depth"
          value={String(m.retryQueueDepth)}
          sub="Pending retries"
          status={m.retryQueueDepth <= 20 ? 'healthy' : m.retryQueueDepth <= 60 ? 'warning' : 'critical'}
        />
        <MetricCard
          label="Processing Backlog"
          value={String(m.processingBacklog)}
          sub="Queued events"
          status={m.processingBacklog <= 100 ? 'healthy' : m.processingBacklog <= 400 ? 'warning' : 'critical'}
        />
      </div>

      <div className="rounded-lg border border-white/8 bg-white/[0.03] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-sm font-semibold text-white">External Dependency Health</span>
          <span className="text-xs text-slate-500">
            CRM sync status: <StatusBadge status={m.crmSyncStatus} className="ml-1 align-middle" />
          </span>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {m.externalApiDependencyHealth.map((d) => (
            <li key={d.name} className="flex items-center justify-between gap-2 rounded-md border border-white/6 px-3 py-2">
              <span className="text-sm text-slate-300">{d.name}</span>
              <StatusBadge status={d.status} />
            </li>
          ))}
        </ul>
        <div className="mt-3 pt-3 border-t border-white/6 text-xs text-slate-500">
          Last successful sync: <span className="text-slate-300 font-mono">{m.lastSuccessfulSync}</span>
        </div>
      </div>
    </div>
  )
}
