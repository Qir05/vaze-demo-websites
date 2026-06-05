import { DemoNav } from '../components/DemoNav'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeader } from '../components/SectionHeader'
import { CTASection } from '../components/CTASection'

function AnalyticsMockup() {
  const bars = [28, 45, 35, 62, 48, 78, 55, 82, 60, 90, 70, 88]

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(234,88,12,0.18)] border border-white/10">
        <div className="bg-slate-800 px-4 py-3 flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="size-3 rounded-full bg-red-400/70" />
            <div className="size-3 rounded-full bg-yellow-400/70" />
            <div className="size-3 rounded-full bg-green-400/70" />
          </div>
          <div className="flex-1 bg-slate-700 rounded-md h-5 flex items-center px-3">
            <span className="text-[11px] text-slate-400 font-mono">dashboard.apexdigital.com/campaigns</span>
          </div>
        </div>

        <div className="bg-slate-950 p-5 space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500 mb-0.5">Campaign Overview</div>
              <div className="text-white font-bold">June 2025 Performance</div>
            </div>
            <div className="flex gap-2">
              <div className="bg-orange-500/15 border border-orange-500/25 text-orange-300 text-xs font-semibold px-3 py-1 rounded-full">
                Live
              </div>
              <div className="bg-slate-800 text-slate-400 text-xs px-3 py-1 rounded-full">Export</div>
            </div>
          </div>

          {/* Metric cards */}
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: 'CTR', value: '4.2%', up: true },
              { label: 'ROAS', value: '5.1x', up: true },
              { label: 'Conv.', value: '342', up: true },
              { label: 'CPC', value: '$1.84', up: false },
            ].map((m) => (
              <div key={m.label} className="bg-slate-800 rounded-xl p-3 text-center">
                <div className="text-slate-500 text-[10px] mb-1">{m.label}</div>
                <div className="text-orange-300 font-bold text-base">{m.value}</div>
                <div className={`text-[10px] font-semibold mt-0.5 ${m.up ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {m.up ? '+12.4%' : '-3.1%'}
                </div>
              </div>
            ))}
          </div>

          {/* Bar chart */}
          <div className="bg-slate-900 rounded-xl p-4">
            <div className="text-xs text-slate-500 mb-3">Daily Conversions · Last 12 Days</div>
            <div className="flex items-end gap-1 h-20">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t"
                  style={{
                    height: `${h}%`,
                    background: `linear-gradient(to top, rgb(234 88 12 / ${0.4 + i * 0.05}), rgb(225 29 72 / ${0.4 + i * 0.05}))`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Campaign rows */}
          <div className="space-y-2">
            {[
              { name: 'Google Search · Brand', status: 'Active', spend: '$4,200', roas: '6.8x', color: 'text-emerald-400' },
              { name: 'Meta Retargeting', status: 'Active', spend: '$2,100', roas: '4.2x', color: 'text-emerald-400' },
              { name: 'YouTube Awareness', status: 'Paused', spend: '$850', roas: '2.1x', color: 'text-yellow-400' },
            ].map((c) => (
              <div key={c.name} className="flex items-center gap-3 bg-slate-800/60 rounded-lg px-3 py-2">
                <div className={`size-1.5 rounded-full ${c.status === 'Active' ? 'bg-emerald-400' : 'bg-yellow-400'} shrink-0`} />
                <span className="text-slate-300 text-xs flex-1 truncate">{c.name}</span>
                <span className="text-slate-500 text-xs">{c.spend}</span>
                <span className={`text-xs font-bold ${c.color}`}>{c.roas}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const metrics = [
  { value: '4.8x', label: 'Average ROAS', sub: 'across all paid channels' },
  { value: '312%', label: 'Avg. Traffic Increase', sub: 'within 90 days of launch' },
  { value: '$1.84', label: 'Avg. Cost Per Click', sub: 'across Google and Meta' },
  { value: '94%', label: 'Client Retention Rate', sub: 'year-over-year' },
]

const services = [
  { icon: '🔍', title: 'Search Engine Optimization', desc: 'Rank higher on Google with proven on-page, off-page, and technical SEO strategies.' },
  { icon: '📢', title: 'Google and Meta Ads', desc: 'High-converting paid campaigns managed by certified specialists. Every dollar tracked.' },
  { icon: '📧', title: 'Email Marketing', desc: 'Automated drip sequences, list segmentation, and A/B tested campaigns that convert.' },
  { icon: '🎥', title: 'Video and Content', desc: 'Short-form video, blog strategy, and content calendars designed for organic growth.' },
  { icon: '📊', title: 'Analytics and Reporting', desc: 'Live dashboards, monthly performance reports, and actionable data insights.' },
  { icon: '🔗', title: 'CRM Integration', desc: 'Connect ad data directly to HubSpot or Salesforce for full-funnel attribution.' },
]

const pricing = [
  {
    name: 'Starter',
    price: '$1,499',
    period: '/mo',
    features: ['SEO Audit', 'Google Ads Setup', 'Monthly Report', '2 Campaign Max', 'Email Support'],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Growth',
    price: '$3,499',
    period: '/mo',
    features: ['Full SEO Management', 'Google + Meta Ads', 'Weekly Reporting', 'Unlimited Campaigns', 'Dedicated Manager', 'CRM Integration'],
    cta: 'Most Popular',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    features: ['Everything in Growth', 'Video Production', 'Influencer Outreach', 'Priority Support', 'Custom KPI Dashboard'],
    cta: 'Contact Sales',
    highlight: false,
  },
]

const steps = [
  { n: '01', title: 'Free Audit', desc: 'We analyze your current digital presence, ads, and competitors to find growth gaps.' },
  { n: '02', title: 'Strategy Session', desc: 'A dedicated strategist presents a 90-day growth plan tailored to your goals and budget.' },
  { n: '03', title: 'Launch Campaigns', desc: 'Our team builds, launches, and monitors every channel with real-time dashboards.' },
  { n: '04', title: 'Scale and Optimize', desc: 'Weekly optimizations, monthly strategy reviews, and proactive scaling as results grow.' },
]

export default function DigitalMarketingPage() {
  return (
    <div className="min-h-screen bg-[#060b18] text-white">
      <DemoNav siteName="Apex Digital Agency" accentClass="text-orange-300" bgClass="bg-slate-950/95" />

      {/* Hero */}
      <section className="relative pt-10 min-h-screen flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-0 w-[500px] h-[400px] bg-orange-700/15 rounded-full blur-[130px] animate-float-a" />
          <div className="absolute bottom-1/4 right-0 w-[400px] h-[300px] bg-rose-700/12 rounded-full blur-[100px] animate-float-b" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="hero-animate-1 inline-flex items-center gap-2 bg-orange-500/15 border border-orange-500/25 text-orange-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <span className="size-1.5 bg-orange-400 rounded-full" />
              Performance Marketing Agency
            </div>
            <h1 className="hero-animate-2 text-5xl sm:text-6xl font-bold tracking-tight leading-[1.07] mb-5">
              Marketing That{' '}
              <span className="bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">
                Drives Revenue
              </span>
            </h1>
            <p className="hero-animate-3 text-xl text-slate-300 leading-relaxed mb-8">
              Apex Digital manages paid ads, SEO, and email for fast-growing brands. Data-driven
              campaigns built to scale, with transparent reporting on every dollar.
            </p>
            <div className="hero-animate-4 flex flex-col sm:flex-row gap-3">
              <button className="bg-orange-600 hover:bg-orange-500 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors">
                Get a Free Audit
              </button>
              <button className="border border-white/15 text-white hover:bg-white/5 font-semibold px-7 py-3.5 rounded-xl transition-colors">
                View Case Studies
              </button>
            </div>

            <div className="hero-animate-5 flex flex-wrap gap-4 mt-8 text-sm text-slate-400">
              {['No long-term contracts', 'Certified specialists', '30-day results guarantee'].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="text-orange-400 font-bold">✓</span> {t}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-animate-3 relative rounded-2xl overflow-hidden min-h-[380px]">
            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000"
              alt="Analytics dashboard and charts on a laptop screen"
              className="absolute inset-0 w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-orange-950/75 to-rose-950/60" />
            <div className="relative z-10 p-6 sm:p-8">
              <AnalyticsMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-14 bg-orange-950/20 border-y border-orange-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {metrics.map((m, i) => (
              <ScrollReveal key={m.label} delay={i * 80}>
                <div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent mb-1">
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

      {/* Services */}
      <section className="py-20 bg-[#080e1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader eyebrow="What We Do" title="Full-Funnel Digital Marketing" light />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 70}>
                <div className="glass-dark rounded-2xl p-6 hover:bg-white/5 hover:-translate-y-0.5 transition-all duration-200">
                  <div className="text-3xl mb-4">{s.icon}</div>
                  <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-[#060b18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-14">
            <SectionHeader eyebrow="The Process" title="From Audit to Revenue" light />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <ScrollReveal key={s.n} delay={i * 100}>
                <div className="glass-dark rounded-2xl p-7 h-full">
                  <div className="text-4xl font-bold text-orange-800/60 mb-4">{s.n}</div>
                  <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-[#080e1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader
              eyebrow="Pricing"
              title="Transparent, Results-Based Pricing"
              subtitle="No hidden fees. Cancel any time. Upgrade as you grow."
              light
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {pricing.map((p, i) => (
              <ScrollReveal key={p.name} delay={i * 90} scale>
                <div
                  className={`rounded-2xl p-8 h-full flex flex-col ${
                    p.highlight
                      ? 'bg-gradient-to-b from-orange-600/30 to-rose-900/20 border-orange-500/40 ring-1 ring-orange-500/30'
                      : 'glass-dark'
                  }`}
                >
                  {p.highlight && (
                    <div className="inline-block text-[11px] font-bold bg-orange-500 text-white px-2.5 py-1 rounded-full mb-4 self-start">
                      Most Popular
                    </div>
                  )}
                  <div className="text-slate-400 text-sm mb-2">{p.name}</div>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-3xl font-bold text-white">{p.price}</span>
                    <span className="text-slate-500 text-sm">{p.period}</span>
                  </div>
                  <ul className="space-y-2.5 mb-8 flex-1">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-slate-300">
                        <span className="text-orange-400 font-bold shrink-0">✓</span> {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    className={`w-full font-semibold py-3 rounded-xl transition-colors text-sm ${
                      p.highlight
                        ? 'bg-orange-600 hover:bg-orange-500 text-white'
                        : 'bg-white/6 hover:bg-white/12 border border-white/10 text-white'
                    }`}
                  >
                    {p.cta}
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Audit Form */}
      <section className="py-20 bg-[#060b18]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="glass-dark rounded-2xl p-8 sm:p-12">
              <SectionHeader
                eyebrow="Free Audit"
                title="Claim Your Free Marketing Audit"
                subtitle="We'll analyze your ads, SEO, and website. No pitch, just actionable insights."
                light
              />
              <form className="mt-8 space-y-4" action="#">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Business Email"
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500"
                />
                <input
                  type="url"
                  placeholder="Website URL"
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500"
                />
                <select className="w-full bg-white/5 border border-white/10 text-slate-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500">
                  <option value="">Monthly Marketing Budget</option>
                  <option>Under $2,000</option>
                  <option>$2,000 to $5,000</option>
                  <option>$5,000 to $15,000</option>
                  <option>$15,000+</option>
                </select>
                <select className="w-full bg-white/5 border border-white/10 text-slate-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500">
                  <option value="">Primary Growth Goal</option>
                  <option>More Website Traffic</option>
                  <option>More Leads and Inquiries</option>
                  <option>Better Ad Performance</option>
                  <option>Brand Awareness</option>
                </select>
                <button
                  type="submit"
                  className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 rounded-xl transition-colors"
                >
                  Request My Free Audit
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        title="Ready to Scale Your Business?"
        subtitle="Join 200+ companies growing with Apex Digital. Free audit, no obligation."
        primaryLabel="Get a Free Audit"
        primaryHref="mailto:ebberdos@gmail.com"
        secondaryLabel="Back to Portfolio"
        secondaryHref="/"
        gradientClass="from-slate-950 via-orange-950 to-slate-950"
        primaryBtnClass="bg-orange-600 hover:bg-orange-500"
      />
    </div>
  )
}
