import { ChevronRight, Heart, Waves } from 'lucide-react'

export function SocialPulse() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-12 md:px-6 lg:pb-16">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
            Social Pulse
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-white">
            From the Boat Park #PlanetCanoe
          </h2>
        </div>
        <button
          type="button"
          className="hidden items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white md:flex"
        >
          View all
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
        <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80')] bg-cover bg-center md:row-span-2">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="relative flex h-full flex-col justify-between p-5">
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs text-white">
              @jessfox • 15m ago
            </span>
            <div>
              <p className="text-lg font-semibold text-white">
                Warm-up dance before finals
              </p>
              <p className="text-sm text-slate-300">Instagram Reel</p>
            </div>
          </div>
          <div className="social-like">
            <Heart className="h-12 w-12" />
          </div>
        </div>

        {[
          {
            title: 'Finish line tower in Szeged',
            image:
              'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
          },
          {
            title: 'GoPro POV from lane 3',
            image:
              'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
          },
        ].map((card) => (
          <div
            key={card.title}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-cover bg-center"
            style={{ backgroundImage: `url(${card.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="relative flex h-full items-end p-4">
              <p className="text-sm font-semibold text-white">{card.title}</p>
            </div>
            <div className="social-like">
              <Heart className="h-10 w-10" />
            </div>
          </div>
        ))}

        <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 p-5 md:col-span-2">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
            ICF Official
          </p>
          <p className="mt-3 text-lg font-semibold text-white">
            World Record broken in Heat 2!
          </p>
          <p className="mt-2 text-sm text-slate-300">
            New split record at 250m with a lightning start from Lane 6.
          </p>
          <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
            <span className="rounded-full bg-white/10 px-2 py-1">1m ago</span>
            <span>2.1k likes</span>
          </div>
          <div className="social-like">
            <Heart className="h-10 w-10" />
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
            Crowd energy
          </p>
          <p className="mt-3 text-lg font-semibold text-white">
            Szeged grandstand at full volume
          </p>
          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-500/20">
              <Waves className="h-6 w-6 text-sky-400" />
            </div>
            <div>
              <p className="text-sm text-slate-300">Live decibels</p>
              <p className="text-xl font-semibold text-white">92 dB</p>
            </div>
          </div>
          <div className="social-like">
            <Heart className="h-10 w-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
