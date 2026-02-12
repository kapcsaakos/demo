import { Search, UserCircle } from 'lucide-react'

type ActionHeaderProps = {
  tickerTitle: string
  tickerSubtitle: string
}

export function ActionHeader({ tickerTitle, tickerSubtitle }: ActionHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#020617]/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 md:gap-4 md:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 via-blue-500 to-cyan-300 text-xs font-bold tracking-widest text-slate-900">
            PC
          </div>
          <div className="leading-tight">
            <p className="text-lg font-semibold tracking-wide">Planet Canoe</p>
            <p className="text-xs uppercase text-slate-400">Action Mode</p>
          </div>
        </div>

        <div className="hidden flex-1 justify-center lg:flex">
          <div className="flex items-center gap-3 rounded-full border border-white/15 bg-slate-900/70 px-4 py-2 text-sm">
            <span className="flex items-center gap-2 font-semibold text-white">
              <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-red-500" />
              {tickerTitle}
            </span>
            <span className="text-xs text-slate-400">{tickerSubtitle}</span>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="mr-2 flex items-center gap-2 rounded-full border border-white/15 bg-slate-900/70 px-3 py-1 text-xs text-slate-300 lg:hidden">
            <span className="pulse-dot h-2 w-2 rounded-full bg-red-500" />
            LIVE NOW
          </div>
          <button
            type="button"
            className="group hidden items-center gap-2 rounded-full bg-gradient-to-r from-red-500 to-rose-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-red-500/30 transition hover:-translate-y-0.5 hover:shadow-red-500/60 md:flex"
          >
            <span className="pulse-dot h-2 w-2 rounded-full bg-white" />
            WATCH LIVE
          </button>
          <button
            type="button"
            className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-white"
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            type="button"
            className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-white"
          >
            <UserCircle className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  )
}

