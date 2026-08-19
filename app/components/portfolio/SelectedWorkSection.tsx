import { SectionHeader } from '../SectionHeader'
import { selectedWork } from '../../data/portfolio-data'

export function SelectedWorkSection() {
  return (
    <section id="selected-work" className="py-16 sm:py-20 bg-[#080e1f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <SectionHeader
            eyebrow="Selected Technical Work"
            title="Representative system categories"
            subtitle="Recurring patterns across projects, grouped by the type of system rather than by industry."
            light
            centered={false}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {selectedWork.map((w) => (
            <div key={w.title} className="rounded-xl border border-white/8 bg-white/[0.03] p-6 h-full">
              <h3 className="text-base font-bold text-white mb-2">{w.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">{w.summary}</p>
              <div className="flex flex-wrap gap-1.5">
                {w.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-medium text-slate-300 bg-white/6 border border-white/10 px-2.5 py-1 rounded-md"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
