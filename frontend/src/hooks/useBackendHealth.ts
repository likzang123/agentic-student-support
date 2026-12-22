
import { useEffect, useState } from 'react'

import { checkBackendHealth } from '../services/healthService'

export type ConnectionStatus =
  | 'connected'
  | 'disconnected'
  | 'checking'
  | 'not-configured'

const HEALTH_CHECK_INTERVAL = 10000

export default function useBackendHealth() {
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>('checking')

  useEffect(() => {
    let active = true

    let timeoutId:
      | ReturnType<typeof setTimeout>
      | undefined

    let controller: AbortController | undefined

    async function checkConnection() {
      controller = new AbortController()

      try {
        const isHealthy = await checkBackendHealth(
          controller.signal
        )

        if (active) {
          setConnectionStatus(
            isHealthy ? 'connected' : 'disconnected'
          )
        }
      } catch {
        if (active) {
          setConnectionStatus('disconnected')
        }
      } finally {
        if (active) {
          timeoutId = setTimeout(
            checkConnection,
            HEALTH_CHECK_INTERVAL
          )
        }
      }
    }

    void checkConnection()

    return () => {
      active = false

      controller?.abort()

      if (timeoutId !== undefined) {
        clearTimeout(timeoutId)
      }
    }
  }, [])

  return connectionStatus
}
