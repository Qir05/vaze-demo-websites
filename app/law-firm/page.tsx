import { DemoNav } from '../components/DemoNav'
import { PhotoHero } from '../components/PhotoHero'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeader } from '../components/SectionHeader'
import { ServiceGrid } from '../components/ServiceGrid'
import { LeadCaptureCard } from '../components/LeadCaptureCard'
import { CTASection } from '../components/CTASection'

const practices: Parameters<typeof ServiceGrid>[0]['services'] = [
  { icon: '🏢', title: 'Business Law', desc: 'Entity formation, mergers, acquisitions, shareholder agreements, and ongoing business counsel.' },
  { icon: '📜', title: 'Estate Planning', desc: 'Wills, trusts, healthcare directives, and comprehensive estate protection for your family.' },
  { icon: '🏠', title: 'Real Estate Law', desc: 'Purchase and sale contracts, title disputes, landlord-tenant matters, and zoning compliance.' },
  { icon: '📋', title: 'Contracts', desc: 'Drafting, review, and negotiation of commercial agreements and employment contracts.' },
  { icon: '⚖️', title: 'Civil Litigation', desc: 'Experienced courtroom representation in business disputes, breach of contract, and civil claims.' },
  { icon: '👨‍👩‍👧', title: 'Family Law', desc: 'Divorce, child custody, support arrangements, and protective orders handled with care and clarity.' },
]

const steps = [
  { n: '01', title: 'Free Consultation', desc: 'Schedule a 30-minute confidential call with one of our attorneys at no charge.' },
  { n: '02', title: 'Case Review', desc: 'We analyze your situation, review relevant documents, and outline your legal options clearly.' },
  { n: '03', title: 'Strategy Development', desc: 'Your attorney builds a customized legal strategy aligned to your goals and timeline.' },
  { n: '04', title: 'Resolution', desc: 'We represent you through negotiation, mediation, or court to achieve the best outcome.' },
]

const attorneys = [
  { initials: 'JS', name: 'James K. Sterling', title: 'Managing Partner', focus: 'Business Law and Civil Litigation', years: '28 years' },
  { initials: 'RT', name: 'Rebecca Torres', title: 'Partner', focus: 'Estate Planning and Family Law', years: '18 years' },
  { initials: 'MC', name: 'Michael Chen', title: 'Associate Attorney', focus: 'Real Estate and Contract Law', years: '12 years' },
]

export default function LawFirmPage() {
  return (
    <div className="min-h-screen bg-[#080c1a] text-white">
      <DemoNav siteName="Sterling Legal Group" accentClass="text-amber-300" bgClass="bg-slate-950/95" />

      {/* Hero */}
      <PhotoHero
        src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1600"
        alt="Modern glass office hallway for a professional law firm"
        overlay="bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-900/50"
        className="pt-10 min-h-screen"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-32">
          <div className="max-w-2xl">
            <div className="hero-animate-1 inline-flex items-center gap-2 bg-amber-500/15 border border-amber-500/25 text-amber-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <span className="size-1.5 bg-amber-400 rounded-full" />
              100+ Years Combined Experience
            </div>

            <div className="hero-animate-2 flex items-center gap-3 mb-6">
              <div className="h-px flex-none w-10 bg-amber-500/60" />
              <span className="text-amber-400/80 text-xs font-bold uppercase tracking-[0.2em]">
                Sterling Legal Group
              </span>
            </div>

            <h1 className="hero-animate-2 text-5xl sm:text-6xl font-bold tracking-tight leading-[1.07] mb-6">
              Legal Strategy That{' '}
              <span className="text-amber-400">Protects</span>{' '}
              What Matters Most
            </h1>

            <p className="hero-animate-3 text-xl text-slate-300 leading-relaxed mb-10">
              Sterling Legal Group provides senior-level legal counsel to individuals, families,
              and businesses across every stage of growth. Results-driven, confidential, and
              always in your corner.
            </p>

            <div className="hero-animate-4 flex flex-col sm:flex-row gap-3">
              <button className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-7 py-3.5 rounded-xl transition-colors">
                Schedule Free Consultation
              </button>
              <button className="border border-white/20 text-white hover:bg-white/8 font-semibold px-7 py-3.5 rounded-xl transition-colors">
                Meet Our Attorneys
              </button>
            </div>

            <div className="hero-animate-5 flex flex-wrap gap-5 mt-10 text-sm text-slate-400">
              {['State Bar Certified', '95% Case Success Rate', 'Confidential and Discrete'].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="text-amber-400 font-bold">✓</span> {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </PhotoHero>

      {/* Trust stats */}
      <section className="py-14 bg-amber-950/20 border-y border-amber-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '3,200+', label: 'Cases Resolved' },
              { value: '95%', label: 'Success Rate' },
              { value: '100+', label: 'Years Combined' },
              { value: '$480M+', label: 'Recovered for Clients' },
            ].map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 80}>
                <div>
                  <div className="text-3xl font-bold text-amber-400 mb-1">{s.value}</div>
                  <div className="text-slate-400 text-sm">{s.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="py-20 bg-[#080c1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader eyebrow="Practice Areas" title="Comprehensive Legal Services" light />
          </ScrollReveal>
          <ServiceGrid services={practices} dark />
        </div>
      </section>

      {/* Photo break with quote */}
      <section className="relative py-28 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1600"
          alt="Professional law firm office"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/80" />
        <ScrollReveal className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-amber-400 text-4xl mb-6">⚖️</div>
          <blockquote className="text-2xl sm:text-3xl font-light text-white leading-relaxed mb-6">
            &ldquo;Justice is not a destination. It is a process, and we walk every step of it with you.&rdquo;
          </blockquote>
          <cite className="text-amber-400 text-sm font-semibold not-italic">
            James K. Sterling, Managing Partner
          </cite>
        </ScrollReveal>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-[#080e1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-14">
            <SectionHeader eyebrow="Our Process" title="From First Call to Resolution" light />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <ScrollReveal key={s.n} delay={i * 100}>
                <div className="glass-dark rounded-2xl p-7 h-full border-l-2 border-amber-500/40">
                  <div className="text-4xl font-bold text-amber-800/50 mb-4">{s.n}</div>
                  <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Attorneys */}
      <section className="py-20 bg-[#060b18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader eyebrow="Our Team" title="Experienced Legal Professionals" light />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {attorneys.map((a, i) => (
              <ScrollReveal key={a.name} delay={i * 100} scale>
                <div className="glass-dark rounded-2xl p-8 text-center hover:-translate-y-1 transition-all duration-300">
                  <div className="size-20 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-2xl font-bold text-white mx-auto mb-5">
                    {a.initials}
                  </div>
                  <h3 className="text-white font-bold text-lg mb-1">{a.name}</h3>
                  <div className="text-amber-400 text-sm font-semibold mb-2">{a.title}</div>
                  <div className="text-slate-500 text-xs mb-3">{a.focus}</div>
                  <div className="text-slate-400 text-xs">{a.years} experience</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section className="py-20 bg-[#080e1f]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <LeadCaptureCard
              eyebrow="Free Consultation"
              title="Schedule Your Confidential Case Review"
              subtitle="No obligation. Speak directly with an attorney. We respond within 2 business hours."
              buttonLabel="Request Free Consultation"
              buttonClass="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="First Name" className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500" />
                <input type="text" placeholder="Last Name" className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500" />
              </div>
              <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500" />
              <input type="tel" placeholder="Phone Number" className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500" />
              <select className="w-full bg-white/5 border border-white/10 text-slate-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500">
                <option value="">Select Practice Area</option>
                {practices.map((p) => <option key={p.title}>{p.title}</option>)}
              </select>
              <textarea
                placeholder="Brief description of your legal matter..."
                rows={4}
                className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 resize-none"
              />
            </LeadCaptureCard>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        title="Get Experienced Legal Counsel"
        subtitle="Sterling Legal Group has represented clients across California for over three decades. Your first consultation is always free."
        primaryLabel="Call Our Offices"
        primaryHref="tel:+18005551111"
        secondaryLabel="Back to Portfolio"
        secondaryHref="/"
        gradientClass="from-slate-950 via-amber-950 to-slate-950"
        primaryBtnClass="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold"
      />
    </div>
  )
}
