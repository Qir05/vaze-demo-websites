import { ScrollReveal } from '../ScrollReveal'
import { SectionHeader } from '../SectionHeader'
import { IndustryCard } from '../IndustryCard'
import { industryDemos } from '../../data/portfolio-data'

export function IndustryDemoSection() {
  return (
    <section id="demos" className="py-16 sm:py-20 bg-[#060b18]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <ScrollReveal className="mb-10">
          <SectionHeader
            eyebrow="Application and Industry Demonstrations"
            title="Frontend and workflow demonstrations"
            subtitle="These are implementation pattern demonstrations across different industries: interface design, form logic, and CRM-ready structure. They sit below the systems work above because they show one layer of the stack, not the full engineering scope."
            light
            centered={false}
          />
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industryDemos.map((demo, i) => (
            <IndustryCard key={demo.href} {...demo} delay={i * 55} />
          ))}
        </div>
      </div>
    </section>
  )
}
