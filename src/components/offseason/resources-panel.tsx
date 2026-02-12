import { ShieldCheck, Sparkles, Waves } from 'lucide-react'

type ResourceItem = {
  title: string
  description: string
  icon: 'rules' | 'officials' | 'toolkit'
}

type ResourcesPanelProps = {
  items: ResourceItem[]
}

const iconMap = {
  rules: <ShieldCheck className="h-5 w-5" />,
  officials: <Sparkles className="h-5 w-5" />,
  toolkit: <Waves className="h-5 w-5" />,
}

export function ResourcesPanel({ items }: ResourcesPanelProps) {
  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 shadow-sm sm:p-6">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
        Documents & Resources
      </p>
      <div className="mt-4 grid gap-4">
        {items.map((resource) => (
          <div
            key={resource.title}
            className="rounded-2xl border border-slate-100 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 px-4 py-4"
          >
            <div className="flex items-center gap-3 text-sm font-semibold text-slate-900 dark:text-white">
              <span className="rounded-full bg-slate-200 dark:bg-slate-600 p-2 text-slate-600 dark:text-slate-300">
                {iconMap[resource.icon]}
              </span>
              {resource.title}
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{resource.description}</p>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="mt-5 w-full rounded-full border border-slate-200 dark:border-slate-600 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 transition hover:-translate-y-0.5"
      >
        Browse full library
      </button>
    </div>
  )
}
