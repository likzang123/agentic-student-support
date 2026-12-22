
import {
  useEffect,
  useRef,
  useState,
} from 'react'

import { Outlet } from 'react-router-dom'

import Sidebar from './Sidebar'
import Header from './Header'

import useBackendHealth from '../../hooks/useBackendHealth'

import type {
  ConnectionStatus,
} from '../../hooks/useBackendHealth'


/**
 * Shared application context available
 * to child pages through React Router.
 */
export interface AppLayoutContext {
  connectionStatus: ConnectionStatus
}


/**
 * Main responsive application layout.
 */
export default function AppLayout() {

  const [sidebarOpen, setSidebarOpen] =
    useState(false)

  // Centralised backend health monitoring.
  const connectionStatus = useBackendHealth()

  const dialogRef =
    useRef<HTMLDialogElement>(null)


  /**
   * Synchronise mobile navigation state
   * with the native dialog element.
   */
  useEffect(() => {

    const dialog = dialogRef.current

    if (!dialog) return

    if (sidebarOpen && !dialog.open) {

      dialog.showModal()

    } else if (!sidebarOpen && dialog.open) {

      dialog.close()

    }

  }, [sidebarOpen])


  /**
   * Close mobile navigation when the
   * application enters desktop layout.
   */
  useEffect(() => {

    const mediaQuery = window.matchMedia(
      '(min-width: 768px)'
    )

    function handleResize(
      event: MediaQueryListEvent
    ) {

      if (event.matches) {
        setSidebarOpen(false)
      }

    }

    mediaQuery.addEventListener(
      'change',
      handleResize
    )

    return () => {

      mediaQuery.removeEventListener(
        'change',
        handleResize
      )

    }

  }, [])


  /**
   * Close the mobile navigation drawer.
   */
  function closeSidebar() {

    setSidebarOpen(false)

  }


  // Shared context for child application pages.
  const outletContext: AppLayoutContext = {
    connectionStatus,
  }


  return (

    <div
      className="
        flex h-dvh overflow-hidden
        bg-app-background
      "
    >

      {/* Keyboard accessibility */}
      <a
        href="#main-content"
        className="
          sr-only z-50 rounded-lg
          bg-white p-3 text-brand-primary
          focus:not-sr-only
          focus:absolute
          focus:left-4 focus:top-4
        "
      >
        Skip to main content
      </a>


      {/* Desktop sidebar */}
      <div className="hidden shrink-0 md:block">

        <Sidebar onClose={closeSidebar} />

      </div>


      {/* Mobile navigation dialog */}
      <dialog
        ref={dialogRef}
        id="mobile-navigation"
        aria-label="Mobile navigation"
        onClose={closeSidebar}
        onClick={(event) => {

          if (event.target === event.currentTarget) {
            closeSidebar()
          }

        }}
        className="
          fixed inset-0 m-0
          h-dvh max-h-none
          w-full max-w-none
          bg-transparent p-0
          backdrop:bg-black/50
        "
      >

        <div className="h-full w-[260px] shadow-xl">

          <Sidebar onClose={closeSidebar} />

        </div>

      </dialog>


      {/* Main application */}
      <div className="flex min-w-0 flex-1 flex-col">

        <Header
          connectionStatus={connectionStatus}
          onMenuClick={() => setSidebarOpen(true)}
        />


        <main
          id="main-content"
          tabIndex={-1}
          className="min-h-0 flex-1 overflow-y-auto"
        >

          {/* Share application context with child pages */}
          <Outlet context={outletContext} />

        </main>

      </div>

    </div>

  )
}
