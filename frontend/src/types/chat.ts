
/**
 * Chat API types
 *
 * These interfaces correspond to the FastAPI
 * chat request and response schemas.
 */

// Supported specialised agents
export type AgentName =
  | 'tutor'
  | 'enquiry'
  | 'memory'

// Supported student intents
export type IntentType =
  | 'academic'
  | 'administrative'
  | 'multi_intent'
  | 'memory_management'
  | 'ambiguous'
  | 'general'
  | 'out_of_scope'

// Overall chat execution status
export type ChatStatus =
  | 'completed'
  | 'partial_success'
  | 'insufficient_evidence'
  | 'clarification_required'
  | 'direct_response'
  | 'invalid_input'
  | 'routing_error'
  | 'execution_error'

// Individual agent execution status
export type AgentExecutionStatus =
  | 'completed'
  | 'insufficient_evidence'
  | 'not_available'
  | 'failed'

// Student chat request
export interface ChatRequest {
  message: string
}

// Retrieved source metadata
export interface SourceReference {
  source_id?: number
  title?: string
  filename?: string
  page?: number
  page_number?: number

  [key: string]: unknown
}

// Individual specialised agent result
export interface AgentResult {
  agent: AgentName
  task: string
  status: AgentExecutionStatus
  response: string
  sources: SourceReference[]
  escalation_required: boolean
  error: string | null
  execution_time_ms: number
}

// Complete backend chat response
export interface ChatResponse {
  request_id: string
  status: ChatStatus
  intent: IntentType | null
  response: string
  agents_used: AgentName[]
  agent_results: AgentResult[]
  requires_clarification: boolean
  clarification_question: string
  routing_time_ms: number
  total_time_ms: number
}

// Supported conversation message roles
export type MessageRole =
  | 'user'
  | 'assistant'

// Frontend conversation message
export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  timestamp: string
  chatResponse?: ChatResponse
}

// Frontend chat error categories
export type ChatErrorCode =
  | 'validation_error'
  | 'network_error'
  | 'timeout'
  | 'server_error'
  | 'cancelled'
  | 'unexpected_error'

// Frontend chat error structure
export interface ChatError {
  code: ChatErrorCode
  message: string
  statusCode?: number
  retryable: boolean
}
