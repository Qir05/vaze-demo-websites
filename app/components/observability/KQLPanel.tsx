import { kqlQueries } from '../../data/observability-data'

export function KQLPanel() {
  return (
    <div className="space-y-6">
      {kqlQueries.map((q) => (
        <div key={q.title} className="rounded-lg border border-white/8 overflow-hidden">
          <div className="bg-white/[0.03] px-4 py-3 border-b border-white/8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-white">{q.title}</h3>
              <span className="text-[10px] font-bold uppercase tracking-wide text-sky-300 bg-sky-500/10 border border-sky-500/25 px-2 py-0.5 rounded">
                Sample KQL — Demo Data
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">{q.description}</p>
          </div>

          <pre className="bg-slate-950/60 px-4 py-3 overflow-x-auto text-xs leading-relaxed font-mono text-slate-300">
            <code>{q.query}</code>
          </pre>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-xs border-collapse">
              <thead>
                <tr className="text-left uppercase tracking-wider text-slate-500 bg-white/[0.02] border-t border-b border-white/8">
                  {q.columns.map((c) => (
                    <th key={c} scope="col" className="font-semibold px-4 py-2">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {q.rows.map((row, i) => (
                  <tr key={i} className="border-b border-white/5 last:border-0">
                    {row.map((cell, j) => (
                      <td key={j} className="px-4 py-2 font-mono text-slate-300 whitespace-nowrap">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  )
}
