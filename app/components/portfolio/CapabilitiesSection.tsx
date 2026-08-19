import { SectionHeader } from '../SectionHeader'
import { TermCard } from './TermCard'
import { capabilities } from '../../data/portfolio-data'

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="py-16 sm:py-20 bg-[#080e1f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <SectionHeader
            eyebrow="Technical Capabilities"
            title="Engineering coverage across the full stack"
            subtitle="Six areas of practice, from the interface a user sees to the systems that keep it running in production."
            light
            centered={false}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {capabilities.map((c) => (
            <TermCard key={c.title} title={c.title} summary={c.summary} items={c.items} />
          ))}
        </div>
      </div>
    </section>
  )
}
