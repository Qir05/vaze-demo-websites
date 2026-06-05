import { DemoNav } from '../components/DemoNav'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeader } from '../components/SectionHeader'
import { CTASection } from '../components/CTASection'

function PipelineMockup() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(6,182,212,0.15)] border border-white/10">
        <div className="bg-slate-800 px-4 py-3 flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="size-3 rounded-full bg-red-400/70" />
            <div className="size-3 rounded-full bg-yellow-400/70" />
            <div className="size-3 rounded-full bg-green-400/70" />
          </div>
          <div className="flex-1 bg-slate-700 rounded-md h-5 flex items-center px-3">
            <span className="text-[11px] text-slate-400 font-mono">app.flowsynccrm.com/pipeline</span>
          </div>
        </div>

        <div className="bg-slate-950 p-4 space-y-4">
          {/* App header */}
          <div className="flex items-center gap-3 bg-slate-900 rounded-xl px-4 py-3 border border-white/5">
            <div className="size-7 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-black text-xs shrink-0">
              F
            </div>
            <div>
              <div className="text-white font-bold text-sm">FlowSync CRM</div>
              <div className="text-slate-500 text-[10px]">Sales Pipeline · Q2 2025</div>
            </div>
            <div className="ml-auto flex gap-2">
              <div className="bg-cyan-500/15 border border-cyan-500/25 text-cyan-300 text-[10px] font-semibold px-2.5 py-1 rounded-full">
                3 Deals Today
              </div>
            </div>
          </div>

          {/* Kanban columns */}
          <div className="grid grid-cols-4 gap-2">
            {[
              {
                label: 'New Leads',
                color: 'border-slate-700',
                labelColor: 'text-slate-400',
                deals: [
                  { name: 'Acme Corp', val: '$12K', initials: 'AC' },
                  { name: 'TechStart', val: '$8K', initials: 'TS' },
                ],
              },
              {
                label: 'Qualified',
                color: 'border-blue-800/60',
                labelColor: 'text-blue-400',
                deals: [
                  { name: 'GlobalBiz', val: '$45K', initials: 'GB' },
                ],
              },
              {
                label: 'Proposal',
                color: 'border-orange-800/40',
                labelColor: 'text-orange-400',
                deals: [
                  { name: 'NovaTech', val: '$92K', initials: 'NT' },
                ],
              },
              {
                label: 'Won',
                color: 'border-emerald-800/40',
                labelColor: 'text-emerald-400',
                deals: [
                  { name: 'DataFlow', val: '$64K', initials: 'DF' },
                ],
              },
            ].map((col) => (
              <div key={col.label} className={`bg-slate-900/60 rounded-xl p-2 border ${col.color}`}>
                <div className={`text-[9px] font-bold uppercase tracking-wide mb-2 ${col.labelColor}`}>
                  {col.label}
                </div>
                <div className="space-y-1.5">
                  {col.deals.map((d) => (
                    <div key={d.name} className="bg-slate-800 border border-white/5 rounded-lg p-2">
                      <div className="flex items-center gap-1.5 mb-1">
                        <div className="size-4 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-[7px] font-bold text-white shrink-0">
                          {d.initials}
                        </div>
                        <div className="text-[9px] text-slate-300 font-semibold truncate">{d.name}</div>
                      </div>
                      <div className="text-[10px] font-bold text-cyan-300">{d.val}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Activity feed */}
          <div className="bg-slate-900 rounded-xl p-3 border border-white/5">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wide mb-2">Recent Activity</div>
            <div className="space-y-2">
              {[
                { dot: 'bg-emerald-400', text: 'DataFlow deal closed: $64,000', time: '2m ago' },
                { dot: 'bg-blue-400', text: 'NovaTech proposal sent automatically', time: '14m ago' },
                { dot: 'bg-orange-400', text: 'Follow-up email triggered for Acme Corp', time: '31m ago' },
              ].map((a, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className={`size-1.5 rounded-full ${a.dot} mt-1 shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] text-slate-300 leading-tight">{a.text}</div>
                  </div>
                  <div className="text-[9px] text-slate-600 shrink-0">{a.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const metrics = [
  { value: '68%', label: 'Faster Lead Response', sub: 'vs. manual follow-up' },
  { value: '3.2x', label: 'More Deals Closed', sub: 'within first 90 days' },
  { value: '94%', label: 'Task Automation Rate', sub: 'of repetitive workflows' },
  { value: '18 hrs', label: 'Saved Per Week', sub: 'per sales rep on average' },
]

const features = [
  { icon: '🗂️', title: 'CRM Setup', desc: 'Full HubSpot, Salesforce, or Pipedrive implementation: contacts, pipelines, and custom objects.' },
  { icon: '⚡', title: 'Pipeline Automation', desc: 'Auto-assign leads, trigger follow-ups, and move deals through stages without manual effort.' },
  { icon: '📧', title: 'Email Sequences', desc: 'Drip campaigns, deal-stage triggers, and re-engagement sequences built for conversion.' },
  { icon: '📊', title: 'Reporting Dashboards', desc: 'Live views of your pipeline health, team performance, and revenue forecast.' },
  { icon: '🔗', title: 'Integrations', desc: 'Connect your CRM to your website, ads, forms, calendar, and Slack in hours.' },
  { icon: '🧠', title: 'Lead Scoring', desc: 'Auto-score leads based on behavior and fit so your team focuses on the hottest prospects.' },
]

const integrations = [
  'HubSpot', 'Salesforce', 'Pipedrive', 'Mailchimp', 'Zapier', 'Slack',
  'Google Ads', 'Meta Ads', 'Calendly', 'Stripe', 'Twilio', 'Intercom',
]

const steps = [
  { n: '01', title: 'CRM Audit', desc: 'We review your current setup, data quality, and pipeline structure to find gaps and opportunities.' },
  { n: '02', title: 'Blueprint', desc: 'A custom automation map is built around your exact sales process and buyer journey.' },
  { n: '03', title: 'Build and Connect', desc: 'We configure your CRM, build automations, and integrate all tools before launch.' },
  { n: '04', title: 'Train and Scale', desc: 'Your team gets hands-on training. We monitor performance and iterate as you grow.' },
]

export default function CRMAutomationPage() {
  return (
    <div className="min-h-screen bg-[#060b18] text-white">
      <DemoNav siteName="FlowSync CRM" accentClass="text-cyan-300" bgClass="bg-slate-950/95" />

      {/* Hero */}
      <section className="relative pt-10 min-h-screen flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-0 w-[500px] h-[400px] bg-cyan-700/12 rounded-full blur-[130px] animate-float-a" />
          <div className="absolute bottom-1/4 right-0 w-[400px] h-[300px] bg-blue-700/10 rounded-full blur-[100px] animate-float-b" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="hero-animate-1 inline-flex items-center gap-2 bg-cyan-500/15 border border-cyan-500/25 text-cyan-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <span className="size-1.5 bg-cyan-400 rounded-full" />
              CRM and Sales Automation
            </div>
            <h1 className="hero-animate-2 text-5xl sm:text-6xl font-bold tracking-tight leading-[1.07] mb-5">
              Close More Deals,{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Automatically
              </span>
            </h1>
            <p className="hero-animate-3 text-xl text-slate-300 leading-relaxed mb-8">
              FlowSync builds and automates your entire sales pipeline so your team spends less
              time on admin and more time closing. Full CRM setup in 2 weeks.
            </p>
            <div className="hero-animate-4 flex flex-col sm:flex-row gap-3">
              <button className="bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors">
                Book a Free Demo
              </button>
              <button className="border border-white/15 text-white hover:bg-white/5 font-semibold px-7 py-3.5 rounded-xl transition-colors">
                View Pricing
              </button>
            </div>

            <div className="hero-animate-5 flex flex-wrap gap-4 mt-8 text-sm text-slate-400">
              {['Setup in 14 days', 'HubSpot Certified', '24/7 support included'].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="text-cyan-400 font-bold">✓</span> {t}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-animate-3 relative rounded-2xl overflow-hidden min-h-[380px]">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=1000"
              alt="Business team collaborating around a meeting table"
              className="absolute inset-0 w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950/92 via-cyan-950/78 to-blue-950/60" />
            <div className="relative z-10 p-6 sm:p-8">
              <PipelineMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-14 bg-cyan-950/20 border-y border-cyan-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {metrics.map((m, i) => (
              <ScrollReveal key={m.label} delay={i * 80}>
                <div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-1">
                    {m.value}
                  </div>
                  <div className="text-white font-semibold text-sm mb-0.5">{m.label}</div>
                  <div className="text-slate-500 text-xs">{m.sub}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-[#080e1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader eyebrow="What We Build" title="Your Entire Sales Engine" light />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 70}>
                <div className="glass-dark rounded-2xl p-6 hover:bg-white/5 hover:-translate-y-0.5 transition-all duration-200">
                  <div className="text-3xl mb-4">{f.icon}</div>
                  <h3 className="text-base font-bold text-white mb-2">{f.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Before / After */}
      <section className="py-20 bg-[#060b18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader
              eyebrow="The Difference"
              title="Before FlowSync vs. After FlowSync"
              light
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="glass-dark rounded-2xl p-7">
                <div className="text-rose-400 font-bold text-sm mb-5 flex items-center gap-2">
                  <span className="size-2 rounded-full bg-rose-400" />
                  Before
                </div>
                <ul className="space-y-3">
                  {[
                    'Leads fall through the cracks',
                    'Manual follow-ups forgotten',
                    'No visibility into pipeline value',
                    'Sales reps buried in admin tasks',
                    'No system for tracking deal stage',
                    'Reporting takes hours each week',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-400">
                      <span className="text-rose-500 font-bold shrink-0 mt-0.5">✕</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="glass-dark rounded-2xl p-7 border-cyan-500/20 ring-1 ring-cyan-500/15">
                <div className="text-emerald-400 font-bold text-sm mb-5 flex items-center gap-2">
                  <span className="size-2 rounded-full bg-emerald-400" />
                  After FlowSync
                </div>
                <ul className="space-y-3">
                  {[
                    'Every lead auto-enrolled in sequence',
                    'Follow-ups trigger on deal activity',
                    'Live pipeline dashboard always ready',
                    'Reps focus 100% on selling',
                    'Deals auto-advance through stages',
                    'One-click weekly revenue reports',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <span className="text-emerald-400 font-bold shrink-0 mt-0.5">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-16 bg-[#080e1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="text-center mb-10">
            <div className="text-cyan-500/70 text-xs font-bold uppercase tracking-widest mb-2">Integrations</div>
            <h2 className="text-2xl font-bold text-white">Connects With Your Entire Stack</h2>
          </ScrollReveal>
          <div className="flex flex-wrap justify-center gap-3">
            {integrations.map((name, i) => (
              <ScrollReveal key={name} delay={i * 40}>
                <div className="glass-dark text-sm font-semibold text-slate-300 px-5 py-2.5 rounded-xl hover:text-white hover:bg-white/8 transition-all duration-200">
                  {name}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-[#060b18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-14">
            <SectionHeader eyebrow="Our Process" title="Up and Running in 14 Days" light />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <ScrollReveal key={s.n} delay={i * 100}>
                <div className="glass-dark rounded-2xl p-7 h-full">
                  <div className="text-4xl font-bold text-cyan-900/60 mb-4">{s.n}</div>
                  <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Form */}
      <section className="py-20 bg-[#080e1f]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="glass-dark rounded-2xl p-8 sm:p-12">
              <SectionHeader
                eyebrow="Book a Demo"
                title="See FlowSync in Action"
                subtitle="A 30-minute live walkthrough of your custom pipeline. No sales pressure."
                light
              />
              <form className="mt-8 space-y-4" action="#">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Work Email"
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500"
                />
                <input
                  type="text"
                  placeholder="Company Name"
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500"
                />
                <select className="w-full bg-white/5 border border-white/10 text-slate-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500">
                  <option value="">Current CRM (if any)</option>
                  <option>HubSpot</option>
                  <option>Salesforce</option>
                  <option>Pipedrive</option>
                  <option>Spreadsheets only</option>
                  <option>No CRM yet</option>
                </select>
                <select className="w-full bg-white/5 border border-white/10 text-slate-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500">
                  <option value="">Team Size</option>
                  <option>1 to 5 reps</option>
                  <option>6 to 20 reps</option>
                  <option>21 to 100 reps</option>
                  <option>100+ reps</option>
                </select>
                <button
                  type="submit"
                  className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 rounded-xl transition-colors"
                >
                  Book My Free Demo
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        title="Your Pipeline Is Leaking Revenue"
        subtitle="The average business loses 30% of leads to slow follow-up. FlowSync fixes that in 14 days."
        primaryLabel="Book a Free Demo"
        primaryHref="mailto:ebberdos@gmail.com"
        secondaryLabel="Back to Portfolio"
        secondaryHref="/"
        gradientClass="from-slate-950 via-cyan-950 to-slate-950"
        primaryBtnClass="bg-cyan-600 hover:bg-cyan-500"
      />
    </div>
  )
}
