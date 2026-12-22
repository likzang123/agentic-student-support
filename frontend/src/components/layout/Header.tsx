
import { Menu } from 'lucide-react'
import { useLocation } from 'react-router-dom'

import { navigationItems } from '../../constants/navigation'

import type {
  ConnectionStatus,
} from '../../hooks/useBackendHealth'

interface HeaderProps {
  onMenuClick: () => void
  connectionStatus?: ConnectionStatus
}

const statusConfig = {
  connected: {
    label: 'Connected',
    colour: 'bg-status-success',
  },
  disconnected: {
    label: 'Disconnected',
    colour: 'bg-status-error',
  },
  checking: {
    label: 'Connecting...',
    colour: 'bg-status-warning',
  },
  'not-configured': {
    label: 'Not connected',
    colour: 'bg-slate-400',
  },
}

export default function Header({
  onMenuClick,
  connectionStatus = 'not-configured',
}: HeaderProps) {
  const location = useLocation()

  const currentPage = navigationItems.find(
    (item) => item.path === location.pathname
  )

  const status = statusConfig[connectionStatus]

  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-app-border bg-app-surface px-4 md:px-6">

      {/* Page title */}

      <div className="flex min-w-0 items-center gap-3">

        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          aria-controls="mobile-navigation"
          className="rounded-lg p-2 text-text-secondary hover:bg-slate-100 md:hidden"
        >
          <Menu className="h-6 w-6" />
        </button>

        <h1 className="truncate text-lg font-semibold text-text-primary md:text-xl">
          {currentPage?.label ?? 'Student AI'}
        </h1>

      </div>

      {/* Backend connection status */}

      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="flex shrink-0 items-center gap-2"
      >
        <span
          aria-hidden="true"
          className={`h-2.5 w-2.5 rounded-full ${status.colour}`}
        />

        <span className="text-xs font-medium text-text-secondary sm:text-sm">
          {status.label}
        </span>
      </div>

    </header>
  )
}
