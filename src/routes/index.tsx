import { createFileRoute } from '@tanstack/react-router'
import { ActionMode } from '../components/action/action-mode'
import { OffseasonMode } from '../components/offseason/offseason-mode'

export const Route = createFileRoute('/')({
  component: HomePage,
  validateSearch: (search) => ({
    mode: typeof search.mode === 'string' ? search.mode : undefined,
  }),
})

function HomePage() {
  const { mode } = Route.useSearch()
  const isActionMode = mode === 'action'

  const medals = [
    {
      name: 'Nevin Harrison (USA)',
      event: 'W C1 200m',
      medal: 'gold' as const,
    },
    { name: 'Y. Cirilo (CUB)', event: 'M C1 1000m', medal: 'silver' as const },
    { name: 'L. Wenjun (CHN)', event: 'W K1 500m', medal: 'bronze' as const },
    { name: 'Lisa Carrington (NZL)', event: 'W K1 500m', medal: 'gold' as const },
    { name: 'Fernando Pimenta (POR)', event: 'M K1 1000m', medal: 'gold' as const },
    { name: 'Josef Dostal (CZE)', event: 'M K1 1000m', medal: 'silver' as const },
  ]

  const timeline = [
    {
      time: '09:00',
      title: 'Semi-finals',
      status: 'Completed',
      muted: true,
    },
    {
      time: '10:30',
      title: "Men's K1 1000m Final A",
      status: 'LIVE',
      live: true,
      details: 'Maty-er Regatta Course, Szeged',
    },
    {
      time: '11:15',
      title: "Women's K4 500m Final A",
      status: 'Upcoming',
    },
    { time: '14:00', title: 'Paracanoe VL3 Heats', status: 'Upcoming' },
  ]

  const announcements = [
    {
      title: 'ICF Board approves 2027 event calendar',
      tag: 'Governance',
      date: 'Apr 30, 2025',
    },
    {
      title: 'Updated competition rules published for Canoe Slalom',
      tag: 'Rules & Statutes',
      date: 'Apr 24, 2025',
    },
    {
      title: 'National Federation development grants open',
      tag: 'Development',
      date: 'Apr 20, 2025',
    },
  ]

  const news = [
    {
      title: 'Strategic plan 2025-2028: Fit for Future',
      summary: 'Board priorities focus on sustainability, inclusion, and safety.',
      tag: 'Strategy',
    },
    {
      title: 'Congress 2025 preparations begin',
      summary: 'Guidance for delegates, agenda timelines, and candidate updates.',
      tag: 'Congress',
    },
    {
      title: 'Continental federation leadership forum recap',
      summary: 'Regional priorities align on athlete pathways and officiating.',
      tag: 'Federations',
    },
    {
      title: 'Sustainability framework for venues',
      summary: 'New toolkit and benchmarks for event organizers.',
      tag: 'Sustainability',
    },
  ]

  const events = [
    {
      date: 'May 8-10',
      name: 'ICF Canoe Sprint World Cup',
      location: 'Szeged, Hungary',
    },
    {
      date: 'May 14-17',
      name: 'ICF Canoe Sprint & Paracanoe World Cup',
      location: 'Brandenburg, Germany',
    },
    {
      date: 'Jun 1-5',
      name: 'ICF Junior & U23 Canoe Slalom Worlds',
      location: 'Krakow, Poland',
    },
    {
      date: 'Jul 20-25',
      name: 'ICF Canoe Slalom World Championships',
      location: 'Oklahoma City, USA',
    },
  ]

  const resources = [
    {
      title: 'Rules & Statutes',
      description: 'Official competition rules and statutes library.',
      icon: 'rules' as const,
    },
    {
      title: 'Officials Database',
      description: 'Technical officials directory and certification status.',
      icon: 'officials' as const,
    },
    {
      title: 'Event Organizers Toolkit',
      description: 'Bidding, branding, and operational requirements.',
      icon: 'toolkit' as const,
    },
  ]

  const federations = [
    'Africa Canoe Federation',
    'Asian Canoe Federation',
    'Pan American Canoe Federation',
    'European Canoe Association',
    'Oceania Canoe Federation',
  ]

  return isActionMode ? (
    <ActionMode medals={medals} timeline={timeline} />
  ) : (
    <OffseasonMode
      announcements={announcements}
      events={events}
      federations={federations}
      news={news}
      resources={resources}
    />
  )
}
