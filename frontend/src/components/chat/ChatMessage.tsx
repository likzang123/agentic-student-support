
import {
  useEffect,
  useRef,
  useState,
} from 'react'

import {
  AlertCircle,
  Bot,
  Check,
  Clock,
  Copy,
  User,
} from 'lucide-react'

import AgentBadge from './AgentBadge'
import MarkdownRenderer from './MarkdownRenderer'
import SourceReferences from './SourceReferences'

import type {
  ChatMessage as ChatMessageData,
  ChatStatus,
} from '../../types/chat'


interface ChatMessageProps {
  message: ChatMessageData
}


/**
 * Format message timestamps.
 */
function formatTimestamp(
  timestamp: string
): string {

  const date = new Date(timestamp)

  if (Number.isNaN(date.getTime())) {
    return ''
  }

  return new Intl.DateTimeFormat(
    undefined,
    {
      hour: 'numeric',
      minute: '2-digit',
    }
  ).format(date)
}


/**
 * Format backend processing duration.
 */
function formatProcessingTime(
  milliseconds: number
): string {

  if (
    !Number.isFinite(milliseconds) ||
    milliseconds < 0
  ) {
    return 'Unavailable'
  }

  if (milliseconds < 1000) {
    return `${Math.round(milliseconds)} ms`
  }

  return `${(milliseconds / 1000).toFixed(2)} s`
}


/**
 * Display relevant application-level status.
 */
function ResponseStatus({
  status,
}: {
  status: ChatStatus
}) {

  if (status === 'partial_success') {

    return (
      <div
        className="
          mb-3 flex items-start gap-2
          rounded-lg border border-amber-200
          bg-amber-50 p-3
          text-sm text-amber-800
        "
      >

        <AlertCircle
          size={18}
          className="mt-0.5 shrink-0"
          aria-hidden="true"
        />

        <div>

          <p className="font-semibold">
            Partially completed
          </p>

          <p className="mt-1">
            Some parts of your request
            could not be completed.
            Available responses are shown below.
          </p>

        </div>

      </div>
    )
  }

  if (status === 'insufficient_evidence') {

    return (
      <div
        className="
          mb-3 flex items-start gap-2
          rounded-lg border border-amber-200
          bg-amber-50 p-3
          text-sm text-amber-800
        "
      >

        <AlertCircle
          size={18}
          className="mt-0.5 shrink-0"
          aria-hidden="true"
        />

        <div>

          <p className="font-semibold">
            Insufficient verified information
          </p>

          <p className="mt-1">
            The system could not retrieve
            sufficient evidence to answer
            your request confidently.
          </p>

        </div>

      </div>
    )
  }

  if (status === 'clarification_required') {

    return (
      <div
        className="
          mb-3 rounded-lg
          border border-blue-200
          bg-blue-50 p-3
          text-sm text-blue-800
        "
      >
        Additional information is required.
      </div>
    )
  }

  return null
}


/**
 * Display a student or assistant message.
 */
export function ChatMessage({
  message,
}: ChatMessageProps) {

  const isUser = message.role === 'user'

  const response = message.chatResponse

  const timestamp = formatTimestamp(
    message.timestamp
  )

  const [copyStatus, setCopyStatus] =
    useState<'idle' | 'copied' | 'failed'>('idle')

  const timeoutRef =
    useRef<ReturnType<typeof setTimeout> | null>(null)

  const isMountedRef = useRef(true)

  useEffect(() => {

    isMountedRef.current = true

    return () => {

      isMountedRef.current = false

      if (timeoutRef.current !== null) {

        clearTimeout(timeoutRef.current)

        timeoutRef.current = null
      }
    }

  }, [])


  /**
   * Copy the complete assistant response.
   */
  async function handleCopy() {

    if (timeoutRef.current !== null) {

      clearTimeout(timeoutRef.current)

      timeoutRef.current = null
    }

    let nextStatus: 'copied' | 'failed'

    try {

      await navigator.clipboard.writeText(
        message.content
      )

      nextStatus = 'copied'

    } catch {

      nextStatus = 'failed'
    }

    if (!isMountedRef.current) {
      return
    }

    setCopyStatus(nextStatus)

    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = setTimeout(() => {

      setCopyStatus('idle')

      timeoutRef.current = null

    }, 2000)
  }


  /**
   * Student message.
   */
  if (isUser) {

    return (
      <article
        className="
          flex items-start justify-end
          gap-3
        "
        aria-label="Your message"
      >

        <div
          className="
            min-w-0 max-w-[85%]
            space-y-2 sm:max-w-[75%]
          "
        >

          {/* Student message metadata */}
          <div
            className="
              flex flex-wrap items-center
              justify-end gap-2
            "
          >

            <span
              className="
                text-sm font-medium
                text-text-primary
              "
            >
              You
            </span>

            <time
              dateTime={message.timestamp}
              className="
                text-xs text-text-muted
              "
            >
              {timestamp}
            </time>

          </div>

          {/* Student message bubble */}
          <div
            className="
              whitespace-pre-wrap
              wrap-break-word rounded-2xl
              rounded-tr-sm
              bg-brand-primary
              px-4 py-3
              text-sm leading-relaxed
              text-white
              sm:text-base
            "
          >
            {message.content}
          </div>

        </div>

        {/* Student avatar */}
        <div
          className="
            flex h-9 w-9 shrink-0
            items-center justify-center
            rounded-full bg-slate-200
            text-slate-600
          "
        >

          <User
            size={19}
            aria-hidden="true"
          />

        </div>

      </article>
    )
  }


  /**
   * Assistant message.
   */
  return (
    <article
      className="
        flex min-w-0 items-start gap-3
      "
      aria-label="Student AI response"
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
          min-w-0 flex-1
          space-y-2
        "
      >

        {/* Assistant metadata */}
        <div
          className="
            flex flex-wrap items-center
            gap-2
          "
        >

          <span
            className="
              text-sm font-semibold
              text-text-primary
            "
          >
            Student AI
          </span>

          <time
            dateTime={message.timestamp}
            className="
              text-xs text-text-muted
            "
          >
            {timestamp}
          </time>

        </div>

        {/* Specialised agent identification */}
        {response &&
          response.agents_used.length > 0 && (

          <div
            className="
              flex flex-wrap items-center
              gap-2
            "
          >

            {response.agents_used.map(agent => (

              <AgentBadge
                key={agent}
                agent={agent}
              />

            ))}

          </div>

        )}

        {/* Assistant message bubble */}
        <div
          className="
            min-w-0 rounded-2xl
            rounded-tl-sm
            border border-app-border
            bg-app-surface
            px-4 py-3
            shadow-sm
            sm:px-5
          "
        >

          {/* Execution outcome */}
          {response && (

            <ResponseStatus
              status={response.status}
            />

          )}

          {/* Formatted AI response */}
          <MarkdownRenderer
            content={message.content}
          />

          {/* Retrieved source references */}
          {response && (

            <SourceReferences
              agentResults={response.agent_results}
            />

          )}

        </div>

        {/* Response actions and metadata */}
        <div
          className="
            flex flex-wrap items-center
            justify-between gap-3
            px-1
          "
        >

          {/* Copy response button */}
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy assistant response"
            className="
              flex items-center gap-2
              rounded-md px-2 py-1
              text-xs text-text-muted
              transition-colors
              hover:bg-slate-100
              hover:text-text-primary
            "
          >

            {copyStatus === 'copied' ? (

              <Check
                size={15}
                aria-hidden="true"
              />

            ) : (

              <Copy
                size={15}
                aria-hidden="true"
              />

            )}

            <span aria-live="polite">

              {copyStatus === 'copied'
                ? 'Copied!'
                : copyStatus === 'failed'
                  ? 'Copy failed'
                  : 'Copy response'}

            </span>

          </button>

          {/* Backend processing duration */}
          {response && (

            <div
              className="
                flex items-center gap-1.5
                text-xs text-text-muted
              "
              title="Backend processing time"
            >

              <Clock
                size={14}
                aria-hidden="true"
              />

              <span>
                Backend: {formatProcessingTime(
                  response.total_time_ms
                )}
              </span>

            </div>

          )}

        </div>

      </div>

    </article>
  )
}


export default ChatMessage
