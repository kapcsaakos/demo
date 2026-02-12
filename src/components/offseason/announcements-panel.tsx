import { ChevronRight } from 'lucide-react'

type Announcement = {
  title: string
  tag: string
  date: string
}

type AnnouncementsPanelProps = {
  title: string
  summary: string
  announcements: Announcement[]
}

export function AnnouncementsPanel({
  title,
  summary,
  announcements,
}: AnnouncementsPanelProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 shadow-sm sm:p-6">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
          Official Announcements
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:text-base">{summary}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            className="rounded-full bg-[#003057] px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5"
          >
            Read the latest statement
          </button>
          <button
            type="button"
            className="rounded-full border border-slate-200 dark:border-slate-600 px-5 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 transition hover:-translate-y-0.5"
          >
            Download annual review
          </button>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 shadow-sm sm:p-6">
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
            Congress & Strategy
          </p>
          <span className="rounded-full bg-slate-100 dark:bg-slate-700 px-3 py-1 text-xs text-slate-600 dark:text-slate-300">
            2025
          </span>
        </div>
        <div className="mt-4 grid gap-4">
          {announcements.map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-between rounded-2xl border border-slate-100 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 px-4 py-3"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {item.tag} • {item.date}
                </p>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
