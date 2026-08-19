import { SectionHeader } from '../SectionHeader'
import { backendFlowIntro, backendFlowStages, backendCrossCutting } from '../../data/portfolio-data'

export function BackendHighlightSection() {
  return (
    <section id="backend-systems" className="py-16 sm:py-20 bg-[#060b18] border-y border-white/6">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <SectionHeader
            eyebrow="Backend Systems and Integration Engineering"
            title="The interface is one part of the system"
            subtitle={backendFlowIntro}
            light
            centered={false}
          />
        </div>

        <div className="rounded-xl border border-white/8 bg-white/[0.03] p-5 sm:p-7">
          <ol className="space-y-4">
            {backendFlowStages.map((stage) => (
              <li key={stage.n} className="flex gap-4">
                <span className="shrink-0 size-8 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 font-bold text-sm flex items-center justify-center">
                  {stage.n}
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">{stage.title}</div>
                  <p className="text-sm text-slate-400 leading-relaxed mt-0.5">{stage.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-6 pt-6 border-t border-white/8">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-2.5">
              Applies at every stage
            </div>
            <ul className="space-y-1.5">
              {backendCrossCutting.map((note) => (
                <li key={note} className="text-sm text-slate-300 flex items-start gap-2">
                  <span className="text-slate-600 mt-0.5">–</span> {note}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
