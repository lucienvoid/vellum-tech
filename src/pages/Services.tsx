import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import type { Page } from '../App'
import SEO from '../components/SEO'

interface ServicesProps {
  navigate: (p: Page) => void
}

const services = [
  {
    num: '01',
    title: 'Custom Websites',
    subtitle: 'Web Development',
    desc: 'We build web applications that prioritize performance, security, and longevity. Not themes. Not page builders. Real software, written by engineers who care about what runs under the hood.',
    capabilities: [
      'Marketing sites and landing pages',
      'Web applications and portals',
      'E-commerce and payment integration',
      'API design and integration',
      'Performance optimization',
      'Accessibility engineering',
    ],
    tech: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Vercel / AWS'],
  },
  {
    num: '02',
    title: 'SaaS Development',
    subtitle: 'Platform Engineering',
    desc: 'Platform products demand different thinking. We design for multi-tenancy, auth, billing, and scale from day one — so your architecture never becomes a liability.',
    capabilities: [
      'SaaS product architecture',
      'Authentication and multi-tenancy',
      'Subscription billing (Stripe)',
      'Admin and analytics dashboards',
      'API design and documentation',
      'Cloud infrastructure setup',
    ],
    tech: ['Next.js', 'Supabase', 'Prisma', 'Stripe', 'Redis', 'Docker'],
  },
  {
    num: '03',
    title: 'Android Apps',
    subtitle: 'Android Development',
    desc: 'Native Android applications built with Kotlin and Jetpack Compose. We follow Material You design language and write code that performs on every device your users actually own.',
    capabilities: [
      'Native Android applications',
      'Material You design implementation',
      'Offline-first architecture',
      'Push notifications',
      'Google Play deployment',
      'Performance profiling',
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'Room', 'Retrofit', 'Coroutines', 'Firebase'],
  },
  {
    num: '04',
    title: 'iOS Apps',
    subtitle: 'iOS Development',
    desc: 'Native iOS applications written in Swift with SwiftUI. Platform-native means fast, fluid, and reviewed. We build for App Store success, not just technical function.',
    capabilities: [
      'Native iOS applications',
      'SwiftUI and UIKit',
      'App Store submission',
      'In-app purchases',
      'Push notifications',
      'iCloud and HealthKit integration',
    ],
    tech: ['Swift', 'SwiftUI', 'UIKit', 'CoreData', 'CloudKit', 'Xcode'],
  },
  {
    num: '05',
    title: 'WordPress',
    subtitle: 'CMS Development',
    desc: 'WordPress done properly. Custom themes built from scratch, advanced custom field architectures, WooCommerce integration, and plugin development. Never a drag-and-drop template.',
    capabilities: [
      'Custom WordPress themes',
      'Plugin development',
      'WooCommerce storefronts',
      'ACF Pro field architectures',
      'Headless WordPress / REST API',
      'Performance and security hardening',
    ],
    tech: ['PHP', 'WordPress', 'WooCommerce', 'ACF Pro', 'Gutenberg', 'REST API'],
  },
]

function RevealSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useReveal()
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`reveal-ready${visible ? ' reveal-visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default function Services({ navigate }: ServicesProps) {
  return (
    <SEO 
      title="Services | Vellum Tech"
      description="We engineer web applications, SaaS platforms, native Android & iOS apps, and custom WordPress solutions."
      type="website"
    >
      <div style={{ paddingTop: '62px' }}>
      {/* Header */}
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '80px 40px 60px',
          borderBottom: '1px solid var(--vt-border)',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          alignItems: 'end',
        }}
      >
        <h1
          style={{
            fontFamily: 'Barlow Condensed, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(64px, 11vw, 152px)',
            lineHeight: 0.88,
            letterSpacing: '-0.025em',
            textTransform: 'uppercase',
            color: 'var(--vt-fg)',
            margin: 0,
          }}
        >
          Services
        </h1>
        <div>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '15px',
              fontWeight: 300,
              color: 'var(--vt-muted)',
              lineHeight: 1.8,
              margin: '0 0 32px',
              maxWidth: '420px',
            }}
          >
            Five disciplines. One engineering standard.
            Whatever platform your product lives on, we bring the same
            precision to its construction.
          </p>
          <button
            onClick={() => navigate('contact')}
            style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 700,
              fontSize: '12px',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--vt-surface)',
              background: 'var(--vt-fg)',
              border: 'none',
              padding: '14px 32px',
              transition: 'opacity 0.18s',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.82')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            Start a Project ↗
          </button>
        </div>
      </div>

      {/* Services — alternating layout */}
      {services.map((s, i) => (
        <div
          key={s.num}
          style={{ borderBottom: '1px solid var(--vt-border)' }}
        >
          <div
            style={{
              maxWidth: '1440px',
              margin: '0 auto',
              padding: '80px 40px',
              display: 'grid',
              gridTemplateColumns: i % 2 === 0 ? '280px 1fr 1fr' : '1fr 1fr 280px',
              gap: '64px',
              alignItems: 'start',
            }}
          >
            {/* Number + title block — first on even, last on odd */}
            {i % 2 === 0 ? (
              <>
                <div>
                  <div
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '10px',
                      letterSpacing: '0.12em',
                      color: 'var(--vt-dim)',
                      marginBottom: '24px',
                    }}
                  >
                    {s.num} / 05
                  </div>
                  <h2
                    style={{
                      fontFamily: 'Barlow Condensed, sans-serif',
                      fontWeight: 900,
                      fontSize: 'clamp(36px, 5vw, 72px)',
                      lineHeight: 0.9,
                      letterSpacing: '-0.02em',
                      textTransform: 'uppercase',
                      color: 'var(--vt-fg)',
                      margin: '0 0 8px',
                    }}
                  >
                    {s.title}
                  </h2>
                  <div
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '10px',
                      letterSpacing: '0.1em',
                      color: 'var(--vt-dim)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {s.subtitle}
                  </div>
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '15px',
                      fontWeight: 300,
                      color: 'var(--vt-muted)',
                      lineHeight: 1.8,
                      margin: '0 0 36px',
                    }}
                  >
                    {s.desc}
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {s.capabilities.map(c => (
                      <div
                        key={c}
                        style={{
                          display: 'flex',
                          gap: '16px',
                          alignItems: 'center',
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '13px',
                          fontWeight: 300,
                          color: 'var(--vt-muted)',
                        }}
                      >
                        <span style={{ width: '16px', height: '1px', background: 'var(--vt-dim)', flexShrink: 0 }} />
                        {c}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '10px',
                      letterSpacing: '0.1em',
                      color: 'var(--vt-dim)',
                      textTransform: 'uppercase',
                      marginBottom: '16px',
                    }}
                  >
                    Tech Stack
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {s.tech.map(t => (
                      <div
                        key={t}
                        style={{
                          fontFamily: 'JetBrains Mono, monospace',
                          fontSize: '12px',
                          color: 'var(--vt-muted)',
                          padding: '8px 12px',
                          border: '1px solid var(--vt-border)',
                        }}
                      >
                        {t}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div>
                  <p
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '15px',
                      fontWeight: 300,
                      color: 'var(--vt-muted)',
                      lineHeight: 1.8,
                      margin: '0 0 36px',
                    }}
                  >
                    {s.desc}
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {s.capabilities.map(c => (
                      <div
                        key={c}
                        style={{
                          display: 'flex',
                          gap: '16px',
                          alignItems: 'center',
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '13px',
                          fontWeight: 300,
                          color: 'var(--vt-muted)',
                        }}
                      >
                        <span style={{ width: '16px', height: '1px', background: 'var(--vt-dim)', flexShrink: 0 }} />
                        {c}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '10px',
                      letterSpacing: '0.1em',
                      color: 'var(--vt-dim)',
                      textTransform: 'uppercase',
                      marginBottom: '16px',
                    }}
                  >
                    Tech Stack
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {s.tech.map(t => (
                      <div
                        key={t}
                        style={{
                          fontFamily: 'JetBrains Mono, monospace',
                          fontSize: '12px',
                          color: 'var(--vt-muted)',
                          padding: '8px 12px',
                          border: '1px solid var(--vt-border)',
                        }}
                      >
                        {t}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '10px',
                      letterSpacing: '0.12em',
                      color: 'var(--vt-dim)',
                      marginBottom: '24px',
                      textAlign: 'right',
                    }}
                  >
                    {s.num} / 05
                  </div>
                  <h2
                    style={{
                      fontFamily: 'Barlow Condensed, sans-serif',
                      fontWeight: 900,
                      fontSize: 'clamp(36px, 5vw, 72px)',
                      lineHeight: 0.9,
                      letterSpacing: '-0.02em',
                      textTransform: 'uppercase',
                      color: 'var(--vt-fg)',
                      margin: '0 0 8px',
                      textAlign: 'right',
                    }}
                  >
                    {s.title}
                  </h2>
                  <div
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '10px',
                      letterSpacing: '0.1em',
                      color: 'var(--vt-dim)',
                      textTransform: 'uppercase',
                      textAlign: 'right',
                    }}
                  >
                    {s.subtitle}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      ))}

      {/* CTA */}
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '120px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '40px',
        }}
      >
        <h2
          style={{
            fontFamily: 'Barlow Condensed, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(40px, 6vw, 88px)',
            lineHeight: 0.9,
            letterSpacing: '-0.025em',
            textTransform: 'uppercase',
            color: 'var(--vt-fg)',
            margin: 0,
          }}
        >
          Not sure what<br />you need?
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '360px' }}>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
              fontWeight: 300,
              color: 'var(--vt-muted)',
              lineHeight: 1.75,
              margin: 0,
            }}
          >
            Tell us what problem you are trying to solve.
            We will recommend the right approach — no sales pitch.
          </p>
          <button
            onClick={() => navigate('contact')}
            style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 700,
              fontSize: '12px',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--vt-surface)',
              background: 'var(--vt-fg)',
              border: 'none',
              padding: '14px 32px',
              width: 'fit-content',
              transition: 'opacity 0.18s',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.82')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            Start a Conversation →
          </button>
        </div>
      </div>
    </div>
    </SEO>
  )
}
