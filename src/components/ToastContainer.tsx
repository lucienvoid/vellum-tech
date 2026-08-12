import type { ToastItem, ToastType } from '../hooks/useToast'

interface ToastContainerProps {
  toasts: ToastItem[]
  dismiss: (id: string) => void
}

const typeConfig: Record<ToastType, { dot: string; label: string }> = {
  success: { dot: '#3D7A5F', label: 'Done' },
  error:   { dot: '#7A3D3D', label: 'Error' },
  info:    { dot: '#3D7A5F', label: 'Note' },
}

function Toast({ toast, onDismiss }: { toast: ToastItem; onDismiss: () => void }) {
  const cfg = typeConfig[toast.type]

  return (
    <div
      className={`toast-item${toast.exiting ? ' toast-exit' : ''}`}
      style={{
        position: 'relative',
        background: '#141414',
        border: '1px solid #2E2E2E',
        padding: '14px 16px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
        minWidth: '260px',
        maxWidth: '340px',
        overflow: 'hidden',
        boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
      }}
    >
      <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: cfg.dot, flexShrink: 0, marginTop: '4px' }} />

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', letterSpacing: '0.1em', color: cfg.dot, textTransform: 'uppercase', marginBottom: '5px' }}>
          {cfg.label}
        </div>
        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: '#AEADA8', lineHeight: 1.5 }}>
          {toast.message}
        </div>
      </div>

      <button
        onClick={onDismiss}
        style={{ background: 'none', border: 'none', padding: '0', color: '#2A2A2A', fontSize: '16px', lineHeight: 1, flexShrink: 0, marginTop: '1px', transition: 'color 0.15s ease' }}
        onMouseEnter={(e) => (e.currentTarget.style.color = '#EDECE7')}
        onMouseLeave={(e) => (e.currentTarget.style.color = '#2A2A2A')}
        aria-label="Dismiss notification"
      >
        ×
      </button>

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px', background: '#1C1C1C', overflow: 'hidden' }}>
        <div style={{ height: '100%', background: cfg.dot, transformOrigin: 'left', animation: 'vt-progress 4s linear forwards' }} />
      </div>
    </div>
  )
}

export default function ToastContainer({ toasts, dismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null

  return (
    <div style={{ position: 'fixed', bottom: '32px', right: '32px', zIndex: 99997, display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end', pointerEvents: 'none' }}>
      {toasts.map((t) => (
        <div key={t.id} style={{ pointerEvents: 'all' }}>
          <Toast toast={t} onDismiss={() => dismiss(t.id)} />
        </div>
      ))}
    </div>
  )
}
