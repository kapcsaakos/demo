import { createFileRoute } from '@tanstack/react-router'
import { OffseasonShell } from '../components/offseason/offseason-shell'
import { PageLayout } from '../components/page-layout'

export const Route = createFileRoute('/resources')({ component: ResourcesPage })

function ResourcesPage() {
  return (
    <OffseasonShell>
      <PageLayout
        title="Resources"
        subtitle="Officials, athletes, development, and sustainability resources for member federations."
        aside={
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
              Quick Access
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>Officials toolkit</li>
              <li>Athlete resources</li>
              <li>Development programs</li>
              <li>Sustainability reports</li>
            </ul>
          </div>
        }
      >
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Officials</h2>
          <p className="mt-3 text-sm text-slate-600">
            Training, accreditation, and assessment tools for technical
            officials.
          </p>
        </section>
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Sustainability</h2>
          <p className="mt-3 text-sm text-slate-600">
            Venue guidance, environmental standards, and impact reporting.
          </p>
        </section>
      </PageLayout>
    </OffseasonShell>
  )
}
