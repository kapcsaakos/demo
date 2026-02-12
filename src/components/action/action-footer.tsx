type ActionFooterProps = {
  sponsors: string[]
}

export function ActionFooter({ sponsors }: ActionFooterProps) {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/10 pb-8">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
            Sponsors
          </p>
          <div className="flex flex-wrap items-center gap-6 text-sm font-semibold text-slate-200">
            {sponsors.map((sponsor) => (
              <span
                key={sponsor}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2"
              >
                {sponsor}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-6 text-sm text-slate-400">
          <div className="flex flex-wrap items-center gap-4">
            {['Results Archive', 'Rules', 'Athletes', 'Calendar'].map((link) => (
              <a key={link} className="transition hover:text-white" href="/">
                {link}
              </a>
            ))}
          </div>
          <p>© 2025 International Canoe Federation</p>
        </div>
      </div>
    </footer>
  )
}
