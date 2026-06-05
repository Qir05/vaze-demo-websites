import Link from 'next/link'
import { ScrollReveal } from './components/ScrollReveal'
import { SectionHeader } from './components/SectionHeader'
import { IndustryCard } from './components/IndustryCard'

const allDemos = [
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

const skills = [
  { emoji: '🎨', title: 'Web Design', desc: 'Premium layouts, gradient systems, fluid grids, and modern typography across 11 distinct verticals.' },
  { emoji: '🔗', title: 'CRM Architecture', desc: 'Forms built for HubSpot, lead scoring fields, funnel stages, and workflow trigger readiness.' },
  { emoji: '📱', title: 'Mobile First', desc: 'Every layout scales from 320px to 1920px. No layout breaks. No horizontal scroll.' },
  { emoji: '🎯', title: 'Conversion Design', desc: 'Strategic CTAs, trust signals, and lead capture forms positioned for maximum conversion.' },
  { emoji: '⚡', title: 'Modern Tech Stack', desc: 'Next.js 16, Tailwind CSS v4, TypeScript, Turbopack, and production-ready static output.' },
  { emoji: '🧠', title: 'Industry Knowledge', desc: 'Domain-specific copy, service structures, and business workflows for 11 real industries.' },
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
              Portfolio
            </span>
          </div>
          <div className="hidden md:flex items-center gap-1 text-sm font-medium text-slate-400">
            <span className="text-slate-600">11 industry demos</span>
            <span className="mx-2 text-slate-700">·</span>
            <a href="mailto:ebberdos@gmail.com" className="hover:text-white transition-colors">
              ebberdos@gmail.com
            </a>
          </div>
          <a
            href="#demos"
            className="shrink-0 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
          >
            Explore Demos
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-16 min-h-screen flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[480px] h-[480px] bg-blue-600/18 rounded-full blur-[120px] animate-float-a" />
          <div className="absolute bottom-1/4 right-1/4 w-[380px] h-[380px] bg-cyan-500/12 rounded-full blur-[100px] animate-float-b" />
          <div className="absolute top-1/2 right-8 w-[260px] h-[260px] bg-indigo-600/10 rounded-full blur-[80px]" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
          <div className="hero-animate-1 inline-flex items-center gap-2.5 bg-white/5 border border-white/10 text-slate-300 text-sm font-medium px-5 py-2 rounded-full mb-8">
            <span className="size-2 bg-blue-400 rounded-full animate-pulse-glow" />
            HubSpot · CRM · Web Development Portfolio
          </div>

          <h1 className="hero-animate-2 text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.07] mb-6">
            Full-Stack Web Development
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-teal-400 bg-clip-text text-transparent">
              For Real Industries
            </span>
          </h1>

          <p className="hero-animate-3 text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl mx-auto">
            A curated portfolio of 11 live demo websites across 11 industries, each fully
            responsive, CRM-ready, and built with real photos and premium design.
          </p>

          <div className="hero-animate-4 flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a
              href="#demos"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-base"
            >
              Explore Demos
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto border border-white/15 text-white hover:bg-white/6 font-semibold px-8 py-4 rounded-xl transition-colors text-base"
            >
              Get In Touch
            </a>
          </div>

          <div className="hero-animate-5 flex flex-wrap items-center justify-center gap-6 sm:gap-10 pt-8 border-t border-white/8 text-sm text-slate-400">
            {[
              ['11', 'Industry Demos'],
              ['100%', 'Responsive'],
              ['Next.js 16', 'Powered'],
              ['HubSpot', 'Ready'],
            ].map(([num, label]) => (
              <div key={label} className="text-center">
                <div className="text-xl font-bold text-white">{num}</div>
                <div className="text-xs text-slate-500 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Gallery */}
      <section id="demos" className="py-20 sm:py-28 bg-[#080e1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-14">
            <SectionHeader
              eyebrow="Live Demos"
              title="Browse the Full Showcase"
              subtitle="11 industry websites built with real photography, premium design, and CRM-ready lead forms."
              light
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {allDemos.map((demo, i) => (
              <IndustryCard key={demo.href} {...demo} delay={i * 55} />
            ))}
          </div>
        </div>
      </section>

      {/* What This Demonstrates */}
      <section className="py-20 sm:py-28 bg-[#060b18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-14">
            <SectionHeader
              eyebrow="Portfolio Value"
              title="What This Demonstrates"
              subtitle="Each demo reflects industry-specific design thinking, conversion patterns, and CRM integration planning."
              light
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.map((skill, i) => (
              <ScrollReveal key={skill.title} delay={i * 70}>
                <div className="glass-dark rounded-2xl p-7 hover:bg-white/6 hover:-translate-y-0.5 transition-all duration-200">
                  <div className="text-3xl mb-4">{skill.emoji}</div>
                  <h3 className="text-base font-bold text-white mb-2">{skill.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{skill.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* About / Positioning */}
      <section className="py-20 sm:py-28 bg-[#080e1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.15em] mb-4 px-3 py-1.5 rounded-full bg-white/10 text-blue-200 border border-white/15">
                  About This Portfolio
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight mb-6">
                  Built to Show Real
                  <br />
                  <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    Business Thinking
                  </span>
                </h2>
                <p className="text-slate-300 text-lg leading-relaxed mb-5">
                  These demos aren't just pretty pages. Each one is designed around the actual
                  buyer journey for that industry, including trust signals, objection handling,
                  lead capture strategy, and CRM-compatible data structure.
                </p>
                <p className="text-slate-400 leading-relaxed">
                  Whether you're a potential employer or a business owner looking to build, this
                  portfolio reflects the depth I bring to every project.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <div className="glass-dark rounded-2xl p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-5">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {['Next.js 16', 'TypeScript', 'Tailwind CSS v4', 'Turbopack', 'React 19', 'HubSpot CMS', 'App Router', 'Vercel'].map((tech) => (
                    <span key={tech} className="text-sm font-medium bg-white/6 border border-white/8 text-slate-300 px-3 py-1.5 rounded-lg">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="border-t border-white/8 pt-6 space-y-3">
                  {[
                    ['Industries covered', '11'],
                    ['Pages built', '12'],
                    ['Real stock photos', '11+'],
                    ['Forms with CRM fields', '11'],
                    ['Reusable components', '9'],
                  ].map(([label, val]) => (
                    <div key={label} className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">{label}</span>
                      <span className="font-bold text-white">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-20 sm:py-28 relative overflow-hidden bg-[#060b18]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/10 rounded-full blur-3xl" />
        </div>
        <ScrollReveal className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-4xl mb-6">💼</div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 tracking-tight">Like what you see?</h2>
          <p className="text-xl text-slate-300 mb-10 leading-relaxed">
            I build custom websites and HubSpot integrations for businesses ready to grow. Send
            me a message and I'll respond within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:ebberdos@gmail.com"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-base"
            >
              Send Me an Email
            </a>
            <a
              href="#demos"
              className="w-full sm:w-auto border border-white/15 text-white hover:bg-white/6 font-semibold px-8 py-4 rounded-xl transition-colors text-base"
            >
              Browse All Demos
            </a>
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
                Demo website gallery for a HubSpot, CRM, and web development portfolio. 11 industries, 11 live demos.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Original Demos</h4>
              <ul className="space-y-2.5 text-sm text-slate-500">
                {allDemos.slice(0, 5).map((d) => (
                  <li key={d.href}>
                    <Link href={d.href} className="hover:text-white transition-colors">{d.title}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">New Demos</h4>
              <ul className="space-y-2.5 text-sm text-slate-500">
                {allDemos.slice(5).map((d) => (
                  <li key={d.href}>
                    <Link href={d.href} className="hover:text-white transition-colors">{d.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/6 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-600">
            <div>© 2025 Vaze Portfolio · Demo websites for showcase purposes only</div>
            <a href="mailto:ebberdos@gmail.com" className="hover:text-slate-400 transition-colors">
              ebberdos@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
