interface Layer {
  title: string
  items: string[]
}

interface LayerFlowProps {
  layers: Layer[]
}

export function LayerFlow({ layers }: LayerFlowProps) {
  return (
    <div className="flex flex-col items-stretch">
      {layers.map((layer, i) => (
        <div key={layer.title}>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4 sm:p-5">
            <div className="text-xs font-bold uppercase tracking-wide text-cyan-300 mb-2.5">
              {layer.title}
            </div>
            <div className="flex flex-wrap gap-2">
              {layer.items.map((item) => (
                <span
                  key={item}
                  className="text-xs font-medium text-slate-300 bg-white/6 border border-white/10 px-2.5 py-1 rounded-md"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          {i < layers.length - 1 && (
            <div className="flex justify-center py-1.5" aria-hidden="true">
              <span className="text-slate-600 text-lg leading-none">↓</span>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
