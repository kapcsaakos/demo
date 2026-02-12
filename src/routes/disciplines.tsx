import { createFileRoute } from '@tanstack/react-router'
import { OffseasonShell } from '../components/offseason/offseason-shell'
import { PageLayout } from '../components/page-layout'

export const Route = createFileRoute('/disciplines')({ component: DisciplinesPage })

function DisciplinesPage() {
  return (
    <OffseasonShell>
      <PageLayout
        title="Disciplines"
        subtitle="Technical regulations, equipment standards, and pathway guidance for each ICF discipline."
        aside={
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
              Featured Disciplines
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>Canoe Sprint</li>
              <li>Canoe Slalom & Kayak Cross</li>
              <li>Paracanoe</li>
              <li>Wildwater Canoeing</li>
            </ul>
          </div>
        }
      >
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Technical Guides</h2>
          <p className="mt-3 text-sm text-slate-600">
            Access discipline-specific competition formats, boat specifications,
            and safety protocols.
          </p>
        </section>
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Development Pathways</h2>
          <p className="mt-3 text-sm text-slate-600">
            Talent pathways and coaching resources for federations and athletes.
          </p>
        </section>
      </PageLayout>
    </OffseasonShell>
  )
}
