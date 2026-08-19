import { backendServices } from '../../data/observability-data'
import { StatusBadge } from './StatusBadge'

export function BackendServicesPanel() {
  return (
    <div className="overflow-x-auto -mx-1">
      <table className="w-full min-w-[760px] text-sm border-collapse">
        <thead>
          <tr className="text-left text-[11px] uppercase tracking-wider text-slate-500 border-b border-white/8">
            <th scope="col" className="font-semibold px-3 py-2">Service</th>
            <th scope="col" className="font-semibold px-3 py-2">Role</th>
            <th scope="col" className="font-semibold px-3 py-2">Status</th>
            <th scope="col" className="font-semibold px-3 py-2 text-right">Primary Metric</th>
            <th scope="col" className="font-semibold px-3 py-2 text-right">Secondary Metric</th>
            <th scope="col" className="font-semibold px-3 py-2">Note</th>
          </tr>
        </thead>
        <tbody>
          {backendServices.map((s) => (
            <tr key={s.name} className="border-b border-white/5 last:border-0">
              <th scope="row" className="px-3 py-2.5 font-semibold text-white text-left whitespace-nowrap">
                {s.name}
              </th>
              <td className="px-3 py-2.5 text-slate-400 min-w-[220px]">{s.role}</td>
              <td className="px-3 py-2.5">
                <StatusBadge status={s.status} />
              </td>
              <td className="px-3 py-2.5 text-right whitespace-nowrap">
                <span className="text-slate-200 font-mono text-xs font-semibold">{s.metricValue}</span>{' '}
                <span className="text-slate-600 text-[10px]">{s.metricLabel}</span>
              </td>
              <td className="px-3 py-2.5 text-right whitespace-nowrap">
                <span className="text-slate-200 font-mono text-xs font-semibold">{s.secondaryValue}</span>{' '}
                <span className="text-slate-600 text-[10px]">{s.secondaryLabel}</span>
              </td>
              <td className="px-3 py-2.5 text-slate-400 min-w-[200px]">{s.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
