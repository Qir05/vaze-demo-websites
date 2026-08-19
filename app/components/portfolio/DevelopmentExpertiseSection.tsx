import { SectionHeader } from '../SectionHeader'
import { developmentExpertise } from '../../data/portfolio-data'

export function DevelopmentExpertiseSection() {
  return (
    <section id="development-expertise" className="py-16 sm:py-20 bg-[#080e1f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <SectionHeader
            eyebrow="Development Expertise"
            title="Beyond HTML, CSS, and JavaScript"
            subtitle="Frontend, backend, database, and engineering quality practices, broken out by discipline."
            light
            centered={false}
          />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {developmentExpertise.map((group) => (
            <div key={group.title} className="rounded-xl border border-white/8 bg-white/[0.03] p-6">
              <h3 className="text-base font-bold text-white mb-4">{group.title}</h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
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
