import { Play, ChevronRight, Waves } from 'lucide-react'

type ActionHeroProps = {
  badge: string
  location: string
  date: string
  headline: string
  description: string
  leader: string
  backgroundImage: string
}

export function ActionHero({
  badge,
  location,
  date,
  headline,
  description,
  leader,
  backgroundImage,
}: ActionHeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.25),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(15,23,42,0.9),rgba(2,6,23,0.75))]" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      </div>
      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:gap-10 sm:py-16 md:px-6 lg:py-24">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-sky-400/40 bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-sky-200">
            {badge}
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase text-slate-300">
            {location}
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-slate-400 sm:text-sm">
              {date}
            </p>
            <h1 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-6xl lg:text-7xl">
              <span className="font-display">{headline}</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-slate-300 sm:text-lg">
              {description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-8">
              <button
                type="button"
                className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-sky-500 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:-translate-y-0.5 hover:shadow-sky-500/60"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                  <Play className="h-5 w-5" />
                </span>
                Join the Action
              </button>
              <button
                type="button"
                className="flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white"
              >
                View live splits
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/40 backdrop-blur">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
              <span>Live Telemetry</span>
              <span className="flex items-center gap-2 text-red-400">
                <span className="pulse-dot h-2 w-2 rounded-full bg-red-500" />
                Live
              </span>
            </div>
            <div className="mt-6 space-y-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Distance</span>
                <span className="font-semibold text-white">750m / 1000m</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-3/4 bg-gradient-to-r from-sky-400 to-blue-500" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Leader</span>
                <span className="font-semibold text-white">{leader}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Speed</span>
                <span className="font-semibold text-white">18.5 km/h</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Split delta</span>
                <span className="font-semibold text-sky-300">+0.17</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/10 px-4 py-4 text-sm backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <Waves className="h-5 w-5 text-sky-400" />
            <div>
              <p className="text-xs uppercase text-slate-400">Current Pair</p>
              <p className="font-semibold text-white">Pimenta (POR) vs Dostal (CZE)</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-slate-300">
            <div>
              <p className="text-xs uppercase text-slate-400">Stroke Rate</p>
              <p className="text-base font-semibold text-white">124 / min</p>
            </div>
            <div>
              <p className="text-xs uppercase text-slate-400">Wind</p>
              <p className="text-base font-semibold text-white">+1.2 m/s</p>
            </div>
            <div>
              <p className="text-xs uppercase text-slate-400">Water Temp</p>
              <p className="text-base font-semibold text-white">17.8 C</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
