import type { Page } from '../App'

interface NotFoundProps {
  navigate: (p: Page) => void
}

export default function NotFound({ navigate }: NotFoundProps) {
  return (
    <div
      style={{
        paddingTop: '62px',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        maxWidth: '1440px',
        margin: '0 auto',
        padding: '62px 40px 80px',
      }}
    >
      <div
        style={{
          fontFamily: 'Barlow Condensed, sans-serif',
          fontWeight: 900,
          fontSize: 'clamp(120px, 28vw, 400px)',
          lineHeight: 1,
          letterSpacing: '-0.04em',
          color: 'var(--vt-surface)',
          margin: '0 0 -20px',
          userSelect: 'none',
        }}
      >
        404
      </div>
      <div
        style={{
          borderTop: '1px solid var(--vt-border)',
          paddingTop: '48px',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          alignItems: 'end',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              letterSpacing: '0.12em',
              color: 'var(--vt-dim)',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}
          >
            Page not found
          </div>
          <h1
            style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(28px, 4vw, 52px)',
              lineHeight: 1.05,
              letterSpacing: '-0.01em',
              color: 'var(--vt-fg)',
              margin: '0 0 20px',
            }}
          >
            This page does not exist.
            <br />
            The link may have moved.
          </h1>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
              fontWeight: 300,
              color: 'var(--vt-muted)',
              lineHeight: 1.8,
              margin: 0,
              maxWidth: '420px',
            }}
          >
            Whatever you were looking for, we have probably got a better home for it.
            Try navigating from the top or start fresh from the homepage.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', alignItems: 'flex-end' }}>
          <button
            onClick={() => navigate('home')}
            style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 700,
              fontSize: '12px',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--vt-surface)',
              background: 'var(--vt-fg)',
              border: 'none',
              padding: '14px 32px',
              transition: 'opacity 0.18s',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.82')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            ← Back to Home
          </button>
          <button
            onClick={() => navigate('contact')}
            style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 700,
              fontSize: '12px',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--vt-fg)',
              background: 'none',
              border: '1px solid var(--vt-dim)',
              padding: '14px 32px',
              transition: 'border-color 0.18s',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = '#94A3B0')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--vt-dim)')}
          >
            Start a Project →
          </button>
        </div>
      </div>
    </div>
  )
}
