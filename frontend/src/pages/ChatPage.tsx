
import {
  Bot,
  GraduationCap,
  MessageCircle,
  Brain,
  Network,
  Send,
} from 'lucide-react'

import Card from '../components/common/Card'
import Button from '../components/common/Button'

const features = [
  {
    title: 'Academic Support',
    description:
      'Understand academic concepts, explore examples and receive learning assistance.',
    icon: GraduationCap,
    style:
      'bg-agent-tutor-light text-agent-tutor',
  },
  {
    title: 'University Enquiries',
    description:
      'Explore university programmes, policies and administrative information.',
    icon: MessageCircle,
    style:
      'bg-agent-enquiry-light text-agent-enquiry',
  },
  {
    title: 'Personalised Learning',
    description:
      'Receive assistance based on your saved learning preferences.',
    icon: Brain,
    style:
      'bg-agent-memory-light text-agent-memory',
  },
  {
    title: 'Intelligent Assistance',
    description:
      'Automatically route your requests to the appropriate specialised agents.',
    icon: Network,
    style:
      'bg-agent-orchestrator-light text-agent-orchestrator',
  },
]

export default function ChatPage() {
  return (
    <div className="flex min-h-full flex-col">

      {/* Welcome content */}

      <section className="mx-auto flex w-full max-w-[960px] flex-1 flex-col justify-center px-4 py-10 md:px-8 md:py-16">

        <div className="mb-10 text-center">

          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-light">
            <Bot
              className="h-11 w-11 text-brand-primary"
              aria-hidden="true"
            />
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-text-primary md:text-4xl">
            How can I help you today?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-text-secondary md:text-base">
            Your intelligent academic and university assistant.
            Learn, explore university information and receive
            personalised support in one place.
          </p>

        </div>

        {/* System capabilities */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <Card
                key={feature.title}
                className="transition-shadow hover:shadow-md"
              >
                <div className="flex items-start gap-4">

                  <div
                    className={`
                      flex h-12 w-12 shrink-0
                      items-center justify-center
                      rounded-xl
                      ${feature.style}
                    `}
                  >
                    <Icon
                      className="h-6 w-6"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <h3 className="font-semibold text-text-primary">
                      {feature.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {feature.description}
                    </p>
                  </div>

                </div>
              </Card>
            )
          })}

        </div>

      </section>

      {/* Temporary chat input */}

      <footer className="sticky bottom-0 border-t border-app-border bg-app-background px-4 py-4">

        <div className="mx-auto max-w-[960px]">

          <div className="flex items-center gap-3 rounded-message border border-app-border bg-white p-3">

            <input
              type="text"
              disabled
              aria-label="Chat message"
              placeholder="Ask Student AI"
              className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-text-secondary placeholder:text-text-muted"
            />

            <Button
              disabled
              aria-label="Send message"
              className="shrink-0"
            >
              <Send className="h-5 w-5" />
            </Button>

          </div>

          <p className="mt-3 text-center text-xs text-text-muted">
            AI-generated responses may contain errors.
            Verify important academic and university information.
          </p>

        </div>

      </footer>

    </div>
  )
}
