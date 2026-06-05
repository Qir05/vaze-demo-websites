import Link from 'next/link'

interface DemoNavProps {
  siteName: string
  accentClass?: string
  bgClass?: string
}

export function DemoNav({
  siteName,
  accentClass = 'text-blue-300',
  bgClass = 'bg-slate-950/95',
}: DemoNavProps) {
  return (
    <div
      className={`fixed top-0 inset-x-0 z-50 ${bgClass} border-b border-white/5 backdrop-blur-md`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-10 flex items-center justify-between">
        <Link
          href="/"
          className={`text-xs font-semibold transition-colors ${accentClass} hover:text-white`}
        >
          Back to Portfolio
        </Link>
        <span className="text-white/25 text-xs tracking-wide hidden sm:block">
          {siteName} · Demo
        </span>
      </div>
    </div>
  )
}
