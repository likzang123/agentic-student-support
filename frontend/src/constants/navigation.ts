
import {
  MessageSquare,
  History,
  Settings2,
  Info,
} from 'lucide-react'

export const navigationItems = [
  {
    label: 'AI Assistant',
    path: '/',
    icon: MessageSquare,
  },
  {
    label: 'Conversation History',
    path: '/history',
    icon: History,
  },
  {
    label: 'My Preferences',
    path: '/preferences',
    icon: Settings2,
  },
  {
    label: 'About the System',
    path: '/about',
    icon: Info,
  },
]
