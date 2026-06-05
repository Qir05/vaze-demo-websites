import { DemoNav } from '../components/DemoNav'
import { PhotoHero } from '../components/PhotoHero'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeader } from '../components/SectionHeader'
import { ServiceGrid } from '../components/ServiceGrid'
import { LeadCaptureCard } from '../components/LeadCaptureCard'
import { CTASection } from '../components/CTASection'

const services: Parameters<typeof ServiceGrid>[0]['services'] = [
  { icon: '🏗️', title: 'Residential Construction', desc: 'Custom single-family and multi-unit residential builds, from foundation to final walkthrough.' },
  { icon: '🏢', title: 'Commercial Projects', desc: 'Office buildings, retail centers, and mixed-use developments built on schedule and within budget.' },
  { icon: '🔨', title: 'Home Renovations', desc: 'Full kitchen and bath remodels, ADU additions, and structural upgrades with minimal disruption.' },
  { icon: '📋', title: 'Project Management', desc: 'End-to-end coordination of subcontractors, permits, inspections, and timeline milestones.' },
  { icon: '🗺️', title: 'Site Planning', desc: 'Grading, utility layout, access road design, and site preparation for any build type.' },
  { icon: '✏️', title: 'Design-Build', desc: 'Integrated design and construction under one contract for faster delivery and fewer surprises.' },
]

const steps = [
  { n: '01', title: 'Site Assessment', desc: 'We visit your site, review plans, and identify any constraints or opportunities up front.' },
  { n: '02', title: 'Custom Estimate', desc: 'A detailed itemized quote is delivered within 5 business days. No hidden costs.' },
  { n: '03', title: 'Build Phase', desc: 'Licensed crews execute with precision. Weekly progress reports keep you informed throughout.' },
  { n: '04', title: 'Final Handover', desc: 'Full inspection walkthrough, punch list completion, and one-year workmanship warranty.' },
]

const credentials = [
  { value: '500+', label: 'Projects Completed' },
  { value: '15 yrs', label: 'In Business' },
  { value: '100%', label: 'Licensed and Bonded' },
  { value: '4.9 / 5', label: 'Client Rating' },
]

export default function ConstructionPage() {
  return (
    <div className="min-h-screen bg-[#0e0e10] text-white">
      <DemoNav siteName="SummitBuild Contractors" accentClass="text-orange-300" bgClass="bg-neutral-950/95" />

      {/* Hero */}
      <PhotoHero
        src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1600"
        alt="Construction team standing on an active building site"
        overlay="bg-gradient-to-r from-neutral-950/95 via-neutral-900/85 to-orange-950/50"
        className="pt-10 min-h-screen"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-32">
          <div className="max-w-2xl">
            <div className="hero-animate-1 inline-flex items-center gap-2 bg-orange-500/15 border border-orange-500/25 text-orange-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <span className="size-1.5 bg-orange-400 rounded-full" />
              Licensed · Bonded · Insured
            </div>
            <h1 className="hero-animate-2 text-5xl sm:text-6xl font-extrabold tracking-tight leading-[1.05] mb-6">
              Built Right.
              <br />
              <span className="text-orange-400">Delivered On Time.</span>
            </h1>
            <p className="hero-animate-3 text-xl text-neutral-300 leading-relaxed mb-10">
              SummitBuild brings 15 years of construction excellence to every residential and
              commercial project. We build with precision, communicate with clarity, and stand
              behind every square foot.
            </p>
            <div className="hero-animate-4 flex flex-col sm:flex-row gap-3">
              <button className="bg-orange-500 hover:bg-orange-400 text-white font-bold px-7 py-3.5 rounded-xl transition-colors">
                Request an Estimate
              </button>
              <button className="border border-white/20 text-white hover:bg-white/8 font-semibold px-7 py-3.5 rounded-xl transition-colors">
                View Our Projects
              </button>
            </div>
            <div className="hero-animate-5 flex flex-wrap gap-5 mt-10 text-sm text-neutral-400">
              {['Free on-site estimates', 'One-year warranty', 'State-licensed crew'].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="text-orange-400 font-bold">✓</span> {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </PhotoHero>

      {/* Credentials */}
      <section className="py-14 bg-orange-950/20 border-y border-orange-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {credentials.map((c, i) => (
              <ScrollReveal key={c.label} delay={i * 80}>
                <div>
                  <div className="text-3xl font-bold text-orange-400 mb-1">{c.value}</div>
                  <div className="text-neutral-400 text-sm">{c.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-[#0e0e10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader eyebrow="What We Build" title="Full Scope Construction Services" light />
          </ScrollReveal>
          <ServiceGrid services={services} dark />
        </div>
      </section>

      {/* Photo strip */}
      <section className="relative h-72 sm:h-96 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1600"
          alt="Active construction site with crew and scaffolding"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-neutral-950/40 to-transparent" />
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <ScrollReveal>
              <div className="max-w-lg">
                <p className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                  Every project gets the same commitment: on-site leadership, daily quality checks, and zero shortcuts.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-[#121212]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-14">
            <SectionHeader eyebrow="Our Process" title="From Blueprint to Handover" light />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <ScrollReveal key={s.n} delay={i * 100}>
                <div className="glass-dark rounded-2xl p-7 h-full border-t-2 border-orange-500/40">
                  <div className="text-4xl font-bold text-orange-800/50 mb-4">{s.n}</div>
                  <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Estimate Form */}
      <section className="py-20 bg-[#0e0e10]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <LeadCaptureCard
              eyebrow="Free Estimate"
              title="Request a Project Estimate"
              subtitle="Tell us about your project. We'll provide a detailed quote within 5 business days at no charge."
              buttonLabel="Submit Estimate Request"
              buttonClass="bg-orange-500 hover:bg-orange-400"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="First Name" className="w-full bg-white/5 border border-white/10 text-white placeholder-neutral-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500" />
                <input type="text" placeholder="Last Name" className="w-full bg-white/5 border border-white/10 text-white placeholder-neutral-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500" />
              </div>
              <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 text-white placeholder-neutral-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500" />
              <input type="tel" placeholder="Phone Number" className="w-full bg-white/5 border border-white/10 text-white placeholder-neutral-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500" />
              <select className="w-full bg-white/5 border border-white/10 text-neutral-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500">
                <option value="">Project Type</option>
                <option>Residential New Build</option>
                <option>Commercial Construction</option>
                <option>Home Renovation</option>
                <option>ADU or Addition</option>
                <option>Design-Build</option>
                <option>Other</option>
              </select>
              <select className="w-full bg-white/5 border border-white/10 text-neutral-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500">
                <option value="">Estimated Project Size</option>
                <option>Under 1,000 sqft</option>
                <option>1,000 to 3,000 sqft</option>
                <option>3,000 to 10,000 sqft</option>
                <option>10,000 sqft or more</option>
              </select>
              <textarea
                placeholder="Describe your project..."
                rows={3}
                className="w-full bg-white/5 border border-white/10 text-white placeholder-neutral-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500 resize-none"
              />
            </LeadCaptureCard>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        title="Ready to Break Ground?"
        subtitle="Call SummitBuild today for a free on-site assessment. We serve the greater metro region with crews ready to start."
        primaryLabel="Call SummitBuild"
        primaryHref="tel:+18005552222"
        secondaryLabel="Back to Portfolio"
        secondaryHref="/"
        gradientClass="from-neutral-950 via-orange-950 to-neutral-950"
        primaryBtnClass="bg-orange-500 hover:bg-orange-400"
      />
    </div>
  )
}
