
import { Bot, Plus, X, MessageSquare } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'

import Button from '../common/Button'
import { navigationItems } from '../../constants/navigation'

interface SidebarProps {
  onClose: () => void
}

export default function Sidebar({
  onClose,
}: SidebarProps) {
  const navigate = useNavigate()

  function handleNewConversation() {
    navigate('/', {
      state: {
        newConversation: true,
      },
    })

    onClose()
  }

  return (
    <aside className="flex h-full w-[260px] shrink-0 flex-col bg-brand-navy text-white">

      {/* Application branding */}

      <div className="flex items-center gap-3 px-4 py-6">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary">
          <Bot
            className="h-6 w-6"
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-bold">
            Student AI
          </h2>

          <p className="text-xs text-slate-300">
            Intelligent Assistant
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation"
          className="rounded-lg p-2 hover:bg-white/10 md:hidden"
        >
          <X className="h-5 w-5" />
        </button>

      </div>

      {/* New conversation */}

      <div className="px-4">
        <Button
          onClick={handleNewConversation}
          className="w-full"
        >
          <Plus className="h-5 w-5" />
          New Conversation
        </Button>
      </div>

      {/* Main navigation */}

      <nav
        aria-label="Main navigation"
        className="mt-8 px-3"
      >
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        <div className="space-y-1">

          {navigationItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `
                    flex min-h-11 items-center gap-3
                    rounded-lg px-3 py-3
                    text-sm font-medium
                    transition-colors
                    ${
                      isActive
                        ? 'bg-[#28466D] text-white'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }
                  `
                }
              >
                <Icon
                  className="h-5 w-5 shrink-0"
                  aria-hidden="true"
                />

                <span>{item.label}</span>
              </NavLink>
            )
          })}

        </div>
      </nav>

      {/* Recent conversations */}

      <section
        aria-label="Recent conversations"
        className="mt-6 min-h-0 flex-1 overflow-y-auto border-t border-white/10 px-4 pt-6"
      >
        <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Recent Conversations
        </h3>

        <div className="flex items-center gap-2 rounded-lg bg-white/5 p-3">

          <MessageSquare
            className="h-4 w-4 shrink-0 text-slate-400"
            aria-hidden="true"
          />

          <p className="text-xs text-slate-300">
            No conversations yet
          </p>

        </div>
      </section>

      {/* Student workspace */}

      <div className="border-t border-white/10 p-4">

        <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3B6496] font-semibold">
            S
          </div>

          <div className="min-w-0">
            <p className="text-sm font-semibold">
              Student
            </p>

            <p className="text-xs text-slate-300">
              Student workspace
            </p>
          </div>

        </div>

      </div>

    </aside>
  )
}
