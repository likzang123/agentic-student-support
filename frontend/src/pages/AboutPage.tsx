
import {
  Bot,
  Network,
  GraduationCap,
  MessageCircle,
  Brain,
} from 'lucide-react'

import Card from '../components/common/Card'

const agents = [
  {
    name: 'Orchestrator Agent',
    description:
      'Analyses user intent and routes requests to the appropriate specialised agents.',
    icon: Network,
    style:
      'bg-agent-orchestrator-light text-agent-orchestrator',
  },
  {
    name: 'Tutor Agent',
    description:
      'Provides academic explanations and learning assistance using relevant knowledge.',
    icon: GraduationCap,
    style:
      'bg-agent-tutor-light text-agent-tutor',
  },
  {
    name: 'Enquiry Agent',
    description:
      'Handles university-related enquiries and retrieves relevant administrative information.',
    icon: MessageCircle,
    style:
      'bg-agent-enquiry-light text-agent-enquiry',
  },
  {
    name: 'Memory Agent',
    description:
      'Manages persistent user preferences to support personalised interactions.',
    icon: Brain,
    style:
      'bg-agent-memory-light text-agent-memory',
  },
]

const technologies = [
  {
    name: 'React',
    purpose: 'Frontend user interface',
  },
  {
    name: 'TypeScript',
    purpose: 'Type-safe frontend development',
  },
  {
    name: 'Tailwind CSS',
    purpose: 'Responsive interface styling',
  },
  {
    name: 'Python',
    purpose: 'Backend and AI development',
  },
  {
    name: 'Llama',
    purpose: 'Language model',
  },
  {
    name: 'Ollama',
    purpose: 'Local model execution',
  },
  {
    name: 'LangGraph',
    purpose: 'Agent workflow coordination',
  },
  {
    name: 'Hugging Face',
    purpose: 'Embedding model ecosystem',
  },
  {
    name: 'ChromaDB',
    purpose: 'Vector-based knowledge retrieval',
  },
  {
    name: 'SQLite',
    purpose: 'Persistent data storage',
  },
]

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-6xl space-y-8 p-4 md:p-8">

      <div>
        <h2 className="text-2xl font-bold">
          About the System
        </h2>

        <p className="mt-2 text-sm text-text-secondary">
          Explore the architecture and technologies
          behind the student AI assistant.
        </p>
      </div>

      {/* Project overview */}

      <Card>

        <div className="flex flex-col gap-5 sm:flex-row">

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-light">
            <Bot className="h-9 w-9 text-brand-primary" />
          </div>

          <div>
            <h3 className="text-xl font-bold">
              Agentic AI-Powered Multi-Agent System
            </h3>

            <p className="mt-1 font-medium text-brand-primary">
              Student Learning and Enquiry Management
            </p>

            <p className="mt-4 text-sm leading-relaxed text-text-secondary">
              This project integrates specialised AI agents
              within a unified platform to support academic
              learning, university enquiries and personalised
              student assistance.
            </p>

          </div>

        </div>

      </Card>

      {/* Agent architecture */}

      <section>

        <h3 className="mb-4 text-xl font-semibold">
          System Architecture
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          {agents.map((agent) => {
            const Icon = agent.icon

            return (
              <Card key={agent.name}>

                <div
                  className={`
                    mb-4 inline-flex rounded-xl p-3
                    ${agent.style}
                  `}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <h4 className="font-semibold">
                  {agent.name}
                </h4>

                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {agent.description}
                </p>

              </Card>
            )
          })}

        </div>

      </section>

      {/* Technologies */}

      <section>

        <h3 className="mb-4 text-xl font-semibold">
          Technology Stack
        </h3>

        <Card>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

            {technologies.map((technology) => (
              <div
                key={technology.name}
                className="rounded-lg border border-app-border p-4"
              >
                <h4 className="text-sm font-semibold text-brand-primary">
                  {technology.name}
                </h4>

                <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                  {technology.purpose}
                </p>
              </div>
            ))}

          </div>

        </Card>

      </section>

      <footer className="text-center text-xs text-text-muted">
        Student AI Assistant — Development Version
      </footer>

    </section>
  )
}
