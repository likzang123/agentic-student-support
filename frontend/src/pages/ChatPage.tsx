
import {
  useEffect,
  useRef,
  useState,
} from 'react'

import {
  useLocation,
  useNavigate,
  useOutletContext,
} from 'react-router-dom'

import {
  Bot,
  GraduationCap,
  MessageCircle,
  Brain,
  Network,
  ArrowDown,
} from 'lucide-react'

import Card from '../components/common/Card'

import ChatMessage from '../components/chat/ChatMessage'
import ChatComposer from '../components/chat/ChatComposer'
import TypingIndicator from '../components/chat/TypingIndicator'
import ChatErrorMessage from '../components/chat/ChatErrorMessage'

import { useChat } from '../hooks/useChat'

import type {
  AppLayoutContext,
} from '../components/layout/AppLayout'


/**
 * Student assistant capability cards.
 */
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
      'Personalised learning support through saved preferences. Integration is coming soon.',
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


/**
 * Welcome screen displayed before
 * a conversation begins.
 */
function WelcomeScreen() {

  return (

    <section
      className="
        mx-auto flex w-full max-w-[960px]
        flex-1 flex-col justify-center
        px-4 py-8 md:px-8 md:py-12
      "
    >

      {/* Welcome heading */}
      <div className="mb-8 text-center">

        <div
          className="
            mx-auto mb-6 flex h-20 w-20
            items-center justify-center
            rounded-3xl bg-brand-light
          "
        >

          <Bot
            className="
              h-11 w-11 text-brand-primary
            "
            aria-hidden="true"
          />

        </div>

        <h2
          className="
            text-2xl font-bold tracking-tight
            text-text-primary md:text-4xl
          "
        >
          How can I help you today?
        </h2>

        <p
          className="
            mx-auto mt-4 max-w-xl
            text-sm leading-relaxed
            text-text-secondary md:text-base
          "
        >
          Your intelligent academic and
          university assistant. Learn,
          explore university information
          and receive assistance in one place.
        </p>

      </div>


      {/* System capabilities */}
      <div
        className="
          grid grid-cols-1 gap-4
          sm:grid-cols-2
        "
      >

        {features.map(feature => {

          const Icon = feature.icon

          return (

            <Card
              key={feature.title}
              className="
                transition-shadow
                hover:shadow-md
                motion-reduce:transition-none
              "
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

                <div className="min-w-0">

                  <h3
                    className="
                      font-semibold
                      text-text-primary
                    "
                  >
                    {feature.title}
                  </h3>

                  <p
                    className="
                      mt-2 text-sm
                      leading-relaxed
                      text-text-secondary
                    "
                  >
                    {feature.description}
                  </p>

                </div>

              </div>

            </Card>

          )
        })}

      </div>

    </section>

  )
}


/**
 * Functional conversation workspace.
 *
 * Remounting this component creates
 * a fresh local conversation.
 */
function ChatWorkspace() {

  // Reuse the centralised backend connection.
  const { connectionStatus } =
    useOutletContext<AppLayoutContext>()

  const isConnected =
    connectionStatus === 'connected'


  // Conversation state and actions.
  const {
    messages,
    isLoading,
    error,
    canRetry,
    sendMessage,
    retryMessage,
    cancelRequest,
    clearError,
  } = useChat()


  // Conversation scrolling references.
  const scrollContainerRef =
    useRef<HTMLDivElement | null>(null)

  const shouldAutoScrollRef =
    useRef(true)

  const [
    showScrollButton,
    setShowScrollButton,
  ] = useState(false)


  const hasMessages =
    messages.length > 0


  /**
   * Detect whether the user is close
   * to the bottom of the conversation.
   */
  function handleScroll() {

    const container =
      scrollContainerRef.current

    if (!container) {
      return
    }

    const distanceFromBottom =
      container.scrollHeight -
      container.scrollTop -
      container.clientHeight

    const isNearBottom =
      distanceFromBottom <= 120

    shouldAutoScrollRef.current =
      isNearBottom

    setShowScrollButton(!isNearBottom)

  }


  /**
   * Automatically follow new messages
   * unless the student is reading
   * earlier conversation content.
   */
  useEffect(() => {

    const container =
      scrollContainerRef.current

    if (
      !container ||
      !shouldAutoScrollRef.current
    ) {
      return
    }

    const frameId =
      window.requestAnimationFrame(() => {

        container.scrollTo({
          top: container.scrollHeight,
          behavior: 'auto',
        })

      })

    return () => {

      window.cancelAnimationFrame(frameId)

    }

  }, [messages, isLoading, error])


  /**
   * Return to the latest message.
   */
  function scrollToLatest() {

    const container =
      scrollContainerRef.current

    if (!container) {
      return
    }

    shouldAutoScrollRef.current = true

    const prefersReducedMotion =
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches

    container.scrollTo({
      top: container.scrollHeight,
      behavior: prefersReducedMotion
        ? 'auto'
        : 'smooth',
    })

    setShowScrollButton(false)

  }


  /**
   * Submit a student message and
   * follow the new conversation content.
   */
  async function handleSend(
    message: string
  ): Promise<void> {

    if (
      !isConnected ||
      isLoading
    ) {
      return
    }

    shouldAutoScrollRef.current = true

    setShowScrollButton(false)

    await sendMessage(message)

  }


  /**
   * Retry the previous failed request.
   */
  async function handleRetry(): Promise<void> {

    if (
      !isConnected ||
      isLoading ||
      !canRetry
    ) {
      return
    }

    shouldAutoScrollRef.current = true

    setShowScrollButton(false)

    await retryMessage()

  }


  return (

    <div
      className="
        flex h-full min-h-0
        min-w-0 flex-col
      "
    >

      {/* Scrollable conversation area */}
      <div
        className="
          relative min-h-0
          min-w-0 flex-1
        "
      >

        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="
            h-full min-w-0
            overflow-y-auto
            overscroll-contain
          "
        >

          {!hasMessages &&
            !isLoading &&
            !error ? (

            /* Initial welcome screen */
            <div className="flex min-h-full flex-col">

              <WelcomeScreen />

            </div>

          ) : (

            /* Active conversation */
            <section
              aria-label="Conversation"
              className="
                mx-auto w-full
                max-w-[960px]
                space-y-6 px-4
                py-6 md:px-8 md:py-8
              "
            >

              {/* Conversation messages */}
              <div
                role="log"
                aria-label="Chat messages"
                aria-live="polite"
                aria-relevant="additions"
                className="space-y-6"
              >

                {messages.map(message => (

                  <ChatMessage
                    key={message.id}
                    message={message}
                  />

                ))}

              </div>


              {/* Processing feedback */}
              {isLoading && (

                <TypingIndicator
                  onCancel={cancelRequest}
                />

              )}


              {/* Error feedback and recovery */}
              <ChatErrorMessage
                error={error}
                canRetry={canRetry}
                isLoading={isLoading}
                isConnected={isConnected}
                onRetry={handleRetry}
                onDismiss={clearError}
              />

            </section>

          )}

        </div>


        {/* Return to latest message */}
        {showScrollButton && hasMessages && (

          <button
            type="button"
            onClick={scrollToLatest}
            aria-label="Scroll to latest message"
            title="Scroll to latest message"
            className="
              absolute bottom-4 left-1/2
              z-10 flex h-10 w-10
              -translate-x-1/2
              items-center justify-center
              rounded-full border
              border-app-border
              bg-app-surface
              text-text-secondary
              shadow-md transition-colors
              hover:bg-slate-100
              hover:text-brand-primary
              motion-reduce:transition-none
            "
          >

            <ArrowDown
              size={19}
              aria-hidden="true"
            />

          </button>

        )}

      </div>


      {/* Functional chat composer */}
      <footer
        className="
          shrink-0 border-t
          border-app-border
          bg-app-background
          px-4 py-3 md:px-8
        "
      >

        <div
          className="
            mx-auto w-full
            max-w-[896px]
          "
        >

          <ChatComposer
            onSend={handleSend}
            isLoading={isLoading}
            isConnected={isConnected}
          />

        </div>

      </footer>

    </div>

  )
}


/**
 * Main chat route.
 *
 * Handles explicit New Conversation
 * navigation requests.
 */
export default function ChatPage() {

  const location = useLocation()

  const navigate = useNavigate()

  const navigationState =
    location.state as {
      newConversation?: boolean
    } | null

  const isNewConversation =
    navigationState?.newConversation === true


  /**
   * Keep the workspace key stable when
   * consuming the navigation state.
   *
   * A new conversation request changes
   * the key and resets the workspace.
   */
  const [
    conversationKey,
    setConversationKey,
  ] = useState(location.key)

  const [
    handledLocationKey,
    setHandledLocationKey,
  ] = useState<string | null>(null)


  if (
    isNewConversation &&
    handledLocationKey !== location.key
  ) {

    setHandledLocationKey(location.key)

    setConversationKey(location.key)

  }


  /**
   * Consume the navigation flag so
   * browser history does not repeatedly
   * trigger the same reset request.
   */
  useEffect(() => {

    if (!isNewConversation) {
      return
    }

    void navigate(
      {
        pathname: location.pathname,
        search: location.search,
        hash: location.hash,
      },
      {
        replace: true,
        state: null,
      }
    )

  }, [
    isNewConversation,
    location.pathname,
    location.search,
    location.hash,
    navigate,
  ])


  return (

    <ChatWorkspace key={conversationKey} />

  )
}
