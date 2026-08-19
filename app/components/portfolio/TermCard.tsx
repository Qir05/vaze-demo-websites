interface TermCardProps {
  title: string
  summary?: string
  items: string[]
  lab?: boolean
}

export function TermCard({ title, summary, items, lab = false }: TermCardProps) {
  return (
    <div
      className={`rounded-xl border p-6 h-full ${
        lab ? 'border-cyan-500/20 bg-cyan-500/[0.03]' : 'border-white/8 bg-white/[0.03]'
      }`}
    >
      <div className="flex items-center gap-2 mb-3">
        <h3 className="text-base font-bold text-white">{title}</h3>
        {lab && (
          <span className="text-[10px] font-bold uppercase tracking-wide text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 px-2 py-0.5 rounded">
            Lab / Demonstration
          </span>
        )}
      </div>
      {summary && <p className="text-sm text-slate-400 leading-relaxed mb-4">{summary}</p>}
      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => (
          <span
            key={item}
            className="text-xs font-medium text-slate-300 bg-white/6 border border-white/10 px-2.5 py-1 rounded-md"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
