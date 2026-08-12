import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import LoadingScreen from './components/LoadingScreen'
import ToastContainer from './components/ToastContainer'
import CommandPalette from './components/CommandPalette'
import Home from './pages/Home'
import Services from './pages/Services'
import Work from './pages/Work'
import About from './pages/About'
import Process from './pages/Process'
import StartProject from './pages/StartProject'
import Dashboard from './pages/Dashboard'
import AuthFlow from './pages/AuthFlow'
import NotFound from './pages/NotFound'
import FlowMap from './pages/FlowMap'
import TechExplorer from './pages/TechExplorer'
import { ToastContext, useToastState } from './hooks/useToast'
import { ThemeContext, useThemeState } from './hooks/useTheme'
import { dur, ease } from './motion/tokens'

// Developer Portal Pages
import DevAuthFlow from './pages/DevAuthFlow'
import DevDashboard from './pages/DevDashboard'
import DevProject from './pages/DevProject'
import DevSettings from './pages/DevSettings'

export type Page =
  | 'home'
  | 'services'
  | 'work'
  | 'about'
  | 'process'
  | 'team'
  | 'contact'
  | 'dashboard'
  | 'auth'
  | '404'
  | 'sitemap'
  | 'technology'
  | 'dev-auth'
  | 'dev-dashboard'
  | 'dev-project'
  | 'dev-settings'

type TransitionPhase = 'idle' | 'exiting' | 'entering'

// Show loading screen only on first visit per session
const isFirstVisit = (() => {
  try {
    if (sessionStorage.getItem('vt-loaded')) return false
    sessionStorage.setItem('vt-loaded', '1')
    return true
  } catch {
    return false
  }
})()

export default function App() {
  const [displayPage, setDisplayPage] = useState<Page>('home')
  const [phase, setPhase] = useState<TransitionPhase>('idle')
  const [loadingDone, setLoadingDone] = useState(!isFirstVisit)
  const [cmdOpen, setCmdOpen] = useState(false)

  const toastState = useToastState()
  const themeState = useThemeState()

  // Ctrl+K / Cmd+K global shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setCmdOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', handler)
    // Also listen for the custom event from CommandPalette internal dispatch
    const customHandler = () => setCmdOpen(true)
    document.addEventListener('vt:open-cmd', customHandler)
    return () => {
      window.removeEventListener('keydown', handler)
      document.removeEventListener('vt:open-cmd', customHandler)
    }
  }, [])

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const navigate = (p: Page) => {
    if (p === displayPage && phase === 'idle') return

    if (prefersReduced) {
      setDisplayPage(p)
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    setPhase('exiting')
    setTimeout(() => {
      setDisplayPage(p)
      window.scrollTo({ top: 0, behavior: 'instant' })
      setPhase('entering')
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setPhase('idle')
        })
      })
    }, dur.base)
  }

  const isDashboard = displayPage === 'dashboard' || displayPage === 'dev-dashboard' || displayPage === 'dev-project' || displayPage === 'dev-settings'
  const isFullScreen = isDashboard || displayPage === 'auth' || displayPage === 'dev-auth'

  // Fullscreen pages (auth, dashboard) must NOT get willChange/transform on their
  // containing block — it creates a stacking context that breaks position:fixed children.
  const mainStyle: React.CSSProperties = isFullScreen ? {} : {
    opacity: phase === 'exiting' ? 0 : 1,
    transform:
      phase === 'exiting'
        ? 'translateY(-8px)'
        : phase === 'entering'
          ? 'translateY(10px)'
          : 'translateY(0)',
    transition:
      phase === 'exiting'
        ? `opacity ${dur.base}ms ${ease.in}, transform ${dur.base}ms ${ease.in}`
        : phase === 'entering'
          ? 'none'
          : `opacity ${dur.enter}ms ${ease.out}, transform ${dur.enter}ms ${ease.out}`,
    willChange: 'transform, opacity',
  }

  return (
    <ThemeContext.Provider value={themeState}>
    <ToastContext.Provider value={toastState}>
      <div style={{ background: 'var(--vt-bg)', minHeight: '100vh', color: 'var(--vt-fg)', transition: 'background 0.36s ease, color 0.36s ease' }}>
        {/* Grain / noise texture for depth */}
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            pointerEvents: 'none',
            opacity: 0.038,
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='256' height='256' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundSize: '220px 220px',
            animation: 'grainShift 8s steps(1) infinite',
          }}
        />
        {/* Loading screen — first visit only */}
        {!loadingDone && (
          <LoadingScreen onDone={() => setLoadingDone(true)} />
        )}

        <Cursor />

        {!isFullScreen && <Nav page={displayPage} navigate={navigate} onOpenCmd={() => setCmdOpen(true)} />}

        <main style={mainStyle}>
          {displayPage === 'home' && <Home navigate={navigate} />}
          {displayPage === 'services' && <Services navigate={navigate} />}
          {displayPage === 'work' && <Work navigate={navigate} />}
          {(displayPage === 'about' || displayPage === 'team') && (
            <About navigate={navigate} scrollToTeam={displayPage === 'team'} />
          )}
          {displayPage === 'process' && <Process navigate={navigate} />}
          {displayPage === 'contact' && <StartProject navigate={navigate} />}
          {displayPage === 'dashboard' && <Dashboard navigate={navigate} />}
          {displayPage === 'auth' && <AuthFlow navigate={navigate} />}
          {displayPage === '404' && <NotFound navigate={navigate} />}
          {displayPage === 'sitemap' && <FlowMap navigate={navigate} />}
          {displayPage === 'technology' && <TechExplorer navigate={navigate} />}
          
          {displayPage === 'dev-auth' && <DevAuthFlow navigate={navigate} />}
          {displayPage === 'dev-dashboard' && <DevDashboard navigate={navigate} />}
          {displayPage === 'dev-project' && <DevProject navigate={navigate} />}
          {displayPage === 'dev-settings' && <DevSettings navigate={navigate} />}
        </main>

        {!isFullScreen && <Footer navigate={navigate} />}

        {/* Floating search / ⌘K trigger — bottom right */}
        {!isFullScreen && (
          <button
            onClick={() => setCmdOpen(true)}
            title="Search (Ctrl+K)"
            style={{
              position: 'fixed',
              bottom: '32px',
              right: '32px',
              zIndex: 9998,
              width: '44px',
              height: '44px',
              background: 'var(--vt-surface)',
              border: '1px solid var(--vt-dim)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '16px',
              color: 'var(--vt-dim)',
              transition: 'border-color 0.18s, color 0.18s, background 0.18s',
              boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--vt-accent)'
              e.currentTarget.style.color = 'var(--vt-accent)'
              e.currentTarget.style.background = 'var(--vt-surface-2)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--vt-dim)'
              e.currentTarget.style.color = 'var(--vt-dim)'
              e.currentTarget.style.background = 'var(--vt-surface)'
            }}
            aria-label="Open search (Ctrl+K)"
          >
            ⌕
          </button>
        )}

        {/* Command palette — global */}
        <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} navigate={navigate} />

        {/* Toast notifications — global, above everything */}
        <ToastContainer toasts={toastState.toasts} dismiss={toastState.dismissToast} />
      </div>
    </ToastContext.Provider>
    </ThemeContext.Provider>
  )
}
