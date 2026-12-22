
import { FileQuestion, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import Button from '../components/common/Button'

export default function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <section className="flex min-h-full flex-col items-center justify-center p-8 text-center">

      <div className="mb-6 rounded-2xl bg-brand-light p-5">
        <FileQuestion
          className="h-12 w-12 text-brand-primary"
          aria-hidden="true"
        />
      </div>

      <p className="text-sm font-semibold text-brand-primary">
        Error 404
      </p>

      <h2 className="mt-3 text-3xl font-bold">
        Page Not Found
      </h2>

      <p className="mt-4 max-w-md text-sm leading-relaxed text-text-secondary">
        The page you are looking for does not exist
        or may have been moved.
      </p>

      <Button
        onClick={() => navigate('/')}
        className="mt-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Return to AI Assistant
      </Button>

    </section>
  )
}
