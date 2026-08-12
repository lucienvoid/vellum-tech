import { useTheme } from '../hooks/useTheme'

// ── Animated theme toggle icon ────────────────────────────────────────────────
// Dark mode: downward-facing semicircle — flat diameter line at top + bottom arc
// Light mode: full outlined circle
// Morphing: arc strokeDasharray grows from half→full; flat line fades out
function ThemeIcon({ isDark }: { isDark: boolean }) {
  const r = 5.5
  const c = 2 * Math.PI * r  // ≈ 34.56
  const half = c / 2          // ≈ 17.28

  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {/* Diameter line across center — visible only in dark mode (flat top of D-shape) */}
      <line
        x1={8 - r} y1="8" x2={8 + r} y2="8"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
        style={{
          opacity: isDark ? 1 : 0,
          transition: 'opacity 0.28s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      />
      {/* Arc: starts at 3 o'clock, goes clockwise through bottom to 9 o'clock
          dark → half dasharray = bottom semicircle only
          light → full dasharray = complete circle */}
      <circle
        cx="8" cy="8" r={r}
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"
        style={{
          strokeDasharray: isDark ? `${half} ${half}` : `${c} 0`,
          transition: 'stroke-dasharray 0.32s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      />
    </svg>
  )
}

interface ThemeToggleProps {
  className?: string
}

export default function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { theme, toggle } = useTheme()

  return (
    <button
      onClick={(e) => toggle(e.clientX, e.clientY)}
      className={className}
      title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      style={{
        background: 'none',
        border: '1px solid var(--vt-border-mid)',
        padding: '7px 9px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--vt-muted)',
        lineHeight: 1,
        cursor: 'pointer',
        transition: 'border-color 0.2s, color 0.2s',
        flexShrink: 0,
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--vt-accent)'; e.currentTarget.style.color = 'var(--vt-accent)' }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--vt-border-mid)'; e.currentTarget.style.color = 'var(--vt-muted)' }}
    >
      <ThemeIcon isDark={theme === 'dark'} />
    </button>
  )
}
