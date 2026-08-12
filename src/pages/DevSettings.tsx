import { useState } from 'react'
import type { Page } from '../App'
import { dur, ease } from '../motion/tokens'
import ThemeToggle from '../components/ThemeToggle'

interface DevSettingsProps {
  navigate: (p: Page) => void
}

type DashSection = 'overview' | 'projects' | 'tasks' | 'messages' | 'support' | 'settings'

const navItems: { icon: string; label: string; section: DashSection; badge?: number }[] = [
  { icon: '▣', label: 'Overview', section: 'overview' },
  { icon: '☰', label: 'Assigned Projects', section: 'projects' },
  { icon: '✓', label: 'My Tasks', section: 'tasks', badge: 3 },
  { icon: '✉', label: 'Messages', section: 'messages', badge: 1 },
  { icon: '◎', label: 'Support', section: 'support' },
  { icon: '⚙', label: 'Settings', section: 'settings' },
]

export default function DevSettings({ navigate }: DevSettingsProps) {
  const [section, setSection] = useState<DashSection>('settings')

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '248px 1fr', minHeight: '100vh', background: 'var(--vt-surface-2)' }}>

      {/* ── Sidebar ── */}
      <aside style={{ borderRight: '1px solid var(--vt-border)', display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, height: '100vh', background: 'var(--vt-surface)' }}>

        <div style={{ padding: '24px 28px', borderBottom: '1px solid var(--vt-border)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            onClick={() => navigate('home')}
            style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'none', border: 'none', padding: 0, cursor: 'pointer', transition: 'opacity 0.18s' }}
            onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.7' }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <polygon points="10,2 18,7 18,13 10,18 2,13 2,7" stroke="var(--vt-fg)" strokeWidth="1.4" fill="none" />
              <polygon points="10,6 14,8.5 14,11.5 10,14 6,11.5 6,8.5" stroke="var(--vt-fg)" strokeWidth="1" fill="none" />
            </svg>
            <span style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '14px', letterSpacing: '0.2em', color: 'var(--vt-fg)', textTransform: 'uppercase' }}>
              Vellum Tech
            </span>
          </button>
        </div>

        <div style={{ padding: '20px 28px', borderBottom: '1px solid var(--vt-border)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', textTransform: 'uppercase', marginBottom: '2px' }}>
            Internal Environment
          </div>
          <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '18px', letterSpacing: '0.04em', color: 'var(--vt-fg)' }}>
            Developer Portal
          </div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: 'var(--vt-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--vt-accent)', opacity: 0.8 }} />
            Active Session
          </div>
        </div>

        <nav style={{ flex: 1, padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {navItems.map((item) => (
            <button
              key={item.section}
              onClick={() => {
                  if (item.section === 'overview') navigate('dev-dashboard')
                  else if (item.section === 'projects') navigate('dev-dashboard')
                  else setSection(item.section)
              }}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '12px 16px',
                background: section === item.section ? 'var(--vt-nav-bg)' : 'transparent',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                transition: 'background 0.18s, color 0.18s',
                textAlign: 'left',
              }}
              onMouseEnter={(e) => {
                if (section !== item.section) e.currentTarget.style.background = 'rgba(61,122,95,0.06)'
              }}
              onMouseLeave={(e) => {
                if (section !== item.section) e.currentTarget.style.background = 'transparent'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '14px', color: section === item.section ? 'var(--vt-accent)' : 'var(--vt-dim)', transition: 'color 0.18s' }}>
                  {item.icon}
                </span>
                <span style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600, fontSize: '14px', letterSpacing: '0.04em', color: section === item.section ? 'var(--vt-fg)' : 'var(--vt-muted)', transition: 'color 0.18s' }}>
                  {item.label}
                </span>
              </div>
              {item.badge && (
                <span style={{ background: section === item.section ? 'var(--vt-accent)' : 'var(--vt-border-mid)', color: section === item.section ? 'var(--vt-bg)' : 'var(--vt-dim)', fontSize: '9px', fontFamily: 'JetBrains Mono, monospace', padding: '2px 6px', borderRadius: '12px' }}>
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>
        
        <div style={{ padding: '24px', borderTop: '1px solid var(--vt-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.06em', color: 'var(--vt-dim)' }}>
              Logged in as<br />
              <span style={{ color: 'var(--vt-muted)' }}>dev@vellum.tech</span>
            </div>
            <button
                onClick={() => navigate('auth')}
                style={{ background: 'none', border: 'none', padding: 0, fontFamily: 'Inter, sans-serif', fontSize: '11px', color: 'var(--vt-muted)', cursor: 'pointer', textDecoration: 'underline' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--vt-fg)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--vt-muted)'}
            >
                Log out
            </button>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main style={{ padding: '48px 64px' }}>
        <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
          
          <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px' }}>
            <div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.14em', color: 'var(--vt-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
                Engineering
              </div>
              <h1 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '32px', letterSpacing: '0.04em', color: 'var(--vt-fg)', margin: 0 }}>
                Developer Settings
              </h1>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <ThemeToggle />
            </div>
          </header>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            
            {/* Profile */}
            <div style={{ border: '1px solid var(--vt-border)', background: 'var(--vt-surface)', padding: '32px' }}>
              <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '24px', letterSpacing: '0.02em', color: 'var(--vt-fg)', marginBottom: '24px', marginTop: 0 }}>
                Profile
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', textTransform: 'uppercase' }}>Full Name</label>
                  <input type="text" defaultValue="Developer Name" style={{ background: 'var(--vt-surface-2)', border: '1px solid var(--vt-border-mid)', color: 'var(--vt-fg)', padding: '12px 16px', fontFamily: 'Inter, sans-serif', fontSize: '13px', outline: 'none' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', textTransform: 'uppercase' }}>Email</label>
                  <input type="email" defaultValue="dev@vellum.tech" disabled style={{ background: 'var(--vt-surface-2)', border: '1px solid var(--vt-border-mid)', color: 'var(--vt-dim)', padding: '12px 16px', fontFamily: 'Inter, sans-serif', fontSize: '13px', outline: 'none', opacity: 0.6 }} />
                </div>
              </div>
              <div style={{ marginTop: '24px' }}>
                <button style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600, fontSize: '14px', padding: '10px 20px', background: 'var(--vt-fg)', color: 'var(--vt-bg)', border: 'none', cursor: 'pointer' }}>
                  Save Profile
                </button>
              </div>
            </div>

            {/* Security */}
            <div style={{ border: '1px solid var(--vt-border)', background: 'var(--vt-surface)', padding: '32px' }}>
              <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '24px', letterSpacing: '0.02em', color: 'var(--vt-fg)', marginBottom: '24px', marginTop: 0 }}>
                Security
              </h2>
              
              <div style={{ borderBottom: '1px solid var(--vt-border)', paddingBottom: '24px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', color: 'var(--vt-fg)', fontWeight: 500, marginBottom: '4px' }}>Two-Factor Authentication</div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: 'var(--vt-dim)' }}>Authenticator app is required for all developer accounts.</div>
                  </div>
                  <div>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', padding: '4px 8px', background: 'var(--vt-accent)', color: 'var(--vt-bg)', borderRadius: '12px' }}>Enabled</span>
                  </div>
                </div>
              </div>

              <div style={{ borderBottom: '1px solid var(--vt-border)', paddingBottom: '24px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', color: 'var(--vt-fg)', fontWeight: 500, marginBottom: '4px' }}>Active Sessions</div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: 'var(--vt-dim)' }}>Manage your active sessions across devices.</div>
                  </div>
                  <div>
                    <button style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', padding: '8px 16px', background: 'transparent', border: '1px solid var(--vt-border-mid)', color: '#FC8181', cursor: 'pointer' }}>
                      Log out all other devices
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', color: 'var(--vt-fg)', fontWeight: 500, marginBottom: '16px' }}>Change Password</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', textTransform: 'uppercase' }}>Current Password</label>
                    <input type="password" style={{ background: 'var(--vt-surface-2)', border: '1px solid var(--vt-border-mid)', color: 'var(--vt-fg)', padding: '12px 16px', fontFamily: 'Inter, sans-serif', fontSize: '13px', outline: 'none' }} />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', textTransform: 'uppercase' }}>New Password</label>
                    <input type="password" style={{ background: 'var(--vt-surface-2)', border: '1px solid var(--vt-border-mid)', color: 'var(--vt-fg)', padding: '12px 16px', fontFamily: 'Inter, sans-serif', fontSize: '13px', outline: 'none' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', textTransform: 'uppercase' }}>Confirm New Password</label>
                    <input type="password" style={{ background: 'var(--vt-surface-2)', border: '1px solid var(--vt-border-mid)', color: 'var(--vt-fg)', padding: '12px 16px', fontFamily: 'Inter, sans-serif', fontSize: '13px', outline: 'none' }} />
                  </div>
                </div>
                <button style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600, fontSize: '14px', padding: '10px 20px', background: 'transparent', color: 'var(--vt-fg)', border: '1px solid var(--vt-fg)', cursor: 'pointer' }}>
                  Update Password
                </button>
              </div>

            </div>

          </div>
        </div>
      </main>
    </div>
  )
}
