import { Link, useRouterState } from '@tanstack/react-router'

type ModeToggleProps = {
  currentMode: 'action' | 'offseason'
}

export function ModeToggle({ currentMode }: ModeToggleProps) {
  const search = useRouterState({
    select: (state) => state.location.search,
  })

  const offseasonSearch = { ...search, mode: undefined }
  const actionSearch = { ...search, mode: 'action' }

  return (
    <div className="inline-flex flex-wrap rounded-full border border-current/20 bg-white/5 p-1 text-xs font-semibold">
      <Link
        to="/"
        search={offseasonSearch}
        className={`rounded-full px-3 py-1 transition ${
          currentMode === 'offseason'
            ? 'bg-current/15 text-current'
            : 'text-current/60 hover:text-current'
        }`}
      >
        Offseason
      </Link>
      <Link
        to="/"
        search={actionSearch}
        className={`rounded-full px-3 py-1 transition ${
          currentMode === 'action'
            ? 'bg-current/15 text-current'
            : 'text-current/60 hover:text-current'
        }`}
      >
        Action
      </Link>
    </div>
  )
}
