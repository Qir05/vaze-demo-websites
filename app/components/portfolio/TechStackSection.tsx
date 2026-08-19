import { SectionHeader } from '../SectionHeader'
import { TermCard } from './TermCard'
import { techStackGroups } from '../../data/portfolio-data'

export function TechStackSection() {
  return (
    <section id="tech-stack" className="py-16 sm:py-20 bg-[#080e1f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <SectionHeader
            eyebrow="Technical Stack"
            title="Grouped by discipline, not one long list"
            subtitle="The Architecture Lab group is kept separate from confirmed production tools. It reflects architecture demonstrations, not deployed production ownership."
            light
            centered={false}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {techStackGroups.map((g) => (
            <TermCard key={g.title} title={g.title} items={g.items} lab={g.isLab} />
          ))}
        </div>
      </div>
    </section>
  )
}
