import { Link } from '@tanstack/react-router'

type NavItem = {
  label: string
  to: string
}

type OffseasonHeaderProps = {
  navItems: NavItem[]
}

export function OffseasonHeader({ navItems }: OffseasonHeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#003057] text-sm font-bold text-white">
            ICF
          </div>
          <div>
            <p className="text-lg font-semibold dark:text-white">International Canoe Federation</p>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              Offseason Mode
            </p>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300 lg:flex">
          {navItems.map((item) => (
            <Link key={item.to} className="transition hover:text-slate-900 dark:hover:text-white" to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="hidden rounded-full border border-slate-200 dark:border-slate-700 bg-[#0066CC] px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow sm:inline-flex"
          >
            Federation Login
          </button>
          <details className="group lg:hidden">
            <summary className="flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 transition hover:-translate-y-0.5">
              Menu
            </summary>
            <div className="absolute left-0 right-0 mt-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
              <div className="mx-auto grid max-w-6xl gap-2 px-6 py-4 text-sm text-slate-700 dark:text-slate-300">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="rounded-lg px-3 py-2 transition hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    {item.label}
                  </Link>
                ))}
                <button
                  type="button"
                  className="mt-2 rounded-full border border-slate-200 dark:border-slate-700 bg-[#0066CC] px-4 py-2 text-sm font-semibold text-white"
                >
                  Federation Login
                </button>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}

