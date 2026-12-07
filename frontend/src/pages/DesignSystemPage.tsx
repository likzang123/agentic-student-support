
import {
  Bot,
  Send,
  Trash2,
  GraduationCap,
  MessageCircle,
  Brain,
} from 'lucide-react'

import Button from '../components/common/Button'
import Card from '../components/common/Card'
import AgentBadge from '../components/chat/AgentBadge'

const features = [
  {
    title: 'Academic Support',
    description:
      'Receive academic explanations and learning assistance.',
    icon: GraduationCap,
    style: 'text-agent-tutor bg-agent-tutor-light',
  },
  {
    title: 'University Enquiries',
    description:
      'Explore university programmes, policies and information.',
    icon: MessageCircle,
    style: 'text-agent-enquiry bg-agent-enquiry-light',
  },
  {
    title: 'Personalised Learning',
    description:
      'Manage your preferences for personalised assistance.',
    icon: Brain,
    style: 'text-agent-memory bg-agent-memory-light',
  },
]

export default function DesignSystemPage() {
  return (
    <main className="min-h-screen bg-app-background p-6 md:p-10">

      <div className="mx-auto max-w-6xl space-y-8">

        {/* Page heading */}

        <header className="flex items-center gap-4">
          <div className="rounded-card bg-brand-navy p-3">
            <Bot className="h-8 w-8 text-white" />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-text-primary">
              Student AI Assistant
            </h1>

            <p className="mt-1 text-sm text-text-muted">
              Frontend Design System
            </p>
          </div>
        </header>

        {/* Button components */}

        <Card>
          <h2 className="mb-5 text-xl font-semibold">
            Button Components
          </h2>

          <div className="flex flex-wrap gap-3">
            <Button>
              <Send className="h-4 w-4" />
              Send Message
            </Button>

            <Button variant="secondary">
              Cancel
            </Button>

            <Button variant="ghost">
              View Details
            </Button>

            <Button variant="danger">
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>

            <Button isLoading>
              Processing...
            </Button>

            <Button disabled>
              Disabled
            </Button>
          </div>

          <p className="mt-4 text-sm text-text-muted">
            Visual component preview — actions are not connected
            to the backend.
          </p>
        </Card>

        {/* Agent badges */}

        <Card>
          <h2 className="mb-5 text-xl font-semibold">
            Agent Identification
          </h2>

          <div className="flex flex-wrap gap-3">
            <AgentBadge agent="orchestrator" />
            <AgentBadge agent="tutor" />
            <AgentBadge agent="enquiry" />
            <AgentBadge agent="memory" />
          </div>
        </Card>

        {/* Feature cards */}

        <section>
          <h2 className="mb-4 text-xl font-semibold">
            Feature Cards
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <Card key={feature.title}>

                  <div
                    className={`
                      mb-4 inline-flex rounded-card p-3
                      ${feature.style}
                    `}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-base font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {feature.description}
                  </p>

                </Card>
              )
            })}

          </div>
        </section>

        {/* Example conversation */}

        <Card>
          <h2 className="mb-5 text-xl font-semibold">
            Message Components
          </h2>

          <div className="space-y-5">

            <div className="flex justify-end">
              <div className="max-w-[85%] rounded-message bg-brand-light px-4 py-3 text-sm">
                Explain polymorphism with an example.
              </div>
            </div>

            <div className="max-w-[90%] space-y-3">
              <AgentBadge agent="tutor" />

              <div className="rounded-message border border-app-border bg-white p-4">

                <p className="leading-relaxed">
                  Polymorphism is an object-oriented programming
                  concept that allows objects of different classes
                  to respond to the same method in different ways.
                </p>

                <p className="mt-3 text-sm text-text-muted">
                  Example response for design testing.
                </p>

              </div>
            </div>

          </div>
        </Card>

        <footer className="pb-4 text-center text-sm text-text-muted">
          Design System v1.0
        </footer>

      </div>

    </main>
  )
}
