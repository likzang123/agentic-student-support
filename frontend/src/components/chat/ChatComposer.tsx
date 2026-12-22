
import {
  useEffect,
  useRef,
  useState,
} from 'react'

import {
  Send,
  WifiOff,
} from 'lucide-react'

import type {
  FormEvent,
  KeyboardEvent,
} from 'react'


const MAX_MESSAGE_LENGTH = 5000


interface ChatComposerProps {
  onSend: (message: string) => Promise<void>
  isLoading: boolean
  isConnected: boolean
}


/**
 * Provide a functional message composer
 * for the student AI assistant.
 */
export function ChatComposer({
  onSend,
  isLoading,
  isConnected,
}: ChatComposerProps) {

  const [message, setMessage] = useState('')

  const textareaRef =
    useRef<HTMLTextAreaElement | null>(null)

  const submittingRef = useRef(false)

  const characterCount =
    Array.from(message).length

  const isOverLimit =
    characterCount > MAX_MESSAGE_LENGTH

  const isNearLimit =
    characterCount >= MAX_MESSAGE_LENGTH * 0.9

  const canSend =
    message.trim().length > 0 &&
    !isOverLimit &&
    !isLoading &&
    isConnected


  /**
   * Automatically resize the textarea
   * according to its content.
   */
  useEffect(() => {

    const textarea = textareaRef.current

    if (!textarea) {
      return
    }

    textarea.style.height = 'auto'

    const maximumHeight = 160

    textarea.style.height =
      `${Math.min(
        textarea.scrollHeight,
        maximumHeight
      )}px`

    textarea.style.overflowY =
      textarea.scrollHeight > maximumHeight
        ? 'auto'
        : 'hidden'

  }, [message])


  /**
   * Validate and submit the current message.
   */
  async function submitMessage() {

    if (
      !canSend ||
      submittingRef.current
    ) {
      return
    }

    const submittedMessage = message.trim()

    submittingRef.current = true

    // Clear the composer immediately.
    setMessage('')

    try {

      await onSend(submittedMessage)

    } catch {

      // Restore the draft if an unexpected
      // submission exception occurs.
      setMessage(currentMessage =>
        currentMessage || submittedMessage
      )

    } finally {

      submittingRef.current = false
    }
  }


  /**
   * Handle form submission.
   */
  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {

    event.preventDefault()

    void submitMessage()
  }


  /**
   * Enter submits the message.
   * Shift + Enter inserts a new line.
   */
  function handleKeyDown(
    event: KeyboardEvent<HTMLTextAreaElement>
  ) {

    // Avoid submitting while the user
    // is composing multilingual text.
    if (event.nativeEvent.isComposing) {
      return
    }

    if (
      event.key === 'Enter' &&
      !event.shiftKey
    ) {

      event.preventDefault()

      if (canSend) {

        void submitMessage()
      }
    }
  }


  return (
    <div className="w-full space-y-2">

      {/* Backend connection warning */}
      {!isConnected && (

        <div
          role="status"
          className="
            flex items-start gap-2
            rounded-lg border border-amber-200
            bg-amber-50 px-3 py-2
            text-xs text-amber-800
          "
        >

          <WifiOff
            size={16}
            className="shrink-0"
            aria-hidden="true"
          />

          <span>
            The AI backend is not connected.
            You can prepare your message,
            but submission is unavailable.
          </span>

        </div>

      )}

      {/* Message input form */}
      <form
        onSubmit={handleSubmit}
        aria-label="Send a message to Student AI"
        className="
          rounded-2xl border
          border-app-border
          bg-app-surface p-3
          shadow-sm transition-colors
          focus-within:border-brand-primary
          focus-within:ring-2
          focus-within:ring-brand-primary/10
          motion-reduce:transition-none
        "
      >

        {/* Accessible input label */}
        <label
          htmlFor="student-chat-input"
          className="sr-only"
        >
          Your message
        </label>

        {/* Multiline message input */}
        <textarea
          ref={textareaRef}
          id="student-chat-input"
          name="message"
          value={message}
          onChange={event =>
            setMessage(event.target.value)
          }
          onKeyDown={handleKeyDown}
          placeholder={
            isLoading
              ? 'You can prepare your next question...'
              : 'Ask Student AI anything...'
          }
          rows={1}
          aria-invalid={isOverLimit}
          aria-describedby={
            isOverLimit
              ? 'chat-character-count chat-input-error'
              : 'chat-character-count chat-input-help'
          }
          className="
            block min-h-12 w-full
            resize-none border-0
            bg-transparent px-2 py-2
            text-sm leading-relaxed
            text-text-primary
            outline-none
            placeholder:text-text-muted
            focus:ring-0
            sm:text-base
          "
        />

        {/* Character limit error */}
        {isOverLimit && (

          <p
            id="chat-input-error"
            role="alert"
            className="
              px-2 py-1 text-xs
              font-medium text-red-600
            "
          >
            Your message exceeds the
            5,000-character limit.
            Please shorten your message.
          </p>

        )}

        {/* Composer controls */}
        <div
          className="
            mt-2 flex items-end
            justify-between gap-3
          "
        >

          <div className="min-w-0 space-y-1">

            {/* Keyboard shortcut guidance */}
            <p
              id="chat-input-help"
              className="
                hidden text-xs
                text-text-muted sm:block
              "
            >
              Enter to send · Shift + Enter
              for a new line
            </p>

            {/* Character counter */}
            <p
              id="chat-character-count"
              className={`
                text-xs tabular-nums
                ${
                  isOverLimit
                    ? 'font-semibold text-red-600'
                    : isNearLimit
                      ? 'font-medium text-amber-700'
                      : 'text-text-muted'
                }
              `}
            >
              {characterCount.toLocaleString()}
              {' / '}
              {MAX_MESSAGE_LENGTH.toLocaleString()}
            </p>

          </div>

          {/* Send button */}
          <button
            type="submit"
            disabled={!canSend}
            aria-label="Send message"
            title={
              isLoading
                ? 'Wait for the current response'
                : !isConnected
                  ? 'Backend is not connected'
                  : isOverLimit
                    ? 'Message exceeds character limit'
                    : 'Send message'
            }
            className="
              inline-flex h-10 shrink-0
              items-center justify-center
              gap-2 rounded-xl
              bg-brand-primary px-4
              text-sm font-semibold
              text-white
              transition-colors
              hover:bg-brand-hover
              disabled:cursor-not-allowed
              disabled:opacity-50
              motion-reduce:transition-none
            "
          >

            <Send
              size={17}
              aria-hidden="true"
            />

            <span className="hidden sm:inline">
              Send
            </span>

          </button>

        </div>

      </form>

      {/* AI response disclaimer */}
      <p
        className="
          px-2 text-center
          text-xs leading-relaxed
          text-text-muted
        "
      >
        Student AI may generate inaccurate
        information. Verify important academic
        and university information using
        official sources.
      </p>

    </div>
  )
}


export default ChatComposer
