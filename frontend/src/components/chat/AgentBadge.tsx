
import {
  Network,
  GraduationCap,
  MessageCircle,
  Brain,
} from 'lucide-react'

export type AgentType =
  | 'orchestrator'
  | 'tutor'
  | 'enquiry'
  | 'memory'

interface AgentBadgeProps {
  agent: AgentType
}

const agentConfig = {
  orchestrator: {
    label: 'Orchestrator Agent',
    icon: Network,
    style:
      'bg-agent-orchestrator-light text-agent-orchestrator',
  },

  tutor: {
    label: 'Tutor Agent',
    icon: GraduationCap,
    style:
      'bg-agent-tutor-light text-agent-tutor',
  },

  enquiry: {
    label: 'Enquiry Agent',
    icon: MessageCircle,
    style:
      'bg-agent-enquiry-light text-agent-enquiry',
  },

  memory: {
    label: 'Memory Agent',
    icon: Brain,
    style:
      'bg-agent-memory-light text-agent-memory',
  },
}

export default function AgentBadge({
  agent,
}: AgentBadgeProps) {
  const config = agentConfig[agent]
  const Icon = config.icon

  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        rounded-full px-3 py-1.5
        text-xs font-semibold
        ${config.style}
      `}
    >
      <Icon
        className="h-4 w-4"
        aria-hidden="true"
      />

      {config.label}
    </span>
  )
}
