type MedalItem = {
  name: string
  event: string
  medal: 'gold' | 'silver' | 'bronze'
}

type MedalTickerProps = {
  items: MedalItem[]
}

export function MedalTicker({ items }: MedalTickerProps) {
  return (
    <section className="border-y border-white/5 bg-slate-900/70 py-4">
      <div className="ticker-mask mx-auto max-w-7xl overflow-hidden">
        <div className="ticker-track flex items-center gap-10 py-2">
          {[...items, ...items].map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className="flex items-center gap-3 whitespace-nowrap text-sm text-slate-200"
            >
              <span className={`medal-dot ${item.medal} h-2.5 w-2.5 rounded-full`} />
              <span className="font-semibold text-white">{item.name}</span>
              <span className="text-slate-400">{item.event}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
