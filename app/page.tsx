import type { Metadata } from 'next'
import Link from 'next/link'
import { ScrollReveal } from './components/ScrollReveal'
import { SectionHeader } from './components/SectionHeader'
import { IndustryCard } from './components/IndustryCard'

export const metadata: Metadata = {
  title: 'Vaze Demo Websites | Web, Automation and Systems Demonstrations',
  description:
    'A collection of website, automation, workflow and technical architecture demonstrations including enterprise monitoring and observability.',
}

const industryDemos = [
  {
    href: '/loan-process',
    src: 'https://images.unsplash.com/photo-1747037941864-74595e4ff56d?auto=format&fit=crop&q=80&w=800',
    alt: 'Home loan concept with keys, money, and miniature houses',
    tag: 'Finance',
    title: 'ClearPath Lending',
    brand: 'Loan Process Demo',
    desc: 'Mortgage pre-approval flow with rate tables, dashboard mockup, and a dedicated advisor experience.',
  },
  {
    href: '/healthcare-clinic',
    src: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=800',
    alt: 'Doctor reviewing patient records in a medical clinic',
    tag: 'Healthcare',
    title: 'ClearCare Medical',
    brand: 'Healthcare Clinic Demo',
    desc: 'Patient booking portal with same-day appointments, service grid, and insurance chip display.',
  },
  {
    href: '/real-estate',
    src: 'https://images.unsplash.com/photo-1741156386380-0236c72eb6f9?auto=format&fit=crop&q=80&w=800',
    alt: 'House keys handed over inside a bright modern home',
    tag: 'Real Estate',
    title: 'Harbor Realty Group',
    brand: 'Real Estate Demo',
    desc: 'Luxury property listings with agent profiles, stat bar, and a free home valuation CTA.',
  },
  {
    href: '/digital-marketing',
    src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    alt: 'Analytics dashboard and charts on a laptop screen',
    tag: 'Marketing',
    title: 'Apex Digital Agency',
    brand: 'Digital Marketing Demo',
    desc: 'Campaign analytics dashboard, live metrics grid, pricing tiers, and a free audit request form.',
  },
  {
    href: '/crm-automation',
    src: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800',
    alt: 'Business team collaborating around a meeting table',
    tag: 'Operations',
    title: 'FlowSync CRM',
    brand: 'CRM Automation Demo',
    desc: 'Sales pipeline kanban board, before/after comparison, integrations grid, and demo booking flow.',
  },
  {
    href: '/law-firm',
    src: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800',
    alt: 'Modern glass office hallway for a professional law firm',
    tag: 'Legal',
    title: 'Sterling Legal Group',
    brand: 'Law Firm Demo',
    desc: 'Premium law firm site with practice areas, attorney profiles, and consultation booking.',
  },
  {
    href: '/construction',
    src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800',
    alt: 'Construction team standing on an active building site',
    tag: 'Construction',
    title: 'SummitBuild Contractors',
    brand: 'Construction Demo',
    desc: 'Bold contractor site with services grid, project process timeline, and estimate request form.',
  },
  {
    href: '/restaurant',
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
    alt: 'Modern restaurant interior with warm seating and dining tables',
    tag: 'Hospitality',
    title: 'Ember Table Bistro',
    brand: 'Restaurant Demo',
    desc: 'Elegant bistro with featured menu cards, private dining section, reviews, and reservations.',
  },
  {
    href: '/salon-spa',
    src: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=800',
    alt: 'Client receiving a skincare facial treatment at a spa',
    tag: 'Wellness',
    title: 'Luma Skin and Spa',
    brand: 'Salon and Spa Demo',
    desc: 'Soft luxury spa site with service menu, treatment packages, and appointment booking form.',
  },
  {
    href: '/ecommerce',
    src: 'https://images.unsplash.com/photo-1556740714-a8395b3bf30f?auto=format&fit=crop&q=80&w=800',
    alt: 'Retail checkout counter with tablet and mobile payment',
    tag: 'Ecommerce',
    title: 'Nova Goods',
    brand: 'Ecommerce Demo',
    desc: 'Clean retail site with product categories, featured items grid, trust badges, and email signup.',
  },
  {
    href: '/insurance',
    src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800',
    alt: 'Business insurance planning meeting with laptops and documents',
    tag: 'Insurance',
    title: 'ShieldPoint Insurance',
    brand: 'Insurance Demo',
    desc: 'Professional insurance site with coverage types, quote process steps, and free quote form.',
  },
]

const automationHighlights = [
  {
    href: '/crm-automation',
    title: 'CRM Automation',
    desc: 'Pipeline stages, tagging, and routing logic behind a sales CRM workflow.',
  },
  {
    href: '/loan-process',
    title: 'Loan Process',
    desc: 'Multi-step application flow with conditional routing and status tracking.',
  },
  {
    href: '/digital-marketing',
    title: 'Digital Marketing',
    desc: 'Campaign dashboard patterns, form capture, and reporting structure.',
  },
]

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
              Demo Hub
            </span>
          </div>
          <div className="hidden md:flex items-center gap-1 text-sm font-medium text-slate-400">
            <span className="text-slate-600">Web · Automation · Systems Demonstrations</span>
          </div>
          <a
            href="#demos"
            className="shrink-0 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
          >
            Browse Demos
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid pointer-events-none opacity-60" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="hero-animate-1 inline-flex items-center gap-2 bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-6">
            <span className="size-1.5 bg-cyan-400 rounded-full" />
            Vaze Demo Websites
          </div>
          <h1 className="hero-animate-2 text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-white mb-6">
            Web, Automation, Systems and Architecture Demonstrations
          </h1>
          <p className="hero-animate-3 text-lg text-slate-300 leading-relaxed mb-10 max-w-2xl mx-auto">
            A collection of frontend, workflow, integration, and systems architecture
            demonstrations built to show implementation patterns across different technical and
            business environments.
          </p>
          <div className="hero-animate-4 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#demos"
              className="bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
            >
              Browse Demos
            </a>
            <Link
              href="/enterprise-observability"
              className="border border-white/15 text-white hover:bg-white/6 font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
            >
              Open Observability Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Technical Demo */}
      <section className="py-16 sm:py-20 bg-[#080e1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-6">
              Featured Technical Demo
            </div>
            <Link
              href="/enterprise-observability"
              className="group block relative rounded-2xl overflow-hidden border border-white/8 hover:border-white/20 transition-colors"
            >
              <div className="relative h-72 sm:h-96">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1400"
                  alt="Server racks in a data center with status indicator lights"
                  loading="eager"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/20" />

                <div className="absolute top-5 left-5">
                  <span className="text-[11px] font-bold text-white px-3 py-1.5 rounded-full bg-white/15 border border-white/20 backdrop-blur-sm">
                    Architecture Demonstration
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <div className="text-white/50 text-[10px] font-semibold uppercase tracking-widest mb-1.5">
                    IT Operations
                  </div>
                  <h3 className="text-white font-bold text-2xl sm:text-3xl mb-3 leading-tight">
                    Enterprise Monitoring and Observability
                  </h3>
                  <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-4 max-w-2xl">
                    Enterprise observability architecture demonstration covering application
                    performance, service health, logs, KQL analysis, incidents, API and database
                    monitoring, dependency mapping, AIOps concepts, and remediation workflows.
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {['Azure Monitor', 'KQL', 'APM', 'Grafana', 'ITOM', 'AIOps', 'Ansible'].map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-semibold text-white/80 bg-white/10 border border-white/15 px-2 py-0.5 rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="text-white text-sm font-semibold bg-white/12 border border-white/20 px-4 py-2 rounded-xl inline-block group-hover:bg-white/22 transition-colors backdrop-blur-sm">
                    Open Observability Demo
                  </div>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Application and Industry Demonstrations */}
      <section id="demos" className="py-16 sm:py-20 bg-[#060b18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-10">
            <SectionHeader
              eyebrow="Application and Industry Demonstrations"
              title="Industry frontend demonstrations"
              subtitle="Interface and workflow implementations across different business types, each with its own route."
              light
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {industryDemos.map((demo, i) => (
              <IndustryCard key={demo.href} {...demo} delay={i * 55} />
            ))}
          </div>
        </div>
      </section>

      {/* Automation and Systems Demonstrations */}
      <section className="py-16 sm:py-20 bg-[#080e1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-10">
            <SectionHeader
              eyebrow="Automation and Systems Demonstrations"
              title="Workflow and automation patterns"
              subtitle="These demos show workflow logic, CRM behavior, routing, automation, forms, and operational processes."
              light
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {automationHighlights.map((item, i) => (
              <ScrollReveal key={item.href} delay={i * 70}>
                <Link
                  href={item.href}
                  className="group block rounded-xl border border-white/8 bg-white/[0.03] p-6 h-full hover:border-white/20 hover:bg-white/[0.05] transition-colors"
                >
                  <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">{item.desc}</p>
                  <span className="text-sm font-semibold text-cyan-300 group-hover:text-cyan-200 transition-colors">
                    View Demo
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Architecture Labs */}
      <section className="py-16 sm:py-20 bg-[#060b18] border-t border-white/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-10">
            <SectionHeader
              eyebrow="Technical Architecture Labs"
              title="Architecture-focused demonstrations"
              subtitle="A growing set of systems and architecture demos, starting with enterprise monitoring and observability. More labs, such as backend and API architecture, will be added here over time."
              light
            />
          </ScrollReveal>
          <ScrollReveal>
            <Link
              href="/enterprise-observability"
              className="group block rounded-xl border border-white/8 bg-white/[0.03] p-6 sm:p-7 max-w-2xl hover:border-white/20 hover:bg-white/[0.05] transition-colors"
            >
              <span className="text-[11px] font-bold uppercase tracking-wide text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 px-2 py-0.5 rounded">
                Architecture Demonstration
              </span>
              <h3 className="text-lg font-bold text-white mt-3 mb-2">
                Enterprise Monitoring and Observability
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                Service health, APM, infrastructure and database monitoring, KQL analysis,
                incident workflows, AIOps correlation, and automated remediation concepts.
              </p>
              <span className="text-sm font-semibold text-cyan-300 group-hover:text-cyan-200 transition-colors">
                Open Observability Demo
              </span>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/6 py-12 bg-[#040810]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div className="col-span-2">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="text-white text-xl font-bold">Vaze</span>
                <span className="text-xs font-semibold bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full border border-blue-500/30">
                  Demo Hub
                </span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                A collection of website, automation, workflow and technical architecture
                demonstrations for showcase purposes.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Demos</h4>
              <ul className="space-y-2.5 text-sm text-slate-500">
                {industryDemos.slice(0, 5).map((d) => (
                  <li key={d.href}>
                    <Link href={d.href} className="hover:text-white transition-colors">{d.title}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Architecture Labs</h4>
              <ul className="space-y-2.5 text-sm text-slate-500">
                <li><Link href="/enterprise-observability" className="hover:text-white transition-colors">Enterprise Observability</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/6 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-600">
            <div>Built by Eriq Berdos · Demonstration environment for showcase purposes</div>
            <div className="flex items-center gap-5">
              <a
                href="https://github.com/Qir05"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-400 transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://qir05.github.io/PortfolioEbberdos/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-400 transition-colors"
              >
                Professional Portfolio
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
