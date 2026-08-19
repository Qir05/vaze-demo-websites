import { DemoNav } from '../components/DemoNav'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeader } from '../components/SectionHeader'
import { CTASection } from '../components/CTASection'

function PropertyMockup() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(139,92,246,0.2)] border border-white/10">
        <div className="bg-slate-800 px-4 py-3 flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="size-3 rounded-full bg-red-400/70" />
            <div className="size-3 rounded-full bg-yellow-400/70" />
            <div className="size-3 rounded-full bg-green-400/70" />
          </div>
          <div className="flex-1 bg-slate-700 rounded-md h-5 flex items-center px-3">
            <span className="text-[11px] text-slate-400 font-mono">harborrealtygroup.com/listings</span>
          </div>
        </div>

        <div className="bg-[#0a0514] p-4 space-y-3">
          {/* Main listing card */}
          <div className="rounded-xl overflow-hidden border border-white/8">
            {/* Property photo (gradient) */}
            <div className="h-40 bg-gradient-to-br from-violet-500 via-purple-600 to-indigo-700 relative">
              <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-15">🏡</div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              {/* Badges */}
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="bg-white text-violet-800 text-[10px] font-bold px-2.5 py-1 rounded-full">
                  For Sale
                </span>
                <span className="bg-violet-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                  New
                </span>
              </div>
              {/* Price */}
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                <div>
                  <div className="text-white text-xl font-bold">$1,285,000</div>
                  <div className="text-violet-200 text-xs">4 bd · 3 ba · 2,640 sqft</div>
                </div>
                <div className="size-8 rounded-full bg-white/10 border border-white/25 flex items-center justify-center text-sm">
                  🤍
                </div>
              </div>
            </div>

            {/* Card info */}
            <div className="bg-[#130d25] p-4">
              <div className="text-white font-semibold text-sm mb-1">
                142 Harborview Terrace, Newport Beach
              </div>
              <div className="text-slate-400 text-xs mb-3">Orange County, CA 92660</div>
              <div className="flex gap-3 text-xs text-slate-400 mb-4">
                <span>🏊 Pool</span>
                <span>🌳 Garden</span>
                <span>🚗 3-Car Garage</span>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 bg-violet-600 text-white text-xs font-semibold py-2 rounded-lg">
                  Schedule Tour
                </button>
                <button className="flex-1 border border-violet-500/40 text-violet-300 text-xs font-semibold py-2 rounded-lg">
                  View Details
                </button>
              </div>
            </div>
          </div>

          {/* Second mini card */}
          <div className="flex gap-3 bg-white/4 border border-white/6 rounded-xl p-3">
            <div className="w-16 h-14 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-700 shrink-0 flex items-center justify-center text-2xl opacity-80">
              🏢
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white text-sm font-semibold truncate">85 Marina Blvd, Unit 12C</div>
              <div className="text-slate-400 text-xs mb-1">2 bd · 2 ba · 1,120 sqft</div>
              <div className="text-violet-300 font-bold text-sm">$749,000</div>
            </div>
            <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold px-2 py-1 rounded-lg h-fit shrink-0">
              Open Sat
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const stats = [
  { value: '$2.4B+', label: 'Sales Volume' },
  { value: '1,200+', label: 'Homes Sold' },
  { value: '98%', label: 'List-to-Sell' },
  { value: '18 days', label: 'Avg. Time on Market' },
]

const services = [
  { icon: '🏠', title: 'Buyer Representation', desc: 'Expert guidance from pre-approval through closing. We negotiate hard to protect your investment.' },
  { icon: '📣', title: 'Listing and Selling', desc: 'Professional staging, photography, and targeted marketing to sell faster and for top dollar.' },
  { icon: '📊', title: 'Market Analysis', desc: 'Hyper-local data and comparable sales to price your property right the first time.' },
  { icon: '🏢', title: 'Luxury Estates', desc: 'Discreet marketing, global network exposure, and white-glove service for premium properties.' },
  { icon: '📦', title: 'Relocation Services', desc: 'Seamless relocation coordination for individuals, families, and corporate moves.' },
  { icon: '💼', title: 'Investment Property', desc: 'Cap rate analysis, tenant placement strategy, and portfolio growth planning for investors.' },
]

const listings = [
  {
    price: '$1,285,000',
    address: '142 Harborview Terrace',
    city: 'Newport Beach, CA',
    beds: 4, baths: 3, sqft: '2,640',
    tag: 'New Listing',
    tagColor: 'bg-violet-600 text-white',
    gradient: 'from-violet-500 to-indigo-700',
  },
  {
    price: '$749,000',
    address: '85 Marina Blvd, Unit 12C',
    city: 'Long Beach, CA',
    beds: 2, baths: 2, sqft: '1,120',
    tag: 'Open House',
    tagColor: 'bg-emerald-600 text-white',
    gradient: 'from-purple-500 to-violet-700',
  },
  {
    price: '$2,100,000',
    address: '7 Pelican Crest Drive',
    city: 'Corona Del Mar, CA',
    beds: 5, baths: 4, sqft: '4,180',
    tag: 'Price Reduced',
    tagColor: 'bg-rose-600 text-white',
    gradient: 'from-indigo-600 to-purple-800',
  },
]

export default function RealEstatePage() {
  return (
    <div className="min-h-screen bg-[#060b18] text-white">
      <DemoNav siteName="Harbor Realty Group" accentClass="text-violet-300" bgClass="bg-slate-950/95" />

      {/* Hero */}
      <section className="relative pt-10 min-h-screen flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-0 w-[500px] h-[400px] bg-violet-700/18 rounded-full blur-[130px] animate-float-a" />
          <div className="absolute bottom-1/4 right-0 w-[400px] h-[300px] bg-purple-700/15 rounded-full blur-[100px] animate-float-b" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="hero-animate-1 inline-flex items-center gap-2 bg-violet-500/15 border border-violet-500/25 text-violet-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <span className="size-1.5 bg-violet-400 rounded-full" />
              Luxury Real Estate
            </div>
            <h1 className="hero-animate-2 text-5xl sm:text-6xl font-bold tracking-tight leading-[1.07] mb-5">
              Find Your{' '}
              <span className="bg-gradient-to-r from-violet-400 to-purple-300 bg-clip-text text-transparent">
                Perfect Home
              </span>
            </h1>
            <p className="hero-animate-3 text-xl text-slate-300 leading-relaxed mb-8">
              Harbor Realty connects buyers and sellers across Southern California&apos;s most
              desirable neighborhoods. Expert agents. Exceptional results.
            </p>
            <div className="hero-animate-4 flex flex-col sm:flex-row gap-3">
              <button className="bg-violet-600 hover:bg-violet-500 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors">
                Browse Listings
              </button>
              <button className="border border-white/15 text-white hover:bg-white/5 font-semibold px-7 py-3.5 rounded-xl transition-colors">
                Free Home Valuation
              </button>
            </div>

            <div className="hero-animate-5 flex flex-wrap gap-4 mt-8 text-sm text-slate-400">
              {['Top 1% SoCal agents', 'No upfront fees', '24/7 availability'].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="text-violet-400 font-bold">✓</span> {t}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-animate-3 relative rounded-2xl overflow-hidden min-h-[380px]">
            <img
              src="https://images.unsplash.com/photo-1741156386380-0236c72eb6f9?auto=format&fit=crop&q=80&w=1000"
              alt="House keys handed over inside a bright modern home"
              className="absolute inset-0 w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-violet-950/88 via-purple-950/75 to-indigo-900/60" />
            <div className="relative z-10 p-6 sm:p-8">
              <PropertyMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-14 bg-violet-900/30 border-y border-violet-800/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 80}>
                <div>
                  <div className="text-3xl font-bold text-white mb-1">{s.value}</div>
                  <div className="text-slate-400 text-sm">{s.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-20 bg-[#080e1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader eyebrow="Featured Listings" title="Properties You'll Love" light />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {listings.map((l, i) => (
              <ScrollReveal key={l.address} delay={i * 90} scale>
                <div className="glass-dark rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(139,92,246,0.2)] transition-all duration-300">
                  {/* Photo */}
                  <div className={`h-44 bg-gradient-to-br ${l.gradient} relative`}>
                    <div className="absolute inset-0 flex items-center justify-center text-5xl opacity-15">🏡</div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${l.tagColor}`}>
                        {l.tag}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 text-white font-bold text-xl">{l.price}</div>
                  </div>
                  {/* Info */}
                  <div className="p-5">
                    <div className="text-white font-bold text-sm mb-0.5">{l.address}</div>
                    <div className="text-slate-500 text-xs mb-3">{l.city}</div>
                    <div className="flex gap-4 text-xs text-slate-400 mb-4">
                      <span>{l.beds} bd</span>
                      <span>{l.baths} ba</span>
                      <span>{l.sqft} sqft</span>
                    </div>
                    <button className="w-full bg-violet-600/20 hover:bg-violet-600/40 border border-violet-500/30 text-violet-300 font-semibold py-2.5 rounded-xl transition-colors text-sm">
                      Schedule a Tour
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-[#060b18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader eyebrow="Our Services" title="Full-Service Real Estate" light />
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

      {/* CMA Form */}
      <section className="py-20 bg-[#080e1f]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="glass-dark rounded-2xl p-8 sm:p-12">
              <SectionHeader
                eyebrow="Free Report"
                title="What's Your Home Worth?"
                subtitle="Get a free Comparative Market Analysis from a top Harbor Realty agent."
                light
              />
              <form className="mt-8 space-y-4" action="#">
                <input
                  type="text"
                  placeholder="Property Address"
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-500"
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="City"
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-500"
                  />
                  <input
                    type="text"
                    placeholder="State"
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-500"
                  />
                  <input
                    type="text"
                    placeholder="ZIP Code"
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-500"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-500"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-500"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-500"
                />
                <button
                  type="submit"
                  className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-4 rounded-xl transition-colors"
                >
                  Request Free CMA Report
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        title="Ready to Make a Move?"
        subtitle="Speak with a Harbor Realty agent today. Listings, tours, and valuations are always free."
        primaryLabel="Contact an Agent"
        primaryHref="tel:+18005554321"
        secondaryLabel="Back to Portfolio"
        secondaryHref="/"
        gradientClass="from-slate-950 via-violet-950 to-slate-950"
        primaryBtnClass="bg-violet-600 hover:bg-violet-500"
      />
    </div>
  )
}
