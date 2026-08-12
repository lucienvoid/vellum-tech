import { useState, useEffect, useRef } from 'react'
import type { Page } from '../App'
import { useTheme } from '../hooks/useTheme'
import ThemeToggle from '../components/ThemeToggle'

// ── Portal gate — simple credential check before the full auth UI ─────────────
function PortalGate({ onPass }: { onPass: () => void }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const [shake, setShake] = useState(false)
  const [visible, setVisible] = useState(false)
  const uRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 60)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (visible) uRef.current?.focus()
  }, [visible])

  const attempt = () => {
    if (username.trim() === 'client' && password === 'client123') {
      onPass()
    } else {
      setError(true)
      setShake(true)
      setTimeout(() => setShake(false), 500)
      setPassword('')
    }
  }

  const bg   = 'var(--vt-bg)'
  const fg   = 'var(--vt-fg)'
  const sub  = 'var(--vt-muted)'
  const bdr  = 'var(--vt-border-mid)'
  const card = 'var(--vt-surface)'
  const inp  = 'var(--vt-surface-2)'

  return (
    <div style={{
      minHeight: '100vh', background: bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'Inter, sans-serif',
      opacity: visible ? 1 : 0,
      transition: 'opacity 0.28s ease',
    }}>
      <div style={{
        width: '100%', maxWidth: '360px', padding: '0 20px',
        animation: shake ? 'gateShake 0.45s cubic-bezier(0.36,0.07,0.19,0.97)' : undefined,
      }}>
        {/* Logo mark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '40px' }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <polygon points="10,2 18,7 18,13 10,18 2,13 2,7" stroke={fg} strokeWidth="1.4" fill="none" />
            <polygon points="10,6 14,8.5 14,11.5 10,14 6,11.5 6,8.5" stroke={fg} strokeWidth="1" fill="none" />
          </svg>
          <span style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '11px', letterSpacing: '0.2em', color: fg, textTransform: 'uppercase' }}>
            Vellum Tech
          </span>
        </div>

        <div style={{ background: card, border: `1px solid ${bdr}`, padding: '36px 32px' }}>
          <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '18px', letterSpacing: '0.06em', textTransform: 'uppercase', color: fg, marginBottom: '6px' }}>
            Client Portal
          </div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.06em', color: sub, marginBottom: '28px' }}>
            Restricted access
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
            <input
              ref={uRef}
              type="text"
              placeholder="Username"
              value={username}
              onChange={e => { setUsername(e.target.value); setError(false) }}
              onKeyDown={e => e.key === 'Enter' && attempt()}
              autoComplete="username"
              style={{
                fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 400,
                background: inp, color: fg, border: `1px solid ${error ? '#FC8181' : bdr}`,
                padding: '11px 14px', outline: 'none', width: '100%', boxSizing: 'border-box',
                transition: 'border-color 0.18s',
              }}
              onFocus={e => { if (!error) e.currentTarget.style.borderColor = 'var(--vt-muted)' }}
              onBlur={e => { if (!error) e.currentTarget.style.borderColor = bdr }}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => { setPassword(e.target.value); setError(false) }}
              onKeyDown={e => e.key === 'Enter' && attempt()}
              autoComplete="current-password"
              style={{
                fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 400,
                background: inp, color: fg, border: `1px solid ${error ? '#FC8181' : bdr}`,
                padding: '11px 14px', outline: 'none', width: '100%', boxSizing: 'border-box',
                transition: 'border-color 0.18s',
              }}
              onFocus={e => { if (!error) e.currentTarget.style.borderColor = 'var(--vt-muted)' }}
              onBlur={e => { if (!error) e.currentTarget.style.borderColor = bdr }}
            />
          </div>

          {error && (
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', color: '#FC8181', letterSpacing: '0.04em', marginBottom: '16px' }}>
              Invalid credentials. Try again.
            </div>
          )}

          <button
            onClick={attempt}
            style={{
              width: '100%', padding: '12px',
              fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700,
              fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase',
              background: fg, color: bg, border: 'none', cursor: 'pointer',
              transition: 'opacity 0.18s',
            }}
            onMouseEnter={e => { e.currentTarget.style.opacity = '0.84' }}
            onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}
          >
            Enter →
          </button>
        </div>

        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: sub, letterSpacing: '0.06em', textAlign: 'center', marginTop: '24px' }}>
          Access restricted to authorised clients only.
        </div>
      </div>

      <style>{`
        @keyframes gateShake {
          10%, 90% { transform: translateX(-2px); }
          20%, 80% { transform: translateX(3px); }
          30%, 50%, 70% { transform: translateX(-4px); }
          40%, 60% { transform: translateX(4px); }
        }
      `}</style>
    </div>
  )
}

type AuthView =
  | 'login'
  | 'register'
  | 'forgot'
  | 'email-sent'
  | 'reset'
  | 'reset-success'
  | 'verify'
  | 'twofa'
  | 'authenticating'
  | 'session-expired'
  | 'access-denied'

interface AuthFlowProps {
  navigate: (p: Page) => void
}

// ── Shared typography constants ───────────────────────────────────────────────
const titleStyle: React.CSSProperties = {
  fontFamily: 'Barlow Condensed, sans-serif',
  fontWeight: 700,
  fontSize: '26px',
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  color: 'var(--vt-fg)',
  margin: '0 0 8px',
}

const subtitleStyle: React.CSSProperties = {
  fontFamily: 'Inter, sans-serif',
  fontSize: '13px',
  fontWeight: 300,
  color: 'var(--vt-dim)',
  margin: '0 0 24px',
  lineHeight: 1.55,
}

// ── Section header with engineering rule ─────────────────────────────────────
function ViewHeader({ label, num }: { label: string; num: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
      <span style={{
        fontFamily: 'JetBrains Mono, monospace', fontSize: '9px',
        letterSpacing: '0.12em', color: 'var(--vt-accent)', textTransform: 'uppercase',
      }}>
        {num}
      </span>
      <div style={{ flex: 1, height: '1px', background: 'var(--vt-border)' }} />
      <span style={{
        fontFamily: 'JetBrains Mono, monospace', fontSize: '9px',
        letterSpacing: '0.1em', color: 'var(--vt-dim)', textTransform: 'uppercase',
      }}>
        {label}
      </span>
    </div>
  )
}

// ── FloatingInput ─────────────────────────────────────────────────────────────
function FloatingInput({
  id, label, type = 'text', value, onChange, required, autoComplete,
}: {
  id: string; label: string; type?: string; value: string
  onChange: (v: string) => void; required?: boolean; autoComplete?: string
}) {
  const [focused, setFocused] = useState(false)
  const raised = focused || value.length > 0
  return (
    <div style={{ position: 'relative' }}>
      <input
        id={id} type={type} value={value} autoComplete={autoComplete}
        required={required} placeholder=" "
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%', boxSizing: 'border-box',
          background: 'transparent', border: '1px solid',
          borderColor: focused ? 'var(--vt-accent)' : 'var(--vt-border-mid)',
          color: 'var(--vt-fg)', padding: '22px 16px 8px',
          fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300,
          outline: 'none', transition: 'border-color 200ms ease',
          appearance: 'none', WebkitAppearance: 'none',
        } as React.CSSProperties}
      />
      <label htmlFor={id} style={{
        position: 'absolute', left: '16px',
        top: raised ? '7px' : '15px',
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: raised ? '8px' : '11px',
        letterSpacing: raised ? '0.1em' : '0.06em',
        textTransform: 'uppercase',
        color: focused ? 'var(--vt-accent)' : 'var(--vt-dim)',
        transition: 'top 160ms ease, font-size 160ms ease, color 180ms ease',
        pointerEvents: 'none', whiteSpace: 'nowrap',
      } as React.CSSProperties}>
        {label}
      </label>
    </div>
  )
}

// ── PasswordInput with visibility toggle ──────────────────────────────────────
function PasswordInput({ id, label, value, onChange, autoComplete }: {
  id: string; label: string; value: string
  onChange: (v: string) => void; autoComplete?: string
}) {
  const [show, setShow] = useState(false)
  const [focused, setFocused] = useState(false)
  const raised = focused || value.length > 0
  return (
    <div style={{ position: 'relative' }}>
      <input
        id={id} type={show ? 'text' : 'password'} value={value}
        autoComplete={autoComplete} placeholder=" "
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{
          width: '100%', boxSizing: 'border-box',
          background: 'transparent', border: '1px solid',
          borderColor: focused ? 'var(--vt-accent)' : 'var(--vt-border-mid)',
          color: 'var(--vt-fg)', padding: '22px 52px 8px 16px',
          fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300,
          outline: 'none', transition: 'border-color 200ms ease',
          appearance: 'none', WebkitAppearance: 'none',
        } as React.CSSProperties}
      />
      <label htmlFor={id} style={{
        position: 'absolute', left: '16px',
        top: raised ? '7px' : '15px',
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: raised ? '8px' : '11px',
        letterSpacing: raised ? '0.1em' : '0.06em',
        textTransform: 'uppercase',
        color: focused ? 'var(--vt-accent)' : 'var(--vt-dim)',
        transition: 'top 160ms ease, font-size 160ms ease, color 180ms ease',
        pointerEvents: 'none', whiteSpace: 'nowrap',
      } as React.CSSProperties}>
        {label}
      </label>
      <button
        type="button" onClick={() => setShow(!show)} tabIndex={-1}
        style={{
          position: 'absolute', right: '12px', top: '50%',
          transform: 'translateY(-50%)',
          background: 'none', border: 'none', padding: '4px', cursor: 'pointer',
          fontFamily: 'JetBrains Mono, monospace', fontSize: '8px',
          letterSpacing: '0.1em', textTransform: 'uppercase',
          color: 'var(--vt-dim)', transition: 'color 0.18s',
        } as React.CSSProperties}
        onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--vt-fg)' }}
        onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--vt-dim)' }}
      >
        {show ? 'hide' : 'show'}
      </button>
    </div>
  )
}

// ── Password strength indicator ───────────────────────────────────────────────
function PasswordStrength({ password }: { password: string }) {
  const score = (() => {
    if (!password) return 0
    let s = 0
    if (password.length >= 8) s++
    if (password.length >= 12) s++
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) s++
    if (/[0-9]/.test(password)) s++
    if (/[^A-Za-z0-9]/.test(password)) s++
    return Math.min(s, 4)
  })()
  const colors = ['', '#d9534a', '#c9872a', '#5a9c6e', 'var(--vt-accent)']
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong']
  if (!password) return null
  return (
    <div style={{ marginTop: '8px' }}>
      <div style={{ display: 'flex', gap: '3px', marginBottom: '5px' }}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} style={{
            flex: 1, height: '2px',
            background: score >= i ? colors[score] : 'var(--vt-border)',
            transition: 'background 0.22s ease',
          }} />
        ))}
      </div>
      <div style={{
        fontFamily: 'JetBrains Mono, monospace', fontSize: '8px',
        letterSpacing: '0.1em', textTransform: 'uppercase',
        color: score > 0 ? colors[score] : 'var(--vt-dim)',
        transition: 'color 0.22s ease',
      } as React.CSSProperties}>
        {labels[score] || ''}
      </div>
    </div>
  )
}

// ── Primary button ────────────────────────────────────────────────────────────
function AuthButton({
  label, onClick, loading, disabled,
}: {
  label: string; onClick?: () => void; loading?: boolean; disabled?: boolean
}) {
  const off = disabled || loading
  return (
    <button
      type="button" onClick={onClick} disabled={off}
      style={{
        width: '100%', padding: '16px 24px',
        background: off ? 'var(--vt-border-mid)' : 'var(--vt-cta-bg)',
        border: 'none',
        color: off ? 'var(--vt-dim)' : 'var(--vt-cta-fg)',
        fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700,
        fontSize: '12px', letterSpacing: '0.18em', textTransform: 'uppercase',
        cursor: off ? 'not-allowed' : 'pointer',
        transition: 'background 0.2s ease, transform 0.18s ease',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
      } as React.CSSProperties}
      onMouseEnter={(e) => {
        if (!off) {
          e.currentTarget.style.background = 'var(--vt-accent)'
          e.currentTarget.style.transform = 'translateY(-1px)'
        }
      }}
      onMouseLeave={(e) => {
        if (!off) {
          e.currentTarget.style.background = 'var(--vt-cta-bg)'
          e.currentTarget.style.transform = 'translateY(0)'
        }
      }}
    >
      {loading && (
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" style={{ animation: 'authSpin 0.72s linear infinite', flexShrink: 0 }}>
          <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="10 21" />
        </svg>
      )}
      {loading ? 'Working...' : label}
    </button>
  )
}

// ── Ghost text link ───────────────────────────────────────────────────────────
function TextLink({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button" onClick={onClick}
      style={{
        background: 'none', border: 'none', padding: 0,
        fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300,
        color: 'var(--vt-dim)', cursor: 'pointer',
        transition: 'color 0.18s ease',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--vt-fg)' }}
      onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--vt-dim)' }}
    >
      {label}
    </button>
  )
}

// ── Inline error banner ───────────────────────────────────────────────────────
function ErrorMsg({ msg }: { msg: string }) {
  if (!msg) return null
  return (
    <div style={{
      padding: '10px 14px',
      border: '1px solid rgba(217,83,74,0.28)',
      background: 'rgba(217,83,74,0.06)',
      fontFamily: 'JetBrains Mono, monospace', fontSize: '10px',
      letterSpacing: '0.04em', color: '#d9534a', lineHeight: 1.5,
    }}>
      {msg}
    </div>
  )
}

// ── Success icon box ──────────────────────────────────────────────────────────
function SuccessBox() {
  return (
    <div style={{
      width: '48px', height: '48px', margin: '0 auto 20px',
      border: '1px solid var(--vt-accent)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
        <polyline points="1,7 6.5,12 17,1" stroke="var(--vt-accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

// ── Vellum V logo mark ────────────────────────────────────────────────────────
function VLogo() {
  return (
    <svg width="28" height="24" viewBox="0 0 48 40" fill="none">
      <line x1="3" y1="1" x2="15" y2="17" stroke="var(--vt-fg)" strokeWidth="1.6" />
      <line x1="15" y1="17" x2="24" y2="38" stroke="var(--vt-fg)" strokeWidth="1.6" />
      <line x1="45" y1="1" x2="33" y2="17" stroke="var(--vt-fg)" strokeWidth="1.6" />
      <line x1="33" y1="17" x2="24" y2="38" stroke="var(--vt-fg)" strokeWidth="1.6" />
      <line x1="3" y1="1" x2="33" y2="17" stroke="var(--vt-fg)" strokeWidth="0.7" opacity="0.22" />
      <line x1="45" y1="1" x2="15" y2="17" stroke="var(--vt-fg)" strokeWidth="0.7" opacity="0.22" />
      <line x1="15" y1="17" x2="33" y2="17" stroke="var(--vt-fg)" strokeWidth="0.7" opacity="0.22" />
      <circle cx="3" cy="1" r="2" fill="var(--vt-accent)" />
      <circle cx="45" cy="1" r="2" fill="var(--vt-accent)" />
      <circle cx="15" cy="17" r="1.8" fill="var(--vt-fg)" />
      <circle cx="33" cy="17" r="1.8" fill="var(--vt-fg)" />
      <circle cx="24" cy="38" r="2" fill="var(--vt-fg)" />
    </svg>
  )
}



// ── Engineering dot-grid background ──────────────────────────────────────────
function AuthBg() {
  return (
    <>
      <svg aria-hidden style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}>
        <defs>
          <pattern id="authGrid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="0.7" fill="var(--vt-fg)" opacity="0.08" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#authGrid)" />
      </svg>
      {/* Corner precision marks */}
      {(['tl', 'tr', 'bl', 'br'] as const).map((pos) => (
        <div
          key={pos}
          aria-hidden
          style={{
            position: 'fixed',
            top: pos.startsWith('t') ? 28 : undefined,
            bottom: pos.startsWith('b') ? 28 : undefined,
            left: pos.endsWith('l') ? 28 : undefined,
            right: pos.endsWith('r') ? 28 : undefined,
            width: 20, height: 20,
            borderTop: pos.startsWith('t') ? '1px solid var(--vt-border-mid)' : 'none',
            borderBottom: pos.startsWith('b') ? '1px solid var(--vt-border-mid)' : 'none',
            borderLeft: pos.endsWith('l') ? '1px solid var(--vt-border-mid)' : 'none',
            borderRight: pos.endsWith('r') ? '1px solid var(--vt-border-mid)' : 'none',
            pointerEvents: 'none', zIndex: 1, opacity: 0.5,
          }}
        />
      ))}
    </>
  )
}

// ────────────────────────────────────────────────────────────────────────────
// Auth screen views
// ────────────────────────────────────────────────────────────────────────────

function LoginView({ goTo, navigate }: { goTo: (v: AuthView) => void; navigate: (p: Page) => void }) {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  const submit = () => {
    setError('')
    if (!email) { setError('Enter your username or email.'); return }
    if (!password) { setError('Enter your password.'); return }
    if (email !== 'client' || password !== 'client123') {
      setError('Invalid credentials. Please try again.'); return
    }
    setLoading(true)
    setTimeout(() => { setLoading(false); goTo('authenticating') }, 900)
  }

  return (
    <>
      <ViewHeader label="Secure Access" num="01" />
      <h2 style={titleStyle}>Welcome back</h2>
      <p style={subtitleStyle}>Sign in to your Vellum client portal.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <FloatingInput id="login-email" label="Username or Email" type="text" value={email} onChange={setEmail} autoComplete="username" />
        <PasswordInput id="login-pw" label="Password" value={password} onChange={setPassword} autoComplete="current-password" />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px', marginBottom: '24px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: 'var(--vt-dim)' }}>
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)}
            style={{ width: '12px', height: '12px', accentColor: 'var(--vt-accent)', cursor: 'pointer' }} />
          Remember me
        </label>
        <TextLink label="Forgot password?" onClick={() => goTo('forgot')} />
      </div>
      {error && <div style={{ marginBottom: '16px' }}><ErrorMsg msg={error} /></div>}
      <AuthButton label="Sign in →" onClick={submit} loading={loading} />
      <div style={{ marginTop: '8px' }}>
        <AuthButton label="Demo: Try 2FA flow →" onClick={() => goTo('twofa')} />
      </div>
      <div style={{ marginTop: '24px', textAlign: 'center', fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: 'var(--vt-dim)' }}>
        New to the portal?{' '}
        <TextLink label="Create account" onClick={() => goTo('register')} />
      </div>
      <div style={{ marginTop: '12px', textAlign: 'center' }}>
        <TextLink label="← Back to website" onClick={() => navigate('home')} />
      </div>
    </>
  )
}

function RegisterView({ goTo }: { goTo: (v: AuthView) => void }) {
  const [name, setName]       = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail]     = useState('')
  const [phone, setPhone]     = useState('')
  const [pw, setPw]           = useState('')
  const [confirm, setConfirm] = useState('')
  const [terms, setTerms]     = useState(false)
  const [updates, setUpdates] = useState(false)
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const submit = () => {
    setError('')
    if (!name.trim())          { setError('Full name is required.'); return }
    if (!company.trim())       { setError('Company name is required.'); return }
    if (!email.includes('@'))  { setError('Enter a valid business email.'); return }
    if (pw.length < 8)         { setError('Password must be at least 8 characters.'); return }
    if (pw !== confirm)        { setError('Passwords do not match.'); return }
    if (!terms)                { setError('You must agree to the terms to continue.'); return }
    setLoading(true)
    setTimeout(() => { setLoading(false); goTo('verify') }, 900)
  }

  return (
    <>
      <ViewHeader label="New Account" num="02" />
      <h2 style={titleStyle}>Create account</h2>
      <p style={subtitleStyle}>Access the Vellum client portal and project tools.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <FloatingInput id="reg-name" label="Full Name" value={name} onChange={setName} autoComplete="name" />
        <FloatingInput id="reg-company" label="Company" value={company} onChange={setCompany} autoComplete="organization" />
        <FloatingInput id="reg-email" label="Business Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
        <FloatingInput id="reg-phone" label="Phone (optional)" type="tel" value={phone} onChange={setPhone} autoComplete="tel" />
        <div>
          <PasswordInput id="reg-pw" label="Password" value={pw} onChange={setPw} autoComplete="new-password" />
          <PasswordStrength password={pw} />
        </div>
        <PasswordInput id="reg-confirm" label="Confirm Password" value={confirm} onChange={setConfirm} autoComplete="new-password" />
      </div>
      <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {[
          { checked: terms, set: setTerms, label: 'I agree to the Terms of Service and Privacy Policy' },
          { checked: updates, set: setUpdates, label: 'Receive occasional product updates from Vellum' },
        ].map(({ checked, set, label }) => (
          <label key={label} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 300, color: 'var(--vt-dim)', lineHeight: 1.5 }}>
            <input type="checkbox" checked={checked} onChange={(e) => set(e.target.checked)}
              style={{ marginTop: '2px', width: '12px', height: '12px', accentColor: 'var(--vt-accent)', cursor: 'pointer', flexShrink: 0 }} />
            {label}
          </label>
        ))}
      </div>
      {error && <div style={{ marginTop: '16px' }}><ErrorMsg msg={error} /></div>}
      <div style={{ marginTop: '24px' }}>
        <AuthButton label="Create Account →" onClick={submit} loading={loading} />
      </div>
      <div style={{ marginTop: '20px', textAlign: 'center', fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: 'var(--vt-dim)' }}>
        Already have an account?{' '}
        <TextLink label="Sign in" onClick={() => goTo('login')} />
      </div>
    </>
  )
}

function ForgotView({ goTo }: { goTo: (v: AuthView) => void }) {
  const [email, setEmail]   = useState('')
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const submit = () => {
    setError('')
    if (!email.includes('@')) { setError('Enter a valid email address.'); return }
    setLoading(true)
    setTimeout(() => { setLoading(false); goTo('email-sent') }, 800)
  }

  return (
    <>
      <ViewHeader label="Password Reset" num="03" />
      <h2 style={titleStyle}>Forgot password?</h2>
      <p style={subtitleStyle}>Enter your email and we will send a reset link.</p>
      <FloatingInput id="forgot-email" label="Business Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
      {error && <div style={{ marginTop: '16px' }}><ErrorMsg msg={error} /></div>}
      <div style={{ marginTop: '24px' }}>
        <AuthButton label="Send Reset Link →" onClick={submit} loading={loading} />
      </div>
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <TextLink label="← Back to sign in" onClick={() => goTo('login')} />
      </div>
    </>
  )
}

function EmailSentView({ goTo }: { goTo: (v: AuthView) => void }) {
  return (
    <>
      <ViewHeader label="Check Your Inbox" num="04" />
      <div style={{ textAlign: 'center', padding: '16px 0' }}>
        <div style={{ width: '48px', height: '48px', margin: '0 auto 20px', border: '1px solid var(--vt-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
            <rect x="1" y="1" width="18" height="14" stroke="var(--vt-accent)" strokeWidth="1.2" />
            <polyline points="1,1 10,9 19,1" stroke="var(--vt-accent)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 style={{ ...titleStyle, textAlign: 'center' }}>Email sent</h2>
        <p style={{ ...subtitleStyle, textAlign: 'center' }}>
          A reset link has been sent. Check your inbox and spam folder.
          The link expires in 30 minutes.
        </p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
        <TextLink label="Resend email" onClick={() => {}} />
        <TextLink label="← Back to sign in" onClick={() => goTo('login')} />
        <div style={{ marginTop: '4px' }}>
          <TextLink label="Demo: Open reset form →" onClick={() => goTo('reset')} />
        </div>
      </div>
    </>
  )
}

function ResetView({ goTo }: { goTo: (v: AuthView) => void }) {
  const [pw, setPw]           = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const submit = () => {
    setError('')
    if (pw.length < 8)  { setError('Password must be at least 8 characters.'); return }
    if (pw !== confirm)  { setError('Passwords do not match.'); return }
    setLoading(true)
    setTimeout(() => { setLoading(false); goTo('reset-success') }, 800)
  }

  return (
    <>
      <ViewHeader label="New Password" num="05" />
      <h2 style={titleStyle}>Set new password</h2>
      <p style={subtitleStyle}>Choose a secure password for your account.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div>
          <PasswordInput id="reset-pw" label="New Password" value={pw} onChange={setPw} autoComplete="new-password" />
          <PasswordStrength password={pw} />
        </div>
        <PasswordInput id="reset-confirm" label="Confirm Password" value={confirm} onChange={setConfirm} autoComplete="new-password" />
      </div>
      {error && <div style={{ marginTop: '16px' }}><ErrorMsg msg={error} /></div>}
      <div style={{ marginTop: '24px' }}>
        <AuthButton label="Update Password →" onClick={submit} loading={loading} />
      </div>
    </>
  )
}

function ResetSuccessView({ goTo }: { goTo: (v: AuthView) => void }) {
  return (
    <>
      <ViewHeader label="Password Updated" num="06" />
      <div style={{ textAlign: 'center', padding: '16px 0' }}>
        <SuccessBox />
        <h2 style={{ ...titleStyle, textAlign: 'center' }}>Password updated</h2>
        <p style={{ ...subtitleStyle, textAlign: 'center' }}>
          Your password has been changed. Sign in with your new credentials.
        </p>
      </div>
      <AuthButton label="Sign in →" onClick={() => goTo('login')} />
    </>
  )
}

function VerifyView({ goTo }: { goTo: (v: AuthView) => void }) {
  const [phase, setPhase] = useState<'checking' | 'success'>('checking')
  useEffect(() => {
    const t = setTimeout(() => setPhase('success'), 2400)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <ViewHeader label="Email Verification" num="07" />
      <div style={{ textAlign: 'center', padding: '24px 0' }}>
        {phase === 'checking' ? (
          <>
            <div style={{ marginBottom: '20px' }}>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" style={{ animation: 'authSpin 1.2s linear infinite' }}>
                <circle cx="20" cy="20" r="16" stroke="var(--vt-border-mid)" strokeWidth="1.5" />
                <circle cx="20" cy="20" r="16" stroke="var(--vt-accent)" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="20 80" />
              </svg>
            </div>
            <h2 style={{ ...titleStyle, textAlign: 'center' }}>Verifying email</h2>
            <p style={{ ...subtitleStyle, textAlign: 'center' }}>Confirming your email address...</p>
          </>
        ) : (
          <>
            <SuccessBox />
            <h2 style={{ ...titleStyle, textAlign: 'center' }}>Email verified</h2>
            <p style={{ ...subtitleStyle, textAlign: 'center' }}>
              Your account is active. You can now sign in.
            </p>
            <AuthButton label="Sign in →" onClick={() => goTo('login')} />
          </>
        )}
      </div>
    </>
  )
}

function TwoFAView({ goTo }: { goTo: (v: AuthView) => void }) {
  const [code, setCode]     = useState('')
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const submit = () => {
    setError('')
    if (code.length !== 6) { setError('Enter the 6-digit code from your authenticator app.'); return }
    setLoading(true)
    setTimeout(() => { setLoading(false); goTo('authenticating') }, 700)
  }

  return (
    <>
      <ViewHeader label="Two-Factor Auth" num="08" />
      <h2 style={titleStyle}>Verify your identity</h2>
      <p style={subtitleStyle}>Enter the 6-digit code from your authenticator app.</p>
      <input
        type="text" inputMode="numeric" maxLength={6} value={code}
        onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
        placeholder="000 000"
        style={{
          width: '100%', boxSizing: 'border-box',
          background: 'transparent', border: '1px solid var(--vt-border-mid)',
          color: 'var(--vt-fg)', padding: '18px 16px',
          fontFamily: 'JetBrains Mono, monospace', fontSize: '28px',
          fontWeight: 400, letterSpacing: '0.4em',
          textAlign: 'center', outline: 'none',
          transition: 'border-color 200ms ease',
        } as React.CSSProperties}
        onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--vt-accent)' }}
        onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--vt-border-mid)' }}
      />
      {error && <div style={{ marginTop: '12px' }}><ErrorMsg msg={error} /></div>}
      <div style={{ marginTop: '20px' }}>
        <AuthButton label="Verify →" onClick={submit} loading={loading} />
      </div>
      <div style={{ marginTop: '20px', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
        <TextLink label="Use a backup code instead" onClick={() => {}} />
        <TextLink label="← Back to sign in" onClick={() => goTo('login')} />
      </div>
    </>
  )
}

function AuthenticatingView({ navigate }: { navigate: (p: Page) => void }) {
  const [drawn, setDrawn]   = useState(false)
  const [done, setDone]     = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setDrawn(true), 80)
    const t2 = setTimeout(() => setDone(true), 1800)
    const t3 = setTimeout(() => navigate('dashboard'), 2200)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [navigate])

  // unused, inlined below

  return (
    <div style={{ textAlign: 'center', padding: '32px 0' }}>
      <div style={{ marginBottom: '32px' }}>
        <svg width="64" height="54" viewBox="0 0 48 40" fill="none">
          {[
            { x1: 3, y1: 1, x2: 15, y2: 17, len: 21, d: '0ms' },
            { x1: 45, y1: 1, x2: 33, y2: 17, len: 21, d: '100ms' },
            { x1: 15, y1: 17, x2: 24, y2: 38, len: 24, d: '360ms' },
            { x1: 33, y1: 17, x2: 24, y2: 38, len: 24, d: '480ms' },
          ].map((s, i) => (
            <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2}
              stroke="var(--vt-fg)" strokeWidth="1.6"
              strokeDasharray={s.len} strokeDashoffset={drawn ? 0 : s.len}
              style={{ transition: `stroke-dashoffset 0.55s cubic-bezier(0.16,1,0.3,1) ${s.d}` }}
            />
          ))}
          <line x1="15" y1="17" x2="33" y2="17" stroke="var(--vt-accent)" strokeWidth="0.7"
            strokeDasharray={18} strokeDashoffset={drawn ? 0 : 18}
            opacity={drawn ? 0.5 : 0}
            style={{ transition: 'stroke-dashoffset 0.4s ease 700ms, opacity 0.4s ease 700ms' }}
          />
          {[
            { cx: 3, cy: 1, r: 2, accent: true, d: '80ms' },
            { cx: 45, cy: 1, r: 2, accent: true, d: '180ms' },
            { cx: 15, cy: 17, r: 1.8, accent: false, d: '430ms' },
            { cx: 33, cy: 17, r: 1.8, accent: false, d: '560ms' },
            { cx: 24, cy: 38, r: 2, accent: false, d: '700ms' },
          ].map((n, i) => (
            <circle key={i} cx={n.cx} cy={n.cy} r={n.r}
              fill={n.accent ? 'var(--vt-accent)' : 'var(--vt-fg)'}
              opacity={drawn ? 1 : 0}
              style={{
                transform: drawn ? 'scale(1)' : 'scale(0)',
                transformOrigin: `${n.cx}px ${n.cy}px`,
                transition: `opacity 0.3s ease ${n.d}, transform 0.42s cubic-bezier(0.34,1.52,0.64,1) ${n.d}`,
              }}
            />
          ))}
        </svg>
      </div>
      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--vt-dim)', marginBottom: '10px', transition: 'opacity 0.4s ease' }}>
        {done ? 'Access granted' : 'Authenticating'}
      </div>
      <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '20px', letterSpacing: '0.06em', textTransform: 'uppercase', color: done ? 'var(--vt-accent)' : 'var(--vt-fg)', transition: 'color 0.4s ease' }}>
        {done ? 'Welcome' : 'Please wait...'}
      </div>
      <div style={{ marginTop: '36px', height: '1px', background: 'var(--vt-border)', overflow: 'hidden' }}>
        <div style={{
          height: '100%', background: 'var(--vt-accent)', transformOrigin: 'left',
          transform: drawn ? 'scaleX(1)' : 'scaleX(0)',
          transition: 'transform 1.7s cubic-bezier(0.16,1,0.3,1) 0.1s',
        }} />
      </div>
    </div>
  )
}

function SessionExpiredView({ goTo }: { goTo: (v: AuthView) => void }) {
  return (
    <>
      <ViewHeader label="Session Expired" num="09" />
      <div style={{ textAlign: 'center', padding: '16px 0' }}>
        <div style={{ width: '48px', height: '48px', margin: '0 auto 20px', border: '1px solid var(--vt-border-mid)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="8.5" stroke="var(--vt-dim)" strokeWidth="1.2" />
            <line x1="10" y1="5" x2="10" y2="11" stroke="var(--vt-dim)" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="10" cy="14" r="1" fill="var(--vt-dim)" />
          </svg>
        </div>
        <h2 style={{ ...titleStyle, textAlign: 'center' }}>Session expired</h2>
        <p style={{ ...subtitleStyle, textAlign: 'center' }}>
          Your session timed out for security. Sign in again to continue where you left off.
        </p>
      </div>
      <AuthButton label="Sign in again →" onClick={() => goTo('login')} />
    </>
  )
}

function AccessDeniedView({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <>
      <ViewHeader label="Access Restricted" num="10" />
      <div style={{ textAlign: 'center', padding: '16px 0' }}>
        <div style={{ width: '48px', height: '48px', margin: '0 auto 20px', border: '1px solid rgba(217,83,74,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
            <rect x="1" y="9" width="14" height="10" stroke="#d9534a" strokeWidth="1.2" />
            <path d="M4 9V6a4 4 0 0 1 8 0v3" stroke="#d9534a" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="8" cy="14" r="1.5" fill="#d9534a" />
          </svg>
        </div>
        <h2 style={{ ...titleStyle, textAlign: 'center' }}>Access denied</h2>
        <p style={{ ...subtitleStyle, textAlign: 'center' }}>
          You do not have permission to view this resource. Contact your project manager for access.
        </p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
        <AuthButton label="Back to website" onClick={() => navigate('home')} />
        <TextLink label="Contact support" onClick={() => navigate('contact')} />
      </div>
    </>
  )
}

// ────────────────────────────────────────────────────────────────────────────
// Main page
// ────────────────────────────────────────────────────────────────────────────
export default function AuthFlow({ navigate }: AuthFlowProps) {
  const [view, setView]   = useState<AuthView>('login')
  const [fadeIn, setFadeIn] = useState(true)

  const goTo = (next: AuthView) => {
    setFadeIn(false)
    setTimeout(() => { setView(next); setFadeIn(true) }, 180)
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'var(--vt-bg)', display: 'flex', flexDirection: 'column', overflowY: 'auto', zIndex: 100 }}>
      <style>{`@keyframes authSpin { to { transform: rotate(360deg); } }`}</style>

      <AuthBg />

      {/* Minimal header */}
      <header style={{
        position: 'relative', zIndex: 2,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '18px 32px', borderBottom: '1px solid var(--vt-border)',
      }}>
        <button
          onClick={() => navigate('home')}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'none', border: 'none', padding: 0, cursor: 'pointer', transition: 'opacity 0.18s' }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.7' }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
        >
          <VLogo />
          <span style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '14px', letterSpacing: '0.2em', color: 'var(--vt-fg)', textTransform: 'uppercase' }}>
            Vellum Tech
          </span>
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--vt-accent)', opacity: 0.8 }} />
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', textTransform: 'uppercase' }}>
              Secure Portal
            </span>
          </div>
          <button
            onClick={() => navigate('home')}
            style={{
              background: 'none', border: '1px solid var(--vt-border-mid)',
              padding: '6px 14px', cursor: 'pointer',
              fontFamily: 'JetBrains Mono, monospace', fontSize: '9px',
              letterSpacing: '0.1em', color: 'var(--vt-muted)',
              textTransform: 'uppercase', transition: 'border-color 0.18s, color 0.18s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--vt-fg)'; e.currentTarget.style.color = 'var(--vt-fg)' }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--vt-border-mid)'; e.currentTarget.style.color = 'var(--vt-muted)' }}
          >
            ← Website
          </button>
          <ThemeToggle />
        </div>
      </header>

      {/* Centered auth card */}
      <main style={{ position: 'relative', zIndex: 2, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 24px' }}>
        <div style={{
          width: '100%', maxWidth: '440px',
          background: 'var(--vt-surface)',
          border: '1px solid var(--vt-border)',
          padding: '44px 48px',
          opacity: fadeIn ? 1 : 0,
          transform: fadeIn ? 'translateY(0)' : 'translateY(6px)',
          transition: 'opacity 0.2s ease, transform 0.22s ease',
        }}>
          {view === 'login'           && <LoginView goTo={goTo} navigate={navigate} />}
          {view === 'register'        && <RegisterView goTo={goTo} />}
          {view === 'forgot'          && <ForgotView goTo={goTo} />}
          {view === 'email-sent'      && <EmailSentView goTo={goTo} />}
          {view === 'reset'           && <ResetView goTo={goTo} />}
          {view === 'reset-success'   && <ResetSuccessView goTo={goTo} />}
          {view === 'verify'          && <VerifyView goTo={goTo} />}
          {view === 'twofa'           && <TwoFAView goTo={goTo} />}
          {view === 'authenticating'  && <AuthenticatingView navigate={navigate} />}
          {view === 'session-expired' && <SessionExpiredView goTo={goTo} />}
          {view === 'access-denied'   && <AccessDeniedView navigate={navigate} />}
        </div>
      </main>

      {/* Demo navigation strip — discover other screens */}
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', gap: '0', borderTop: '1px solid var(--vt-border)', overflowX: 'auto' }}>
        {([
          ['session-expired', 'Session Expired'],
          ['access-denied', 'Access Denied'],
          ['verify', 'Email Verify'],
          ['twofa', '2FA'],
        ] as [AuthView, string][]).map(([v, label]) => (
          <button
            key={v}
            onClick={() => goTo(v)}
            style={{
              flex: '0 0 auto',
              background: view === v ? 'rgba(61,122,95,0.08)' : 'none',
              border: 'none', borderRight: '1px solid var(--vt-border)',
              padding: '10px 20px',
              fontFamily: 'JetBrains Mono, monospace', fontSize: '8px',
              letterSpacing: '0.1em', textTransform: 'uppercase',
              color: view === v ? 'var(--vt-accent)' : 'var(--vt-dim)',
              cursor: 'pointer', whiteSpace: 'nowrap',
              transition: 'color 0.18s, background 0.18s',
            }}
            onMouseEnter={(e) => { if (view !== v) e.currentTarget.style.color = 'var(--vt-fg)' }}
            onMouseLeave={(e) => { if (view !== v) e.currentTarget.style.color = 'var(--vt-dim)' }}
          >
            {label}
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '10px 20px' }}>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', letterSpacing: '0.08em', color: 'var(--vt-border-mid)', whiteSpace: 'nowrap' }}>
            © 2024 Vellum Tech · Remote · India + Worldwide
          </span>
          <a href="mailto:vellumtechdev@gmail.com"
            style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', letterSpacing: '0.06em', color: 'var(--vt-dim)', textDecoration: 'none', whiteSpace: 'nowrap', transition: 'color 0.18s' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--vt-fg)' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--vt-dim)' }}
          >
            vellumtechdev@gmail.com
          </a>
        </div>
      </div>
    </div>
  )
}
