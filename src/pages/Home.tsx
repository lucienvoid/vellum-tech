import { useState, useEffect } from 'react'
import type { Page } from '../App'
import SEO from '../components/SEO'
import { MotionReveal, StaggerGroup, StaggerItem, AnimatedCounter } from '../motion/components'
import { useMagnetic, useCountUp } from '../motion/hooks'
import { dur, ease } from '../motion/tokens'

interface HomeProps {
  navigate: (p: Page) => void
}

const heroLines = ['Engineering', 'Digital', 'Products', 'Worth Using.']

const services = [
  { num: '01', title: 'Custom Websites', desc: 'Web applications engineered for performance, security, and real-world scale.', tech: 'React / Next.js / Node.js' },
  { num: '02', title: 'SaaS Development', desc: 'Platform products built from MVP to enterprise — architecture first, always.', tech: 'Full-stack / Cloud / Auth' },
  { num: '03', title: 'Android Apps', desc: 'Native Android development with Jetpack Compose and Material You design language.', tech: 'Kotlin / Jetpack Compose' },
  { num: '04', title: 'iOS Apps', desc: 'Native iOS applications crafted with Swift and SwiftUI for fluid, native-feeling UX.', tech: 'Swift / SwiftUI / UIKit' },
  { num: '05', title: 'WordPress', desc: 'Custom themes, plugins, WooCommerce, and enterprise CMS — built from the ground up.', tech: 'PHP / WooCommerce / ACF' },
]

const principles = [
  { num: '01', label: 'Architecture', text: 'Every system is designed before a single line of code is written.' },
  { num: '02', label: 'Clarity', text: 'Clear thinking produces clear software. We do not over-engineer.' },
  { num: '03', label: 'Craft', text: 'Details are not decorative. They are the difference between good and excellent.' },
  { num: '04', label: 'Ownership', text: 'We treat your product as if it were ours. Because for the duration, it is.' },
]

const marqueeTags = ['Web', 'SaaS', 'Android', 'iOS', 'WordPress']

// ── Live analytics dashboard panel ───────────────────────────────────────────
function HeroDashboard() {
  const [mounted, setMounted] = useState(false)
  const [feedVisible, setFeedVisible] = useState(false)

  useEffect(() => {
    // Dashboard mounts after hero content has settled (1.2s after page load)
    // Feed reveals shortly after dashboard stats have counted up
    const t1 = setTimeout(() => setMounted(true), 1300)
    const t2 = setTimeout(() => setFeedVisible(true), 2000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  const activeProjects = useCountUp(12, 1400, mounted)
  const deploying = useCountUp(3, 1000, mounted)

  const projects = [
    { name: 'Client Portal v2', value: 94, delay: 0 },
    { name: 'Mobile App', value: 78, delay: 100 },
    { name: 'API Gateway', value: 88, delay: 200 },
  ]

  const statusItems = [
    { label: 'API Health', status: 'NOMINAL', color: 'var(--vt-accent)', pulse: '3.6s' },
    { label: 'AI Engine', status: 'ACTIVE', color: 'var(--vt-accent)', pulse: '4.2s' },
    { label: 'Deploy Pipeline', status: 'RUNNING', color: 'var(--vt-accent-amber)', pulse: '2.0s' },
    { label: 'Infrastructure', status: 'HEALTHY', color: 'var(--vt-accent)', pulse: '5.0s' },
  ]

  const feed = [
    { time: '14:22', msg: 'Deploy: client-portal v2.4.1' },
    { time: '14:18', msg: 'PR merged: auth-refresh module' },
    { time: '14:11', msg: 'Sprint 14 review completed' },
    { time: '14:03', msg: 'API latency within threshold' },
  ]

  const mono: React.CSSProperties = { fontFamily: 'JetBrains Mono, monospace' }
  const lbl: React.CSSProperties = { ...mono, fontSize: '9px', letterSpacing: '0.12em', color: 'var(--vt-dim)', textTransform: 'uppercase' }
  const hr: React.CSSProperties = { borderBottom: '1px solid var(--vt-border)' }
  const sec: React.CSSProperties = { padding: '14px 20px' }

  return (
    <div style={{
      background: 'var(--vt-surface)',
      border: '1px solid var(--vt-border)',
      // Dashboard arrives last — after headline and description have settled
      animation: `vt-fade-up ${dur.complex}ms ${ease.out} 1.10s both`,
    }}>
      {/* Header */}
      <div style={{ ...sec, ...hr, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ ...mono, fontSize: '10px', letterSpacing: '0.14em', color: 'var(--vt-fg)', textTransform: 'uppercase' }}>
            System Dashboard
          </div>
          <div style={{ ...mono, fontSize: '9px', color: 'var(--vt-dim)', marginTop: '3px', letterSpacing: '0.06em' }}>
            Vellum Tech — 2026.08.07 · Active Session
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
          <div style={{ position: 'relative', width: '8px', height: '8px', flexShrink: 0 }}>
            <div style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              background: 'var(--vt-accent)', opacity: 0.45,
              animation: 'vt-ping 3.6s ease-out infinite',
            }} />
            <div style={{ position: 'absolute', inset: '1.5px', borderRadius: '50%', background: 'var(--vt-accent)' }} />
          </div>
          <span style={{ ...mono, fontSize: '9px', letterSpacing: '0.12em', color: 'var(--vt-accent)' }}>LIVE</span>
        </div>
      </div>

      {/* Stats */}
      <div style={{ ...sec, ...hr, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
        {[
          { val: activeProjects, suffix: '', label: 'Active Projects' },
          { val: deploying, suffix: '', label: 'Deploying' },
          { val: '99.9', suffix: '%', label: 'Uptime' },
        ].map(({ val, suffix, label }) => (
          <div key={label}>
            <div style={{ ...mono, fontSize: '26px', fontWeight: 700, color: 'var(--vt-fg)', letterSpacing: '-0.03em', lineHeight: 1 }}>
              {val}{suffix}
            </div>
            <div style={{ ...lbl, marginTop: '5px' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Sprint */}
      <div style={{ ...sec, ...hr }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <span style={lbl}>Sprint 14 · Current</span>
          <span style={{ ...mono, fontSize: '9px', color: 'var(--vt-muted)', letterSpacing: '0.06em' }}>2 weeks remaining</span>
        </div>
        <div style={{ height: '3px', background: 'var(--vt-border)', overflow: 'hidden' }}>
          <div style={{
            height: '100%', background: 'var(--vt-accent)',
            width: mounted ? '62%' : '0%',
            transition: 'width 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
          }} />
        </div>
        <div style={{ ...mono, fontSize: '9px', color: 'var(--vt-muted)', textAlign: 'right', marginTop: '5px' }}>62% complete</div>
      </div>

      {/* Project Health */}
      <div style={{ ...sec, ...hr }}>
        <div style={{ ...lbl, marginBottom: '13px' }}>Project Health</div>
        {projects.map(({ name, value, delay }) => (
          <div key={name} style={{ marginBottom: delay === 200 ? 0 : '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
              <span style={{ ...mono, fontSize: '10px', color: 'var(--vt-muted)', letterSpacing: '0.04em' }}>{name}</span>
              <span style={{ ...mono, fontSize: '9px', color: 'var(--vt-dim)', letterSpacing: '0.06em' }}>{value}%</span>
            </div>
            <div style={{ height: '2px', background: 'var(--vt-border)', overflow: 'hidden' }}>
              <div style={{
                height: '100%', background: 'var(--vt-accent)',
                width: mounted ? `${value}%` : '0%',
                transition: `width 1.3s cubic-bezier(0.16, 1, 0.3, 1) ${0.28 + delay / 1000}s`,
              }} />
            </div>
          </div>
        ))}
      </div>

      {/* System Status */}
      <div style={{ ...sec, ...hr }}>
        <div style={{ ...lbl, marginBottom: '13px' }}>System Status</div>
        {statusItems.map(({ label, status, color, pulse }) => (
          <div key={label} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginBottom: label === 'Infrastructure' ? 0 : '9px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
              <div style={{ position: 'relative', width: '6px', height: '6px', flexShrink: 0 }}>
                <div style={{
                  position: 'absolute', inset: 0, borderRadius: '50%', background: color, opacity: 0.35,
                  animation: `vt-ping ${pulse} ease-out infinite`,
                }} />
                <div style={{ position: 'absolute', inset: '1px', borderRadius: '50%', background: color }} />
              </div>
              <span style={{ ...mono, fontSize: '10px', color: 'var(--vt-muted)', letterSpacing: '0.04em' }}>{label}</span>
            </div>
            <span style={{ ...mono, fontSize: '9px', letterSpacing: '0.1em', color }}>{status}</span>
          </div>
        ))}
      </div>

      {/* Deployment Progress */}
      <div style={{ ...sec, ...hr }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <span style={lbl}>Deployment Progress</span>
          <span style={{ ...mono, fontSize: '9px', color: 'var(--vt-accent-amber)', letterSpacing: '0.08em' }}>RUNNING</span>
        </div>
        <div style={{ height: '3px', background: 'var(--vt-border)', overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            background: `linear-gradient(90deg, var(--vt-accent), var(--vt-accent-amber))`,
            width: mounted ? '74%' : '0%',
            transition: 'width 1.6s cubic-bezier(0.16, 1, 0.3, 1) 0.5s',
          }} />
        </div>
        <div style={{ ...mono, fontSize: '9px', color: 'var(--vt-muted)', textAlign: 'right', marginTop: '5px' }}>
          74% · client-portal v2.4.1
        </div>
      </div>

      {/* Live Activity Feed */}
      <div style={sec}>
        <div style={{ ...lbl, marginBottom: '13px' }}>Live Activity</div>
        {feed.map(({ time, msg }, i) => (
          <div
            key={time}
            style={{
              display: 'flex', gap: '12px', alignItems: 'flex-start',
              marginBottom: i < 3 ? '8px' : 0,
              opacity: feedVisible ? 1 : 0,
              transform: feedVisible ? 'none' : 'translateY(5px)',
              transition: `opacity ${dur.enter}ms ${ease.out} ${i * 90}ms, transform ${dur.enter}ms ${ease.out} ${i * 90}ms`,
            }}
          >
            <span style={{ ...mono, fontSize: '9px', color: 'var(--vt-dim)', letterSpacing: '0.04em', flexShrink: 0, paddingTop: '1px' }}>{time}</span>
            <span style={{ ...mono, fontSize: '10px', color: 'var(--vt-muted)', letterSpacing: '0.03em', lineHeight: 1.45 }}>{msg}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Primary CTA with magnetic pull ───────────────────────────────────────────
function HeroCTA({ label, onClick }: { label: string; onClick: () => void }) {
  const { style, handlers } = useMagnetic({ strength: 0.28 })
  return (
    <button
      onClick={onClick}
      {...handlers}
      className="vt-focus"
      style={{
        fontFamily: 'Barlow Condensed, sans-serif',
        fontWeight: 700,
        fontSize: '12px',
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: 'var(--vt-cta-fg)',
        background: 'var(--vt-cta-bg)',
        border: 'none',
        padding: '16px 36px',
        whiteSpace: 'nowrap',
        cursor: 'pointer',
        ...style,
      }}
    >
      {label}
    </button>
  )
}

// ── Service row ───────────────────────────────────────────────────────────────
function ServiceRow({ s, navigate }: { s: typeof services[0]; navigate: (p: Page) => void }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onClick={() => navigate('services')}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'grid',
        gridTemplateColumns: '64px 1fr max-content 40px',
        gap: '0 40px',
        padding: '28px 0',
        borderTop: '1px solid var(--vt-border)',
        alignItems: 'center',
        cursor: 'pointer',
        transition: `background ${dur.base}ms ${ease.inOut}`,
      }}
    >
      <span style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '10px',
        letterSpacing: '0.08em',
        color: hovered ? 'var(--vt-dim)' : 'var(--vt-border)',
        transition: `color ${dur.base}ms ${ease.inOut}`,
      }}>
        {s.num}
      </span>
      <div>
        <div style={{
          fontFamily: 'Barlow Condensed, sans-serif',
          fontWeight: 700,
          fontSize: 'clamp(20px, 2.6vw, 32px)',
          letterSpacing: '-0.01em',
          color: hovered ? 'var(--vt-fg)' : 'var(--vt-muted)',
          textTransform: 'uppercase',
          marginBottom: '4px',
          transition: `color ${dur.base}ms ${ease.inOut}`,
        }}>
          {s.title}
        </div>
        <div style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '13px',
          fontWeight: 300,
          color: hovered ? 'var(--vt-muted)' : 'var(--vt-dim)',
          lineHeight: 1.65,
          transition: `color ${dur.base}ms ${ease.inOut}`,
        }}>
          {s.desc}
        </div>
      </div>
      <span style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '10px',
        letterSpacing: '0.06em',
        color: hovered ? 'var(--vt-dim)' : 'var(--vt-border)',
        textAlign: 'right',
        whiteSpace: 'nowrap',
        transition: `color ${dur.base}ms ${ease.inOut}`,
      }}>
        {s.tech}
      </span>
      <span style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: '16px',
        color: 'var(--vt-fg)',
        transform: hovered ? 'translateX(0)' : 'translateX(-10px)',
        opacity: hovered ? 1 : 0,
        transition: `transform ${dur.fast}ms ${ease.out}, opacity ${dur.fast}ms ${ease.hover}`,
      }}>
        →
      </span>
    </div>
  )
}

// ── Principle cell ────────────────────────────────────────────────────────────
function PrincipleCell({ p, i }: { p: typeof principles[0]; i: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '56px 40px',
        borderRight: i < 3 ? '1px solid var(--vt-border)' : 'none',
        borderBottom: '1px solid var(--vt-border)',
        background: hovered ? 'var(--vt-surface)' : 'transparent',
        transition: `background ${dur.base}ms ${ease.inOut}`,
      }}
    >
      <div style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '10px',
        letterSpacing: '0.12em',
        color: hovered ? 'var(--vt-accent)' : 'var(--vt-dim)',
        textTransform: 'uppercase',
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        transition: `color ${dur.base}ms ${ease.inOut}`,
      }}>
        <span>{p.num}</span>
        <span style={{
          width: '16px', height: '1px',
          background: hovered ? 'var(--vt-accent)' : 'var(--vt-dim)',
          transition: `background ${dur.base}ms ${ease.inOut}`,
        }} />
        <span>{p.label}</span>
      </div>
      <p style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: '14px',
        fontWeight: 300,
        color: hovered ? 'var(--vt-muted)' : 'var(--vt-dim)',
        lineHeight: 1.78,
        margin: 0,
        transition: `color ${dur.fast}ms ${ease.hover}`,
      }}>
        {p.text}
      </p>
    </div>
  )
}

// ── Stat tile ─────────────────────────────────────────────────────────────────
function StatTile({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <div style={{
        fontFamily: 'Barlow Condensed, sans-serif',
        fontWeight: 800,
        fontSize: 'clamp(32px, 4vw, 52px)',
        letterSpacing: '-0.02em',
        color: 'var(--vt-fg)',
        lineHeight: 1,
      }}>
        <AnimatedCounter value={value} suffix={suffix} duration={1000} />
      </div>
      <div style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '9px',
        letterSpacing: '0.12em',
        color: 'var(--vt-muted)',
        textTransform: 'uppercase',
      }}>
        {label}
      </div>
    </div>
  )
}

// ── Arrow text link ───────────────────────────────────────────────────────────
function ArrowLink({ label, onClick }: { label: string; onClick: () => void }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: 'Barlow Condensed, sans-serif',
        fontWeight: 700,
        fontSize: '11px',
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: hovered ? 'var(--vt-fg)' : 'var(--vt-dim)',
        background: 'none',
        border: 'none',
        padding: 0,
        display: 'flex',
        alignItems: 'center',
        gap: hovered ? '14px' : '8px',
        cursor: 'pointer',
        transition: `color ${dur.fast}ms ${ease.hover}, gap ${dur.fast}ms ${ease.hover}`,
      }}
    >
      {label} <span>→</span>
    </button>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Home({ navigate }: HomeProps) {
  return (
    <SEO
      title="Vellum Tech | Engineering Digital Products Worth Using"
      description="Independent digital development studio specializing in Custom Websites, SaaS Development, Android and iOS Apps, and Enterprise WordPress solutions."
      type="organization"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Vellum Tech",
        "description": "Engineering Digital Products Worth Using.",
        "url": "https://vellum.tech",
        "sameAs": [],
      }}
    >
      {/* ── Hero ── */}
      <section
        style={{
          minHeight: '100vh',
          display: 'grid',
          gridTemplateColumns: '1fr 440px',
          gap: '72px',
          padding: '0 40px 64px',
          paddingTop: '108px',
          maxWidth: '1440px',
          margin: '0 auto',
          alignItems: 'center',
          position: 'relative',
        }}
      >
        {/* ── Left column ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {/* Studio meta — eyebrow label, first element to arrive */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '20px',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '9px',
              letterSpacing: '0.12em',
              color: 'var(--vt-dim)',
              textTransform: 'uppercase',
              marginBottom: '40px',
              animation: `vt-fade-blur ${dur.enter}ms ${ease.out} 0.08s both`,
            }}
          >
            <span>Est. 2024</span>
            <span style={{ width: '1px', height: '10px', background: 'var(--vt-border)' }} />
            <span>India &amp; Remote</span>
            <span style={{ width: '1px', height: '10px', background: 'var(--vt-border)' }} />
            <span>Independent Studio</span>
          </div>

          {/* Hero headline */}
          <h1 style={{
            fontFamily: 'Barlow Condensed, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(48px, 6.5vw, 80px)',
            lineHeight: 0.88,
            letterSpacing: '-0.025em',
            textTransform: 'uppercase',
            margin: '0 0 44px',
          }}>
            {heroLines.map((line, i) => (
              <div key={i} style={{ overflow: 'hidden', display: 'block' }}>
                <span style={{
                  display: 'block',
                  color: 'var(--vt-fg)',
                  // Headlines begin after eyebrow settles; each line staggers 140ms
                  animation: `vt-line-rise ${dur.hero}ms ${ease.out} ${0.28 + i * 0.14}s both`,
                }}>
                  {line}
                </span>
              </div>
            ))}
          </h1>

          {/* Bottom strip — descriptor + CTAs */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              gap: '40px',
              paddingTop: '32px',
              borderTop: '1px solid var(--vt-border)',
              alignItems: 'end',
              animation: `vt-fade-up ${dur.enter}ms ${ease.out} 0.94s both`,
            }}
          >
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
              fontWeight: 300,
              color: 'var(--vt-muted)',
              lineHeight: 1.8,
              margin: 0,
              maxWidth: '340px',
            }}>
              Custom web, SaaS, and mobile products engineered for
              performance, security, and real-world use.
            </p>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <HeroCTA label="Start a Project ↗" onClick={() => navigate('contact')} />
              <button
                onClick={() => navigate('work')}
                style={{
                  fontFamily: 'Barlow Condensed, sans-serif',
                  fontWeight: 700,
                  fontSize: '12px',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--vt-muted)',
                  background: 'none',
                  border: '1px solid var(--vt-dim)',
                  padding: '16px 28px',
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                  transition: `border-color ${dur.base}ms ${ease.inOut}, color ${dur.fast}ms ${ease.hover}, transform ${dur.fast}ms ${ease.hover}`,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--vt-muted)'
                  e.currentTarget.style.color = 'var(--vt-fg)'
                  e.currentTarget.style.transform = 'translateY(-1px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--vt-dim)'
                  e.currentTarget.style.color = 'var(--vt-muted)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                View Our Work →
              </button>
            </div>
          </div>
        </div>

        {/* ── Right column — live dashboard ── */}
        <div style={{ animation: `vt-fade-blur ${dur.complex}ms ${ease.out} 0.3s both` }}>
          <HeroDashboard />
        </div>

        {/* Scroll hint */}
        <div
          className="vt-scroll-hint"
          style={{
            position: 'absolute',
            bottom: '64px',
            left: '40px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            animation: `vt-fade-blur ${dur.enter}ms ${ease.out} 1.4s both`,
          }}
        >
          <div style={{ color: 'var(--vt-dim)', fontSize: '11px', lineHeight: 1 }}>↓</div>
          <div style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '8px',
            letterSpacing: '0.14em',
            color: 'var(--vt-dim)',
            textTransform: 'uppercase',
          }}>
            Scroll
          </div>
        </div>
      </section>

      {/* ── Services ticker ── */}
      <div
        className="marquee-track"
        style={{ background: 'var(--vt-surface)', borderTop: '1px solid var(--vt-border)', borderBottom: '1px solid var(--vt-border)' }}
      >
        <div className="marquee-inner" style={{ padding: '14px 0', animation: `vt-marquee 34s linear infinite` }}>
          {[...marqueeTags, ...marqueeTags, ...marqueeTags, ...marqueeTags].map((s, i) => (
            <span key={i} style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 600,
              fontSize: '11px',
              letterSpacing: '0.2em',
              color: i % 2 === 0 ? 'var(--vt-fg)' : 'var(--vt-muted)',
              padding: '0 32px',
              textTransform: 'uppercase',
            }}>
              {s}
              <span style={{ marginLeft: '32px', color: 'var(--vt-dim)' }}>/</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Studio statement ── */}
      <MotionReveal variant="up" threshold={0.08} as="section">
        <div
          style={{
            padding: '120px 40px',
            maxWidth: '1440px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '220px 1fr',
            gap: '80px',
            alignItems: 'start',
          }}
        >
          <div style={{ paddingTop: '8px' }}>
            <span style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              letterSpacing: '0.12em',
              color: 'var(--vt-dim)',
              textTransform: 'uppercase',
            }}>
              About the Studio
            </span>
          </div>
          <div>
            <p style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 600,
              fontStyle: 'italic',
              fontSize: 'clamp(26px, 3.5vw, 48px)',
              lineHeight: 1.08,
              color: 'var(--vt-fg)',
              margin: '0 0 32px',
              letterSpacing: '-0.01em',
            }}>
              We are a small, independent studio that takes software seriously.
            </p>
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '15px',
              fontWeight: 300,
              color: 'var(--vt-muted)',
              lineHeight: 1.85,
              margin: '0 0 40px',
              maxWidth: '520px',
            }}>
              Not a body shop. Not a factory. Every project is considered, crafted,
              and owned from brief to deployment. We work with founders and companies
              who believe that the quality of software reflects the quality of their thinking.
            </p>
            <ArrowLink label="Read more about us" onClick={() => navigate('about')} />
          </div>
        </div>
      </MotionReveal>

      {/* ── Stats bar ── */}
      <MotionReveal variant="up" as="section">
        <div style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '0 40px 100px',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '40px',
          borderTop: '1px solid var(--vt-border)',
          paddingTop: '64px',
        }}>
          <StatTile value={5} suffix="+" label="Services offered" />
          <StatTile value={3} suffix="+" label="Years building" />
          <StatTile value={100} suffix="%" label="Ownership on every project" />
          <StatTile value={0} suffix="" label="Cookie-cutter templates" />
        </div>
      </MotionReveal>

      {/* ── Principles ── */}
      <section style={{ borderTop: '1px solid var(--vt-border)' }}>
        <StaggerGroup
          staggerMs={80}
          delayFirst={0}
          threshold={0.08}
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            padding: '0 40px',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
          }}
          as="div"
        >
          {principles.map((p, i) => (
            <StaggerItem key={p.num} variant="up">
              <PrincipleCell p={p} i={i} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* ── Services list ── */}
      <MotionReveal variant="up" as="section">
        <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 40px' }}>
          <div style={{
            padding: '80px 0 32px',
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
          }}>
            <span style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              letterSpacing: '0.12em',
              color: 'var(--vt-dim)',
            }}>
              SERVICES / 05
            </span>
            <ArrowLink label="All Services" onClick={() => navigate('services')} />
          </div>

          <StaggerGroup staggerMs={55} threshold={0.04} as="div">
            {services.map((s) => (
              <StaggerItem key={s.num} variant="up">
                <ServiceRow s={s} navigate={navigate} />
              </StaggerItem>
            ))}
          </StaggerGroup>
          <div style={{ height: '1px', background: 'var(--vt-border)' }} />
        </div>
      </MotionReveal>

      {/* ── CTA strip ── */}
      <MotionReveal variant="up" as="section">
        <div style={{ borderTop: '1px solid var(--vt-border)', marginTop: '80px' }}>
          <div style={{
            maxWidth: '1440px',
            margin: '0 auto',
            padding: '120px 40px',
            display: 'grid',
            gridTemplateColumns: '3fr 2fr',
            gap: '80px',
            alignItems: 'center',
          }}>
            <h2 style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(44px, 7vw, 96px)',
              lineHeight: 0.9,
              letterSpacing: '-0.025em',
              color: 'var(--vt-fg)',
              margin: 0,
              textTransform: 'uppercase',
            }}>
              Have something<br />worth building?
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              <p style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                fontWeight: 300,
                color: 'var(--vt-muted)',
                lineHeight: 1.8,
                margin: 0,
              }}>
                Tell us what you are trying to make.
                We will figure out the engineering.
                No long intake forms. Just a conversation.
              </p>
              <HeroCTA label="Start a Project ↗" onClick={() => navigate('contact')} />
            </div>
          </div>
        </div>
      </MotionReveal>
    </SEO>
  )
}
