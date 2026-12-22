
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'

import {
  sendChatMessage,
  ChatServiceError,
} from '../services/chatService'

import type {
  ChatMessage,
  ChatError,
  ChatResponse,
} from '../types/chat'


const MAX_MESSAGE_LENGTH = 5000


/**
 * Create a conversation message.
 */
function createMessage(
  role: ChatMessage['role'],
  content: string,
  chatResponse?: ChatResponse
): ChatMessage {

  return {
    id: crypto.randomUUID(),
    role,
    content,
    timestamp: new Date().toISOString(),

    ...(chatResponse
      ? { chatResponse }
      : {}),
  }
}


/**
 * Manage student AI conversation state.
 */
export function useChat() {

  const [messages, setMessages] =
    useState<ChatMessage[]>([])

  const [isLoading, setIsLoading] =
    useState(false)

  const [error, setError] =
    useState<ChatError | null>(null)

  const [failedMessage, setFailedMessage] =
    useState<string | null>(null)

  const [lastResponse, setLastResponse] =
    useState<ChatResponse | null>(null)

  const abortControllerRef =
    useRef<AbortController | null>(null)

  const isRequestActiveRef =
    useRef(false)

  const requestVersionRef =
    useRef(0)


  /**
   * Clean up requests when the component unmounts.
   */
  useEffect(() => {

    return () => {

      requestVersionRef.current += 1

      abortControllerRef.current?.abort()

      abortControllerRef.current = null

      isRequestActiveRef.current = false
    }

  }, [])


  /**
   * Execute a chat request.
   */
  const executeRequest = useCallback(
    async (
      message: string,
      appendUserMessage: boolean
    ): Promise<void> => {

      // Prevent simultaneous submissions
      if (isRequestActiveRef.current) {
        return
      }

      const normalisedMessage = message.trim()

      // Validate empty messages
      if (!normalisedMessage) {

        setError({
          code: 'validation_error',
          message: 'Please enter a message.',
          retryable: false,
        })

        setFailedMessage(null)

        return
      }

      // Validate maximum message length
      if (
        Array.from(normalisedMessage).length >
        MAX_MESSAGE_LENGTH
      ) {

        setError({
          code: 'validation_error',
          message:
            `Your message must not exceed ${MAX_MESSAGE_LENGTH} characters.`,
          retryable: false,
        })

        setFailedMessage(null)

        return
      }

      // Register the active request
      isRequestActiveRef.current = true

      const requestVersion =
        ++requestVersionRef.current

      const controller =
        new AbortController()

      abortControllerRef.current =
        controller

      // Reset previous request state
      setError(null)
      setFailedMessage(null)
      setLastResponse(null)
      setIsLoading(true)

      // Append the student message
      if (appendUserMessage) {

        const userMessage = createMessage(
          'user',
          normalisedMessage
        )

        setMessages(previousMessages => [
          ...previousMessages,
          userMessage,
        ])
      }

      try {

        // Communicate with the backend
        const response = await sendChatMessage(
          normalisedMessage,
          controller.signal
        )

        // Ignore outdated requests
        if (
          requestVersion !==
          requestVersionRef.current
        ) {
          return
        }

        // Handle backend execution failures
        if (
          response.status === 'routing_error' ||
          response.status === 'execution_error' ||
          response.status === 'invalid_input'
        ) {

          const retryable =
            response.status === 'routing_error' ||
            (
              response.status === 'execution_error' &&
              !response.agent_results.some(
                result =>
                  result.status === 'not_available'
              )
            )

          setError({
            code:
              response.status === 'invalid_input'
                ? 'validation_error'
                : 'server_error',

            message:
              response.response ||
              'The AI could not complete your request.',

            retryable,
          })

          setFailedMessage(
            retryable ? normalisedMessage : null
          )

          setLastResponse(response)

          return
        }

        // Handle clarification responses
        const assistantContent =
          response.requires_clarification
            ? (
                response.clarification_question ||
                response.response
              )
            : response.response

        // Create assistant message
        const assistantMessage = createMessage(
          'assistant',
          assistantContent,
          response
        )

        // Append assistant response
        setMessages(previousMessages => [
          ...previousMessages,
          assistantMessage,
        ])

        setLastResponse(response)

      } catch (requestError: unknown) {

        // Ignore outdated requests
        if (
          requestVersion !==
          requestVersionRef.current
        ) {
          return
        }

        // Handle structured service errors
        if (
          requestError instanceof ChatServiceError
        ) {

          if (requestError.code === 'cancelled') {
            return
          }

          setError({
            code: requestError.code,
            message: requestError.message,
            retryable: requestError.retryable,

            ...(requestError.statusCode !== undefined
              ? {
                  statusCode:
                    requestError.statusCode,
                }
              : {}),
          })

          setFailedMessage(
            requestError.retryable
              ? normalisedMessage
              : null
          )

        } else {

          setError({
            code: 'unexpected_error',
            message:
              'An unexpected error occurred. ' +
              'Please try again.',
            retryable: false,
          })
        }

      } finally {

        // Only the active request may reset state
        if (
          requestVersion ===
          requestVersionRef.current
        ) {

          setIsLoading(false)

          isRequestActiveRef.current = false

          abortControllerRef.current = null
        }
      }
    },
    []
  )


  /**
   * Submit a new student message.
   */
  const sendMessage = useCallback(
    async (message: string): Promise<void> => {

      await executeRequest(message, true)

    },
    [executeRequest]
  )


  /**
   * Retry the most recent failed request.
   */
  const retryMessage = useCallback(
    async (): Promise<void> => {

      if (
        !failedMessage ||
        !error?.retryable ||
        isRequestActiveRef.current
      ) {
        return
      }

      await executeRequest(
        failedMessage,
        false
      )

    },
    [failedMessage, error, executeRequest]
  )


  /**
   * Cancel the current frontend request.
   */
  const cancelRequest = useCallback(() => {

    if (!isRequestActiveRef.current) {
      return
    }

    requestVersionRef.current += 1

    abortControllerRef.current?.abort()

    abortControllerRef.current = null

    isRequestActiveRef.current = false

    setIsLoading(false)

    setError({
      code: 'cancelled',
      message: 'Response request cancelled.',
      retryable: false,
    })

    setFailedMessage(null)

  }, [])


  /**
   * Start a new conversation.
   */
  const resetConversation = useCallback(() => {

    requestVersionRef.current += 1

    abortControllerRef.current?.abort()

    abortControllerRef.current = null

    isRequestActiveRef.current = false

    setMessages([])
    setIsLoading(false)
    setError(null)
    setFailedMessage(null)
    setLastResponse(null)

  }, [])


  /**
   * Dismiss the current error.
   */
  const clearError = useCallback(() => {

    setError(null)
    setFailedMessage(null)

  }, [])


  return {
    messages,
    isLoading,
    error,
    lastResponse,

    canRetry:
      Boolean(
        failedMessage &&
        error?.retryable &&
        !isLoading
      ),

    sendMessage,
    retryMessage,
    cancelRequest,
    resetConversation,
    clearError,
  }
}
