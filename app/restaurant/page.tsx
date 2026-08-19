import { DemoNav } from '../components/DemoNav'
import { PhotoHero } from '../components/PhotoHero'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeader } from '../components/SectionHeader'
import { CTASection } from '../components/CTASection'

const menuItems = [
  { name: 'Wood-Fired Ribeye', price: '$58', desc: '12 oz prime cut, truffle butter, charred asparagus, fingerling potatoes', tag: 'Signature' },
  { name: 'Seared Atlantic Salmon', price: '$42', desc: 'Lemon beurre blanc, wild rice pilaf, seasonal market vegetables', tag: '' },
  { name: 'Ember Half Chicken', price: '$36', desc: 'Free-range, herb jus, roasted garlic mash, broccolini', tag: 'Chef Pick' },
  { name: 'Short Rib Pappardelle', price: '$44', desc: '48-hour braised short rib, house-made pasta, parmesan broth, microgreens', tag: '' },
  { name: 'Seasonal Truffle Risotto', price: '$38', desc: "Chef's daily risotto, aged parmesan, black truffle oil, fresh herbs", tag: '' },
  { name: 'Roasted Cauliflower', price: '$32', desc: 'Miso glaze, tahini, pomegranate molasses, mixed herbs', tag: 'Vegan' },
]

const reviews = [
  { name: 'Samantha P.', rating: 5, text: 'The ribeye was absolutely perfect. Best dining experience we have had in the city. We will definitely be back for our anniversary.' },
  { name: 'Marcus D.', rating: 5, text: 'Everything from the lighting to the service to the pasta dish was on point. Ember Table raised the bar.' },
  { name: 'Janelle R.', rating: 5, text: 'Booked the private dining room for a corporate dinner and it was flawless. The team handled every detail professionally.' },
]

export default function RestaurantPage() {
  return (
    <div className="min-h-screen bg-[#0f0a06] text-white">
      <DemoNav siteName="Ember Table Bistro" accentClass="text-amber-300" bgClass="bg-stone-950/95" />

      {/* Hero */}
      <PhotoHero
        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1600"
        alt="Modern restaurant interior with warm seating and dining tables"
        overlay="bg-gradient-to-r from-stone-950/92 via-stone-900/80 to-stone-900/50"
        className="pt-10 min-h-screen"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-32">
          <div className="max-w-2xl">
            <div className="hero-animate-1 inline-flex items-center gap-2 bg-amber-500/15 border border-amber-500/25 text-amber-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <span className="size-1.5 bg-amber-400 rounded-full" />
              Reservations Now Open
            </div>
            <h1 className="hero-animate-2 text-5xl sm:text-6xl font-bold tracking-tight leading-[1.07] mb-6">
              Where Every Meal
              <br />
              <span className="text-amber-400">Becomes a Memory</span>
            </h1>
            <p className="hero-animate-3 text-xl text-stone-300 leading-relaxed mb-10">
              Ember Table Bistro brings modern American cuisine to life with open-fire cooking,
              seasonal ingredients, and an intimate atmosphere that makes every occasion
              extraordinary.
            </p>
            <div className="hero-animate-4 flex flex-col sm:flex-row gap-3">
              <button className="bg-amber-600 hover:bg-amber-500 text-white font-bold px-7 py-3.5 rounded-xl transition-colors">
                Reserve a Table
              </button>
              <button className="border border-white/20 text-white hover:bg-white/8 font-semibold px-7 py-3.5 rounded-xl transition-colors">
                View Full Menu
              </button>
            </div>
            <div className="hero-animate-5 flex flex-wrap gap-5 mt-10 text-sm text-stone-400">
              {['Open 7 Days a Week', 'Private Dining Available', 'Catering and Events'].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="text-amber-500">✓</span> {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </PhotoHero>

      {/* Menu */}
      <section className="py-20 bg-[#0f0a06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader
              eyebrow="Our Menu"
              title="Seasonal Mains"
              subtitle="Ingredients sourced daily from local farms and markets. Menu rotates with the seasons."
              light
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {menuItems.map((item, i) => (
              <ScrollReveal key={item.name} delay={i * 70}>
                <div className="flex gap-4 glass-dark rounded-2xl p-5 hover:bg-white/5 hover:-translate-y-0.5 transition-all duration-200">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2 mb-1.5">
                      <h3 className="text-white font-bold text-base leading-snug">{item.name}</h3>
                      {item.tag && (
                        <span className="shrink-0 text-[10px] font-bold bg-amber-500/20 border border-amber-500/30 text-amber-300 px-2 py-0.5 rounded-full">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <p className="text-stone-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="shrink-0 text-amber-400 font-bold text-lg">{item.price}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="mt-8 text-center">
            <p className="text-stone-500 text-sm italic">Gluten-free and allergen-friendly options available. Ask your server for today&apos;s specials.</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Photo section - private dining */}
      <section className="py-20 bg-[#130d07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <ScrollReveal>
              <div className="relative rounded-2xl overflow-hidden h-80 lg:h-full min-h-[380px]">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000"
                  alt="Private dining room with elegant table setting"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span className="bg-amber-600 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                    Private Events
                  </span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.15em] mb-4 px-3 py-1.5 rounded-full bg-white/10 text-amber-200 border border-white/15">
                  Exclusive Dining Experiences
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight mb-5">
                  Host Your Next Event at Ember Table
                </h2>
                <p className="text-stone-300 leading-relaxed mb-6">
                  Our private dining room seats up to 40 guests and features a dedicated server,
                  custom menu options, and full AV capability for corporate presentations and
                  intimate celebrations alike.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    'Corporate dinners and client entertaining',
                    'Birthday and anniversary celebrations',
                    "Chef's table tasting menus for 6 to 12 guests",
                    'Full buyout options for larger events',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-stone-300">
                      <span className="text-amber-400 font-bold shrink-0">✓</span> {item}
                    </li>
                  ))}
                </ul>
                <button className="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
                  Inquire About Events
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 bg-[#0f0a06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader eyebrow="Guest Reviews" title="What Our Guests Say" light />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {reviews.map((r, i) => (
              <ScrollReveal key={r.name} delay={i * 90} scale>
                <div className="glass-dark rounded-2xl p-7 h-full">
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: r.rating }).map((_, j) => (
                      <span key={j} className="text-amber-400">★</span>
                    ))}
                  </div>
                  <p className="text-stone-300 text-sm leading-relaxed mb-5 italic">&ldquo;{r.text}&rdquo;</p>
                  <div className="text-white font-semibold text-sm">{r.name}</div>
                  <div className="text-stone-500 text-xs">Verified Guest</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation Form */}
      <section className="py-20 bg-[#130d07]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="glass-dark rounded-2xl p-8 sm:p-12">
              <SectionHeader
                eyebrow="Reservations"
                title="Reserve Your Table"
                subtitle="Book online and receive instant confirmation. Walk-ins welcome based on availability."
                light
              />
              <form className="mt-8 space-y-4" action="#">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Full Name" className="w-full bg-white/5 border border-white/10 text-white placeholder-stone-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500" />
                  <input type="tel" placeholder="Phone Number" className="w-full bg-white/5 border border-white/10 text-white placeholder-stone-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500" />
                </div>
                <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 text-white placeholder-stone-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500" />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <select className="w-full bg-white/5 border border-white/10 text-stone-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500">
                    <option value="">Party Size</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n}>{n} guests</option>)}
                    <option>Large party (9+)</option>
                  </select>
                  <input type="date" className="w-full bg-white/5 border border-white/10 text-stone-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500" />
                  <select className="w-full bg-white/5 border border-white/10 text-stone-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500">
                    <option value="">Time</option>
                    {['5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'].map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <textarea
                  placeholder="Special occasion or dietary notes (optional)..."
                  rows={3}
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-stone-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 resize-none"
                />
                <button type="submit" className="w-full bg-amber-600 hover:bg-amber-500 text-white font-bold py-4 rounded-xl transition-colors">
                  Confirm Reservation
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        title="Join Us for Dinner Tonight"
        subtitle="Ember Table Bistro is open Monday through Sunday, 5 PM to 10 PM. Brunch served Saturday and Sunday from 10 AM."
        primaryLabel="Make a Reservation"
        primaryHref="tel:+18005553333"
        secondaryLabel="Back to Portfolio"
        secondaryHref="/"
        gradientClass="from-stone-950 via-amber-950 to-stone-950"
        primaryBtnClass="bg-amber-600 hover:bg-amber-500"
      />
    </div>
  )
}
