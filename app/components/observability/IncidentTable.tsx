import { incidents, incidentSummary, type IncidentSeverity, type IncidentStatus, type SlaState } from '../../data/observability-data'
import { Badge, type BadgeTone } from './StatusBadge'

const severityTone: Record<IncidentSeverity, BadgeTone> = {
  P1: 'critical',
  P2: 'warning',
  P3: 'info',
  P4: 'neutral',
}

const statusTone: Record<IncidentStatus, BadgeTone> = {
  Investigating: 'critical',
  Mitigating: 'warning',
  Monitoring: 'info',
  Assigned: 'neutral',
  Resolved: 'healthy',
}

const slaTone: Record<SlaState, BadgeTone> = {
  Breached: 'critical',
  'At Risk': 'warning',
  'Within SLA': 'info',
  Met: 'healthy',
}

export function IncidentTable() {
  return (
    <div>
      <div className="flex flex-wrap gap-4 mb-4 text-sm">
        <div className="rounded-lg border border-white/8 bg-white/[0.03] px-4 py-2.5">
          <span className="text-slate-500 text-xs uppercase tracking-wide mr-2">MTTA</span>
          <span className="text-white font-bold font-mono">{incidentSummary.mtta}</span>
        </div>
        <div className="rounded-lg border border-white/8 bg-white/[0.03] px-4 py-2.5">
          <span className="text-slate-500 text-xs uppercase tracking-wide mr-2">MTTR</span>
          <span className="text-white font-bold font-mono">{incidentSummary.mttr}</span>
        </div>
      </div>

      <div className="overflow-x-auto -mx-1">
        <table className="w-full min-w-[760px] text-sm border-collapse">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-slate-500 border-b border-white/8">
              <th scope="col" className="font-semibold px-3 py-2">Incident</th>
              <th scope="col" className="font-semibold px-3 py-2">Severity</th>
              <th scope="col" className="font-semibold px-3 py-2">Service</th>
              <th scope="col" className="font-semibold px-3 py-2">Status</th>
              <th scope="col" className="font-semibold px-3 py-2">Assigned Team</th>
              <th scope="col" className="font-semibold px-3 py-2 text-right">Duration</th>
              <th scope="col" className="font-semibold px-3 py-2">SLA</th>
            </tr>
          </thead>
          <tbody>
            {incidents.map((inc) => (
              <tr key={inc.id} className="border-b border-white/5 last:border-0 align-top">
                <th scope="row" className="px-3 py-2.5 text-left whitespace-nowrap">
                  <div className="font-mono text-xs text-slate-500">{inc.id}</div>
                  <div className="font-semibold text-white text-sm max-w-[220px]">{inc.summary}</div>
                </th>
                <td className="px-3 py-2.5">
                  <Badge tone={severityTone[inc.severity]}>{inc.severity}</Badge>
                </td>
                <td className="px-3 py-2.5 text-slate-300 whitespace-nowrap">{inc.service}</td>
                <td className="px-3 py-2.5">
                  <Badge tone={statusTone[inc.status]}>{inc.status}</Badge>
                </td>
                <td className="px-3 py-2.5 text-slate-400 whitespace-nowrap">{inc.team}</td>
                <td className="px-3 py-2.5 text-right font-mono text-slate-300 whitespace-nowrap">{inc.duration}</td>
                <td className="px-3 py-2.5">
                  <Badge tone={slaTone[inc.sla]}>{inc.sla}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
