import { createFileRoute } from '@tanstack/react-router'
import { OffseasonShell } from '../components/offseason/offseason-shell'
import { PageLayout } from '../components/page-layout'

export const Route = createFileRoute('/news')({ component: NewsPage })

function NewsPage() {
  return (
    <OffseasonShell>
      <PageLayout
        title="News"
        subtitle="Official announcements, governance updates, and development stories from the ICF."
      >
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Latest Updates</h2>
          <p className="mt-3 text-sm text-slate-600">
            Follow official communications, athlete updates, and federation
            initiatives from around the world.
          </p>
        </section>
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Press Resources</h2>
          <p className="mt-3 text-sm text-slate-600">
            Media kits, contact details, and accreditation guidance.
          </p>
        </section>
      </PageLayout>
    </OffseasonShell>
  )
}
