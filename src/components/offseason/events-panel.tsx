import { CalendarDays, ChevronRight, Globe } from 'lucide-react'

type EventItem = {
  date: string
  name: string
  location: string
}

type EventsPanelProps = {
  events: EventItem[]
  federations: string[]
}

export function EventsPanel({ events, federations }: EventsPanelProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 shadow-sm sm:p-6">
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
            Upcoming Events
          </p>
          <CalendarDays className="h-5 w-5 text-slate-400" />
        </div>
        <div className="mt-5 grid gap-4">
          {events.map((event) => (
            <div
              key={event.name}
              className="rounded-2xl border border-slate-100 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 px-4 py-4"
            >
              <p className="text-xs uppercase text-slate-500 dark:text-slate-400">{event.date}</p>
              <p className="mt-1 text-base font-semibold text-slate-900 dark:text-white">
                {event.name}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-300">{event.location}</p>
            </div>
          ))}
        </div>
        <button
          type="button"
          className="mt-5 w-full rounded-full border border-slate-200 dark:border-slate-600 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 transition hover:-translate-y-0.5"
        >
          View full calendar
        </button>
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
          <Globe className="h-5 w-5 text-[#0066CC]" />
          National Federations
        </div>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Contact and resources for continental and national federations.
        </p>
        <div className="mt-4 grid gap-3">
          {federations.map((federation) => (
            <div
              key={federation}
              className="flex items-center justify-between rounded-2xl border border-slate-100 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 px-4 py-3 text-sm dark:text-slate-200"
            >
              <span>{federation}</span>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
