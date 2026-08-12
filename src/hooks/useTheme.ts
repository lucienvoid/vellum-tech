import { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react'

export type Theme = 'dark' | 'light'

interface ThemeContextValue {
  theme: Theme
  toggle: (originX?: number, originY?: number) => void
}

export const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  toggle: () => {},
})

export function useThemeState() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('vt-theme')
      if (saved === 'dark' || saved === 'light') return saved
    }
    return 'dark'
  })
  const transitioning = useRef(false)

  // Ensure initial data-theme is set
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [])

  const toggle = useCallback((_originX?: number, _originY?: number) => {
    if (transitioning.current) return
    transitioning.current = true

    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    const html = document.documentElement

    // Activate @property transitions on all CSS color vars
    html.classList.add('vt-theme-transitioning')

    // Switch theme one frame later so transition rules are applied first
    requestAnimationFrame(() => {
      setTheme(next)
      html.setAttribute('data-theme', next)
      localStorage.setItem('vt-theme', next)
    })

    // Clean up after transition completes
    setTimeout(() => {
      html.classList.remove('vt-theme-transitioning')
      transitioning.current = false
    }, 420)
  }, [theme])

  return { theme, toggle }
}

export function useTheme() {
  return useContext(ThemeContext)
}
