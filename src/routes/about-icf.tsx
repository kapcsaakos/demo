import { createFileRoute } from '@tanstack/react-router'
import { OffseasonShell } from '../components/offseason/offseason-shell'
import { PageLayout } from '../components/page-layout'

export const Route = createFileRoute('/about-icf')({ component: AboutIcfPage })

function AboutIcfPage() {
  return (
    <OffseasonShell>
      <PageLayout
        title="About the ICF"
        subtitle="The International Canoe Federation governs and develops canoeing worldwide, ensuring safe, fair, and sustainable sport."
        aside={
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
              Leadership
            </p>
            <p className="mt-3 text-lg font-semibold text-slate-900">
              Executive Committee
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Profiles, responsibilities, and governance structure.
            </p>
            <button
              type="button"
              className="mt-4 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5"
            >
              View structure
            </button>
          </div>
        }
      >
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Mission</h2>
          <p className="mt-3 text-sm text-slate-600">
            To lead, develop, and promote paddle sport across all disciplines
            while maintaining the highest standards of integrity, safety, and
            inclusivity.
          </p>
        </section>
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Values</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>Integrity and transparency in governance.</li>
            <li>Safety and athlete wellbeing as a priority.</li>
            <li>Innovation and sustainability in event delivery.</li>
          </ul>
        </section>
      </PageLayout>
    </OffseasonShell>
  )
}
