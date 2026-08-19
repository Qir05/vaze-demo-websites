import { endpoints } from '../../data/observability-data'

export function EndpointTable() {
  return (
    <div className="overflow-x-auto -mx-1">
      <table className="w-full min-w-[520px] text-sm border-collapse">
        <thead>
          <tr className="text-left text-[11px] uppercase tracking-wider text-slate-500 border-b border-white/8">
            <th scope="col" className="font-semibold px-3 py-2">Endpoint</th>
            <th scope="col" className="font-semibold px-3 py-2 text-right">Requests</th>
            <th scope="col" className="font-semibold px-3 py-2 text-right">Avg Latency</th>
            <th scope="col" className="font-semibold px-3 py-2 text-right">P95</th>
            <th scope="col" className="font-semibold px-3 py-2 text-right">Error Rate</th>
          </tr>
        </thead>
        <tbody>
          {endpoints.map((e) => (
            <tr
              key={e.endpoint}
              className={`border-b border-white/5 last:border-0 ${e.degraded ? 'bg-rose-500/[0.06]' : ''}`}
            >
              <th scope="row" className="px-3 py-2.5 text-left font-mono text-xs text-slate-200 whitespace-nowrap">
                {e.endpoint}
                {e.degraded && (
                  <span className="ml-2 inline-flex items-center text-[10px] font-sans font-bold uppercase tracking-wide text-rose-300 bg-rose-500/15 border border-rose-500/25 px-1.5 py-0.5 rounded">
                    Degraded
                  </span>
                )}
              </th>
              <td className="px-3 py-2.5 text-right text-slate-300 font-mono text-xs">{e.requests}</td>
              <td className={`px-3 py-2.5 text-right font-mono text-xs ${e.degraded ? 'text-amber-300 font-semibold' : 'text-slate-300'}`}>
                {e.avgLatency}
              </td>
              <td className={`px-3 py-2.5 text-right font-mono text-xs ${e.degraded ? 'text-rose-300 font-semibold' : 'text-slate-300'}`}>
                {e.p95}
              </td>
              <td className={`px-3 py-2.5 text-right font-mono text-xs ${e.degraded ? 'text-rose-300 font-semibold' : 'text-slate-300'}`}>
                {e.errorRate}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
