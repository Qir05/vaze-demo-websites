import Link from 'next/link'
import { hero } from '../../data/portfolio-data'

export function HeroSection() {
  return (
    <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-60" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        <div className="hero-animate-1 inline-flex items-center gap-2 bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-6">
          <span className="size-1.5 bg-cyan-400 rounded-full" />
          {hero.title}
        </div>

        <p className="hero-animate-2 text-sm font-medium text-slate-400 mb-5 max-w-2xl">
          {hero.subtitle}
        </p>

        <h1 className="hero-animate-3 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] text-white mb-6 max-w-3xl">
          {hero.headline}
        </h1>

        <p className="hero-animate-4 text-lg text-slate-300 leading-relaxed mb-10 max-w-2xl">
          {hero.summary}
        </p>

        <div className="hero-animate-5 flex flex-wrap items-center gap-3">
          <a
            href="#selected-work"
            className="bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
          >
            View Technical Work
          </a>
          <a
            href="#systems-architecture"
            className="border border-white/15 text-white hover:bg-white/6 font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
          >
            View Systems Architecture
          </a>
          <Link
            href="/enterprise-observability"
            className="border border-white/15 text-white hover:bg-white/6 font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
          >
            Enterprise Observability Demo
          </Link>
          <a
            href="https://github.com/Qir05"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/15 text-white hover:bg-white/6 font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
