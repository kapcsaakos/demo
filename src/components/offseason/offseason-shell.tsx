import { ReactNode } from 'react'
import { ModeToggle } from '../mode-toggle'
import { OffseasonFooter } from './offseason-footer'
import { OffseasonHeader } from './offseason-header'

type OffseasonShellProps = {
  children: ReactNode
}

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About ICF', to: '/about-icf' },
  { label: 'Governance', to: '/governance' },
  { label: 'Disciplines', to: '/disciplines' },
  { label: 'Events', to: '/events' },
  { label: 'Resources', to: '/resources' },
  { label: 'News', to: '/news' },
]

const partners = ['Nelo', 'Plastex', 'Braca-Sport', 'BYD', 'Alibaba Cloud']

export function OffseasonShell({ children }: OffseasonShellProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex max-w-6xl justify-end px-6 pt-4">
        <div className="text-slate-700">
          <ModeToggle currentMode="offseason" />
        </div>
      </div>
      <OffseasonHeader navItems={navItems} />
      {children}
      <OffseasonFooter partners={partners} />
    </div>
  )
}
