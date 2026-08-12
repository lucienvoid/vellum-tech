import { useState } from 'react'
import type { Page } from '../App'

interface FlowMapProps {
  navigate: (p: Page) => void
}

type NodeGroup = 'public' | 'client' | 'admin' | 'util'

interface FlowNode {
  id: string
  label: string
  sub?: string
  page?: Page
  group: NodeGroup
  dashed?: boolean
}

const GROUP_COLORS: Record<NodeGroup, { border: string; accent: string; bg: string }> = {
  public: { border: 'var(--vt-dim)', accent: '#94A3B0', bg: 'var(--vt-surface)' },
  client: { border: '#C5DCE0', accent: 'var(--vt-accent)', bg: '#0D1A14' },
  admin: { border: '#D9CDB8', accent: '#8C7A3A', bg: '#FDF8F0' },
  util: { border: 'var(--vt-border)', accent: 'var(--vt-dim)', bg: 'var(--vt-bg)' },
}

function FlowNode({
  node,
  navigate,
}: {
  node: FlowNode
  navigate?: (p: Page) => void
}) {
  const [hovered, setHovered] = useState(false)
  const c = GROUP_COLORS[node.group]
  const clickable = !!node.page && !!navigate

  return (
    <div
      onClick={clickable ? () => navigate!(node.page!) : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `1px ${node.dashed ? 'dashed' : 'solid'} ${hovered && clickable ? c.accent : c.border}`,
        background: hovered && clickable ? c.bg : 'transparent',
        padding: '10px 14px',
        cursor: clickable ? 'pointer' : 'default',
        minWidth: '138px',
        transition: 'border-color 0.2s ease, background 0.2s ease',
      }}
    >
      <div
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '8px',
          color: c.accent,
          letterSpacing: '0.1em',
          marginBottom: '5px',
          opacity: 0.8,
        }}
      >
        {node.id}
      </div>
      <div
        style={{
          fontFamily: 'Barlow Condensed, sans-serif',
          fontWeight: 700,
          fontSize: '13px',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: hovered && clickable ? 'var(--vt-fg)' : '#AEADA8',
          transition: 'color 0.2s ease',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        {node.label}
        {clickable && (
          <span
            style={{
              opacity: hovered ? 1 : 0,
              transition: 'opacity 0.18s ease',
              fontSize: '11px',
              color: c.accent,
            }}
          >
            ↗
          </span>
        )}
      </div>
      {node.sub && (
        <div
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '10px',
            color: 'var(--vt-dim)',
            marginTop: '3px',
            fontWeight: 300,
          }}
        >
          {node.sub}
        </div>
      )}
    </div>
  )
}

function Connector({ dir = 'h' }: { dir?: 'h' | 'v' }) {
  if (dir === 'v') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2px 0' }}>
        <div style={{ width: '1px', height: '14px', background: 'var(--vt-border)' }} />
        <span style={{ color: 'var(--vt-dim)', fontSize: '10px', lineHeight: 1 }}>↓</span>
      </div>
    )
  }
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        flexShrink: 0,
        color: 'var(--vt-dim)',
        fontSize: '12px',
        padding: '0 4px',
      }}
    >
      →
    </div>
  )
}

function SectionLabel({ index, label, group }: { index: string; label: string; group: NodeGroup }) {
  const c = GROUP_COLORS[group]
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        marginBottom: '32px',
      }}
    >
      <div
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '9px',
          letterSpacing: '0.18em',
          color: c.accent,
          textTransform: 'uppercase',
        }}
      >
        {index}
      </div>
      <div style={{ height: '1px', width: '24px', background: c.border }} />
      <div
        style={{
          fontFamily: 'Barlow Condensed, sans-serif',
          fontWeight: 700,
          fontSize: '15px',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'var(--vt-dim)',
        }}
      >
        {label}
      </div>
    </div>
  )
}

export default function FlowMap({ navigate }: FlowMapProps) {
  return (
    <div style={{ paddingTop: '62px', minHeight: '100vh' }}>
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '80px 40px 120px',
        }}
      >
        {/* ── Header ── */}
        <div
          style={{
            borderBottom: '1px solid var(--vt-border)',
            paddingBottom: '56px',
            marginBottom: '80px',
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: '40px',
            alignItems: 'flex-end',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '10px',
                letterSpacing: '0.14em',
                color: 'var(--vt-dim)',
                marginBottom: '20px',
              }}
            >
              VELLUM TECH — SITE ARCHITECTURE — AUG 2026
            </div>
            <h1
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(56px, 9vw, 120px)',
                lineHeight: 0.88,
                letterSpacing: '-0.025em',
                textTransform: 'uppercase',
                color: 'var(--vt-fg)',
                margin: 0,
              }}
            >
              Flow Map
            </h1>
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              alignSelf: 'flex-end',
            }}
          >
            {(
              [
                { label: 'Public Site', group: 'public' },
                { label: 'Client Portal', group: 'client' },
                { label: 'Admin Portal', group: 'admin' },
              ] as const
            ).map(({ label, group }) => (
              <div
                key={group}
                style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
              >
                <div
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: GROUP_COLORS[group].accent,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '9px',
                    letterSpacing: '0.1em',
                    color: 'var(--vt-dim)',
                    textTransform: 'uppercase',
                  }}
                >
                  {label}
                </span>
              </div>
            ))}
            <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '16px',
                  height: '1px',
                  borderTop: '1px dashed #9CA3AF',
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '9px',
                  letterSpacing: '0.1em',
                  color: 'var(--vt-dim)',
                }}
              >
                Planned / unbuilt
              </span>
            </div>
          </div>
        </div>

        {/* ── Public Site ── */}
        <div style={{ marginBottom: '80px' }}>
          <SectionLabel index="01" label="Public Site" group="public" />

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', flexWrap: 'wrap' }}>
            <FlowNode
              node={{ id: 'P-01', label: 'Home', sub: 'Entry point', page: 'home', group: 'public' }}
              navigate={navigate}
            />
            <Connector />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {/* Services branch */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <FlowNode
                  node={{ id: 'P-02', label: 'Services', sub: 'All disciplines', page: 'services', group: 'public' }}
                  navigate={navigate}
                />
                <Connector />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {[
                    { id: 'P-02a', label: 'Web Dev', sub: 'Custom Websites' },
                    { id: 'P-02b', label: 'SaaS', sub: 'Platform Engineering' },
                    { id: 'P-02c', label: 'Android', sub: 'Native Apps' },
                    { id: 'P-02d', label: 'iOS', sub: 'Apple UX' },
                    { id: 'P-02e', label: 'WordPress', sub: 'CMS Solutions' },
                  ].map((n) => (
                    <FlowNode key={n.id} node={{ ...n, group: 'public' }} />
                  ))}
                </div>
              </div>

              {/* Work branch */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FlowNode
                  node={{ id: 'P-03', label: 'Work', sub: 'Case Studies', page: 'work', group: 'public' }}
                  navigate={navigate}
                />
                <Connector />
                <FlowNode
                  node={{ id: 'P-03a', label: 'Case Study', sub: 'Project detail', group: 'public', dashed: true }}
                />
              </div>

              {/* Process */}
              <FlowNode
                node={{ id: 'P-04', label: 'Process', sub: '6-phase method', page: 'process', group: 'public' }}
                navigate={navigate}
              />

              {/* About branch */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FlowNode
                  node={{ id: 'P-05', label: 'About', sub: 'Studio + Founders', page: 'about', group: 'public' }}
                  navigate={navigate}
                />
                <Connector />
                <FlowNode
                  node={{ id: 'P-05a', label: 'Team', sub: 'Founders section', page: 'team', group: 'public' }}
                  navigate={navigate}
                />
              </div>

              {/* Contact — destination from all pages */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <FlowNode
                  node={{ id: 'P-06', label: 'Start Project', sub: 'Inquiry + Budget', page: 'contact', group: 'public' }}
                  navigate={navigate}
                />
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '8px',
                    color: 'var(--vt-dim)',
                    letterSpacing: '0.08em',
                    padding: '4px 10px',
                    border: '1px dashed var(--vt-border)',
                  }}
                >
                  CTA from all pages
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ height: '1px', background: 'var(--vt-border)', marginBottom: '80px' }} />

        {/* ── Client Portal ── */}
        <div style={{ marginBottom: '80px' }}>
          <SectionLabel index="02" label="Client Portal" group="client" />

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', flexWrap: 'wrap' }}>
            <FlowNode
              node={{ id: 'C-01', label: 'Login', sub: 'Email + password', group: 'client', dashed: true }}
            />
            <Connector />
            <FlowNode
              node={{ id: 'C-02', label: 'Dashboard', sub: 'Project hub', page: 'dashboard', group: 'client' }}
              navigate={navigate}
            />
            <Connector />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {[
                { id: 'C-03', label: 'Overview', sub: 'Milestones + Activity' },
                { id: 'C-04', label: 'Deliverables', sub: 'Checklist' },
                { id: 'C-05', label: 'Approvals', sub: 'Review + Feedback' },
                { id: 'C-06', label: 'Messages', sub: 'Project thread' },
                { id: 'C-07', label: 'Support', sub: 'Tickets' },
                { id: 'C-08', label: 'Billing', sub: 'INR Invoices' },
                { id: 'C-09', label: 'Files', sub: 'Uploads + Assets' },
                { id: 'C-10', label: 'Settings', sub: 'Account preferences' },
              ].map((n) => (
                <FlowNode key={n.id} node={{ ...n, group: 'client' }} />
              ))}
            </div>
          </div>
        </div>

        <div style={{ height: '1px', background: 'var(--vt-border)', marginBottom: '80px' }} />

        {/* ── Admin Portal ── */}
        <div style={{ marginBottom: '80px' }}>
          <SectionLabel index="03" label="Admin Portal" group="admin" />

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', flexWrap: 'wrap' }}>
            <FlowNode
              node={{ id: 'A-01', label: 'Admin Login', sub: 'Owner credentials', group: 'admin', dashed: true }}
            />
            <Connector />
            <FlowNode
              node={{ id: 'A-02', label: 'Owner Dashboard', sub: 'Studio command', group: 'admin', dashed: true }}
            />
            <Connector />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {[
                { id: 'A-03', label: 'All Projects', sub: 'Status grid' },
                { id: 'A-04', label: 'Analytics', sub: 'Revenue + Hours' },
                { id: 'A-05', label: 'Payments', sub: 'INR billing tracker' },
                { id: 'A-06', label: 'Team Mgmt', sub: 'Roles + Access' },
                { id: 'A-07', label: 'Client CRM', sub: 'All contacts' },
                { id: 'A-08', label: 'Settings', sub: 'Studio config' },
              ].map((n) => (
                <FlowNode key={n.id} node={{ ...n, group: 'admin', dashed: true }} />
              ))}
            </div>
          </div>
        </div>

        <div style={{ height: '1px', background: 'var(--vt-border)', marginBottom: '48px' }} />

        {/* ── Utility ── */}
        <div>
          <SectionLabel index="—" label="Utility Pages" group="util" />
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <FlowNode
              node={{ id: 'U-01', label: '404', sub: 'Not found', page: '404', group: 'util' }}
              navigate={navigate}
            />
            <FlowNode
              node={{ id: 'U-02', label: 'Flow Map', sub: 'This page', page: 'sitemap', group: 'util' }}
              navigate={navigate}
            />
          </div>
        </div>

        {/* Footer note */}
        <div
          style={{
            marginTop: '80px',
            paddingTop: '28px',
            borderTop: '1px solid var(--vt-border)',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '9px',
            letterSpacing: '0.09em',
            color: 'var(--vt-dim)',
            lineHeight: 1.8,
          }}
        >
          Nodes with solid borders are live and navigable — click to visit.
          Dashed borders indicate planned or unlaunched sections.
          Architecture reflects Vellum Tech V2, August 2026.
        </div>
      </div>
    </div>
  )
}
