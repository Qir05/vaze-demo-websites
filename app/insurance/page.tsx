import { DemoNav } from '../components/DemoNav'
import { PhotoHero } from '../components/PhotoHero'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeader } from '../components/SectionHeader'
import { ServiceGrid } from '../components/ServiceGrid'
import { LeadCaptureCard } from '../components/LeadCaptureCard'
import { CTASection } from '../components/CTASection'

const coverages: Parameters<typeof ServiceGrid>[0]['services'] = [
  { icon: '🏠', title: 'Home Insurance', desc: 'Comprehensive dwelling, personal property, and liability coverage for homeowners and renters.' },
  { icon: '🚗', title: 'Auto Insurance', desc: 'Collision, comprehensive, liability, and roadside assistance for individuals and families.' },
  { icon: '🏢', title: 'Business Insurance', desc: 'General liability, commercial property, and business interruption for operations of all sizes.' },
  { icon: '❤️', title: 'Life Insurance', desc: "Term, whole, and universal life policies designed to secure your family's financial future." },
  { icon: '🏥', title: 'Health Insurance', desc: 'Individual and group health plans with flexible deductibles, networks, and prescription coverage.' },
  { icon: '🚛', title: 'Commercial Auto', desc: 'Fleet coverage for company vehicles, delivery drivers, and commercial transportation risks.' },
]

const steps = [
  { n: '01', title: 'Select Coverage', desc: 'Choose from home, auto, health, life, business, or bundle multiple policies for maximum savings.' },
  { n: '02', title: 'Enter Your Details', desc: 'A short, secure form captures the information we need to generate accurate options for you.' },
  { n: '03', title: 'Compare Plans', desc: 'A licensed advisor reviews your needs and presents 3 to 5 tailored plans with side-by-side pricing.' },
  { n: '04', title: 'Choose and Enroll', desc: 'Pick your plan, review your documents, and your coverage begins as early as the next business day.' },
]

const reasons = [
  { icon: '🏅', title: 'A+ AM Best Rating', desc: 'Recognized as financially stable and dependable for our clients over 40 consecutive years.' },
  { icon: '🗺️', title: 'Licensed in All 50 States', desc: 'One relationship, coast to coast. ShieldPoint serves individuals and businesses nationwide.' },
  { icon: '⚡', title: 'Claims in 24 Hours', desc: 'File online or by phone and receive an acknowledgment and adjuster assignment within one business day.' },
  { icon: '💸', title: 'No Hidden Fees', desc: 'Transparent pricing with no enrollment fees, no cancellation penalties, and no surprise surcharges.' },
]

export default function InsurancePage() {
  return (
    <div className="min-h-screen bg-[#060d1e] text-white">
      <DemoNav siteName="ShieldPoint Insurance" accentClass="text-blue-300" bgClass="bg-slate-950/95" />

      {/* Hero */}
      <PhotoHero
        src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1600"
        alt="Business insurance planning meeting with laptops and documents"
        overlay="bg-gradient-to-r from-slate-950/95 via-blue-950/85 to-slate-900/60"
        className="pt-10 min-h-screen"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-32">
          <div className="max-w-2xl">
            <div className="hero-animate-1 inline-flex items-center gap-2 bg-blue-500/15 border border-blue-500/25 text-blue-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <span className="size-1.5 bg-blue-400 rounded-full" />
              Trusted by 50,000+ Clients Nationwide
            </div>
            <h1 className="hero-animate-2 text-5xl sm:text-6xl font-bold tracking-tight leading-[1.07] mb-6">
              Protection You Can{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Count On
              </span>
            </h1>
            <p className="hero-animate-3 text-xl text-slate-300 leading-relaxed mb-10">
              ShieldPoint Insurance delivers clear, affordable coverage for home, auto, health,
              life, and business. Real advisors. Fast claims. Zero hidden fees.
            </p>
            <div className="hero-animate-4 flex flex-col sm:flex-row gap-3">
              <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-7 py-3.5 rounded-xl transition-colors">
                Get a Free Quote
              </button>
              <button className="border border-white/20 text-white hover:bg-white/8 font-semibold px-7 py-3.5 rounded-xl transition-colors">
                Explore Coverage
              </button>
            </div>
            <div className="hero-animate-5 flex flex-wrap gap-5 mt-10 text-sm text-slate-400">
              {['A+ AM Best Rating', 'Licensed in All 50 States', 'Claims in 24 hrs'].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="text-blue-400 font-bold">✓</span> {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </PhotoHero>

      {/* Stats */}
      <section className="py-14 bg-blue-950/20 border-y border-blue-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '50K+', label: 'Policies Active' },
              { value: '40 yrs', label: 'In Business' },
              { value: '98%', label: 'Claims Satisfaction' },
              { value: '$2.4B+', label: 'Claims Paid Out' },
            ].map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 80}>
                <div>
                  <div className="text-3xl font-bold text-blue-300 mb-1">{s.value}</div>
                  <div className="text-slate-400 text-sm">{s.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Types */}
      <section className="py-20 bg-[#060d1e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader eyebrow="Coverage Options" title="One Provider. Complete Coverage." light />
          </ScrollReveal>
          <ServiceGrid services={coverages} dark />
        </div>
      </section>

      {/* Photo section */}
      <section className="relative py-28 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1600"
          alt="Insurance advisor reviewing policy documents with client"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-950/85" />
        <ScrollReveal className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-2xl sm:text-3xl font-light text-white leading-relaxed">
            &ldquo;Peace of mind is not a luxury. It is the foundation that lets you focus on what matters most.&rdquo;
          </p>
          <div className="mt-6 text-blue-300 text-sm font-semibold">ShieldPoint Insurance</div>
        </ScrollReveal>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-[#080e1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-14">
            <SectionHeader eyebrow="The Quote Process" title="Coverage in 4 Simple Steps" light />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <ScrollReveal key={s.n} delay={i * 100}>
                <div className="glass-dark rounded-2xl p-7 h-full">
                  <div className="text-4xl font-bold text-blue-800/50 mb-4">{s.n}</div>
                  <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why ShieldPoint */}
      <section className="py-20 bg-[#060d1e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader eyebrow="Why ShieldPoint" title="The ShieldPoint Difference" light />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {reasons.map((r, i) => (
              <ScrollReveal key={r.title} delay={i * 80}>
                <div className="glass-dark rounded-2xl p-7 flex gap-5 hover:-translate-y-0.5 transition-all duration-200">
                  <div className="text-3xl shrink-0">{r.icon}</div>
                  <div>
                    <h3 className="text-white font-bold text-base mb-2">{r.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{r.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section className="py-20 bg-[#080e1f]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <LeadCaptureCard
              eyebrow="Free Quote"
              title="Get Your Free Insurance Quote"
              subtitle="No obligation. A licensed advisor will reach out within one business day with your options."
              buttonLabel="Request My Free Quote"
              buttonClass="bg-blue-600 hover:bg-blue-500"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="First Name" className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500" />
                <input type="text" placeholder="Last Name" className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500" />
              </div>
              <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500" />
              <input type="tel" placeholder="Phone Number" className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500" />
              <select className="w-full bg-white/5 border border-white/10 text-slate-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500">
                <option value="">Coverage Type Needed</option>
                {coverages.map((c) => <option key={c.title}>{c.title}</option>)}
                <option>Bundle (Multiple Types)</option>
              </select>
              <input type="text" placeholder="ZIP Code" className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500" />
            </LeadCaptureCard>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        title="Protect What Matters Most"
        subtitle="Free quotes. No commitment. A ShieldPoint advisor is ready to help you find the right plan."
        primaryLabel="Get a Free Quote"
        primaryHref="tel:+18005555555"
        secondaryLabel="Back to Portfolio"
        secondaryHref="/"
        gradientClass="from-slate-950 via-blue-950 to-slate-950"
        primaryBtnClass="bg-blue-600 hover:bg-blue-500"
      />
    </div>
  )
}
