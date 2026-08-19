import { SectionHeader } from '../SectionHeader'
import {
  apiSurfaceLabel,
  apiSurfaceNote,
  apiEndpoints,
  apiResponsibilities,
} from '../../data/portfolio-data'

const methodColor: Record<string, string> = {
  GET: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
  POST: 'text-sky-300 bg-sky-500/10 border-sky-500/25',
  PATCH: 'text-amber-300 bg-amber-500/10 border-amber-500/25',
}

export function ApiArchitectureSection() {
  return (
    <section id="api-architecture" className="py-16 sm:py-20 bg-[#060b18]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <SectionHeader
            eyebrow="API Engineering"
            title={apiSurfaceLabel}
            subtitle={apiSurfaceNote}
            light
            centered={false}
          />
        </div>

        <div className="rounded-lg border border-white/8 overflow-hidden mb-6">
          {apiEndpoints.map((ep, i) => (
            <div
              key={ep.path + ep.method}
              className={`flex flex-wrap items-center gap-3 px-4 py-3 ${i !== 0 ? 'border-t border-white/6' : ''}`}
            >
              <span className={`text-[11px] font-bold px-2 py-1 rounded border font-mono w-16 text-center shrink-0 ${methodColor[ep.method]}`}>
                {ep.method}
              </span>
              <span className="text-sm font-mono text-slate-200 shrink-0">{ep.path}</span>
              <span className="text-sm text-slate-500">{ep.desc}</span>
            </div>
          ))}
        </div>

        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-2.5">
            Cross-cutting responsibilities
          </div>
          <div className="flex flex-wrap gap-1.5">
            {apiResponsibilities.map((r) => (
              <span
                key={r}
                className="text-xs font-medium text-slate-300 bg-white/6 border border-white/10 px-2.5 py-1 rounded-md"
              >
                {r}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
