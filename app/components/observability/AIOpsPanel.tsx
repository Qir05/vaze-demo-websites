import { aiInsights } from '../../data/observability-data'
import { Badge, type BadgeTone } from './StatusBadge'

const confidenceTone: Record<string, BadgeTone> = {
  High: 'critical',
  Medium: 'warning',
  Low: 'neutral',
}

export function AIOpsPanel() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {aiInsights.map((insight) => (
        <div key={insight.title} className="rounded-lg border border-white/8 bg-white/[0.03] p-4">
          <div className="flex items-start justify-between gap-3 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
              Simulated AIOps correlation
            </span>
            <Badge tone={confidenceTone[insight.confidence]}>{insight.confidence} confidence</Badge>
          </div>
          <h3 className="text-sm font-semibold text-white leading-snug mb-2">{insight.title}</h3>
          <p className="text-xs text-slate-500 mb-3">{insight.detail}</p>

          <div className="mb-3">
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
              Likely correlated signals
            </div>
            <ul className="space-y-1">
              {insight.signals.map((s) => (
                <li key={s} className="text-xs text-slate-300 flex items-start gap-1.5">
                  <span className="text-slate-600 mt-0.5">—</span> {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-md bg-sky-500/8 border border-sky-500/20 px-3 py-2">
            <div className="text-[10px] font-semibold text-sky-300 uppercase tracking-wide mb-0.5">
              Recommended investigation
            </div>
            <p className="text-xs text-sky-100/90">{insight.recommendation}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
