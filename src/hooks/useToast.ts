import { createContext, useContext, useState, useCallback } from 'react'

export type ToastType = 'success' | 'error' | 'info'

export interface ToastItem {
  id: string
  message: string
  type: ToastType
  exiting: boolean
}

export interface ToastContextValue {
  toasts: ToastItem[]
  showToast: (message: string, type?: ToastType) => void
  dismissToast: (id: string) => void
}

export const ToastContext = createContext<ToastContextValue>({
  toasts: [],
  showToast: () => {},
  dismissToast: () => {},
})

export function useToastState(): ToastContextValue {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const dismissToast = useCallback((id: string) => {
    // Mark as exiting first (triggers exit animation), then remove
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, exiting: true } : t))
    )
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 260)
  }, [])

  const showToast = useCallback(
    (message: string, type: ToastType = 'info') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2)}`
      const item: ToastItem = { id, message, type, exiting: false }
      setToasts((prev) => [...prev, item])

      // Auto-dismiss after 4s
      setTimeout(() => dismissToast(id), 4000)
    },
    [dismissToast]
  )

  return { toasts, showToast, dismissToast }
}

export function useToast() {
  return useContext(ToastContext)
}
