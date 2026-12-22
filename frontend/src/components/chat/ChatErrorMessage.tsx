
import {
  AlertCircle,
  Clock,
  RefreshCw,
  WifiOff,
  X,
} from 'lucide-react'

import type {
  ChatError,
  ChatErrorCode,
} from '../../types/chat'


interface ChatErrorMessageProps {
  error: ChatError | null
  canRetry: boolean
  isLoading: boolean
  isConnected: boolean
  onRetry: () => Promise<void>
  onDismiss: () => void
}


interface ErrorPresentation {
  title: string
  guidance: string
  icon: typeof AlertCircle
}


/**
 * Define user-friendly presentation
 * for each supported error category.
 */
const errorConfig: Record<
  ChatErrorCode,
  ErrorPresentation
> = {

  validation_error: {
    title: 'Invalid message',
    guidance:
      'Review your message and make sure ' +
      'it meets the input requirements.',
    icon: AlertCircle,
  },

  network_error: {
    title: 'Connection failed',
    guidance:
      'Check whether the AI backend is ' +
      'connected before trying again.',
    icon: WifiOff,
  },

  timeout: {
    title: 'Request timed out',
    guidance:
      'The request exceeded the waiting limit. ' +
      'Try again or submit a shorter question.',
    icon: Clock,
  },

  server_error: {
    title: 'Unable to complete request',
    guidance:
      'The AI system could not complete ' +
      'your request. Review the message ' +
      'below for available recovery options.',
    icon: AlertCircle,
  },

  cancelled: {
    title: 'Request cancelled',
    guidance:
      'You can submit another question ' +
      'when you are ready.',
    icon: X,
  },

  unexpected_error: {
    title: 'Unexpected error',
    guidance:
      'Dismiss this message and try ' +
      'submitting a new request.',
    icon: AlertCircle,
  },
}


/**
 * Display application errors and
 * appropriate recovery actions.
 */
export function ChatErrorMessage({
  error,
  canRetry,
  isLoading,
  isConnected,
  onRetry,
  onDismiss,
}: ChatErrorMessageProps) {

  // Do not display an empty error section.
  if (!error) {
    return null
  }

  const config =
    errorConfig[error.code] ??
    errorConfig.unexpected_error

  const Icon = config.icon

  const isCancelled =
    error.code === 'cancelled'

  const showRetry =
    error.retryable && canRetry

  const retryDisabled =
    isLoading || !isConnected

  const containerStyle = isCancelled
    ? 'border-slate-200 bg-slate-50'
    : 'border-red-200 bg-red-50'

  const iconStyle = isCancelled
    ? 'text-slate-500'
    : 'text-red-600'

  const titleStyle = isCancelled
    ? 'text-slate-700'
    : 'text-red-800'


  /**
   * Retry the failed request through
   * the existing conversation hook.
   */
  function handleRetry() {

    if (
      !showRetry ||
      retryDisabled
    ) {
      return
    }

    void onRetry()
  }


  return (
    <section
      aria-label="Request feedback"
      className={`
        min-w-0 rounded-xl
        border p-4
        ${containerStyle}
      `}
    >

      {/* Error information */}
      <div
        role={isCancelled ? 'status' : 'alert'}
        aria-atomic="true"
        className="flex items-start gap-3"
      >

        {/* Error category icon */}
        <Icon
          size={21}
          className={`
            mt-0.5 shrink-0
            ${iconStyle}
          `}
          aria-hidden="true"
        />

        <div className="min-w-0 flex-1">

          {/* Error title */}
          <h3
            className={`
              text-sm font-semibold
              ${titleStyle}
            `}
          >
            {config.title}
          </h3>

          {/* Normalised error message */}
          <p
            className="
              mt-1 wrap-break-word
              text-sm leading-relaxed
              text-text-primary
            "
          >
            {error.message}
          </p>

          {/* Recovery guidance */}
          <p
            className="
              mt-2 text-xs
              leading-relaxed
              text-text-secondary
            "
          >
            {config.guidance}
          </p>

        </div>

      </div>

      {/* Recovery controls */}
      <div
        className="
          mt-4 flex flex-wrap
          items-center gap-2
        "
      >

        {/* Retry failed request */}
        {showRetry && (

          <button
            type="button"
            onClick={handleRetry}
            disabled={retryDisabled}
            aria-label="Retry failed request"
            title={
              !isConnected
                ? 'Wait for the backend to reconnect'
                : isLoading
                  ? 'A request is already processing'
                  : 'Retry the failed request'
            }
            className="
              inline-flex items-center
              justify-center gap-2
              rounded-lg bg-brand-primary
              px-3 py-2
              text-xs font-semibold
              text-white
              transition-colors
              hover:bg-brand-hover
              disabled:cursor-not-allowed
              disabled:opacity-50
              motion-reduce:transition-none
            "
          >

            <RefreshCw
              size={15}
              aria-hidden="true"
            />

            Try again

          </button>

        )}

        {/* Dismiss feedback */}
        <button
          type="button"
          onClick={onDismiss}
          disabled={isLoading}
          aria-label="Dismiss request feedback"
          className="
            inline-flex items-center
            justify-center gap-2
            rounded-lg border
            border-app-border
            bg-app-surface
            px-3 py-2
            text-xs font-medium
            text-text-secondary
            transition-colors
            hover:bg-slate-100
            hover:text-text-primary
            disabled:cursor-not-allowed
            disabled:opacity-50
            motion-reduce:transition-none
          "
        >

          <X
            size={15}
            aria-hidden="true"
          />

          Dismiss

        </button>

      </div>

      {/* Retry availability feedback */}
      {showRetry && !isConnected && (

        <p
          role="status"
          className="
            mt-3 text-xs
            text-text-secondary
          "
        >
          Retry will become available when
          the AI backend reconnects.
        </p>

      )}

    </section>
  )
}


export default ChatErrorMessage
