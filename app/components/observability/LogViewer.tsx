import { logStream, type LogSeverity } from '../../data/observability-data'
import { Badge } from './StatusBadge'

const severityTone: Record<LogSeverity, 'info' | 'warning' | 'critical'> = {
  INFO: 'info',
  WARN: 'warning',
  ERROR: 'critical',
}

export function LogViewer() {
  return (
    <div className="overflow-auto max-h-96 -mx-1 rounded-lg border border-white/6">
      <table className="w-full min-w-[720px] text-xs border-collapse">
        <thead className="sticky top-0 bg-[#0a1120]">
          <tr className="text-left uppercase tracking-wider text-slate-500 border-b border-white/8">
            <th scope="col" className="font-semibold px-3 py-2">Timestamp</th>
            <th scope="col" className="font-semibold px-3 py-2">Severity</th>
            <th scope="col" className="font-semibold px-3 py-2">Resource</th>
            <th scope="col" className="font-semibold px-3 py-2">Service</th>
            <th scope="col" className="font-semibold px-3 py-2">Message</th>
            <th scope="col" className="font-semibold px-3 py-2">Correlation ID</th>
          </tr>
        </thead>
        <tbody>
          {logStream.map((log, i) => (
            <tr key={i} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]">
              <td className="px-3 py-2 font-mono text-slate-500 whitespace-nowrap">{log.timestamp}</td>
              <td className="px-3 py-2">
                <Badge tone={severityTone[log.severity]}>{log.severity}</Badge>
              </td>
              <td className="px-3 py-2 font-mono text-slate-400 whitespace-nowrap">{log.resource}</td>
              <td className="px-3 py-2 font-mono text-slate-300 whitespace-nowrap">{log.service}</td>
              <td className="px-3 py-2 text-slate-300 min-w-[260px]">{log.message}</td>
              <td className="px-3 py-2 font-mono text-slate-500 whitespace-nowrap">{log.correlationId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
