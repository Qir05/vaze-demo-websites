import { DemoNav } from '../components/DemoNav'
import { PhotoHero } from '../components/PhotoHero'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeader } from '../components/SectionHeader'
import { CTASection } from '../components/CTASection'

const categories = [
  { icon: '🏠', label: 'Home and Kitchen', count: '240+ items' },
  { icon: '⌚', label: 'Tech Accessories', count: '180+ items' },
  { icon: '🌿', label: 'Wellness and Self-Care', count: '310+ items' },
  { icon: '🎁', label: 'Curated Gift Sets', count: '95+ items' },
]

const products = [
  { name: 'Minimalist Desk Lamp', price: '$89', rating: 4.8, reviews: 124, tag: 'Best Seller', gradient: 'from-slate-200 to-slate-400' },
  { name: 'Bamboo Cutting Board Set', price: '$64', rating: 4.9, reviews: 89, tag: '', gradient: 'from-amber-100 to-amber-300' },
  { name: 'Leather Laptop Sleeve', price: '$129', rating: 4.7, reviews: 256, tag: 'Top Rated', gradient: 'from-stone-300 to-stone-500' },
  { name: 'Essential Oil Diffuser', price: '$74', rating: 4.8, reviews: 311, tag: '', gradient: 'from-teal-100 to-teal-300' },
  { name: 'Ceramic Mug Set (4pk)', price: '$52', rating: 4.9, reviews: 178, tag: 'New', gradient: 'from-orange-100 to-orange-300' },
  { name: 'Wireless Charging Pad', price: '$48', rating: 4.6, reviews: 423, tag: '', gradient: 'from-blue-100 to-blue-300' },
]

const trust = [
  { icon: '🚚', label: 'Free Shipping', sub: 'On orders over $50' },
  { icon: '↩️', label: '30-Day Returns', sub: 'Hassle-free, no questions' },
  { icon: '🔒', label: 'Secure Checkout', sub: '256-bit SSL encryption' },
  { icon: '💬', label: '24/7 Support', sub: 'Live chat and email' },
]

export default function EcommercePage() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <DemoNav siteName="Nova Goods" accentClass="text-blue-400" bgClass="bg-slate-950/95" />

      {/* Hero */}
      <PhotoHero
        src="https://images.unsplash.com/photo-1556740714-a8395b3bf30f?auto=format&fit=crop&q=80&w=1600"
        alt="Retail checkout counter with tablet and mobile payment"
        overlay="bg-gradient-to-r from-slate-950/92 via-slate-900/82 to-blue-950/60"
        className="pt-10 min-h-[80vh]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-32">
          <div className="max-w-2xl">
            <div className="hero-animate-1 inline-flex items-center gap-2 bg-blue-500/15 border border-blue-400/25 text-blue-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <span className="size-1.5 bg-blue-400 rounded-full" />
              Free Shipping on Orders Over $50
            </div>
            <h1 className="hero-animate-2 text-5xl sm:text-6xl font-bold tracking-tight leading-[1.07] mb-6 text-white">
              Premium Products.{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Fast Delivery.
              </span>
            </h1>
            <p className="hero-animate-3 text-xl text-slate-300 leading-relaxed mb-10">
              Nova Goods curates the best products in home, tech, and wellness. Designed for
              modern living. Quality you can feel, prices you&apos;ll love, delivery in 2 days.
            </p>
            <div className="hero-animate-4 flex flex-col sm:flex-row gap-3">
              <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-7 py-3.5 rounded-xl transition-colors">
                Shop Now
              </button>
              <button className="border border-white/20 text-white hover:bg-white/8 font-semibold px-7 py-3.5 rounded-xl transition-colors">
                Browse Categories
              </button>
            </div>
            <div className="hero-animate-5 flex flex-wrap gap-5 mt-10 text-sm text-slate-400">
              {['30-Day Free Returns', 'Secure Checkout', '2-Day Delivery'].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="text-blue-400">✓</span> {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </PhotoHero>

      {/* Categories */}
      <section className="py-16 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-8">
            <SectionHeader eyebrow="Browse" title="Shop by Category" />
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <ScrollReveal key={cat.label} delay={i * 70}>
                <button className="w-full bg-white border border-slate-100 rounded-2xl p-5 text-left shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                  <div className="text-3xl mb-3">{cat.icon}</div>
                  <div className="font-bold text-slate-800 text-sm mb-1">{cat.label}</div>
                  <div className="text-slate-400 text-xs">{cat.count}</div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader
              eyebrow="Top Picks"
              title="Featured Products"
              subtitle="Our most-loved items this month, hand-selected by the Nova Goods team."
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((p, i) => (
              <ScrollReveal key={p.name} delay={i * 70} scale>
                <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                  {/* Product image area */}
                  <div className={`h-48 bg-gradient-to-br ${p.gradient} relative flex items-center justify-center`}>
                    {p.tag && (
                      <span className="absolute top-3 left-3 text-[10px] font-bold bg-slate-900 text-white px-2.5 py-1 rounded-full">
                        {p.tag}
                      </span>
                    )}
                    <div className="text-4xl opacity-30">📦</div>
                  </div>
                  {/* Info */}
                  <div className="p-5">
                    <h3 className="font-bold text-slate-800 text-sm mb-1.5">{p.name}</h3>
                    <div className="flex items-center gap-1.5 mb-4">
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <span key={j} className={`text-[11px] ${j < Math.floor(p.rating) ? 'text-amber-400' : 'text-slate-200'}`}>★</span>
                        ))}
                      </div>
                      <span className="text-slate-400 text-xs">({p.reviews})</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-slate-900">{p.price}</span>
                      <button className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-14 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {trust.map((t, i) => (
              <ScrollReveal key={t.label} delay={i * 70}>
                <div>
                  <div className="text-3xl mb-2">{t.icon}</div>
                  <div className="font-bold text-slate-800 text-sm mb-0.5">{t.label}</div>
                  <div className="text-slate-500 text-xs">{t.sub}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Photo section */}
      <section className="relative py-24 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1556740714-a8395b3bf30f?auto=format&fit=crop&q=80&w=1600"
          alt="Modern retail and checkout experience"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/80" />
        <ScrollReveal className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Get 15% Off Your First Order
          </h2>
          <p className="text-slate-300 text-lg mb-8">
            Join the Nova Goods community and receive exclusive deals, early access to new
            products, and free shipping on your first purchase.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" action="#">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 bg-white/10 border border-white/20 text-white placeholder-slate-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-400"
            />
            <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors whitespace-nowrap">
              Claim 15% Off
            </button>
          </form>
          <p className="text-slate-500 text-xs mt-4">No spam. Unsubscribe at any time.</p>
        </ScrollReveal>
      </section>

      <CTASection
        title="Shop Nova Goods Today"
        subtitle="Free shipping over $50. 30-day returns. 2-day delivery on thousands of products."
        primaryLabel="Browse the Store"
        primaryHref="#"
        secondaryLabel="Back to Portfolio"
        secondaryHref="/"
        gradientClass="from-slate-950 via-blue-950 to-slate-950"
        primaryBtnClass="bg-blue-600 hover:bg-blue-500"
      />
    </div>
  )
}
