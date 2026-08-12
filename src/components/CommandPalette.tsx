import { useEffect, useRef, useState } from 'react'
import type { Page } from '../App'
import { dur, ease } from '../motion/tokens'

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  navigate: (p: Page) => void
}

interface Cmd {
  id: string
  label: string
  sub: string
  page?: Page
  action?: () => void
  icon: string
}

function buildCommands(navigate: (p: Page) => void, onClose: () => void): Cmd[] {
  const go = (p: Page) => { onClose(); setTimeout(() => navigate(p), 60) }
  return [
    { id: 'home',       label: 'Home',                sub: 'Main landing page',            page: 'home',       icon: '⌂',  action: () => go('home') },
    { id: 'services',   label: 'Services',            sub: 'What we build',                page: 'services',   icon: '◈',  action: () => go('services') },
    { id: 'work',       label: 'Work',                sub: 'Case studies and projects',    page: 'work',       icon: '◻',  action: () => go('work') },
    { id: 'process',    label: 'Process',             sub: 'How we work',                  page: 'process',    icon: '◇',  action: () => go('process') },
    { id: 'about',      label: 'About',               sub: 'Our story and team',           page: 'about',      icon: '○',  action: () => go('about') },
    { id: 'technology', label: 'Technology Explorer', sub: 'Understand our tech stack',    page: 'technology', icon: '◉',  action: () => go('technology') },
    { id: 'contact',    label: 'Start a Project',     sub: 'Get in touch',                 page: 'contact',    icon: '→',  action: () => go('contact') },
    { id: 'dashboard',  label: 'Client Dashboard',    sub: 'Log in to your portal',        page: 'dashboard',  icon: '⊡',  action: () => go('dashboard') },
    { id: 'sitemap',    label: 'Site Architecture',   sub: 'Visual site map',              page: 'sitemap',    icon: '⊞',  action: () => go('sitemap') },
  ]
}

export default function CommandPalette({ open, onClose, navigate }: CommandPaletteProps) {
  const [query, setQuery]       = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef                = useRef<HTMLInputElement>(null)
  const listRef                 = useRef<HTMLDivElement>(null)

  const commands = buildCommands(navigate, onClose)

  const filtered = query.trim() === ''
    ? commands
    : commands.filter((c) =>
        c.label.toLowerCase().includes(query.toLowerCase()) ||
        c.sub.toLowerCase().includes(query.toLowerCase())
      )

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelected(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setSelected((s) => Math.min(s + 1, filtered.length - 1)) }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setSelected((s) => Math.max(s - 1, 0)) }
      else if (e.key === 'Enter') { filtered[selected]?.action?.() }
      else if (e.key === 'Escape') { onClose() }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, filtered, selected, onClose])

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const item = list.children[selected] as HTMLElement | undefined
    item?.scrollIntoView({ block: 'nearest' })
  }, [selected])

  useEffect(() => { setSelected(0) }, [query])

  if (!open) return null

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100000,
        background: 'rgba(0,0,0,0.72)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: 'clamp(80px, 14vh, 160px)',
        backdropFilter: 'blur(8px)',
        animation: 'fadeBlur 0.15s ease both',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '580px',
          margin: '0 20px',
          border: '1px solid var(--vt-dim)',
          background: '#101010',
          overflow: 'hidden',
          animation: `vt-scale-in ${dur.base}ms ${ease.out} both`,
          boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
        }}
      >
        {/* Search input */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '18px 20px', borderBottom: '1px solid var(--vt-border)' }}>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '14px', color: 'var(--vt-dim)', flexShrink: 0 }}>⌕</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, services, actions…"
            style={{ flex: 1, background: 'none', border: 'none', outline: 'none', fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 300, color: 'var(--vt-fg)', letterSpacing: '0.01em' }}
          />
          <kbd style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.06em', color: 'var(--vt-dim)', border: '1px solid var(--vt-dim)', padding: '3px 6px', flexShrink: 0, background: 'transparent' }}>ESC</kbd>
        </div>

        {/* Results */}
        <div ref={listRef} style={{ maxHeight: '380px', overflowY: 'auto', padding: '8px 0' }}>
          {filtered.length === 0 ? (
            <div style={{ padding: '28px 20px', fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.1em', color: 'var(--vt-dim)', textAlign: 'center' }}>
              No results for "{query}"
            </div>
          ) : (
            filtered.map((cmd, i) => (
              <button
                key={cmd.id}
                onClick={cmd.action}
                onMouseEnter={() => setSelected(i)}
                style={{ width: '100%', background: i === selected ? '#1A1A1A' : 'none', border: 'none', padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '16px', textAlign: 'left', transition: 'background 0.12s ease' }}
              >
                <div style={{ width: '32px', height: '32px', border: `1px solid ${i === selected ? 'var(--vt-dim)' : 'var(--vt-border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'JetBrains Mono, monospace', fontSize: '13px', color: i === selected ? 'var(--vt-accent)' : 'var(--vt-dim)', flexShrink: 0, transition: 'border-color 0.12s, color 0.12s' }}>
                  {cmd.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '15px', letterSpacing: '0.04em', textTransform: 'uppercase', color: i === selected ? 'var(--vt-fg)' : 'var(--vt-dim)', transition: 'color 0.12s' }}>
                    {cmd.label}
                  </div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 300, color: 'var(--vt-dim)', marginTop: '2px' }}>
                    {cmd.sub}
                  </div>
                </div>
                {i === selected && (
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.06em', color: 'var(--vt-dim)', border: '1px solid var(--vt-dim)', padding: '3px 6px', flexShrink: 0, background: 'transparent' }}>
                    ↵
                  </div>
                )}
              </button>
            ))
          )}
        </div>

        {/* Footer */}
        <div style={{ borderTop: '1px solid var(--vt-border)', padding: '10px 20px', display: 'flex', gap: '20px', alignItems: 'center' }}>
          {[['↑↓', 'Navigate'], ['↵', 'Select'], ['Esc', 'Close']].map(([key, action]) => (
            <div key={key} style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <kbd style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.06em', color: 'var(--vt-dim)', border: '1px solid var(--vt-border)', padding: '2px 5px', background: '#0A0A0A' }}>
                {key}
              </kbd>
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', fontWeight: 300, color: 'var(--vt-dim)', letterSpacing: '0.04em' }}>{action}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
