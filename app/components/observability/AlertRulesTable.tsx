import { alertRules, type AlertState } from '../../data/observability-data'
import { Badge, type BadgeTone } from './StatusBadge'

const severityTone: Record<string, BadgeTone> = {
  Critical: 'critical',
  High: 'warning',
  Medium: 'info',
  Low: 'neutral',
}

const stateTone: Record<AlertState, BadgeTone> = {
  Active: 'healthy',
  Muted: 'neutral',
}

export function AlertRulesTable() {
  return (
    <div className="overflow-x-auto -mx-1">
      <table className="w-full min-w-[600px] text-sm border-collapse">
        <thead>
          <tr className="text-left text-[11px] uppercase tracking-wider text-slate-500 border-b border-white/8">
            <th scope="col" className="font-semibold px-3 py-2">Rule</th>
            <th scope="col" className="font-semibold px-3 py-2">Condition</th>
            <th scope="col" className="font-semibold px-3 py-2">Severity</th>
            <th scope="col" className="font-semibold px-3 py-2">Channel</th>
            <th scope="col" className="font-semibold px-3 py-2">State</th>
          </tr>
        </thead>
        <tbody>
          {alertRules.map((rule) => (
            <tr key={rule.name} className="border-b border-white/5 last:border-0">
              <th scope="row" className="px-3 py-2.5 text-left font-semibold text-white whitespace-nowrap">
                {rule.name}
              </th>
              <td className="px-3 py-2.5 font-mono text-xs text-slate-400 whitespace-nowrap">{rule.condition}</td>
              <td className="px-3 py-2.5">
                <Badge tone={severityTone[rule.severity]}>{rule.severity}</Badge>
              </td>
              <td className="px-3 py-2.5 text-slate-400 whitespace-nowrap">{rule.channel}</td>
              <td className="px-3 py-2.5">
                <Badge tone={stateTone[rule.state]}>{rule.state}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
