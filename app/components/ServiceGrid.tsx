import { ScrollReveal } from './ScrollReveal'

interface Service {
  icon: string
  title: string
  desc: string
}

interface ServiceGridProps {
  services: Service[]
  dark?: boolean
  cols?: 2 | 3
}

export function ServiceGrid({ services, dark = true, cols = 3 }: ServiceGridProps) {
  const colsClass = cols === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${colsClass} gap-5`}>
      {services.map((s, i) => (
        <ScrollReveal key={s.title} delay={i * 70}>
          <div
            className={`rounded-2xl p-6 h-full hover:-translate-y-0.5 transition-all duration-200 ${
              dark
                ? 'glass-dark hover:bg-white/5'
                : 'bg-white border border-gray-100 shadow-sm hover:shadow-md'
            }`}
          >
            <div className="text-3xl mb-4">{s.icon}</div>
            <h3 className={`text-base font-bold mb-2 ${dark ? 'text-white' : 'text-slate-800'}`}>
              {s.title}
            </h3>
            <p className={`text-sm leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              {s.desc}
            </p>
          </div>
        </ScrollReveal>
      ))}
    </div>
  )
}
