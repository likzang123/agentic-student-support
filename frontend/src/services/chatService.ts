
import axios from 'axios'

import api from './api'

import type {
  ChatRequest,
  ChatResponse,
  ChatError,
} from '../types/chat'


// Temporary timeout for local AI inference
const CHAT_TIMEOUT_MS = 300_000

// Must correspond to the backend input limit
const MAX_MESSAGE_LENGTH = 5000


/**
 * Structured frontend chat service error.
 */
export class ChatServiceError
  extends Error
  implements ChatError
{
  readonly code: ChatError['code']

  readonly statusCode?: number

  readonly retryable: boolean

  constructor(error: ChatError) {
    super(error.message)

    this.name = 'ChatServiceError'
    this.code = error.code
    this.statusCode = error.statusCode
    this.retryable = error.retryable
  }
}


/**
 * Validate and normalise the student message.
 */
function validateMessage(message: string): string {

  const normalisedMessage = message.trim()

  if (!normalisedMessage) {
    throw new ChatServiceError({
      code: 'validation_error',
      message: 'Please enter a message.',
      retryable: false,
    })
  }

  if (Array.from(normalisedMessage).length > MAX_MESSAGE_LENGTH) {
    throw new ChatServiceError({
      code: 'validation_error',
      message:
        `Your message must not exceed ${MAX_MESSAGE_LENGTH} characters.`,
      retryable: false,
    })
  }

  return normalisedMessage
}


/**
 * Convert technical errors into user-friendly
 * and actionable frontend errors.
 */
function normaliseChatError(
  error: unknown
): ChatServiceError {

  // Preserve existing structured errors
  if (error instanceof ChatServiceError) {
    return error
  }

  if (axios.isAxiosError(error)) {

    // Request cancellation
    if (error.code === 'ERR_CANCELED') {
      return new ChatServiceError({
        code: 'cancelled',
        message: 'The request was cancelled.',
        retryable: false,
      })
    }

    // Request timeout
    if (
      error.code === 'ECONNABORTED' ||
      error.code === 'ETIMEDOUT'
    ) {
      return new ChatServiceError({
        code: 'timeout',
        message:
          'The AI is taking longer than expected. ' +
          'Please try again or submit a shorter question.',
        retryable: true,
      })
    }

    const statusCode = error.response?.status

    // Backend input validation failure
    if (statusCode === 422 || statusCode === 400) {
      return new ChatServiceError({
        code: 'validation_error',
        message:
          'Your message could not be processed. ' +
          'Please check your input and try again.',
        statusCode,
        retryable: false,
      })
    }

    // Backend service failure
    if (statusCode !== undefined && statusCode >= 500) {
      return new ChatServiceError({
        code: 'server_error',
        message:
          'The AI service is temporarily unavailable. ' +
          'Please try again later.',
        statusCode,
        retryable: true,
      })
    }

    // Backend connection failure
    if (!error.response) {
      return new ChatServiceError({
        code: 'network_error',
        message:
          'Unable to connect to the AI service. ' +
          'Please check your connection and try again.',
        retryable: true,
      })
    }

    // Other HTTP errors
    return new ChatServiceError({
      code: 'unexpected_error',
      message:
        'The request could not be completed.',
      statusCode,
      retryable: false,
    })
  }

  // Unknown application error
  return new ChatServiceError({
    code: 'unexpected_error',
    message:
      'An unexpected error occurred. Please try again.',
    retryable: false,
  })
}


/**
 * Submit a student message to the Chat API.
 */
export async function sendChatMessage(
  message: string,
  signal?: AbortSignal
): Promise<ChatResponse> {

  try {

    // Step 1: Validate student input
    const validatedMessage = validateMessage(message)

    // Step 2: Construct the request body
    const request: ChatRequest = {
      message: validatedMessage,
    }

    // Step 3: Send request to FastAPI
    const response = await api.post<ChatResponse>(
      '/api/chat',
      request,
      {
        timeout: CHAT_TIMEOUT_MS,
        signal,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )

    // Step 4: Check the essential response structure
    const data = response.data

    if (
      !data ||
      typeof data.request_id !== 'string' ||
      typeof data.response !== 'string' ||
      typeof data.status !== 'string' ||
      !Array.isArray(data.agents_used) ||
      !Array.isArray(data.agent_results)
    ) {
      throw new ChatServiceError({
        code: 'unexpected_error',
        message:
          'The AI service returned an invalid response.',
        retryable: false,
      })
    }

    // Step 5: Return the structured response
    return data

  } catch (error: unknown) {

    // Step 6: Normalise request errors
    throw normaliseChatError(error)
  }
}
