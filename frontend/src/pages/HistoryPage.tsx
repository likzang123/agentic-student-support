
import { History, Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import Card from '../components/common/Card'
import Button from '../components/common/Button'

export default function HistoryPage() {
  const navigate = useNavigate()

  return (
    <section className="mx-auto max-w-5xl space-y-6 p-4 md:p-8">

      <div>
        <h2 className="text-2xl font-bold text-text-primary">
          Conversation History
        </h2>

        <p className="mt-2 text-sm text-text-secondary">
          View and manage your previous conversations.
        </p>
      </div>

      <Card className="flex flex-col items-center py-16 text-center">

        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-brand-light">

          <History
            className="h-8 w-8 text-brand-primary"
            aria-hidden="true"
          />

        </div>

        <h3 className="text-xl font-semibold">
          No conversations yet
        </h3>

        <p className="mt-3 max-w-md text-sm leading-relaxed text-text-secondary">
          Your previous conversations will appear here
          once conversation storage is available.
        </p>

        <Button
          onClick={() => navigate('/')}
          className="mt-6"
        >
          <Plus className="h-5 w-5" />
          Start a Conversation
        </Button>

      </Card>

    </section>
  )
}
