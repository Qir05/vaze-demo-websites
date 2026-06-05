import Link from 'next/link'
import { ScrollReveal } from './components/ScrollReveal'
import { SectionHeader } from './components/SectionHeader'

/* ─── Tiny browser-chrome wrapper used inside each demo card ─── */
function BrowserFrame({ children, url }: { children: React.ReactNode; url: string }) {
  return (
    <div className="rounded-xl overflow-hidden border border-white/8 shadow-xl">
      <div className="bg-slate-800 px-3 py-2 flex items-center gap-2">
        <div className="flex gap-1.5 shrink-0">
          <div className="size-2 rounded-full bg-red-400/70" />
          <div className="size-2 rounded-full bg-yellow-400/70" />
          <div className="size-2 rounded-full bg-green-400/70" />
        </div>
        <div className="flex-1 bg-slate-700/70 rounded-md h-4 flex items-center px-2 min-w-0">
          <span className="text-[9px] text-slate-400 font-mono truncate">{url}</span>
        </div>
      </div>
      <div className="h-44 sm:h-48 overflow-hidden">{children}</div>
    </div>
  )
}

/* ─── Industry card data + CSS mini-mockup definitions ─── */
const industries = [
  {
    tag: 'Finance',
    title: 'Loan Process',
    desc: 'Mortgage pre-approval flow with rate tables and lead capture.',
    href: '/loan-process',
    gradient: 'from-blue-600 to-indigo-700',
    tagColor: 'bg-blue-500/20 text-blue-300 border-blue-500/25',
    url: 'clearpathlending.com',
    preview: (
      <div className="h-full bg-slate-900 flex flex-col">
        <div className="bg-blue-800 px-3 py-2.5">
          <div className="h-2.5 w-28 bg-white/20 rounded-sm mb-1" />
          <div className="h-1.5 w-16 bg-white/10 rounded-sm" />
        </div>
        <div className="flex-1 p-3 space-y-2.5">
          <div className="bg-blue-600/25 border border-blue-500/25 rounded-lg p-2.5">
            <div className="flex items-center justify-between mb-2">
              <div className="h-1.5 w-20 bg-blue-300/50 rounded" />
              <div className="h-4 w-16 bg-green-500/30 border border-green-500/40 rounded-full" />
            </div>
            <div className="h-5 w-24 bg-white/60 rounded-sm mb-2" />
            <div className="flex gap-2">
              <div className="h-2.5 w-12 bg-blue-300/40 rounded" />
              <div className="h-2.5 w-12 bg-blue-300/40 rounded" />
              <div className="h-2.5 w-16 bg-blue-300/40 rounded" />
            </div>
          </div>
          <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full w-3/4 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
          </div>
          <div className="flex gap-1.5">
            {[1, 1, 1, 0].map((a, i) => (
              <div
                key={i}
                className={`flex-1 h-5 rounded-md ${a ? 'bg-blue-600/30 border border-blue-500/25' : 'bg-slate-700/40'}`}
              />
            ))}
          </div>
          <div className="flex gap-1.5">
            <div className="flex-1 h-6 bg-blue-600 rounded-lg" />
            <div className="flex-1 h-6 border border-blue-500/40 rounded-lg" />
          </div>
        </div>
      </div>
    ),
  },
  {
    tag: 'Healthcare',
    title: 'Medical Clinic',
    desc: 'Patient portal with appointment booking and service overview.',
    href: '/healthcare-clinic',
    gradient: 'from-teal-500 to-emerald-700',
    tagColor: 'bg-teal-500/20 text-teal-300 border-teal-500/25',
    url: 'clearcaremedical.com',
    preview: (
      <div className="h-full bg-white flex flex-col">
        <div className="bg-teal-700 px-3 py-2.5">
          <div className="h-2.5 w-24 bg-white/30 rounded-sm mb-1" />
          <div className="h-1.5 w-16 bg-white/15 rounded-sm" />
        </div>
        <div className="flex-1 p-3 space-y-2">
          <div className="flex items-center gap-2 p-2 bg-teal-50 border border-teal-100 rounded-lg">
            <div className="size-7 rounded-full bg-teal-600 flex items-center justify-center text-[10px]">
              👩‍⚕️
            </div>
            <div>
              <div className="h-2 w-20 bg-slate-700 rounded mb-1" />
              <div className="h-1.5 w-14 bg-slate-300 rounded" />
            </div>
          </div>
          <div className="space-y-1.5">
            {[false, true, false].map((sel, i) => (
              <div
                key={i}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-[10px] ${sel ? 'bg-teal-600 text-white' : 'border border-gray-200 text-slate-500'}`}
              >
                <div
                  className={`size-3 rounded-full border-2 flex items-center justify-center ${sel ? 'border-white' : 'border-gray-300'}`}
                >
                  {sel && <div className="size-1.5 rounded-full bg-white" />}
                </div>
                <span>{['9:00 AM', '10:30 AM', '2:00 PM'][i]}</span>
                {!sel && <span className="ml-auto text-emerald-500 text-[9px]">Open</span>}
              </div>
            ))}
          </div>
          <div className="h-6 bg-teal-600 rounded-lg" />
        </div>
      </div>
    ),
  },
  {
    tag: 'Real Estate',
    title: 'Realty Agency',
    desc: 'Luxury listings with property cards and home valuation CTA.',
    href: '/real-estate',
    gradient: 'from-violet-600 to-purple-800',
    tagColor: 'bg-violet-500/20 text-violet-300 border-violet-500/25',
    url: 'harborrealtygroup.com',
    preview: (
      <div className="h-full bg-gray-50 flex flex-col">
        <div className="bg-violet-900 px-3 py-2.5">
          <div className="h-2.5 w-24 bg-white/20 rounded-sm mb-1" />
          <div className="h-1.5 w-16 bg-white/10 rounded-sm" />
        </div>
        <div className="flex-1 p-3 space-y-2">
          <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
            <div className="h-20 bg-gradient-to-br from-violet-400 via-purple-500 to-indigo-600 relative">
              <div className="absolute inset-0 flex items-center justify-center text-3xl opacity-25">
                🏡
              </div>
              <div className="absolute top-1.5 left-2 bg-white text-[8px] font-bold text-violet-800 px-1.5 py-0.5 rounded-md">
                For Sale
              </div>
              <div className="absolute bottom-1.5 left-2 bg-violet-900/80 text-white font-bold text-[10px] px-2 py-0.5 rounded">
                $1,285,000
              </div>
            </div>
            <div className="p-2">
              <div className="h-2 w-full bg-slate-200 rounded mb-1.5" />
              <div className="flex gap-2 mb-2">
                <div className="h-1.5 w-10 bg-slate-200 rounded" />
                <div className="h-1.5 w-10 bg-slate-200 rounded" />
                <div className="h-1.5 w-14 bg-slate-200 rounded" />
              </div>
              <div className="h-5 bg-violet-600 rounded" />
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    tag: 'Marketing',
    title: 'Digital Agency',
    desc: 'Analytics dashboard, pricing tiers, and a free audit CTA.',
    href: '/digital-marketing',
    gradient: 'from-orange-500 to-rose-600',
    tagColor: 'bg-orange-500/20 text-orange-300 border-orange-500/25',
    url: 'apexdigitalagency.com',
    preview: (
      <div className="h-full bg-slate-900 flex flex-col">
        <div className="bg-gradient-to-r from-orange-600 to-rose-600 px-3 py-2.5">
          <div className="flex items-center justify-between">
            <div>
              <div className="h-2.5 w-24 bg-white/25 rounded-sm mb-1" />
              <div className="h-1.5 w-16 bg-white/12 rounded-sm" />
            </div>
            <div className="h-4 w-10 bg-white/20 rounded-full border border-white/25" />
          </div>
        </div>
        <div className="flex-1 p-3 space-y-2.5">
          <div className="grid grid-cols-4 gap-1">
            {[['CTR', '4.2%'], ['ROAS', '5.1x'], ['Conv', '342'], ['CPC', '$1.84']].map(
              ([l, v]) => (
                <div key={l} className="bg-slate-800 rounded-lg p-1.5 text-center">
                  <div className="text-[8px] text-slate-500">{l}</div>
                  <div className="text-[10px] font-bold text-orange-300 mt-0.5">{v}</div>
                </div>
              ),
            )}
          </div>
          <div className="bg-slate-800 rounded-lg p-2">
            <div className="flex items-end gap-0.5 h-10">
              {[28, 45, 35, 62, 48, 78, 55, 82, 60, 90, 70, 88].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t"
                  style={{
                    height: `${h}%`,
                    background: 'linear-gradient(to top, rgb(234 88 12), rgb(225 29 72))',
                    opacity: 0.55 + i * 0.04,
                  }}
                />
              ))}
            </div>
          </div>
          <div className="flex gap-1">
            {['Google Ads', 'Meta', 'SEO'].map((n) => (
              <div key={n} className="flex-1 bg-slate-800 rounded py-1 text-center text-[8px] text-slate-400">
                {n}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    tag: 'Operations',
    title: 'CRM Platform',
    desc: 'Pipeline kanban board, automation features, and demo booking.',
    href: '/crm-automation',
    gradient: 'from-cyan-600 to-blue-800',
    tagColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/25',
    url: 'app.flowsynccrm.com',
    preview: (
      <div className="h-full bg-slate-950 flex flex-col">
        <div className="bg-slate-900 border-b border-white/5 px-3 py-2.5 flex items-center gap-2">
          <div className="size-5 rounded-md bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-[9px] font-black">
            F
          </div>
          <div className="h-2 w-20 bg-slate-700 rounded" />
          <div className="ml-auto h-2 w-12 bg-cyan-600/40 rounded" />
        </div>
        <div className="flex-1 p-2 flex gap-1.5">
          {[
            { label: 'New', color: 'bg-slate-800', cards: ['Acme Corp', 'TechStart'] },
            { label: 'Active', color: 'bg-blue-900/40', cards: ['GlobalBiz'] },
            { label: 'Won', color: 'bg-emerald-900/30', cards: ['DataFlow'] },
          ].map((col) => (
            <div key={col.label} className={`flex-1 ${col.color} rounded-lg p-1.5 space-y-1`}>
              <div className="text-[8px] text-slate-500 font-semibold uppercase">{col.label}</div>
              {col.cards.map((name) => (
                <div key={name} className="bg-slate-800 rounded-md p-1.5 border border-white/5">
                  <div className="h-1.5 w-full bg-slate-600 rounded mb-1" />
                  <div className="h-1 w-2/3 bg-slate-700 rounded" />
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="px-2 pb-2">
          <div className="bg-slate-900 rounded-lg p-2 space-y-1">
            {[1, 2].map((i) => (
              <div key={i} className="flex items-center gap-1.5">
                <div className="size-1.5 rounded-full bg-cyan-400 shrink-0" />
                <div className="h-1.5 flex-1 bg-slate-700 rounded" />
                <div className="h-1.5 w-6 bg-slate-800 rounded" />
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
]

/* ─── Skills for "What This Demonstrates" section ─── */
const skills = [
  {
    emoji: '🎨',
    title: 'Web Design',
    desc: 'Premium layouts, gradient systems, fluid grids, and modern typography at scale.',
  },
  {
    emoji: '🔗',
    title: 'CRM Architecture',
    desc: 'Forms built for HubSpot, lead scoring fields, funnel stages, and workflow triggers.',
  },
  {
    emoji: '📱',
    title: 'Mobile First',
    desc: 'Every layout scales gracefully from 320 px to 1920 px with no layout breaks.',
  },
  {
    emoji: '🎯',
    title: 'Conversion Design',
    desc: 'Strategic CTAs, trust signals, and lead capture positioned for maximum conversion.',
  },
  {
    emoji: '⚡',
    title: 'Modern Tech Stack',
    desc: 'Next.js 16, Tailwind CSS v4, TypeScript, and Turbopack for production performance.',
  },
  {
    emoji: '🧠',
    title: 'Industry Knowledge',
    desc: 'Domain-specific copy, workflows, and service structures for 5 distinct verticals.',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-[#060b18] text-white">
      {/* ─── Navigation ─── */}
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

          <div className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-400">
            {industries.map((ind) => (
              <Link key={ind.href} href={ind.href} className="hover:text-white transition-colors">
                {ind.title}
              </Link>
            ))}
          </div>

          <a
            href="#demos"
            className="shrink-0 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
          >
            Explore Demos
          </a>
        </div>
      </nav>

      {/* ─── Hero ─── */}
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
            A curated portfolio of live demo websites spanning 5 industries, each fully
            responsive, CRM-ready, and built to capture leads from day one.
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

          {/* Stats row */}
          <div className="hero-animate-5 flex flex-wrap items-center justify-center gap-6 sm:gap-10 pt-8 border-t border-white/8 text-sm text-slate-400">
            {[
              ['5', 'Industry Demos'],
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

      {/* ─── Demo Gallery ─── */}
      <section id="demos" className="py-20 sm:py-28 bg-[#080e1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-14">
            <SectionHeader
              eyebrow="Live Demos"
              title="Browse the Showcase"
              subtitle="Click any card to explore a fully designed demo site for that industry."
              light
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {industries.map((ind, i) => (
              <ScrollReveal key={ind.href} delay={i * 80} scale>
                <Link
                  href={ind.href}
                  className="group block rounded-2xl border border-white/8 overflow-hidden hover:border-white/18 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.025)' }}
                >
                  {/* Browser preview */}
                  <BrowserFrame url={ind.url}>{ind.preview}</BrowserFrame>

                  {/* Card info */}
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-base font-bold text-white">{ind.title}</h3>
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${ind.tagColor}`}
                      >
                        {ind.tag}
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">{ind.desc}</p>
                    <div
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold bg-gradient-to-r ${ind.gradient} text-white px-4 py-2 rounded-lg group-hover:opacity-90 transition-opacity`}
                    >
                      View Demo
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── What This Demonstrates ─── */}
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

      {/* ─── About / Positioning ─── */}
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
                  {[
                    'Next.js 16',
                    'TypeScript',
                    'Tailwind CSS v4',
                    'Turbopack',
                    'React 19',
                    'HubSpot CMS',
                    'App Router',
                    'Vercel',
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="text-sm font-medium bg-white/6 border border-white/8 text-slate-300 px-3 py-1.5 rounded-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="border-t border-white/8 pt-6 space-y-3">
                  {[
                    ['Industries covered', '5'],
                    ['Pages built', '6'],
                    ['Unique CSS mockups', '5'],
                    ['Forms with CRM fields', '5'],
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

      {/* ─── CTA ─── */}
      <section id="contact" className="py-20 sm:py-28 relative overflow-hidden bg-[#060b18]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/10 rounded-full blur-3xl" />
        </div>
        <ScrollReveal className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-4xl mb-6">💼</div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 tracking-tight">
            Like what you see?
          </h2>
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
              View More Demos
            </a>
          </div>
        </ScrollReveal>
      </section>

      {/* ─── Footer ─── */}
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
                Demo website gallery for a HubSpot, CRM, and web development portfolio.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Demos</h4>
              <ul className="space-y-2.5 text-sm text-slate-500">
                {industries.map((ind) => (
                  <li key={ind.href}>
                    <Link href={ind.href} className="hover:text-white transition-colors">
                      {ind.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Contact</h4>
              <ul className="space-y-2.5 text-sm text-slate-500">
                <li>
                  <a
                    href="mailto:ebberdos@gmail.com"
                    className="hover:text-white transition-colors"
                  >
                    ebberdos@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/6 pt-8 text-center text-sm text-slate-600">
            © 2025 Vaze Portfolio · Demo websites for showcase purposes only
          </div>
        </div>
      </footer>
    </div>
  )
}
