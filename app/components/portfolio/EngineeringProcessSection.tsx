import { SectionHeader } from '../SectionHeader'
import { engineeringProcess } from '../../data/portfolio-data'

export function EngineeringProcessSection() {
  return (
    <section id="engineering-process" className="py-16 sm:py-20 bg-[#060b18]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <SectionHeader eyebrow="Engineering Process" title="How the work gets done" light centered={false} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {engineeringProcess.map((step, i) => (
            <div key={step.title} className="rounded-xl border border-white/8 bg-white/[0.03] p-6 h-full">
              <div className="text-3xl font-bold text-slate-700 mb-3">0{i + 1}</div>
              <h3 className="text-base font-bold text-white mb-1.5">{step.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">{step.description}</p>
              <ul className="space-y-1">
                {step.items.map((item) => (
                  <li key={item} className="text-xs text-slate-500">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
