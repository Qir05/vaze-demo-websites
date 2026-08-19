import { SectionHeader } from '../SectionHeader'
import {
  dataModelLabel,
  dataModelNote,
  dataModelEntities,
  dataModelRelationships,
} from '../../data/portfolio-data'

export function DataArchitectureSection() {
  return (
    <section id="data-architecture" className="py-16 sm:py-20 bg-[#080e1f]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <SectionHeader
            eyebrow="Application Data and Database Architecture"
            title={dataModelLabel}
            subtitle={dataModelNote}
            light
            centered={false}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {dataModelEntities.map((entity) => (
            <div key={entity.name} className="rounded-lg border border-white/8 bg-white/[0.03] p-4">
              <div className="text-sm font-bold text-white mb-2 font-mono">{entity.name}</div>
              <ul className="space-y-1">
                {entity.fields.map((f) => (
                  <li key={f} className="text-xs font-mono text-slate-400">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-white/8 bg-white/[0.02] p-5">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-2.5">
            Relationships
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5">
            {dataModelRelationships.map((r) => (
              <li key={r} className="text-sm text-slate-300 flex items-start gap-2">
                <span className="text-slate-600 mt-0.5">–</span> {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
