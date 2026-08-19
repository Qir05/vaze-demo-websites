import { SectionHeader } from '../SectionHeader'
import { LayerFlow } from './LayerFlow'
import { systemsArchitectureLayers } from '../../data/portfolio-data'

export function SystemsArchitectureSection() {
  return (
    <section id="systems-architecture" className="py-16 sm:py-20 bg-[#060b18]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <SectionHeader
            eyebrow="Systems Architecture"
            title="Engineering across the complete application lifecycle"
            subtitle="Six layers, from the interface a user touches to the operations work that keeps a release safe."
            light
            centered={false}
          />
        </div>
        <LayerFlow layers={systemsArchitectureLayers} />
      </div>
    </section>
  )
}
