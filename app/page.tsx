import type { Metadata } from 'next'
import Link from 'next/link'
import { ScrollReveal } from './components/ScrollReveal'
import { HeroSection } from './components/portfolio/HeroSection'
import { CapabilitiesSection } from './components/portfolio/CapabilitiesSection'
import { SystemsArchitectureSection } from './components/portfolio/SystemsArchitectureSection'
import { DevelopmentExpertiseSection } from './components/portfolio/DevelopmentExpertiseSection'
import { BackendHighlightSection } from './components/portfolio/BackendHighlightSection'
import { DataArchitectureSection } from './components/portfolio/DataArchitectureSection'
import { ApiArchitectureSection } from './components/portfolio/ApiArchitectureSection'
import { SelectedWorkSection } from './components/portfolio/SelectedWorkSection'
import { EngineeringProcessSection } from './components/portfolio/EngineeringProcessSection'
import { TechStackSection } from './components/portfolio/TechStackSection'
import { IndustryDemoSection } from './components/portfolio/IndustryDemoSection'
import { industryDemos } from './data/portfolio-data'

export const metadata: Metadata = {
  title: 'Eriq Berdos | Senior Software, Web, Backend and Systems Engineer',
  description:
    '10+ years across software development, web systems, backend engineering, databases, integrations, automation, analytics, deployment, and technical operations. Includes an enterprise monitoring and observability architecture demonstration.',
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#060b18] text-white">
      {/* Nav */}
      <nav
        className="fixed top-0 inset-x-0 z-50 border-b border-white/5 backdrop-blur-md"
        style={{ background: 'rgba(6,11,24,0.88)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="text-xl font-bold tracking-tight">Vaze</span>
            <span className="text-xs font-semibold bg-blue-500/20 text-blue-300 px-2.5 py-0.5 rounded-full border border-blue-500/25">
              Portfolio
            </span>
          </div>
          <div className="hidden md:flex items-center gap-1 text-sm font-medium text-slate-400">
            <span className="text-slate-600">Software · Backend · Systems Engineering</span>
            <span className="mx-2 text-slate-700">·</span>
            <a href="mailto:ebberdos@gmail.com" className="hover:text-white transition-colors">
              ebberdos@gmail.com
            </a>
          </div>
          <a
            href="#capabilities"
            className="shrink-0 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
          >
            View Technical Work
          </a>
        </div>
      </nav>

      <HeroSection />
      <CapabilitiesSection />
      <SystemsArchitectureSection />
      <DevelopmentExpertiseSection />
      <BackendHighlightSection />
      <DataArchitectureSection />
      <ApiArchitectureSection />
      <SelectedWorkSection />
      <EngineeringProcessSection />
      <TechStackSection />
      <IndustryDemoSection />

      {/* CTA */}
      <section id="contact" className="py-20 sm:py-28 relative overflow-hidden bg-[#080e1f] border-t border-white/6">
        <ScrollReveal className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-5 tracking-tight text-white">
            Working on a system that needs this kind of coverage?
          </h2>
          <p className="text-lg text-slate-300 mb-10 leading-relaxed">
            I take on web application, backend, integration, and technical operations work. Send
            a message with what you are building and I will respond within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:ebberdos@gmail.com"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-base"
            >
              Send Me an Email
            </a>
            <Link
              href="/enterprise-observability"
              className="w-full sm:w-auto border border-white/15 text-white hover:bg-white/6 font-semibold px-8 py-4 rounded-xl transition-colors text-base"
            >
              View the Observability Demo
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/6 py-12 bg-[#040810]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div className="col-span-2">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="text-white text-xl font-bold">Vaze</span>
                <span className="text-xs font-semibold bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full border border-blue-500/30">
                  Portfolio
                </span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                Senior software, web, backend, and systems engineering portfolio. Includes an
                enterprise observability architecture demonstration and 12 industry application
                demonstrations.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Systems Work</h4>
              <ul className="space-y-2.5 text-sm text-slate-500">
                <li><a href="#systems-architecture" className="hover:text-white transition-colors">Systems Architecture</a></li>
                <li><a href="#backend-systems" className="hover:text-white transition-colors">Backend Systems</a></li>
                <li><a href="#data-architecture" className="hover:text-white transition-colors">Database Architecture</a></li>
                <li><a href="#api-architecture" className="hover:text-white transition-colors">API Engineering</a></li>
                <li><Link href="/enterprise-observability" className="hover:text-white transition-colors">Observability Demo</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Application Demos</h4>
              <ul className="space-y-2.5 text-sm text-slate-500">
                {industryDemos.slice(0, 5).map((d) => (
                  <li key={d.href}>
                    <Link href={d.href} className="hover:text-white transition-colors">{d.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/6 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-600">
            <div>© 2026 Vaze Portfolio · Eriq Berdos · Demonstration environment for showcase purposes</div>
            <div className="flex items-center gap-5">
              <a
                href="https://qir05.github.io/PortfolioEbberdos/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-400 transition-colors"
              >
                Public Portfolio
              </a>
              <a href="mailto:ebberdos@gmail.com" className="hover:text-slate-400 transition-colors">
                ebberdos@gmail.com
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
