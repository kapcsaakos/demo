import { Newspaper } from 'lucide-react'

type NewsItem = {
  title: string
  summary: string
  tag: string
}

type NewsPanelProps = {
  items: NewsItem[]
}

export function NewsPanel({ items }: NewsPanelProps) {
  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
            Latest News
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
            Governance, policy, and development updates
          </h2>
        </div>
        <Newspaper className="h-5 w-5 text-slate-400" />
      </div>
      <div className="mt-6 grid gap-4">
        {items.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-slate-100 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 px-5 py-4"
          >
            <p className="text-xs uppercase text-slate-500 dark:text-slate-400">{item.tag}</p>
            <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.summary}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
