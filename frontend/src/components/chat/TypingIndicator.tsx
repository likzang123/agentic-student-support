
import {
  useEffect,
  useState,
} from 'react'

import {
  Bot,
  Clock,
  Square,
} from 'lucide-react'


interface TypingIndicatorProps {
  onCancel: () => void
}


/**
 * Format elapsed processing time.
 */
function formatElapsedTime(
  seconds: number
): string {

  const minutes = Math.floor(seconds / 60)

  const remainingSeconds = seconds % 60

  if (minutes === 0) {
    return `${remainingSeconds}s`
  }

  return `${minutes}m ${String(
    remainingSeconds
  ).padStart(2, '0')}s`
}


/**
 * Provide waiting feedback without claiming
 * access to internal backend execution stages.
 */
function getProcessingMessage(
  elapsedSeconds: number
): string {

  if (elapsedSeconds >= 120) {

    return (
      'This request is taking longer than expected. ' +
      'You can continue waiting or cancel.'
    )
  }

  if (elapsedSeconds >= 60) {

    return (
      'The system is still processing your request. ' +
      'Thank you for your patience.'
    )
  }

  if (elapsedSeconds >= 15) {

    return (
      'Complex requests may require ' +
      'additional processing time.'
    )
  }

  return (
    'Please wait while the AI system ' +
    'prepares your response.'
  )
}


/**
 * Display processing feedback while
 * an assistant response is pending.
 */
export function TypingIndicator({
  onCancel,
}: TypingIndicatorProps) {

  const [elapsedSeconds, setElapsedSeconds] =
    useState(0)


  /**
   * Track elapsed waiting time.
   *
   * The interval is automatically removed
   * when the component is unmounted.
   */
  useEffect(() => {

    const startedAt = performance.now()

    const intervalId = window.setInterval(() => {

      const elapsed = Math.floor(
        (performance.now() - startedAt) / 1000
      )

      setElapsedSeconds(elapsed)

    }, 1000)

    return () => {

      window.clearInterval(intervalId)
    }

  }, [])


  const processingMessage =
    getProcessingMessage(elapsedSeconds)


  return (
    <article
      className="
        flex min-w-0 items-start gap-3
      "
      aria-label="Assistant processing indicator"
    >

      {/* Assistant avatar */}
      <div
        className="
          flex h-9 w-9 shrink-0
          items-center justify-center
          rounded-full bg-brand-light
          text-brand-primary
        "
      >

        <Bot
          size={21}
          aria-hidden="true"
        />

      </div>

      <div
        className="
          min-w-0 flex-1 space-y-2
        "
      >

        {/* Assistant identification */}
        <div
          className="
            text-sm font-semibold
            text-text-primary
          "
        >
          Student AI
        </div>

        {/* Processing card */}
        <div
          className="
            min-w-0 rounded-2xl
            rounded-tl-sm
            border border-app-border
            bg-app-surface
            px-4 py-4 shadow-sm
            sm:px-5
          "
        >

          {/* Processing status */}
          <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="space-y-3"
          >

            <div
              className="
                flex flex-wrap
                items-center gap-3
              "
            >

              {/* Animated processing dots */}
              <div
                className="
                  flex shrink-0
                  items-center gap-1.5
                "
                aria-hidden="true"
              >

                <span
                  className="
                    h-2 w-2 rounded-full
                    bg-brand-primary
                    motion-safe:animate-bounce
                  "
                  style={{
                    animationDelay: '0ms',
                  }}
                />

                <span
                  className="
                    h-2 w-2 rounded-full
                    bg-brand-primary
                    motion-safe:animate-bounce
                  "
                  style={{
                    animationDelay: '150ms',
                  }}
                />

                <span
                  className="
                    h-2 w-2 rounded-full
                    bg-brand-primary
                    motion-safe:animate-bounce
                  "
                  style={{
                    animationDelay: '300ms',
                  }}
                />

              </div>

              {/* Status heading */}
              <p
                className="
                  text-sm font-semibold
                  text-text-primary
                "
              >
                Processing your request...
              </p>

            </div>

            {/* Adaptive waiting feedback */}
            <p
              className="
                text-sm leading-relaxed
                text-text-secondary
              "
            >
              {processingMessage}
            </p>

          </div>

          {/* Processing metadata and controls */}
          <div
            className="
              mt-4 flex flex-wrap
              items-center justify-between
              gap-3 border-t
              border-app-border pt-3
            "
          >

            {/* Elapsed waiting time */}
            <div
              className="
                flex items-center gap-1.5
                text-xs text-text-muted
              "
            >

              <Clock
                size={15}
                aria-hidden="true"
              />

              <span
                className="tabular-nums"
                aria-live="off"
              >
                {formatElapsedTime(
                  elapsedSeconds
                )} elapsed
              </span>

            </div>

            {/* Cancel request button */}
            <button
              type="button"
              onClick={onCancel}
              aria-label="Cancel response request"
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
                hover:border-slate-300
                hover:bg-slate-50
                hover:text-text-primary
                motion-reduce:transition-none
              "
            >

              <Square
                size={13}
                aria-hidden="true"
              />

              Cancel

            </button>

          </div>

        </div>

      </div>

    </article>
  )
}


export default TypingIndicator
