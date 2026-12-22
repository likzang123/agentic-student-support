
import api from './api'

interface HealthResponse {
  status: string
}

export async function checkBackendHealth(
  signal?: AbortSignal
): Promise<boolean> {
  const response = await api.get<HealthResponse>(
    '/health',
    {
      signal,
      timeout: 5000,
    }
  )

  return (
    response.status === 200 &&
    response.data?.status === 'healthy'
  )
}
