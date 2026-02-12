import { OffseasonShell } from './offseason-shell'
import { AnnouncementsPanel } from './announcements-panel'
import { EventsPanel } from './events-panel'
import { NewsPanel } from './news-panel'
import { ResourcesPanel } from './resources-panel'

type Announcement = {
  title: string
  tag: string
  date: string
}

type NewsItem = {
  title: string
  summary: string
  tag: string
}

type EventItem = {
  date: string
  name: string
  location: string
}

type ResourceItem = {
  title: string
  description: string
  icon: 'rules' | 'officials' | 'toolkit'
}

type OffseasonModeProps = {
  announcements: Announcement[]
  news: NewsItem[]
  events: EventItem[]
  resources: ResourceItem[]
  federations: string[]
}

export function OffseasonMode({
  announcements,
  news,
  events,
  resources,
  federations,
}: OffseasonModeProps) {
  return (
    <OffseasonShell>
      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-12">
        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <AnnouncementsPanel
            title="Governance updates, calendar approvals, and strategic priorities"
            summary="Access the latest board decisions, policy updates, and organizational news from the global governing body of canoeing."
            announcements={announcements}
          />
          <EventsPanel events={events} federations={federations} />
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <NewsPanel items={news} />
          <div className="flex flex-col gap-6">
            <ResourcesPanel items={resources} />
            <div className="rounded-3xl border border-slate-200 bg-[#003057] p-6 text-white shadow-sm">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-200">
                Official Contact
              </p>
              <p className="mt-3 text-lg font-semibold">
                Governance and media support
              </p>
              <p className="mt-2 text-sm text-slate-200">
                info@canoeicf.com • +41 (0)21 612 0290
              </p>
              <button
                type="button"
                className="mt-5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#003057] transition hover:-translate-y-0.5"
              >
                Contact headquarters
              </button>
            </div>
          </div>
        </section>
      </main>
    </OffseasonShell>
  )
}
