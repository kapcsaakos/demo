import { ReactNode } from 'react'

type PageLayoutProps = {
  title: string
  subtitle: string
  children: ReactNode
  aside?: ReactNode
}

export function PageLayout({ title, subtitle, children, aside }: PageLayoutProps) {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-10 sm:py-12">
      <section className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm sm:p-8">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
          International Canoe Federation
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:text-base">{subtitle}</p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="flex flex-col gap-6">{children}</div>
        {aside ? <aside className="flex flex-col gap-6">{aside}</aside> : null}
      </section>
    </main>
  )
}
