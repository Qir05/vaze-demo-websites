import { apmSeries } from '../../data/observability-data'

const W = 480
const H = 120
const PAD = 4

function toPoints(values: number[], max: number): string {
  const n = values.length
  return values
    .map((v, i) => {
      const x = PAD + (i / (n - 1)) * (W - PAD * 2)
      const y = H - PAD - (v / max) * (H - PAD * 2)
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
}

export function APMChart() {
  const requests = apmSeries.map((p) => p.requests)
  const avgResponse = apmSeries.map((p) => p.avgResponseMs)
  const p95 = apmSeries.map((p) => p.p95Ms)

  const maxRequests = Math.max(...requests) * 1.1
  const maxLatency = Math.max(...p95) * 1.1

  const barW = (W - PAD * 2) / requests.length

  const tickIndexes = [0, 6, 12, 18, 23]

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-400">Request Volume (last 24h)</span>
          <span className="text-xs text-slate-500">Peak: {Math.max(...requests).toLocaleString()} req/hr</span>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="w-full h-24" role="img" aria-label="Request volume over the last 24 hours, rising during business hours and tapering into the current incident window">
          {requests.map((v, i) => {
            const x = PAD + i * barW
            const barH = (v / maxRequests) * (H - PAD * 2)
            return (
              <rect
                key={i}
                x={x + barW * 0.12}
                y={H - PAD - barH}
                width={barW * 0.76}
                height={barH}
                fill="rgb(56 189 248 / 0.55)"
              />
            )
          })}
        </svg>
        <div className="flex justify-between mt-1 text-[10px] text-slate-600 font-mono">
          {tickIndexes.map((i) => (
            <span key={i}>{i === 23 ? 'Now' : `-${23 - i}h`}</span>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-400">Response Time</span>
          <span className="flex items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="inline-block w-3 h-0.5 bg-cyan-400" /> Avg
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="inline-block w-3 h-0.5 bg-rose-400" /> P95
            </span>
          </span>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="w-full h-28" role="img" aria-label="Average and P95 response time over the last 24 hours, spiking sharply in the last 3 hours during the payment provider incident">
          <polyline points={toPoints(avgResponse, maxLatency)} fill="none" stroke="rgb(34 211 238)" strokeWidth="2" />
          <polyline points={toPoints(p95, maxLatency)} fill="none" stroke="rgb(251 113 133)" strokeWidth="2" />
        </svg>
        <div className="flex justify-between mt-1 text-[10px] text-slate-600 font-mono">
          {tickIndexes.map((i) => (
            <span key={i}>{i === 23 ? 'Now' : `-${23 - i}h`}</span>
          ))}
        </div>
        <p className="text-xs text-amber-300/80 mt-2">
          P95 latency reached {(Math.max(...p95) / 1000).toFixed(1)}s in the last hour, up from a baseline near {Math.round(p95[0])}ms.
        </p>
      </div>
    </div>
  )
}
