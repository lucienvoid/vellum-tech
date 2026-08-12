import { useState, useEffect } from 'react'
import { useToast } from '../hooks/useToast'
import {
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts'
import type { Page } from '../App'
import { dur, ease } from '../motion/tokens'
import ThemeToggle from '../components/ThemeToggle'

interface DashboardProps {
  navigate: (p: Page) => void
}

// ── Data ──────────────────────────────────────────────

const velocityData = [
  { month: 'Mar', hours: 12 },
  { month: 'Apr', hours: 28 },
  { month: 'May', hours: 22 },
  { month: 'Jun', hours: 41 },
  { month: 'Jul', hours: 35 },
  { month: 'Aug', hours: 56 },
]

const milestones = [
  { date: 'Aug 14', label: 'Discovery session completed', status: 'done' },
  { date: 'Aug 19', label: 'Technical architecture approved', status: 'done' },
  { date: 'Aug 28', label: 'UI designs delivered (Figma)', status: 'done' },
  { date: 'Sep 05', label: 'Sprint 1 — Frontend shell', status: 'active' },
  { date: 'Sep 18', label: 'Sprint 2 — Backend API', status: 'pending' },
  { date: 'Oct 03', label: 'QA and user testing', status: 'pending' },
  { date: 'Oct 14', label: 'Production launch', status: 'pending' },
]

const activities = [
  { type: 'deploy', text: 'Sprint 1 deployed to staging environment.', time: '10:42 AM', date: 'Today' },
  { type: 'message', text: 'Staging review link shared with client.', time: '10:45 AM', date: 'Today' },
  { type: 'upload', text: 'Sprint 1 build notes added to Files.', time: '4:30 PM', date: 'Yesterday' },
  { type: 'review', text: 'UI designs approved by client.', time: '2:15 PM', date: 'Aug 29' },
  { type: 'milestone', text: 'Architecture review completed.', time: '11:00 AM', date: 'Aug 19' },
  { type: 'upload', text: 'Discovery brief v2 uploaded.', time: '9:30 AM', date: 'Aug 14' },
]

const messages = [
  {
    from: 'Vellum Tech',
    time: 'Today, 10:42',
    text: 'Sprint 1 is now live on staging. Please review the navigation flows and hero interactions. Feedback needed by Friday EOD for us to incorporate into Sprint 2.',
    unread: true,
  },
  {
    from: 'Vellum Tech',
    time: 'Aug 28, 16:15',
    text: 'All Figma screens are updated and shared to your email. The component system and naming conventions are documented in the handover notes.',
    unread: false,
  },
  {
    from: 'Client',
    time: 'Aug 27, 11:03',
    text: 'The hero section looks great. Can we explore a slightly wider container for the copy block? Also the mobile view needs tightening.',
    unread: false,
  },
  {
    from: 'Vellum Tech',
    time: 'Aug 26, 17:00',
    text: 'Discovery phase is complete. Attaching the final brief and architecture proposal. Let us know if you have questions before we move to design.',
    unread: false,
  },
]

const files = [
  { name: 'Discovery Brief v2.pdf', size: '1.2 MB', date: 'Aug 14', type: 'PDF', category: 'Documentation' },
  { name: 'Architecture Diagram.fig', size: '3.8 MB', date: 'Aug 19', type: 'FIG', category: 'Technical' },
  { name: 'UI Designs — Full Scope.fig', size: '12.4 MB', date: 'Aug 28', type: 'FIG', category: 'Design' },
  { name: 'Sprint 1 Build Notes.pdf', size: '0.8 MB', date: 'Sep 05', type: 'PDF', category: 'Engineering' },
  { name: 'Component Library.fig', size: '6.2 MB', date: 'Aug 28', type: 'FIG', category: 'Design' },
]

const deliverables = [
  { id: 1, title: 'Discovery Brief', category: 'Documentation', status: 'complete', date: 'Aug 14', file: 'Discovery Brief v2.pdf' },
  { id: 2, title: 'Technical Architecture', category: 'Technical', status: 'complete', date: 'Aug 19', file: 'Architecture Diagram.fig' },
  { id: 3, title: 'UI Designs — Full Scope', category: 'Design', status: 'complete', date: 'Aug 28', file: 'UI Designs.fig' },
  { id: 4, title: 'Component Library', category: 'Design', status: 'complete', date: 'Aug 28', file: 'Component Library.fig' },
  { id: 5, title: 'Frontend Shell (Sprint 1)', category: 'Engineering', status: 'review', date: 'Sep 05', file: null },
  { id: 6, title: 'Backend API (Sprint 2)', category: 'Engineering', status: 'pending', date: 'Sep 18', file: null },
  { id: 7, title: 'Integration & Auth Layer', category: 'Engineering', status: 'pending', date: 'Sep 28', file: null },
  { id: 8, title: 'QA Report', category: 'Quality', status: 'pending', date: 'Oct 03', file: null },
  { id: 9, title: 'Production Deployment', category: 'Launch', status: 'pending', date: 'Oct 14', file: null },
]

const approvals = [
  {
    id: 1,
    title: 'Sprint 1 — Frontend Shell',
    type: 'Engineering Review',
    date: 'Sep 05',
    status: 'pending',
    desc: 'Frontend shell with navigation system, routing, component library, and responsive layout. Deployed to staging for review.',
    file: 'Sprint 1 Build Notes.pdf',
  },
  {
    id: 2,
    title: 'Homepage UI Designs',
    type: 'Design Review',
    date: 'Aug 28',
    status: 'approved',
    desc: 'All 5 homepage sections including hero, services, about teaser, work preview, and CTA. Approved by client on Aug 29.',
    file: 'UI Designs.fig',
  },
  {
    id: 3,
    title: 'API Architecture Proposal',
    type: 'Technical Review',
    date: 'Aug 19',
    status: 'approved',
    desc: 'REST API structure, database schema, and authentication flow. Reviewed and approved before development began.',
    file: 'Architecture Diagram.fig',
  },
]

const tickets = [
  { id: 'VT-004', title: 'Hero section animation feels jumpy on Safari', priority: 'medium', status: 'open', date: 'Sep 05', replies: 0 },
  { id: 'VT-003', title: 'Request to widen copy container on desktop', priority: 'low', status: 'in-progress', date: 'Sep 03', replies: 3 },
  { id: 'VT-002', title: 'Mobile nav overlay z-index issue', priority: 'high', status: 'resolved', date: 'Aug 30', replies: 5 },
  { id: 'VT-001', title: 'Favicon and OG image for staging', priority: 'low', status: 'resolved', date: 'Aug 28', replies: 2 },
]

const invoices = [
  { id: 'INV-001', desc: 'Discovery & Design Phase', amount: '₹45,000', date: 'Aug 15', due: 'Aug 25', status: 'paid' },
  { id: 'INV-002', desc: 'Sprint 1 — Frontend Development', amount: '₹60,000', date: 'Sep 05', due: 'Sep 15', status: 'due' },
  { id: 'INV-003', desc: 'Sprint 2 — Backend Development', amount: '₹60,000', date: 'Sep 20', due: 'Sep 30', status: 'upcoming' },
  { id: 'INV-004', desc: 'QA, Launch & Handover', amount: '₹45,000', date: 'Oct 10', due: 'Oct 20', status: 'upcoming' },
]

// ── Types ─────────────────────────────────────────────

type DashSection = 'overview' | 'deliverables' | 'approvals' | 'messages' | 'support' | 'billing' | 'files' | 'settings'

type PortalState =
  | 'idle'
  | 'loading'
  | 'saving'
  | 'saved'
  | 'uploading'
  | 'upload-success'
  | 'upload-error'
  | 'request-failed'
  | 'session-expired'
  | 'empty'
  | 'success'
  | 'warning'
  | 'error'
  | 'notification'

interface PortalStatusConfig {
  icon: string
  label: string
  color: string
  bg: string
  border: string
  transient?: boolean // auto-dismisses after 3s
}

const PORTAL_STATE_CONFIG: Record<Exclude<PortalState, 'idle' | 'empty' | 'loading'>, PortalStatusConfig> = {
  saving:          { icon: '◌', label: 'Saving changes...', color: 'var(--vt-muted)', bg: 'var(--vt-surface-2)', border: 'var(--vt-border)' },
  saved:           { icon: '◎', label: 'All changes saved', color: '#2D7A55', bg: '#F0FAF4', border: '#A7D8BC', transient: true },
  uploading:       { icon: '↑', label: 'Uploading file...', color: '#2C5282', bg: '#EBF4FF', border: '#90CDF4' },
  'upload-success':{ icon: '◆', label: 'File uploaded successfully', color: '#2D7A55', bg: '#F0FAF4', border: '#A7D8BC', transient: true },
  'upload-error':  { icon: '◈', label: 'Upload failed. Please try again.', color: 'var(--vt-fg)', bg: 'rgba(from var(--vt-accent-red) r g b / 0.15)', border: 'var(--vt-accent-red)' },
  'request-failed':{ icon: '◉', label: 'Request failed. Check your connection and try again.', color: 'var(--vt-fg)', bg: 'rgba(from var(--vt-accent-red) r g b / 0.15)', border: 'var(--vt-accent-red)' },
  'session-expired':{ icon: '○', label: 'Your session has expired. Please sign in again.', color: 'var(--vt-fg)', bg: 'rgba(from var(--vt-accent-amber) r g b / 0.15)', border: 'var(--vt-accent-amber)' },
  success:         { icon: '◆', label: 'Action completed successfully', color: '#2D7A55', bg: '#F0FAF4', border: '#A7D8BC', transient: true },
  warning:         { icon: '◈', label: 'Please review the flagged items before continuing.', color: 'var(--vt-fg)', bg: 'rgba(from var(--vt-accent-amber) r g b / 0.15)', border: 'var(--vt-accent-amber)' },
  error:           { icon: '◉', label: 'An error occurred. Our team has been notified.', color: 'var(--vt-fg)', bg: 'rgba(from var(--vt-accent-red) r g b / 0.15)', border: 'var(--vt-accent-red)' },
  notification:    { icon: '◎', label: 'Sprint 2 has been scheduled. Review the timeline.', color: 'var(--vt-fg)', bg: 'var(--vt-surface-2)', border: 'var(--vt-border)' },
}

// ── Portal status banner ──────────────────────────────
function PortalStatusBanner({ state, onDismiss }: { state: PortalState; onDismiss: () => void }) {
  const [progress, setProgress] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 16)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (state === 'uploading') {
      setProgress(0)
      let v = 0
      const interval = setInterval(() => {
        v += Math.random() * 8 + 4
        if (v >= 96) { setProgress(96); clearInterval(interval) }
        else setProgress(Math.round(v))
      }, 180)
      return () => clearInterval(interval)
    }
    if (state === 'saving') {
      setProgress(0)
      let v = 0
      const interval = setInterval(() => {
        v += 12
        if (v >= 100) { setProgress(100); clearInterval(interval) }
        else setProgress(v)
      }, 80)
      return () => clearInterval(interval)
    }
  }, [state])

  if (state === 'idle' || state === 'empty' || state === 'loading') return null

  const cfg = PORTAL_STATE_CONFIG[state]
  const isSpinning = state === 'saving' || state === 'uploading'

  return (
    <div style={{
      padding: '10px 40px',
      background: cfg.bg,
      borderBottom: `1px solid ${cfg.border}`,
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      opacity: mounted ? 1 : 0,
      transform: mounted ? 'translateY(0)' : 'translateY(-8px)',
      transition: 'opacity 0.24s ease, transform 0.28s ease',
    }}>
      <span style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '12px',
        color: cfg.color,
        flexShrink: 0,
        animation: isSpinning ? 'vt-spin 1.2s linear infinite' : undefined,
        display: 'inline-block',
      }}>
        {cfg.icon}
      </span>
      <div style={{ flex: 1 }}>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 400, color: cfg.color }}>
          {cfg.label}
        </span>
        {(state === 'uploading' || state === 'saving') && (
          <div style={{ marginTop: '5px', height: '1px', background: cfg.border }}>
            <div style={{
              height: '100%',
              background: cfg.color,
              width: `${progress}%`,
              transition: 'width 0.18s ease',
            }} />
          </div>
        )}
      </div>
      {state === 'session-expired' && (
        <button
          onClick={() => {}}
          style={{
            fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '10px',
            letterSpacing: '0.12em', textTransform: 'uppercase',
            background: cfg.color, color: 'var(--vt-surface)', border: 'none',
            padding: '6px 14px', cursor: 'pointer',
          }}
        >
          Sign in
        </button>
      )}
      {state !== 'saving' && state !== 'uploading' && state !== 'session-expired' && (
        <button
          onClick={onDismiss}
          style={{
            background: 'none', border: 'none', padding: '2px 6px',
            fontFamily: 'JetBrains Mono, monospace', fontSize: '12px',
            color: cfg.color, opacity: 0.5, cursor: 'pointer',
            transition: 'opacity 0.15s',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = '1' }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.5' }}
        >
          ×
        </button>
      )}
    </div>
  )
}

// ── Empty projects state ──────────────────────────────
function EmptyProjectsState({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '80px 40px', textAlign: 'center',
    }}>
      <div style={{
        width: '56px', height: '56px',
        border: '1px solid var(--vt-border)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '24px',
      }}>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <rect x="1" y="4" width="20" height="16" stroke="var(--vt-dim)" strokeWidth="1.2" />
          <line x1="1" y1="8" x2="21" y2="8" stroke="var(--vt-dim)" strokeWidth="1.2" />
          <line x1="6" y1="12" x2="16" y2="12" stroke="var(--vt-dim)" strokeWidth="1" strokeLinecap="round" />
          <line x1="6" y1="15" x2="12" y2="15" stroke="var(--vt-dim)" strokeWidth="1" strokeLinecap="round" />
        </svg>
      </div>
      <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '18px', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--vt-fg)', marginBottom: '10px' }}>
        No projects yet
      </div>
      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-muted)', lineHeight: 1.65, maxWidth: '280px', margin: '0 0 28px' }}>
        Your projects will appear here once Vellum Tech sets up your workspace.
      </p>
      <button
        onClick={() => navigate('contact')}
        style={{
          fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '11px',
          letterSpacing: '0.14em', textTransform: 'uppercase',
          background: 'var(--vt-fg)', color: 'var(--vt-surface)', border: 'none',
          padding: '12px 24px', cursor: 'pointer', transition: 'opacity 0.18s',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.82' }}
        onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
      >
        Start a project →
      </button>
    </div>
  )
}

// ── Loading skeleton ──────────────────────────────────
function LoadingSkeleton() {
  const shimmer: React.CSSProperties = {
    background: 'linear-gradient(90deg, var(--vt-surface-2) 25%, #E8EBED 50%, var(--vt-surface-2) 75%)',
    backgroundSize: '200% 100%',
    animation: 'vt-shimmer 1.4s ease-in-out infinite',
  }
  return (
    <div style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        {[1, 2, 3].map((i) => (
          <div key={i} style={{ padding: '20px', border: '1px solid var(--vt-border)' }}>
            <div style={{ ...shimmer, height: '28px', width: '60%', marginBottom: '8px' }} />
            <div style={{ ...shimmer, height: '11px', width: '80%' }} />
          </div>
        ))}
      </div>
      <div style={{ border: '1px solid var(--vt-border)' }}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} style={{ padding: '16px 20px', borderBottom: '1px solid var(--vt-border)', display: 'flex', gap: '16px', alignItems: 'center' }}>
            <div style={{ ...shimmer, width: '32px', height: '11px', flexShrink: 0 }} />
            <div style={{ ...shimmer, flex: 1, height: '11px' }} />
            <div style={{ ...shimmer, width: '60px', height: '11px', flexShrink: 0 }} />
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Helpers ───────────────────────────────────────────

const activityIcon: Record<string, string> = {
  deploy: '▲',
  message: '◎',
  upload: '↑',
  review: '◈',
  milestone: '◆',
}

const statusColor: Record<string, string> = {
  done: 'var(--vt-accent)',
  active: 'var(--vt-fg)',
  pending: 'var(--vt-dim)',
  complete: 'var(--vt-accent)',
  review: '#D97706',
}

const statusLabel: Record<string, string> = {
  done: 'Done',
  active: 'In Progress',
  pending: 'Pending',
  complete: 'Complete',
  review: 'In Review',
}

const priorityColor: Record<string, string> = {
  high: '#7A3D3D',
  medium: '#D97706',
  low: 'var(--vt-dim)',
}

const ticketStatusColor: Record<string, string> = {
  open: '#D97706',
  'in-progress': 'var(--vt-fg)',
  resolved: 'var(--vt-accent)',
}

const invoiceStatusColor: Record<string, string> = {
  paid: 'var(--vt-accent)',
  due: '#D97706',
  upcoming: 'var(--vt-dim)',
}

function LogoMark() {
  return (
    <svg width="20" height="17" viewBox="0 0 48 40" fill="none">
      <line x1="3" y1="1" x2="15" y2="17" stroke="var(--vt-fg)" strokeWidth="1.6"/>
      <line x1="15" y1="17" x2="24" y2="38" stroke="var(--vt-fg)" strokeWidth="1.6"/>
      <line x1="45" y1="1" x2="33" y2="17" stroke="var(--vt-fg)" strokeWidth="1.6"/>
      <line x1="33" y1="17" x2="24" y2="38" stroke="var(--vt-fg)" strokeWidth="1.6"/>
      <line x1="3" y1="1" x2="33" y2="17" stroke="var(--vt-fg)" strokeWidth="0.7" opacity="0.3"/>
      <line x1="45" y1="1" x2="15" y2="17" stroke="var(--vt-fg)" strokeWidth="0.7" opacity="0.3"/>
      <line x1="15" y1="17" x2="33" y2="17" stroke="var(--vt-fg)" strokeWidth="0.7" opacity="0.3"/>
      <circle cx="3" cy="1" r="2" fill="var(--vt-fg)"/>
      <circle cx="45" cy="1" r="2" fill="var(--vt-fg)"/>
      <circle cx="15" cy="17" r="1.8" fill="var(--vt-fg)"/>
      <circle cx="33" cy="17" r="1.8" fill="var(--vt-fg)"/>
      <circle cx="24" cy="38" r="2" fill="var(--vt-fg)"/>
    </svg>
  )
}

function Tooltip2({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'var(--vt-surface)', border: '1px solid var(--vt-dim)', padding: '10px 14px' }}>
      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-muted)', letterSpacing: '0.08em', marginBottom: '4px' }}>{label}</div>
      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: 'var(--vt-fg)' }}>{payload[0].value}h billed</div>
    </div>
  )
}

function StatCard({ label, value, sub, delay = 0 }: { label: string; value: string; sub: string; delay?: number }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { const t = setTimeout(() => setMounted(true), delay + 80); return () => clearTimeout(t) }, [delay])
  return (
    <div
      style={{
        background: 'var(--vt-bg)',
        padding: '28px 24px',
        opacity: mounted ? 1 : 0,
        transform: mounted ? 'none' : 'translateY(10px)',
        transition: `opacity ${dur.enter}ms ${ease.out}, transform ${dur.enter}ms ${ease.out}`,
        willChange: 'transform, opacity',
      }}
    >
      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-muted)', textTransform: 'uppercase', marginBottom: '12px' }}>
        {label}
      </div>
      <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: '44px', letterSpacing: '-0.02em', color: 'var(--vt-fg)', lineHeight: 1, marginBottom: '6px' }}>
        {value}
      </div>
      <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 300, color: 'var(--vt-muted)' }}>
        {sub}
      </div>
    </div>
  )
}

const navItems: { icon: string; label: string; section: DashSection; badge?: number }[] = [
  { icon: '▣', label: 'Overview', section: 'overview' },
  { icon: '⊡', label: 'Deliverables', section: 'deliverables' },
  { icon: '◐', label: 'Approvals', section: 'approvals', badge: 1 },
  { icon: '◈', label: 'Messages', section: 'messages', badge: 1 },
  { icon: '◎', label: 'Support', section: 'support' },
  { icon: '◇', label: 'Billing', section: 'billing' },
  { icon: '◻', label: 'Files', section: 'files' },
  { icon: '○', label: 'Settings', section: 'settings' },
]

// ── Dashboard component ───────────────────────────────

export default function Dashboard({ navigate }: DashboardProps) {
  const [section, setSection] = useState<DashSection>('overview')
  const [approvalStates, setApprovalStates] = useState<Record<number, string>>({})
  const [newMessage, setNewMessage] = useState('')
  const [portalState, setPortalState] = useState<PortalState>('idle')
  const { showToast } = useToast()

  const triggerPortalState = (s: PortalState) => {
    setPortalState(s)
    // transient states auto-dismiss
    if (s === 'saved' || s === 'upload-success' || s === 'success') {
      setTimeout(() => setPortalState('idle'), 2800)
    }
  }

  const approveItem = (id: number, title: string) => {
    setApprovalStates(s => ({ ...s, [id]: 'approved' }))
    showToast(`"${title}" approved successfully.`, 'success')
  }
  const requestChanges = (id: number, title: string) => {
    setApprovalStates(s => ({ ...s, [id]: 'changes' }))
    showToast(`Change request sent for "${title}".`, 'info')
  }

  const pageTitle: Record<DashSection, string> = {
    overview: 'Project Overview',
    deliverables: 'Deliverables',
    approvals: 'Approvals',
    messages: 'Messages',
    support: 'Support',
    billing: 'Billing',
    files: 'Files',
    settings: 'Settings',
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '248px 1fr', minHeight: '100vh', background: 'var(--vt-surface-2)' }}>

      {/* ── Sidebar ── */}
      <aside style={{ borderRight: '1px solid var(--vt-border)', display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, height: '100vh', background: 'var(--vt-surface)' }}>

        {/* Logo */}
        <div style={{ padding: '24px 28px', borderBottom: '1px solid var(--vt-border)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <LogoMark />
          <span style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '12px', letterSpacing: '0.18em', color: 'var(--vt-fg)', textTransform: 'uppercase' }}>
            Vellum Tech
          </span>
        </div>

        {/* Project selector */}
        <div style={{ padding: '20px 28px', borderBottom: '1px solid var(--vt-border)' }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', textTransform: 'uppercase', marginBottom: '10px' }}>
            Active Project
          </div>
          <div
            style={{
              padding: '12px 14px',
              background: 'var(--vt-surface)',
              border: '1px solid var(--vt-border)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 500, color: 'var(--vt-fg)', marginBottom: '2px' }}>Fintech Dashboard</div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-muted)', letterSpacing: '0.06em' }}>SaaS · Sprint 1</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#6F828A', display: 'block' }} />
              <span style={{ color: 'var(--vt-muted)', fontSize: '10px' }}>▾</span>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ padding: '16px 28px', borderBottom: '1px solid var(--vt-border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)', letterSpacing: '0.06em' }}>Progress</span>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-muted)' }}>43%</span>
          </div>
          <div style={{ height: '2px', background: 'var(--vt-border)' }}>
            <div style={{ width: '43%', height: '100%', background: 'var(--vt-fg)', transition: 'width 1s ease' }} />
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '8px 0', overflowY: 'auto' }}>
          {navItems.map(item => (
            <button
              key={item.section}
              onClick={() => setSection(item.section)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                width: '100%',
                padding: '10px 28px',
                background: section === item.section ? 'var(--vt-surface-2)' : 'none',
                border: 'none',
                borderLeft: `2px solid ${section === item.section ? 'var(--vt-fg)' : 'transparent'}`,
                fontFamily: 'Inter, sans-serif',
                fontSize: '12px',
                fontWeight: section === item.section ? 500 : 400,
                color: section === item.section ? 'var(--vt-fg)' : 'var(--vt-muted)',
                transition: 'all 0.15s ease',
                textAlign: 'left',
                cursor: 'pointer',
              }}
              onMouseEnter={e => { if (section !== item.section) e.currentTarget.style.color = 'var(--vt-fg)' }}
              onMouseLeave={e => { if (section !== item.section) e.currentTarget.style.color = 'var(--vt-muted)' }}
            >
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: section === item.section ? 'var(--vt-fg)' : 'var(--vt-dim)', width: '14px', flexShrink: 0 }}>
                {item.icon}
              </span>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && (
                <span style={{
                  width: '16px', height: '16px', borderRadius: '50%',
                  background: 'var(--vt-fg)', color: 'var(--vt-surface)',
                  fontFamily: 'JetBrains Mono, monospace', fontSize: '8px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div style={{ padding: '16px 28px', borderTop: '1px solid var(--vt-border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <button
              onClick={() => navigate('home')}
              style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.08em', color: 'var(--vt-dim)', background: 'none', border: 'none', padding: 0, transition: 'color 0.15s', display: 'block' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--vt-muted)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--vt-dim)')}
            >
              ← Back to site
            </button>
            <ThemeToggle />
          </div>
          {/* Portal state demo strip */}
          <div style={{ borderTop: '1px solid var(--vt-border-mid)', paddingTop: '12px' }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', letterSpacing: '0.1em', color: 'var(--vt-dim)', textTransform: 'uppercase', marginBottom: '8px' }}>
              Demo States
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {([
                ['idle', '—'],
                ['loading', 'Load'],
                ['saving', 'Save'],
                ['saved', 'Saved'],
                ['uploading', 'Up↑'],
                ['upload-success', 'Up✓'],
                ['upload-error', 'Up✗'],
                ['request-failed', 'Fail'],
                ['session-expired', 'Auth'],
                ['empty', 'Empty'],
                ['notification', 'Notif'],
                ['success', '✓'],
                ['warning', '⚠'],
                ['error', '✗'],
              ] as [PortalState, string][]).map(([s, label]) => (
                <button
                  key={s}
                  onClick={() => triggerPortalState(s)}
                  style={{
                    fontFamily: 'JetBrains Mono, monospace', fontSize: '8px',
                    letterSpacing: '0.05em', padding: '3px 6px',
                    background: portalState === s ? 'var(--vt-fg)' : 'var(--vt-surface-2)',
                    color: portalState === s ? 'var(--vt-surface)' : 'var(--vt-muted)',
                    border: 'none', cursor: 'pointer',
                    transition: 'background 0.15s, color 0.15s',
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main content ── */}
      <main
        className="dash-scroll"
        style={{ padding: '0', overflowY: 'auto', maxHeight: '100vh', display: 'flex', flexDirection: 'column' }}
      >
        {/* Top bar */}
        <div style={{
          padding: '20px 40px',
          borderBottom: '1px solid var(--vt-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          background: 'rgba(255,255,255,0.97)',
          backdropFilter: 'blur(8px)',
          zIndex: 10,
        }}>
          <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '20px', letterSpacing: '-0.01em', textTransform: 'uppercase', color: 'var(--vt-fg)' }}>
            {pageTitle[section]}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.08em', color: 'var(--vt-dim)' }}>
              {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()}
            </div>
            {/* Notification bell */}
            <div style={{ position: 'relative', cursor: 'pointer' }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '14px', color: 'var(--vt-muted)' }}>◉</span>
              <span style={{
                position: 'absolute', top: '-4px', right: '-4px',
                width: '8px', height: '8px', borderRadius: '50%',
                background: 'var(--vt-fg)', border: '1px solid var(--vt-surface-2)',
              }} />
            </div>
            {/* Avatar placeholder */}
            <div style={{
              width: '28px', height: '28px', border: '1px solid var(--vt-dim)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', color: 'var(--vt-muted)' }}>CL</span>
            </div>
          </div>
        </div>

        {/* Portal status banner — sits directly below topbar */}
        <PortalStatusBanner state={portalState} onDismiss={() => setPortalState('idle')} />

        {/* Loading skeleton overlay */}
        {portalState === 'loading' && <LoadingSkeleton />}

        {/* Empty projects state */}
        {portalState === 'empty' && <EmptyProjectsState navigate={navigate} />}

        <div style={{ padding: '36px 40px', flex: 1, display: portalState === 'loading' || portalState === 'empty' ? 'none' : undefined }}>

          {/* ── OVERVIEW ── */}
          {section === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>

              {/* Stats strip */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'var(--vt-border)', border: '1px solid var(--vt-border)' }}>
                <StatCard label="Overall Progress" value="43%" sub="Sprint 1 of 4" delay={0} />
                <StatCard label="Hours Billed" value="56h" sub="of ~180h estimated" delay={80} />
                <StatCard label="Days Remaining" value="39" sub="to production launch" delay={160} />
                <StatCard label="Open Items" value="7" sub="3 awaiting client" delay={240} />
              </div>

              {/* Main grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '24px' }}>

                {/* Left: Timeline */}
                <div style={{ border: '1px solid var(--vt-border)', padding: '28px' }}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.12em', color: 'var(--vt-muted)', textTransform: 'uppercase', marginBottom: '28px' }}>
                    Project Timeline
                  </div>
                  {milestones.map((m, i) => (
                    <div key={i} style={{ display: 'grid', gridTemplateColumns: '76px 20px 1fr', gap: '0 16px', paddingBottom: i < milestones.length - 1 ? '18px' : 0 }}>
                      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)', letterSpacing: '0.06em', paddingTop: '2px' }}>
                        {m.date}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{
                          width: '8px', height: '8px', borderRadius: '50%',
                          background: statusColor[m.status],
                          border: m.status === 'active' ? `2px solid ${statusColor[m.status]}` : 'none',
                          boxShadow: m.status === 'active' ? `0 0 8px ${statusColor[m.status]}40` : 'none',
                          flexShrink: 0,
                        }} />
                        {i < milestones.length - 1 && (
                          <div style={{ width: '1px', flex: 1, minHeight: '26px', background: m.status === 'done' ? 'rgba(from var(--vt-success) r g b / 0.2)' : 'var(--vt-border)', marginTop: '4px' }} />
                        )}
                      </div>
                      <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: m.status === 'active' ? 500 : 300, color: m.status === 'pending' ? 'var(--vt-muted)' : m.status === 'done' ? 'var(--vt-muted)' : 'var(--vt-fg)', lineHeight: 1.4 }}>
                        {m.label}
                        {m.status === 'active' && (
                          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', color: '#6F828A', marginLeft: '8px', letterSpacing: '0.08em' }}>
                            IN PROGRESS
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Right: Activity feed + chart */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                  {/* Activity feed */}
                  <div style={{ border: '1px solid var(--vt-border)', padding: '24px', flex: 1 }}>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.12em', color: 'var(--vt-muted)', textTransform: 'uppercase', marginBottom: '20px' }}>
                      Activity
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {activities.map((a, i) => (
                        <div key={i} style={{ display: 'grid', gridTemplateColumns: '20px 1fr', gap: '10px', alignItems: 'start' }}>
                          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: 'var(--vt-dim)', paddingTop: '1px', textAlign: 'center' }}>
                            {activityIcon[a.type]}
                          </span>
                          <div>
                            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 300, color: 'var(--vt-muted)', lineHeight: 1.5, marginBottom: '2px' }}>
                              {a.text}
                            </div>
                            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)', letterSpacing: '0.04em' }}>
                              {a.date} · {a.time}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Hours chart */}
                  <div style={{ border: '1px solid var(--vt-border)', padding: '24px' }}>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.12em', color: 'var(--vt-muted)', textTransform: 'uppercase', marginBottom: '16px' }}>
                      Hours / Month
                    </div>
                    <ResponsiveContainer width="100%" height={100}>
                      <BarChart data={velocityData} barSize={12} barCategoryGap="40%">
                        <XAxis dataKey="month" tick={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 8, fill: 'var(--vt-muted)', letterSpacing: 1 }} axisLine={false} tickLine={false} />
                        <Tooltip content={<Tooltip2 />} cursor={{ fill: 'rgba(0,0,0,0.04)' }} />
                        <Bar
                          dataKey="hours"
                          fill="var(--vt-dim)"
                          radius={0}
                          isAnimationActive
                          animationDuration={dur.crawl}
                          animationEasing="ease-out"
                          animationBegin={200}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                    <div style={{ borderTop: '1px solid var(--vt-border)', paddingTop: '14px', marginTop: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <div>
                        <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: '28px', letterSpacing: '-0.02em', color: 'var(--vt-fg)', lineHeight: 1 }}>56h</div>
                        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', fontWeight: 300, color: 'var(--vt-muted)', marginTop: '2px' }}>This month</div>
                      </div>
                      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: '#6F828A' }}>+60% ↑</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent messages */}
              <div style={{ border: '1px solid var(--vt-border)' }}>
                <div style={{ padding: '20px 28px', borderBottom: '1px solid var(--vt-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.12em', color: 'var(--vt-muted)', textTransform: 'uppercase' }}>
                    Recent Messages
                  </div>
                  <button onClick={() => setSection('messages')} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-muted)', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.15s' }} onMouseEnter={e => (e.currentTarget.style.color = 'var(--vt-fg)')} onMouseLeave={e => (e.currentTarget.style.color = 'var(--vt-muted)')}>
                    View all →
                  </button>
                </div>
                {messages.slice(0, 2).map((m, i) => (
                  <div key={i} style={{ padding: '20px 28px', borderBottom: i < 1 ? '1px solid var(--vt-border)' : 'none', display: 'flex', gap: '16px' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 500, color: 'var(--vt-fg)' }}>{m.from}</span>
                          {m.unread && <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--vt-fg)', display: 'inline-block' }} />}
                        </div>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)', letterSpacing: '0.06em' }}>{m.time}</span>
                      </div>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: 'var(--vt-muted)', lineHeight: 1.65, margin: 0 }}>{m.text}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ── DELIVERABLES ── */}
          {section === 'deliverables' && (
            <div>
              <div style={{ marginBottom: '28px' }}>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-muted)', lineHeight: 1.7 }}>
                  9 deliverables across 4 phases. 4 complete, 1 in review, 4 pending.
                </div>
              </div>

              {/* Progress */}
              <div style={{ padding: '20px 24px', border: '1px solid var(--vt-border)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.08em', color: 'var(--vt-muted)', textTransform: 'uppercase' }}>Completion</span>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-muted)' }}>4 of 9</span>
                  </div>
                  <div style={{ height: '2px', background: 'var(--vt-border)' }}>
                    <div style={{ width: '44%', height: '100%', background: 'var(--vt-success)', transition: 'width 1s ease' }} />
                  </div>
                </div>
              </div>

              {/* Table */}
              <div style={{ border: '1px solid var(--vt-border)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '32px 1fr 120px 100px 90px 80px', padding: '12px 20px', borderBottom: '1px solid var(--vt-border)', background: 'var(--vt-surface)' }}>
                  {['', 'Deliverable', 'Category', 'Due Date', 'Status', 'File'].map(h => (
                    <span key={h} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', textTransform: 'uppercase' }}>{h}</span>
                  ))}
                </div>
                {deliverables.map((d, i) => (
                  <div
                    key={d.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '32px 1fr 120px 100px 90px 80px',
                      padding: '16px 20px',
                      borderBottom: i < deliverables.length - 1 ? '1px solid var(--vt-border)' : 'none',
                      alignItems: 'center',
                      transition: 'background 0.15s',
                      cursor: 'default',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--vt-surface)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    {/* Checkbox */}
                    <div style={{ width: '14px', height: '14px', border: `1px solid ${d.status === 'complete' ? 'var(--vt-success)' : 'var(--vt-dim)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {d.status === 'complete' && <span style={{ fontSize: '8px', color: 'var(--vt-success)' }}>✓</span>}
                      {d.status === 'review' && <span style={{ fontSize: '8px', color: '#D97706' }}>◦</span>}
                    </div>
                    <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: d.status === 'complete' ? 'var(--vt-muted)' : 'var(--vt-fg)', textDecoration: d.status === 'complete' ? 'none' : 'none' }}>
                      {d.title}
                    </span>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)', letterSpacing: '0.06em' }}>{d.category}</span>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-muted)', letterSpacing: '0.06em' }}>{d.date}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: statusColor[d.status], display: 'block', flexShrink: 0 }} />
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: statusColor[d.status], letterSpacing: '0.06em' }}>{statusLabel[d.status]}</span>
                    </div>
                    <span>
                      {d.file ? (
                        <button style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-muted)', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.15s', padding: 0 }} onMouseEnter={e => (e.currentTarget.style.color = 'var(--vt-fg)')} onMouseLeave={e => (e.currentTarget.style.color = 'var(--vt-muted)')}>
                          ↓ File
                        </button>
                      ) : (
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)' }}>—</span>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── APPROVALS ── */}
          {section === 'approvals' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-muted)', margin: '0 0 12px', lineHeight: 1.7 }}>
                Items requiring your review and sign-off before development proceeds.
              </p>
              {approvals.map((a) => {
                const currentStatus = approvalStates[a.id] || a.status
                return (
                  <div
                    key={a.id}
                    style={{ border: '1px solid var(--vt-border)', padding: '28px', transition: 'background 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--vt-surface)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-muted)', textTransform: 'uppercase' }}>{a.type}</span>
                          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)' }}>·</span>
                          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)' }}>{a.date}</span>
                        </div>
                        <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '22px', letterSpacing: '-0.01em', textTransform: 'uppercase', color: 'var(--vt-fg)' }}>
                          {a.title}
                        </div>
                      </div>
                      <div style={{
                        padding: '6px 12px',
                        border: `1px solid ${currentStatus === 'approved' ? 'rgba(from var(--vt-success) r g b / 0.2)' : currentStatus === 'changes' ? 'var(--vt-accent-red)33' : 'var(--vt-dim)'}`,
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '9px',
                        letterSpacing: '0.08em',
                        color: currentStatus === 'approved' ? 'var(--vt-success)' : currentStatus === 'changes' ? 'var(--vt-accent-red)' : 'var(--vt-muted)',
                        textTransform: 'uppercase',
                        background: currentStatus === 'approved' ? 'var(--vt-success)08' : currentStatus === 'changes' ? 'var(--vt-accent-red)08' : 'transparent',
                      }}>
                        {currentStatus === 'approved' ? '✓ Approved' : currentStatus === 'changes' ? '↺ Changes Requested' : '◦ Awaiting Review'}
                      </div>
                    </div>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-muted)', lineHeight: 1.7, margin: '0 0 20px' }}>
                      {a.desc}
                    </p>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      {currentStatus === 'pending' && (
                        <>
                          <button
                            onClick={() => approveItem(a.id, a.title)}
                            style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--vt-surface)', background: 'var(--vt-success)', border: 'none', padding: '10px 20px', cursor: 'pointer', transition: 'background 0.15s, transform 0.15s' }}
                            onMouseEnter={e => (e.currentTarget.style.background = '#256B47')}
                            onMouseLeave={e => { e.currentTarget.style.background = 'var(--vt-success)'; e.currentTarget.style.transform = 'scale(1)' }}
                            onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.96)')}
                            onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
                          >
                            ✓ Approve
                          </button>
                          <button
                            onClick={() => requestChanges(a.id, a.title)}
                            style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--vt-surface)', background: 'var(--vt-accent-red)', border: 'none', padding: '10px 20px', cursor: 'pointer', transition: 'opacity 0.15s, transform 0.15s' }}
                            onMouseEnter={e => { e.currentTarget.style.opacity = '0.85' }}
                            onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'scale(1)' }}
                            onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.96)')}
                            onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
                          >
                            ↺ Request Changes
                          </button>
                        </>
                      )}
                      {a.file && (
                        <button style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.08em', color: 'var(--vt-muted)', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.15s', marginLeft: currentStatus === 'pending' ? '4px' : '0' }} onMouseEnter={e => (e.currentTarget.style.color = 'var(--vt-fg)')} onMouseLeave={e => (e.currentTarget.style.color = 'var(--vt-muted)')}>
                          View Files →
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* ── MESSAGES ── */}
          {section === 'messages' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ border: '1px solid var(--vt-border)' }}>
                {messages.map((m, i) => (
                  <div
                    key={i}
                    style={{ padding: '24px 28px', borderBottom: i < messages.length - 1 ? '1px solid var(--vt-border)' : 'none', background: m.unread ? '#EDF8F5' : 'transparent', cursor: 'pointer', transition: 'background 0.15s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--vt-surface-2)')}
                    onMouseLeave={e => (e.currentTarget.style.background = m.unread ? '#EDF8F5' : 'transparent')}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '24px', height: '24px', border: '1px solid var(--vt-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', color: 'var(--vt-muted)' }}>{m.from === 'Vellum Tech' ? 'VT' : 'CL'}</span>
                        </div>
                        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 500, color: 'var(--vt-fg)' }}>{m.from}</span>
                        {m.unread && <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--vt-fg)', display: 'inline-block' }} />}
                      </div>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)', letterSpacing: '0.06em' }}>{m.time}</span>
                    </div>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-muted)', lineHeight: 1.7, margin: 0 }}>{m.text}</p>
                  </div>
                ))}
              </div>

              {/* Reply box */}
              <div style={{ border: '1px solid var(--vt-border)' }}>
                <textarea
                  value={newMessage}
                  onChange={e => setNewMessage(e.target.value)}
                  placeholder="Write a reply to the team..."
                  rows={4}
                  style={{ width: '100%', background: 'none', border: 'none', padding: '20px 28px', fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-fg)', resize: 'vertical', outline: 'none', lineHeight: 1.7, caretColor: 'var(--vt-fg)' }}
                />
                <div style={{ padding: '16px 28px', borderTop: '1px solid var(--vt-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-dim)', letterSpacing: '0.08em' }}>
                    {newMessage.length > 0 ? `${newMessage.length} characters` : 'Reply goes to your project team'}
                  </span>
                  <button
                    onClick={() => setNewMessage('')}
                    style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--vt-surface)', background: 'var(--vt-fg)', border: 'none', padding: '10px 24px', cursor: 'pointer', transition: 'opacity 0.15s', opacity: newMessage.length === 0 ? 0.4 : 1 }}
                  >
                    Send Reply →
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── SUPPORT ── */}
          {section === 'support' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-muted)', margin: 0, lineHeight: 1.7 }}>
                  4 tickets · 1 open · 1 in progress · 2 resolved
                </p>
                <button
                  style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--vt-fg)', background: 'none', border: '1px solid var(--vt-dim)', padding: '10px 20px', cursor: 'pointer', transition: 'border-color 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--vt-fg)')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--vt-dim)')}
                >
                  New Ticket +
                </button>
              </div>
              <div style={{ border: '1px solid var(--vt-border)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr 80px 100px 80px 60px', padding: '12px 20px', borderBottom: '1px solid var(--vt-border)', background: 'var(--vt-surface)' }}>
                  {['ID', 'Issue', 'Priority', 'Status', 'Date', 'Replies'].map(h => (
                    <span key={h} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', textTransform: 'uppercase' }}>{h}</span>
                  ))}
                </div>
                {tickets.map((t, i) => (
                  <div
                    key={t.id}
                    style={{ display: 'grid', gridTemplateColumns: '80px 1fr 80px 100px 80px 60px', padding: '18px 20px', borderBottom: i < tickets.length - 1 ? '1px solid var(--vt-border)' : 'none', alignItems: 'center', cursor: 'pointer', transition: 'background 0.15s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--vt-surface)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', color: 'var(--vt-muted)', letterSpacing: '0.06em' }}>{t.id}</span>
                    <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: t.status === 'resolved' ? 'var(--vt-muted)' : 'var(--vt-fg)', paddingRight: '16px' }}>{t.title}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: priorityColor[t.priority], display: 'block' }} />
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{t.priority}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: ticketStatusColor[t.status], display: 'block' }} />
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: ticketStatusColor[t.status], letterSpacing: '0.06em', textTransform: 'uppercase' }}>{t.status}</span>
                    </div>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-muted)', letterSpacing: '0.06em' }}>{t.date}</span>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', color: 'var(--vt-muted)' }}>{t.replies}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── BILLING ── */}
          {section === 'billing' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

              {/* Next payment banner */}
              <div style={{ padding: '20px 24px', border: '1px solid #D9760033', background: '#D9760008', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: '#D97706', textTransform: 'uppercase', marginBottom: '6px' }}>
                    Next Payment Due
                  </div>
                  <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '24px', letterSpacing: '-0.01em', color: 'var(--vt-fg)' }}>
                    ₹60,000 — Sep 15, 2026
                  </div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: 'var(--vt-muted)', marginTop: '4px' }}>
                    Sprint 1 — Frontend Development (INV-002)
                  </div>
                </div>
                <button style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--vt-surface)', background: 'var(--vt-fg)', border: 'none', padding: '12px 24px', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'opacity 0.15s' }} onMouseEnter={e => (e.currentTarget.style.opacity = '0.82')} onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
                  Pay Now →
                </button>
              </div>

              {/* Total summary */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'var(--vt-border)', border: '1px solid var(--vt-border)' }}>
                {[
                  { label: 'Total Project Value', value: '₹2,10,000' },
                  { label: 'Amount Paid', value: '₹45,000' },
                  { label: 'Balance Remaining', value: '₹1,65,000' },
                ].map(s => (
                  <div key={s.label} style={{ background: 'var(--vt-surface-2)', padding: '24px' }}>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-muted)', textTransform: 'uppercase', marginBottom: '10px' }}>{s.label}</div>
                    <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: '28px', letterSpacing: '-0.02em', color: 'var(--vt-fg)' }}>{s.value}</div>
                  </div>
                ))}
              </div>

              {/* Payment progress */}
              <div style={{ padding: '20px 24px', border: '1px solid var(--vt-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.08em', color: 'var(--vt-muted)', textTransform: 'uppercase' }}>Payment Progress</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-muted)' }}>21% paid</span>
                </div>
                <div style={{ height: '2px', background: 'var(--vt-border)' }}>
                  <div style={{ width: '21%', height: '100%', background: 'var(--vt-success)', transition: 'width 1s ease' }} />
                </div>
              </div>

              {/* Invoice table */}
              <div style={{ border: '1px solid var(--vt-border)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr 100px 100px 80px 80px', padding: '12px 20px', borderBottom: '1px solid var(--vt-border)', background: 'var(--vt-surface)' }}>
                  {['Invoice', 'Description', 'Amount', 'Due Date', 'Status', ''].map(h => (
                    <span key={h} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', textTransform: 'uppercase' }}>{h}</span>
                  ))}
                </div>
                {invoices.map((inv, i) => (
                  <div
                    key={inv.id}
                    style={{ display: 'grid', gridTemplateColumns: '100px 1fr 100px 100px 80px 80px', padding: '18px 20px', borderBottom: i < invoices.length - 1 ? '1px solid var(--vt-border)' : 'none', alignItems: 'center', transition: 'background 0.15s', cursor: 'pointer' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--vt-surface)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', color: 'var(--vt-muted)', letterSpacing: '0.06em' }}>{inv.id}</span>
                    <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: 'var(--vt-fg)', paddingRight: '12px' }}>{inv.desc}</span>
                    <span style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600, fontSize: '15px', color: 'var(--vt-fg)' }}>{inv.amount}</span>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-muted)', letterSpacing: '0.06em' }}>{inv.due}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: invoiceStatusColor[inv.status], display: 'block' }} />
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: invoiceStatusColor[inv.status], letterSpacing: '0.06em', textTransform: 'uppercase' }}>{inv.status}</span>
                    </div>
                    <button style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-muted)', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.15s', padding: 0, textAlign: 'left' }} onMouseEnter={e => (e.currentTarget.style.color = 'var(--vt-fg)')} onMouseLeave={e => (e.currentTarget.style.color = 'var(--vt-muted)')}>
                      ↓ PDF
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── FILES ── */}
          {section === 'files' && (
            <div>
              <div style={{ border: '1px solid var(--vt-border)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 100px 100px 60px 80px', padding: '12px 20px', borderBottom: '1px solid var(--vt-border)', background: 'var(--vt-surface)' }}>
                  {['Name', 'Category', 'Date', 'Type', 'Size'].map(h => (
                    <span key={h} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', textTransform: 'uppercase' }}>{h}</span>
                  ))}
                </div>
                {files.map((f, i) => (
                  <div
                    key={i}
                    style={{ display: 'grid', gridTemplateColumns: '1fr 100px 100px 60px 80px', padding: '18px 20px', borderBottom: i < files.length - 1 ? '1px solid var(--vt-border)' : 'none', alignItems: 'center', cursor: 'pointer', transition: 'background 0.15s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--vt-surface)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', color: 'var(--vt-dim)', width: '24px', textAlign: 'center' }}>
                        {f.type === 'PDF' ? '⊟' : '⊡'}
                      </span>
                      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: 'var(--vt-fg)' }}>{f.name}</span>
                    </div>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-muted)', letterSpacing: '0.06em' }}>{f.category}</span>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-muted)', letterSpacing: '0.06em' }}>{f.date}</span>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-muted)', letterSpacing: '0.06em' }}>{f.type}</span>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', color: 'var(--vt-muted)', letterSpacing: '0.06em' }}>{f.size}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── SETTINGS ── */}
          {section === 'settings' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {[
                { section: 'Account', fields: [{ label: 'Client Name', value: '[Client Name]' }, { label: 'Email', value: 'client@company.com' }, { label: 'Phone', value: '+91 00000 00000' }] },
                { section: 'Project', fields: [{ label: 'Project Name', value: 'Fintech Dashboard' }, { label: 'Start Date', value: 'August 14, 2026' }, { label: 'Team Contact', value: 'team@vellum.tech' }] },
              ].map(group => (
                <div key={group.section} style={{ border: '1px solid var(--vt-border)' }}>
                  <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--vt-border)', fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-muted)', textTransform: 'uppercase' }}>
                    {group.section}
                  </div>
                  {group.fields.map((f, i) => (
                    <div key={f.label} style={{ display: 'grid', gridTemplateColumns: '180px 1fr', padding: '18px 24px', borderBottom: i < group.fields.length - 1 ? '1px solid var(--vt-border)' : 'none', alignItems: 'center' }}>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.08em', color: 'var(--vt-muted)', textTransform: 'uppercase' }}>{f.label}</span>
                      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-muted)' }}>{f.value}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

        </div>
      </main>
    </div>
  )
}
