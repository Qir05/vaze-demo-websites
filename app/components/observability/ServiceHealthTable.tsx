import { services } from '../../data/observability-data'
import { StatusBadge } from './StatusBadge'

export function ServiceHealthTable() {
  return (
    <div className="overflow-x-auto -mx-1">
      <table className="w-full min-w-[720px] text-sm border-collapse">
        <thead>
          <tr className="text-left text-[11px] uppercase tracking-wider text-slate-500 border-b border-white/8">
            <th scope="col" className="font-semibold px-3 py-2">Service</th>
            <th scope="col" className="font-semibold px-3 py-2">Status</th>
            <th scope="col" className="font-semibold px-3 py-2 text-right">Availability</th>
            <th scope="col" className="font-semibold px-3 py-2 text-right">Latency</th>
            <th scope="col" className="font-semibold px-3 py-2 text-right">Error Rate</th>
            <th scope="col" className="font-semibold px-3 py-2">Region</th>
            <th scope="col" className="font-semibold px-3 py-2">Current Issue</th>
          </tr>
        </thead>
        <tbody>
          {services.map((s) => (
            <tr key={s.name} className="border-b border-white/5 last:border-0">
              <th scope="row" className="px-3 py-2.5 font-semibold text-white text-left whitespace-nowrap">
                {s.name}
              </th>
              <td className="px-3 py-2.5">
                <StatusBadge status={s.status} />
              </td>
              <td className="px-3 py-2.5 text-right text-slate-300 font-mono text-xs">{s.availability}</td>
              <td className="px-3 py-2.5 text-right text-slate-300 font-mono text-xs">{s.latency}</td>
              <td className="px-3 py-2.5 text-right text-slate-300 font-mono text-xs">{s.errorRate}</td>
              <td className="px-3 py-2.5 text-slate-400 whitespace-nowrap">{s.region}</td>
              <td className="px-3 py-2.5 text-slate-400 min-w-[220px]">{s.issue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
