import { createFileRoute } from '@tanstack/react-router'
import { OffseasonShell } from '../components/offseason/offseason-shell'
import { PageLayout } from '../components/page-layout'

export const Route = createFileRoute('/governance')({ component: GovernancePage })

function GovernancePage() {
  return (
    <OffseasonShell>
      <PageLayout
        title="Governance"
        subtitle="Policies, statutes, and congress materials that guide the International Canoe Federation."
        aside={
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
              Key Documents
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>Rules & Statutes (PDF)</li>
              <li>Congress 2025 agenda</li>
              <li>Annual review archive</li>
              <li>Safeguarding policy</li>
            </ul>
          </div>
        }
      >
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Committees</h2>
          <p className="mt-3 text-sm text-slate-600">
            Standing committees provide oversight for technical, athlete,
            development, and sustainability initiatives.
          </p>
        </section>
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Congress</h2>
          <p className="mt-3 text-sm text-slate-600">
            Congress materials include schedules, candidate lists, and voting
            resources for member federations.
          </p>
        </section>
      </PageLayout>
    </OffseasonShell>
  )
}
