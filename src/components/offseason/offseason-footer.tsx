import { Waves } from 'lucide-react'

type OffseasonFooterProps = {
  partners: string[]
}

export function OffseasonFooter({ partners }: OffseasonFooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-slate-200 pb-6 text-sm text-slate-500">
          <div className="flex flex-wrap items-center gap-6">
            {['Privacy Policy', 'Safeguarding', 'Anti-doping', 'Sustainability'].map(
              (link) => (
                <a key={link} href="/" className="hover:text-slate-900">
                  {link}
                </a>
              ),
            )}
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Waves className="h-5 w-5 text-[#0066CC]" />
            Global governance since 1946
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-6 text-sm text-slate-500">
          <div className="flex flex-wrap items-center gap-4">
            {partners.map((partner) => (
              <span key={partner} className="rounded-full bg-slate-100 px-3 py-1">
                {partner}
              </span>
            ))}
          </div>
          <p>© 2025 International Canoe Federation</p>
        </div>
      </div>
    </footer>
  )
}
