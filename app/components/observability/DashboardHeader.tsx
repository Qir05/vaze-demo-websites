export function DashboardHeader() {
  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4 sm:p-5 mb-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Enterprise Observability Architecture — Demonstration Environment
        </span>
        <span className="text-[11px] text-slate-600">
          Data: Simulated operational telemetry
        </span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Enterprise Observability Command Center
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Hybrid Cloud <span className="text-slate-600 mx-1.5">•</span> Applications{' '}
            <span className="text-slate-600 mx-1.5">•</span> Infrastructure{' '}
            <span className="text-slate-600 mx-1.5">•</span> Service Health
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="bg-white/6 border border-white/10 text-slate-300 font-medium px-3 py-1.5 rounded-lg">
            Environment: <span className="text-white font-semibold">Production</span>
          </div>
          <div className="bg-white/6 border border-white/10 text-slate-300 font-medium px-3 py-1.5 rounded-lg">
            Range: <span className="text-white font-semibold">Last 24 hours</span>
          </div>
          <div className="bg-white/6 border border-white/10 text-slate-400 font-medium px-3 py-1.5 rounded-lg">
            Refreshed: <span className="text-slate-300">Aug 18, 2026 · 12:47:32 UTC</span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-amber-500/25 bg-amber-500/10 px-3.5 py-2.5">
        <span className="size-2 rounded-full bg-amber-400 shrink-0" aria-hidden="true" />
        <span className="text-sm font-semibold text-amber-200">Environment Health: Degraded</span>
        <span className="text-xs text-amber-300/70">
          — Payment Gateway critical, 2 warnings active
        </span>
      </div>
    </div>
  )
}
