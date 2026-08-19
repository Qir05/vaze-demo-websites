import { apiObservability, type HealthStatus } from '../../data/observability-data'
import { MetricCard } from './MetricCard'

function level(value: number, warn: number, crit: number, higherIsWorse = true): HealthStatus {
  const bad = higherIsWorse ? value >= crit : value <= crit
  const warnHit = higherIsWorse ? value >= warn : value <= warn
  if (bad) return 'critical'
  if (warnHit) return 'warning'
  return 'healthy'
}

export function ApiObservabilityPanel() {
  const a = apiObservability

  const tiles = [
    { label: 'Requests / Minute', value: a.requestsPerMinute.toLocaleString(), sub: 'Fleet-wide', status: 'healthy' as const },
    { label: 'Avg Latency', value: `${a.avgLatencyMs}ms`, sub: 'Across all endpoints', status: level(a.avgLatencyMs, 250, 400) },
    { label: 'P95 Latency', value: `${a.p95Ms}ms`, sub: '95th percentile', status: level(a.p95Ms, 600, 1200) },
    { label: 'P99 Latency', value: `${a.p99Ms}ms`, sub: '99th percentile', status: level(a.p99Ms, 1000, 1800) },
    { label: 'HTTP 4xx Rate', value: `${a.http4xxRatePct}%`, sub: 'Client errors', status: level(a.http4xxRatePct, 2, 5) },
    { label: 'HTTP 5xx Rate', value: `${a.http5xxRatePct}%`, sub: 'Server errors', status: level(a.http5xxRatePct, 1, 3) },
    { label: 'Dependency Latency', value: `${a.dependencyLatencyMs}ms`, sub: 'Outbound calls', status: level(a.dependencyLatencyMs, 300, 700) },
    { label: 'Timeout Rate', value: `${a.timeoutRatePct}%`, sub: 'Outbound timeouts', status: level(a.timeoutRatePct, 1, 3) },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {tiles.map((t) => (
        <MetricCard key={t.label} label={t.label} value={t.value} sub={t.sub} status={t.status} />
      ))}
    </div>
  )
}
