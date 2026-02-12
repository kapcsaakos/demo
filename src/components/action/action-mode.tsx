import { ActionHeader } from './action-header'
import { ActionHero } from './action-hero'
import { MedalTicker } from './medal-ticker'
import { RaceTimeline } from './race-timeline'
import { SocialPulse } from './social-pulse'
import { ActionFooter } from './action-footer'
import { ModeToggle } from '../mode-toggle'

type MedalItem = {
  name: string
  event: string
  medal: 'gold' | 'silver' | 'bronze'
}

type TimelineItem = {
  time: string
  title: string
  status: string
  muted?: boolean
  live?: boolean
  details?: string
}

type ActionModeProps = {
  medals: MedalItem[]
  timeline: TimelineItem[]
}

export function ActionMode({ medals, timeline }: ActionModeProps) {
  return (
    <div className="min-h-screen bg-[#020617] text-white">
      <div className="mx-auto flex max-w-7xl justify-end px-4 pt-4 md:px-6">
        <div className="text-white">
          <ModeToggle currentMode="action" />
        </div>
      </div>
      <ActionHeader
        tickerTitle="LIVE NOW: Men's K1 1000m Final A"
        tickerSubtitle="Lane 4 (Pimenta) vs Lane 5 (Dostal)"
      />
      <main>
        <ActionHero
          badge="World Cup 1 - Szeged 2025"
          location="Maty-er Regatta Course, Szeged"
          date="Saturday, May 17, 2025"
          headline="CLASH OF TITANS"
          description="The 1000m final is on. Split times are razor thin as Fernando Pimenta and Josef Dostal trade the lead stroke for stroke."
          leader="F. Pimenta (POR) - 3:24.12"
          backgroundImage="https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=2000&q=80"
        />
        <MedalTicker items={medals} />
        <RaceTimeline items={timeline} />
        <SocialPulse />
      </main>
      <ActionFooter
        sponsors={[
          'Nelo',
          'Plastex',
          'Braca-Sport',
          'Hungarian Canoe Federation',
        ]}
      />
    </div>
  )
}
