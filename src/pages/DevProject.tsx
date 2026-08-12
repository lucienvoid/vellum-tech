import { useState } from 'react'
import type { Page } from '../App'
import { dur, ease } from '../motion/tokens'
import ThemeToggle from '../components/ThemeToggle'

interface DevProjectProps {
  navigate: (p: Page) => void
}

type DashSection = 'overview' | 'projects' | 'tasks' | 'messages' | 'support' | 'settings'
type ProjectTab = 'overview' | 'tasks' | 'files' | 'updates'

const navItems: { icon: string; label: string; section: DashSection; badge?: number }[] = [
  { icon: '▣', label: 'Overview', section: 'overview' },
  { icon: '☰', label: 'Assigned Projects', section: 'projects' },
  { icon: '✓', label: 'My Tasks', section: 'tasks', badge: 3 },
  { icon: '✉', label: 'Messages', section: 'messages', badge: 1 },
  { icon: '◎', label: 'Support', section: 'support' },
  { icon: '⚙', label: 'Settings', section: 'settings' },
]

export default function DevProject({ navigate }: DevProjectProps) {
  // Always active on "projects" section in the sidebar
  const [activeTab, setActiveTab] = useState<ProjectTab>('tasks')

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
                  else if (item.section === 'settings') navigate('dev-settings')
              }}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '12px 16px',
                background: item.section === 'projects' ? 'var(--vt-nav-bg)' : 'transparent',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                transition: 'background 0.18s, color 0.18s',
                textAlign: 'left',
              }}
              onMouseEnter={(e) => {
                if (item.section !== 'projects') e.currentTarget.style.background = 'rgba(61,122,95,0.06)'
              }}
              onMouseLeave={(e) => {
                if (item.section !== 'projects') e.currentTarget.style.background = 'transparent'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '14px', color: item.section === 'projects' ? 'var(--vt-accent)' : 'var(--vt-dim)', transition: 'color 0.18s' }}>
                  {item.icon}
                </span>
                <span style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600, fontSize: '14px', letterSpacing: '0.04em', color: item.section === 'projects' ? 'var(--vt-fg)' : 'var(--vt-muted)', transition: 'color 0.18s' }}>
                  {item.label}
                </span>
              </div>
              {item.badge && (
                <span style={{ background: item.section === 'projects' ? 'var(--vt-accent)' : 'var(--vt-border-mid)', color: item.section === 'projects' ? 'var(--vt-bg)' : 'var(--vt-dim)', fontSize: '9px', fontFamily: 'JetBrains Mono, monospace', padding: '2px 6px', borderRadius: '12px' }}>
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
              <button onClick={() => navigate('dev-dashboard')} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.14em', color: 'var(--vt-accent)', textTransform: 'uppercase', marginBottom: '6px', background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}>
                ← Back to Projects
              </button>
              <h1 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '32px', letterSpacing: '0.04em', color: 'var(--vt-fg)', margin: 0 }}>
                Acme Frontend App
              </h1>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <ThemeToggle />
            </div>
          </header>

          <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--vt-border)', paddingBottom: '16px', marginBottom: '32px' }}>
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'tasks', label: 'Tasks & Backlog' },
              { id: 'files', label: 'Files' },
              { id: 'updates', label: 'Updates' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as ProjectTab)}
                style={{
                  padding: '8px 16px',
                  background: activeTab === tab.id ? 'var(--vt-fg)' : 'transparent',
                  color: activeTab === tab.id ? 'var(--vt-bg)' : 'var(--vt-muted)',
                  border: '1px solid',
                  borderColor: activeTab === tab.id ? 'var(--vt-fg)' : 'transparent',
                  borderRadius: '20px',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '13px',
                  fontWeight: activeTab === tab.id ? 500 : 400,
                  cursor: 'pointer',
                  transition: 'background 0.18s, color 0.18s'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'tasks' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.12em', color: 'var(--vt-muted)', textTransform: 'uppercase' }}>
                  Project Tasks
                </div>
                <button style={{ background: 'var(--vt-fg)', color: 'var(--vt-bg)', border: 'none', padding: '8px 16px', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}>
                  + Add Task
                </button>
              </div>

              <div style={{ border: '1px solid var(--vt-border)', background: 'var(--vt-surface)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--vt-border-mid)' }}>
                      <th style={{ padding: '12px 16px', fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)', fontWeight: 400 }}>Task ID</th>
                      <th style={{ padding: '12px 16px', fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)', fontWeight: 400 }}>Title</th>
                      <th style={{ padding: '12px 16px', fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)', fontWeight: 400 }}>Assignee</th>
                      <th style={{ padding: '12px 16px', fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)', fontWeight: 400 }}>Status</th>
                      <th style={{ padding: '12px 16px', fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)', fontWeight: 400 }}>Deadline</th>
                      <th style={{ padding: '12px 16px' }}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { id: 'TSK-104', title: 'Implement JWT session refresh', assignee: 'Me', status: 'In Progress', deadline: 'Today' },
                      { id: 'TSK-106', title: 'Write tests for auth endpoints', assignee: 'Me', status: 'To Do', deadline: 'Tomorrow' },
                      { id: 'TSK-107', title: 'Connect Mailchimp API', assignee: 'Alex', status: 'Blocked', deadline: 'Oct 14' },
                      { id: 'TSK-108', title: 'Design system tokens mapping', assignee: 'Sam', status: 'Done', deadline: 'Oct 10' },
                    ].map(t => (
                      <tr key={t.id} style={{ borderBottom: '1px solid var(--vt-border-mid)' }}>
                        <td style={{ padding: '16px', fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: 'var(--vt-muted)' }}>{t.id}</td>
                        <td style={{ padding: '16px', fontFamily: 'Inter, sans-serif', fontSize: '13px', color: 'var(--vt-fg)', fontWeight: 500 }}>{t.title}</td>
                        <td style={{ padding: '16px', fontFamily: 'Inter, sans-serif', fontSize: '12px', color: t.assignee === 'Me' ? 'var(--vt-accent)' : 'var(--vt-muted)' }}>
                          {t.assignee === 'Me' ? <strong>{t.assignee}</strong> : t.assignee}
                        </td>
                        <td style={{ padding: '16px' }}>
                          <select 
                            defaultValue={t.status} 
                            style={{ 
                              background: 'var(--vt-surface-2)', 
                              border: '1px solid var(--vt-border-mid)', 
                              color: 'var(--vt-fg)', 
                              fontFamily: 'Inter, sans-serif', 
                              fontSize: '11px', 
                              padding: '4px 8px', 
                              outline: 'none',
                              cursor: 'pointer'
                            }}
                          >
                            <option>To Do</option>
                            <option>In Progress</option>
                            <option>Blocked</option>
                            <option>Review</option>
                            <option>Done</option>
                          </select>
                        </td>
                        <td style={{ padding: '16px', fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: 'var(--vt-muted)' }}>{t.deadline}</td>
                        <td style={{ padding: '16px', textAlign: 'right' }}>
                          <button style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', padding: '6px 12px', background: 'transparent', border: '1px solid var(--vt-border-mid)', color: 'var(--vt-fg)', cursor: 'pointer' }}>
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab !== 'tasks' && (
            <div style={{ border: '1px solid var(--vt-border)', padding: '40px', background: 'var(--vt-surface)', textAlign: 'center' }}>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', color: 'var(--vt-muted)' }}>
                [Mockup for {activeTab}]
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  )
}
