import { DemoNav } from '../components/DemoNav'
import { PhotoHero } from '../components/PhotoHero'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeader } from '../components/SectionHeader'
import { LeadCaptureCard } from '../components/LeadCaptureCard'
import { CTASection } from '../components/CTASection'

const services = [
  { icon: '✨', title: 'Custom Facials', price: 'From $95', desc: 'Personalized skin analysis and a targeted facial treatment using organic, clean-beauty products.' },
  { icon: '👁️', title: 'Brow and Lash', price: 'From $45', desc: 'Precision brow shaping, tinting, and lash lift and tint services using dermatologist-approved products.' },
  { icon: '🤲', title: 'Therapeutic Massage', price: 'From $85', desc: 'Swedish, deep tissue, and hot stone massages to reduce tension and restore full-body balance.' },
  { icon: '🔬', title: 'Skin Consultation', price: '$45', desc: 'One-on-one session with a licensed esthetician. Credit applied toward your first treatment.' },
  { icon: '🛁', title: 'Body Treatments', price: 'From $120', desc: 'Detoxifying body wraps, exfoliating scrubs, and hydration treatments for head-to-toe luminosity.' },
  { icon: '💎', title: 'Luma Memberships', price: 'From $149/mo', desc: 'Monthly members enjoy priority booking, exclusive discounts, and one complimentary treatment per month.' },
]

const packages = [
  {
    name: 'Radiance Package',
    includes: ['Custom Facial (60 min)', 'Brow Shaping', 'Skin Consultation'],
    original: '$185',
    price: '$155',
    savings: 'Save $30',
    highlight: false,
  },
  {
    name: 'Glow Day',
    includes: ['Signature Facial (75 min)', 'Full Body Scrub', 'Scalp Massage', 'Complimentary Tea Service'],
    original: '$335',
    price: '$285',
    savings: 'Save $50',
    highlight: true,
  },
  {
    name: 'VIP Experience',
    includes: ['Premium Facial (90 min)', 'Hot Stone Massage (60 min)', 'Brow and Lash Service', 'Champagne on Arrival'],
    original: '$475',
    price: '$395',
    savings: 'Save $80',
    highlight: false,
  },
]

export default function SalonSpaPage() {
  return (
    <div className="min-h-screen bg-[#f9f5f0] text-slate-800">
      <DemoNav siteName="Luma Skin and Spa" accentClass="text-rose-400" bgClass="bg-stone-900/95" />

      {/* Hero */}
      <PhotoHero
        src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=1600"
        alt="Client receiving a skincare facial treatment at a spa"
        overlay="bg-gradient-to-r from-stone-950/90 via-stone-900/75 to-rose-950/40"
        className="pt-10 min-h-screen"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-32">
          <div className="max-w-2xl">
            <div className="hero-animate-1 inline-flex items-center gap-2 bg-rose-500/15 border border-rose-400/25 text-rose-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <span className="size-1.5 bg-rose-400 rounded-full" />
              New Client Special: 20% Off First Visit
            </div>
            <h1 className="hero-animate-2 text-5xl sm:text-6xl font-bold tracking-tight leading-[1.07] mb-6 text-white">
              Reveal Your{' '}
              <span className="bg-gradient-to-r from-rose-300 to-amber-300 bg-clip-text text-transparent">
                Most Radiant Self
              </span>
            </h1>
            <p className="hero-animate-3 text-xl text-stone-200 leading-relaxed mb-10">
              Luma Skin and Spa is a luxury wellness studio offering bespoke facial treatments,
              therapeutic massage, and precision brow services in a private, serene environment.
            </p>
            <div className="hero-animate-4 flex flex-col sm:flex-row gap-3">
              <button className="bg-rose-500 hover:bg-rose-400 text-white font-bold px-7 py-3.5 rounded-xl transition-colors">
                Book an Appointment
              </button>
              <button className="border border-white/25 text-white hover:bg-white/10 font-semibold px-7 py-3.5 rounded-xl transition-colors">
                Explore Services
              </button>
            </div>
            <div className="hero-animate-5 flex flex-wrap gap-5 mt-10 text-sm text-stone-300">
              {['Licensed Estheticians', 'Organic and Clean Products', 'Private Treatment Rooms'].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="text-rose-400">✓</span> {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </PhotoHero>

      {/* Services */}
      <section className="py-20 bg-[#f9f5f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader
              eyebrow="Our Services"
              title="Tailored Treatments for Every Skin and Soul"
              subtitle="Each service is customized to your skin type, concern, and wellness goals."
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 70}>
                <div className="bg-white rounded-2xl p-6 h-full border border-stone-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                  <div className="text-3xl mb-4">{s.icon}</div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-bold text-slate-800 text-base">{s.title}</h3>
                    <span className="text-rose-500 font-semibold text-sm shrink-0">{s.price}</span>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Photo strip */}
      <section className="relative h-64 sm:h-80 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=1600"
          alt="Tranquil spa treatment room with soft lighting"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-stone-950/20 to-stone-950/70" />
        <div className="absolute bottom-8 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <ScrollReveal>
              <p className="text-white text-xl sm:text-2xl font-light max-w-lg">
                Every treatment is a ritual. Every client is an individual.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader
              eyebrow="Signature Packages"
              title="Curated Wellness Experiences"
              subtitle="Combine your favorite services and save. Packages are fully customizable."
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {packages.map((pkg, i) => (
              <ScrollReveal key={pkg.name} delay={i * 90} scale>
                <div className={`rounded-2xl p-7 h-full flex flex-col ${
                  pkg.highlight
                    ? 'bg-gradient-to-b from-rose-50 to-white border-2 border-rose-200 shadow-lg'
                    : 'bg-stone-50 border border-stone-100 shadow-sm'
                }`}>
                  {pkg.highlight && (
                    <div className="text-[11px] font-bold bg-rose-500 text-white px-2.5 py-1 rounded-full mb-4 self-start">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-slate-800 font-bold text-lg mb-4">{pkg.name}</h3>
                  <ul className="space-y-2 mb-6 flex-1">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="text-rose-400 font-bold shrink-0">✓</span> {item}
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-stone-200 pt-5 mt-2">
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-2xl font-bold text-slate-800">{pkg.price}</span>
                      <span className="text-slate-400 line-through text-sm">{pkg.original}</span>
                    </div>
                    <div className="text-rose-500 text-xs font-semibold mb-4">{pkg.savings}</div>
                    <button className={`w-full font-semibold py-3 rounded-xl transition-colors text-sm ${
                      pkg.highlight
                        ? 'bg-rose-500 hover:bg-rose-400 text-white'
                        : 'border border-stone-300 text-slate-700 hover:bg-stone-100'
                    }`}>
                      Book This Package
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Booking form */}
      <section className="py-20 bg-stone-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <LeadCaptureCard
              eyebrow="Book Now"
              title="Schedule Your Appointment"
              subtitle="New clients receive 20% off their first visit. We'll confirm your time within the hour."
              buttonLabel="Request Appointment"
              buttonClass="bg-rose-500 hover:bg-rose-400"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="First Name" className="w-full bg-white/5 border border-white/10 text-white placeholder-stone-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-400" />
                <input type="text" placeholder="Last Name" className="w-full bg-white/5 border border-white/10 text-white placeholder-stone-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-400" />
              </div>
              <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 text-white placeholder-stone-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-400" />
              <input type="tel" placeholder="Phone Number" className="w-full bg-white/5 border border-white/10 text-white placeholder-stone-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-400" />
              <select className="w-full bg-white/5 border border-white/10 text-stone-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-400">
                <option value="">Select a Service or Package</option>
                {services.map((s) => <option key={s.title}>{s.title}</option>)}
                <option disabled>---</option>
                {packages.map((p) => <option key={p.name}>{p.name}</option>)}
              </select>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="date" className="w-full bg-white/5 border border-white/10 text-stone-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-400" />
                <select className="w-full bg-white/5 border border-white/10 text-stone-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-400">
                  <option value="">Preferred Time</option>
                  {['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'].map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
            </LeadCaptureCard>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        title="Your Glow Awaits"
        subtitle="New clients receive 20% off. Gift cards available. Membership plans starting at $149 per month."
        primaryLabel="Book Your Visit"
        primaryHref="tel:+18005554444"
        secondaryLabel="Back to Portfolio"
        secondaryHref="/"
        gradientClass="from-stone-950 via-rose-950 to-stone-950"
        primaryBtnClass="bg-rose-500 hover:bg-rose-400"
      />
    </div>
  )
}
