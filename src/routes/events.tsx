import { createFileRoute } from '@tanstack/react-router'
import { OffseasonShell } from '../components/offseason/offseason-shell'
import { PageLayout } from '../components/page-layout'

export const Route = createFileRoute('/events')({ component: EventsPage })

function EventsPage() {
  return (
    <OffseasonShell>
      <PageLayout
        title="Events"
        subtitle="Competition calendar, bidding process, and organizer requirements."
        aside={
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
              Upcoming
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>World Cup Series</li>
              <li>World Championships</li>
              <li>Continental Events</li>
              <li>Development Events</li>
            </ul>
          </div>
        }
      >
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Calendar</h2>
          <p className="mt-3 text-sm text-slate-600">
            Explore the full event calendar with downloadable schedules and
            results archives.
          </p>
        </section>
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Event Bidding</h2>
          <p className="mt-3 text-sm text-slate-600">
            Guidelines, timelines, and documentation for prospective hosts.
          </p>
        </section>
      </PageLayout>
    </OffseasonShell>
  )
}
