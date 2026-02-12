import { Sparkles } from 'lucide-react'

type TimelineItem = {
  time: string
  title: string
  status: string
  muted?: boolean
  live?: boolean
  details?: string
}

type RaceTimelineProps = {
  items: TimelineItem[]
}

export function RaceTimeline({ items }: RaceTimelineProps) {
  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Race Timeline
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-white">
              Today on the water
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {['Sprint', 'Paracanoe', 'Favorites'].map((label) => (
              <button
                type="button"
                key={label}
                className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                  label === 'Sprint'
                    ? 'border-sky-400/60 bg-sky-500/10 text-sky-200'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:border-sky-400/40'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-4 sm:mt-8">
          {items.map((item) => (
            <div
              key={item.time}
              className={`rounded-2xl border px-5 py-4 transition ${
                item.live
                  ? 'border-red-500/50 bg-red-500/10 shadow-lg shadow-red-500/20'
                  : item.muted
                    ? 'border-white/5 bg-white/5 text-slate-500'
                    : 'border-white/10 bg-white/5 hover:border-sky-400/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase text-slate-400">{item.time}</p>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  {item.details ? (
                    <p className="mt-1 text-xs text-slate-400">{item.details}</p>
                  ) : null}
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                      item.live
                        ? 'bg-red-500/20 text-red-300'
                        : 'bg-white/10 text-slate-300'
                    }`}
                  >
                    {item.live ? 'LIVE' : item.status}
                  </span>
                  {item.live ? (
                    <button
                      type="button"
                      className="rounded-full border border-red-500/40 bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-200 transition hover:border-red-400/70"
                    >
                      Live Stats
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/40">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
            Featured Preview
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-white">
            Men's K1 1000m Final A
          </h3>
          <p className="mt-2 text-sm text-slate-300">
            Both lanes 4 and 5 are within 0.12 seconds. Expect a photo finish
            as the pack enters the final 250m.
          </p>
          <div className="mt-6 space-y-3">
            {[
              'Split 500m: Pimenta +0.05',
              'Split 750m: Dostal -0.02',
              'Projected finish: 3:40.8',
            ].map((stat) => (
              <div
                key={stat}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
              >
                <span className="text-slate-300">{stat}</span>
                <Sparkles className="h-4 w-4 text-sky-400" />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-950/80 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
            Today at Szeged
          </p>
          <div className="mt-4 grid gap-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Water conditions</span>
              <span className="font-semibold text-white">Glassy, 0.3m</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Broadcast feeds</span>
              <span className="font-semibold text-white">4 Live</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">On-site reporters</span>
              <span className="font-semibold text-white">12</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
