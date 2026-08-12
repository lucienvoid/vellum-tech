import { useState } from 'react'
import { useToast } from '../hooks/useToast'
import type { Page } from '../App'
import { dur, ease } from '../motion/tokens'
import ThemeToggle from '../components/ThemeToggle'

interface DashboardProps {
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

export default function DevDashboard({ navigate }: DashboardProps) {
  const [section, setSection] = useState<DashSection>('overview')
  const { showToast } = useToast()

  const pageTitle: Record<DashSection, string> = {
    overview: 'Developer Dashboard',
    projects: 'Assigned Projects',
    tasks: 'My Tasks',
    messages: 'Messages',
    support: 'Support',
    settings: 'Settings',
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '248px 1fr', minHeight: '100vh', background: 'var(--vt-surface-2)' }}>

      {/* ── Sidebar ── */}
      <aside style={{ borderRight: '1px solid var(--vt-border)', display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, height: '100vh', background: 'var(--vt-surface)' }}>

        {/* Logo */}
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

        {/* Client details / Project */}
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

        {/* Nav Links */}
        <nav style={{ flex: 1, padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {navItems.map((item) => (
            <button
              key={item.section}
              onClick={() => setSection(item.section)}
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
        
        {/* Footer info */}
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
          
          {/* Header */}
          <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px' }}>
            <div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.14em', color: 'var(--vt-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
                Engineering
              </div>
              <h1 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '32px', letterSpacing: '0.04em', color: 'var(--vt-fg)', margin: 0 }}>
                {pageTitle[section]}
              </h1>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <ThemeToggle />
            </div>
          </header>

          {/* ── OVERVIEW ── */}
          {section === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>

              {/* Stats strip */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'var(--vt-border)', border: '1px solid var(--vt-border)' }}>
                <div style={{ background: 'var(--vt-surface)', padding: '24px' }}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-muted)', textTransform: 'uppercase', marginBottom: '12px' }}>Open Tasks</div>
                  <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: '44px', letterSpacing: '-0.02em', color: 'var(--vt-fg)', lineHeight: 1, marginBottom: '6px' }}>14</div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 300, color: 'var(--vt-muted)' }}>Across 3 projects</div>
                </div>
                <div style={{ background: 'var(--vt-surface)', padding: '24px' }}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-muted)', textTransform: 'uppercase', marginBottom: '12px' }}>Blocked</div>
                  <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: '44px', letterSpacing: '-0.02em', color: '#FC8181', lineHeight: 1, marginBottom: '6px' }}>2</div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 300, color: 'var(--vt-muted)' }}>Require client action</div>
                </div>
                <div style={{ background: 'var(--vt-surface)', padding: '24px' }}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-muted)', textTransform: 'uppercase', marginBottom: '12px' }}>Deployments</div>
                  <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: '44px', letterSpacing: '-0.02em', color: 'var(--vt-fg)', lineHeight: 1, marginBottom: '6px' }}>8</div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 300, color: 'var(--vt-muted)' }}>In the last 7 days</div>
                </div>
                <div style={{ background: 'var(--vt-surface)', padding: '24px' }}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-muted)', textTransform: 'uppercase', marginBottom: '12px' }}>Uptime</div>
                  <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: '44px', letterSpacing: '-0.02em', color: 'var(--vt-fg)', lineHeight: 1, marginBottom: '6px' }}>100%</div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 300, color: 'var(--vt-muted)' }}>All systems normal</div>
                </div>
              </div>

              {/* Main grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                {/* My Tasks */}
                <div style={{ border: '1px solid var(--vt-border)', padding: '28px', background: 'var(--vt-surface)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.12em', color: 'var(--vt-muted)', textTransform: 'uppercase' }}>
                      My Tasks (Overdue & Due Soon)
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[
                      { id: 'TSK-104', title: 'Implement JWT session refresh', proj: 'Acme Corp', due: 'Overdue', status: 'In Progress' },
                      { id: 'TSK-105', title: 'Fix mobile nav overlay z-index', proj: 'Vertex', due: 'Today', status: 'To Do' },
                      { id: 'TSK-106', title: 'Write tests for auth endpoints', proj: 'Acme Corp', due: 'Tomorrow', status: 'To Do' },
                    ].map(t => (
                      <div key={t.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', padding: '16px', border: '1px solid var(--vt-border-mid)', background: 'var(--vt-surface-2)' }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: 'var(--vt-fg)', fontWeight: 500, marginBottom: '4px' }}>{t.title}</div>
                          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', color: 'var(--vt-dim)' }}>{t.id} — {t.proj}</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', padding: '2px 6px', background: t.due === 'Overdue' ? 'rgba(252, 129, 129, 0.1)' : 'var(--vt-border)', color: t.due === 'Overdue' ? '#FC8181' : 'var(--vt-muted)', borderRadius: '12px', display: 'inline-block', marginBottom: '4px' }}>{t.due}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Blocked Tasks */}
                <div style={{ border: '1px solid var(--vt-border)', padding: '28px', background: 'var(--vt-surface)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.12em', color: '#FC8181', textTransform: 'uppercase' }}>
                      Blocked Tasks
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[
                      { id: 'TSK-089', title: 'Setup Stripe webhook', proj: 'Apex', reason: 'Awaiting Stripe API Keys from client' },
                      { id: 'TSK-092', title: 'Connect Mailchimp API', proj: 'Vertex', reason: 'Client Mailchimp account locked' },
                    ].map(t => (
                      <div key={t.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '16px', border: '1px solid var(--vt-border-mid)', background: 'var(--vt-surface-2)' }}>
                        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: 'var(--vt-fg)', fontWeight: 500 }}>{t.title}</div>
                        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', color: 'var(--vt-dim)' }}>{t.id} — {t.proj}</div>
                        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: '#FC8181', background: 'rgba(252, 129, 129, 0.05)', padding: '6px 8px', borderLeft: '2px solid #FC8181' }}>
                          Reason: {t.reason}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Assigned Projects Table */}
              <div style={{ border: '1px solid var(--vt-border)', padding: '28px', background: 'var(--vt-surface)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.12em', color: 'var(--vt-muted)', textTransform: 'uppercase' }}>
                    Assigned Projects
                  </div>
                  <button onClick={() => setSection('projects')} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-accent)', background: 'none', border: 'none', cursor: 'pointer' }}>View All →</button>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--vt-border-mid)' }}>
                      <th style={{ padding: '12px 8px', fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)', fontWeight: 400 }}>Name</th>
                      <th style={{ padding: '12px 8px', fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)', fontWeight: 400 }}>Client</th>
                      <th style={{ padding: '12px 8px', fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)', fontWeight: 400 }}>Status</th>
                      <th style={{ padding: '12px 8px', fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)', fontWeight: 400 }}>Progress</th>
                      <th style={{ padding: '12px 8px', fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)', fontWeight: 400 }}>Deadline</th>
                      <th style={{ padding: '12px 8px' }}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { id: 'P-1', name: 'Acme Frontend App', client: 'Acme Corp', status: 'In Development', progress: 45, deadline: 'Oct 14' },
                      { id: 'P-2', name: 'Vertex API', client: 'Vertex', status: 'Testing', progress: 85, deadline: 'Sep 30' },
                      { id: 'P-3', name: 'Apex Marketing Site', client: 'Apex', status: 'Blocked', progress: 20, deadline: 'Nov 01' },
                    ].map(p => (
                      <tr key={p.id} style={{ borderBottom: '1px solid var(--vt-border-mid)' }}>
                        <td style={{ padding: '16px 8px', fontFamily: 'Inter, sans-serif', fontSize: '13px', color: 'var(--vt-fg)', fontWeight: 500 }}>{p.name}</td>
                        <td style={{ padding: '16px 8px', fontFamily: 'Inter, sans-serif', fontSize: '12px', color: 'var(--vt-muted)' }}>{p.client}</td>
                        <td style={{ padding: '16px 8px' }}>
                            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', padding: '2px 6px', background: p.status === 'Blocked' ? 'rgba(252, 129, 129, 0.1)' : 'var(--vt-border)', color: p.status === 'Blocked' ? '#FC8181' : 'var(--vt-fg)', borderRadius: '12px' }}>{p.status}</span>
                        </td>
                        <td style={{ padding: '16px 8px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ width: '60px', height: '4px', background: 'var(--vt-border-mid)', borderRadius: '2px', overflow: 'hidden' }}>
                              <div style={{ height: '100%', width: `${p.progress}%`, background: 'var(--vt-accent)' }} />
                            </div>
                            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', color: 'var(--vt-dim)' }}>{p.progress}%</span>
                          </div>
                        </td>
                        <td style={{ padding: '16px 8px', fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: 'var(--vt-muted)' }}>{p.deadline}</td>
                        <td style={{ padding: '16px 8px', textAlign: 'right' }}>
                          <button onClick={() => navigate('dev-project')} style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', padding: '6px 12px', background: 'var(--vt-surface-2)', border: '1px solid var(--vt-border-mid)', color: 'var(--vt-fg)', cursor: 'pointer', transition: 'border-color 0.18s' }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--vt-accent)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--vt-border-mid)'}>
                            Open
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          )}

          {/* ── PROJECTS ── */}
          {section === 'projects' && (
            <div style={{ border: '1px solid var(--vt-border)', padding: '40px', background: 'var(--vt-surface)', textAlign: 'center' }}>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', color: 'var(--vt-muted)' }}>
                Assigned Projects list
                <br /><br />
                <button onClick={() => navigate('dev-project')} style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600, fontSize: '14px', padding: '8px 16px', background: 'var(--vt-fg)', color: 'var(--vt-bg)', border: 'none', cursor: 'pointer' }}>
                  Open Acme Frontend App Project →
                </button>
              </div>
            </div>
          )}
          
          {/* ── SETTINGS ── */}
          {section === 'settings' && (
            <div style={{ border: '1px solid var(--vt-border)', padding: '40px', background: 'var(--vt-surface)', textAlign: 'center' }}>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', color: 'var(--vt-muted)' }}>
                Developer Settings
                <br /><br />
                <button onClick={() => navigate('dev-settings')} style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600, fontSize: '14px', padding: '8px 16px', background: 'var(--vt-fg)', color: 'var(--vt-bg)', border: 'none', cursor: 'pointer' }}>
                  Go to Developer Settings →
                </button>
              </div>
            </div>
          )}

          {/* Placeholders for other sections */}
          {(section === 'tasks' || section === 'messages' || section === 'support') && (
            <div style={{ border: '1px solid var(--vt-border)', padding: '40px', background: 'var(--vt-surface)', textAlign: 'center' }}>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', color: 'var(--vt-muted)' }}>
                Content for {pageTitle[section]}
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  )
}
