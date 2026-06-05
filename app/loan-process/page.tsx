import { DemoNav } from '../components/DemoNav'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeader } from '../components/SectionHeader'
import { CTASection } from '../components/CTASection'

function MortgageMockup() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(59,130,246,0.2)] border border-white/10">
        <div className="bg-slate-800 px-4 py-3 flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="size-3 rounded-full bg-red-400/70" />
            <div className="size-3 rounded-full bg-yellow-400/70" />
            <div className="size-3 rounded-full bg-green-400/70" />
          </div>
          <div className="flex-1 bg-slate-700 rounded-md h-5 flex items-center px-3">
            <span className="text-[11px] text-slate-400 font-mono">clearpathlending.com/pre-approval</span>
          </div>
        </div>

        <div className="bg-[#0d1729] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500 mb-1">Dashboard</div>
              <div className="text-white font-bold text-base">Mortgage Pre-Approval</div>
            </div>
            <div className="flex items-center gap-2 bg-green-500/15 border border-green-500/30 px-3 py-1.5 rounded-full">
              <div className="size-2 rounded-full bg-green-400" />
              <span className="text-green-300 text-xs font-semibold">Pre-Approved</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-700 to-indigo-800 rounded-xl p-5">
            <div className="text-blue-200 text-xs mb-1">Loan Amount</div>
            <div className="text-white text-3xl font-bold mb-3">$485,000</div>
            <div className="flex gap-6">
              <div>
                <div className="text-blue-200 text-xs mb-0.5">Rate</div>
                <div className="text-white font-bold text-sm">6.25%</div>
              </div>
              <div>
                <div className="text-blue-200 text-xs mb-0.5">Term</div>
                <div className="text-white font-bold text-sm">30 yr</div>
              </div>
              <div>
                <div className="text-blue-200 text-xs mb-0.5">Monthly</div>
                <div className="text-white font-bold text-sm">$2,985</div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-slate-400">Application Progress</span>
              <span className="text-xs font-bold text-blue-300">75%</span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full w-3/4 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[
              { label: 'Info', done: true },
              { label: 'Credit', done: true },
              { label: 'Income', done: true },
              { label: 'Sign', done: false },
            ].map((step) => (
              <div
                key={step.label}
                className={`text-center py-2 rounded-lg text-xs font-semibold ${
                  step.done
                    ? 'bg-blue-600/40 border border-blue-500/40 text-blue-200'
                    : 'bg-slate-800 border border-white/8 text-slate-500'
                }`}
              >
                {step.done && <span className="text-green-400 mr-1">✓</span>}
                {step.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const features = [
  { icon: '⚡', title: 'Instant Pre-Approval', desc: 'Get a real pre-approval decision in under 3 minutes with no hard credit pull.' },
  { icon: '📊', title: 'Rate Comparison', desc: 'Compare 15, 20, and 30-year fixed rates side by side with live market data.' },
  { icon: '🔒', title: 'Secure Application', desc: '256-bit encryption and bank-level security protect your personal information.' },
  { icon: '👤', title: 'Dedicated Advisor', desc: 'A licensed loan officer is assigned to your application within 2 hours.' },
  { icon: '📱', title: 'Mobile Portal', desc: 'Upload documents, check status, and e-sign from any device at any time.' },
  { icon: '🏠', title: 'Purchase or Refi', desc: 'We specialize in purchase loans, rate refinances, and cash-out refinances.' },
]

const steps = [
  { n: '01', title: 'Submit Your Info', desc: 'Enter basic income, employment, and property details in our secure form.' },
  { n: '02', title: 'Soft Credit Check', desc: 'We run a soft pull that does not affect your credit score to see your options.' },
  { n: '03', title: 'Review Your Offers', desc: 'Your advisor presents personalized loan programs with exact rate quotes.' },
  { n: '04', title: 'Close and Fund', desc: 'E-sign disclosures and close from home. Most loans fund in 21 days or less.' },
]

const rates = [
  { term: '30-Year Fixed', rate: '6.25%', apr: '6.41%', monthly: '$2,985' },
  { term: '20-Year Fixed', rate: '5.99%', apr: '6.14%', monthly: '$3,592' },
  { term: '15-Year Fixed', rate: '5.62%', apr: '5.78%', monthly: '$3,987' },
]

export default function LoanProcessPage() {
  return (
    <div className="min-h-screen bg-[#060b18] text-white">
      <DemoNav siteName="ClearPath Lending" accentClass="text-blue-300" bgClass="bg-slate-950/95" />

      {/* Hero */}
      <section className="relative pt-10 min-h-screen flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-0 w-[500px] h-[400px] bg-blue-700/20 rounded-full blur-[130px] animate-float-a" />
          <div className="absolute bottom-1/4 right-0 w-[400px] h-[300px] bg-indigo-600/15 rounded-full blur-[100px] animate-float-b" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="hero-animate-1 inline-flex items-center gap-2 bg-blue-500/15 border border-blue-500/25 text-blue-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <span className="size-1.5 bg-blue-400 rounded-full" />
              Mortgage Lending Platform
            </div>
            <h1 className="hero-animate-2 text-5xl sm:text-6xl font-bold tracking-tight leading-[1.07] mb-5">
              Your Home Loan,{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Simplified
              </span>
            </h1>
            <p className="hero-animate-3 text-xl text-slate-300 leading-relaxed mb-8">
              Pre-approval in 3 minutes. Competitive rates. A dedicated advisor from application
              to close. ClearPath makes mortgages stress-free.
            </p>
            <div className="hero-animate-4 flex flex-col sm:flex-row gap-3">
              <button className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors">
                Get Pre-Approved
              </button>
              <button className="border border-white/15 text-white hover:bg-white/5 font-semibold px-7 py-3.5 rounded-xl transition-colors">
                Calculate Payment
              </button>
            </div>

            <div className="hero-animate-5 flex flex-wrap gap-4 mt-8 text-sm text-slate-400">
              {['No hard credit pull', 'NMLS Licensed', 'A+ BBB Rating'].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="text-green-400 font-bold">✓</span> {t}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-animate-3 relative rounded-2xl overflow-hidden min-h-[380px]">
            <img
              src="https://images.unsplash.com/photo-1747037941864-74595e4ff56d?auto=format&fit=crop&q=80&w=1000"
              alt="Home loan concept with keys, money, and miniature houses"
              className="absolute inset-0 w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-950/88 via-slate-900/78 to-blue-900/60" />
            <div className="relative z-10 p-6 sm:p-8">
              <MortgageMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Rate Cards */}
      <section className="py-20 bg-[#080e1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader
              eyebrow="Current Rates"
              title="Today's Loan Rates"
              subtitle="Rates updated daily. Based on a $485,000 purchase with 20% down and excellent credit."
              light
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {rates.map((r, i) => (
              <ScrollReveal key={r.term} delay={i * 90} scale>
                <div
                  className={`glass-dark rounded-2xl p-7 text-center hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(59,130,246,0.15)] transition-all duration-300 ${
                    i === 0 ? 'border-blue-500/30 ring-1 ring-blue-500/20' : ''
                  }`}
                >
                  {i === 0 && (
                    <div className="inline-block text-[11px] font-bold bg-blue-500 text-white px-2.5 py-1 rounded-full mb-4">
                      Most Popular
                    </div>
                  )}
                  <div className="text-slate-400 text-sm mb-2">{r.term}</div>
                  <div className="text-4xl font-bold text-white mb-1">{r.rate}</div>
                  <div className="text-slate-500 text-xs mb-5">APR {r.apr}</div>
                  <div className="text-2xl font-bold text-blue-300 mb-1">{r.monthly}</div>
                  <div className="text-slate-500 text-xs mb-6">/mo estimated</div>
                  <button className="w-full bg-blue-600/20 hover:bg-blue-600/40 border border-blue-500/30 text-blue-300 font-semibold py-3 rounded-xl transition-colors text-sm">
                    Apply for This Rate
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-[#060b18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader eyebrow="Why ClearPath" title="Built for Borrowers" light />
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

      {/* How It Works */}
      <section className="py-20 bg-[#080e1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-14">
            <SectionHeader eyebrow="The Process" title="How It Works" light />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <ScrollReveal key={s.n} delay={i * 100}>
                <div className="glass-dark rounded-2xl p-7 h-full">
                  <div className="text-4xl font-bold text-blue-700/50 mb-4">{s.n}</div>
                  <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Capture */}
      <section className="py-20 bg-[#060b18]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="glass-dark rounded-2xl p-8 sm:p-12">
              <SectionHeader
                eyebrow="Start Today"
                title="Get Your Free Pre-Approval"
                subtitle="No commitment. No hard credit pull. Takes about 3 minutes."
                light
              />
              <form className="mt-8 space-y-4" action="#">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                />
                <select className="w-full bg-white/5 border border-white/10 text-slate-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500">
                  <option value="">Loan Purpose</option>
                  <option>Purchase a Home</option>
                  <option>Rate Refinance</option>
                  <option>Cash-Out Refinance</option>
                </select>
                <input
                  type="text"
                  placeholder="Estimated Purchase Price"
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition-colors"
                >
                  Start My Pre-Approval
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        title="Ready to Own Your Home?"
        subtitle="Speak with a licensed advisor today. No pressure, no obligation. Just clear answers about your options."
        primaryLabel="Call Us Now"
        primaryHref="tel:+18005551234"
        secondaryLabel="Back to Portfolio"
        secondaryHref="/"
        gradientClass="from-slate-950 via-blue-950 to-slate-950"
        primaryBtnClass="bg-blue-600 hover:bg-blue-500"
      />
    </div>
  )
}
