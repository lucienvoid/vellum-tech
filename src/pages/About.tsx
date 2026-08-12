import { useEffect, useRef } from 'react'
import type { Page } from '../App'
import SEO from '../components/SEO'

interface AboutProps {
  navigate: (p: Page) => void
  scrollToTeam?: boolean
}

const values = [
  { label: 'Independence', text: 'We are not a franchise. No templates, no playbooks from a parent agency. Every engagement is shaped by the problem, not the process.' },
  { label: 'Engineering first', text: 'Design serves function. Architecture serves longevity. We build things that work well, then make them look right.' },
  { label: 'Radical clarity', text: 'We say what the timeline is, what the budget implies, and what will not work. Surprises are a failure of communication.' },
  { label: 'Long-term view', text: 'The best clients come back. We build software that earns maintenance contracts, not projects that force rewrites.' },
]

function FounderCard({ num }: { num: 1 | 2 }) {
  return (
    <div
      style={{
        border: '1px solid var(--vt-border)',
        padding: '60px 48px',
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
      }}
    >
      {/* Abstract portrait placeholder */}
      <div
        style={{
          width: '80px',
          height: '80px',
          border: '1px solid var(--vt-dim)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="14" r="7" stroke="var(--vt-dim)" strokeWidth="1"/>
          <path d="M4 38 C4 28 10 24 20 24 C30 24 36 28 36 38" stroke="var(--vt-dim)" strokeWidth="1" fill="none"/>
          <line x1="0" y1="0" x2="10" y2="10" stroke="var(--vt-border)" strokeWidth="0.5"/>
          <line x1="40" y1="0" x2="30" y2="10" stroke="var(--vt-border)" strokeWidth="0.5"/>
          <line x1="0" y1="40" x2="10" y2="30" stroke="var(--vt-border)" strokeWidth="0.5"/>
          <line x1="40" y1="40" x2="30" y2="30" stroke="var(--vt-border)" strokeWidth="0.5"/>
        </svg>
        <span
          style={{
            position: 'absolute',
            bottom: '-1px',
            right: '-1px',
            width: '16px',
            height: '16px',
            background: 'var(--vt-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '8px',
              color: 'var(--vt-dim)',
            }}
          >
            0{num}
          </span>
        </span>
      </div>

      <div>
        <div
          style={{
            fontFamily: 'Barlow Condensed, sans-serif',
            fontWeight: 700,
            fontSize: '28px',
            letterSpacing: '-0.01em',
            textTransform: 'uppercase',
            color: 'var(--vt-fg)',
            marginBottom: '6px',
          }}
        >
          [Founder Name]
        </div>
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '10px',
            letterSpacing: '0.1em',
            color: 'var(--vt-dim)',
            textTransform: 'uppercase',
          }}
        >
          Co-Founder & {num === 1 ? 'Chief Executive Officer' : 'Chief Technology Officer'}
        </div>
      </div>

      <div
        style={{
          width: '32px',
          height: '1px',
          background: 'var(--vt-dim)',
        }}
      />

      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '13px',
          fontWeight: 300,
          color: 'var(--vt-muted)',
          lineHeight: 1.75,
          margin: 0,
        }}
      >
        {num === 1
          ? 'Leads strategy, client relationships, and product direction. Believes the best software is invisible until you need it.'
          : 'Leads engineering, architecture, and technical delivery. Thinks in systems and writes code that other engineers want to read.'}
      </p>

      <div style={{ display: 'flex', gap: '12px', marginTop: 'auto' }}>
        {['LinkedIn', 'GitHub'].map(link => (
          <button
            key={link}
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              letterSpacing: '0.08em',
              color: 'var(--vt-dim)',
              background: 'none',
              border: '1px solid var(--vt-border)',
              padding: '6px 12px',
              transition: 'color 0.18s, border-color 0.18s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = 'var(--vt-fg)'
              e.currentTarget.style.borderColor = 'var(--vt-dim)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = 'var(--vt-dim)'
              e.currentTarget.style.borderColor = 'var(--vt-border)'
            }}
          >
            {link} ↗
          </button>
        ))}
      </div>
    </div>
  )
}

export default function About({ navigate, scrollToTeam }: AboutProps) {
  const teamRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (scrollToTeam && teamRef.current) {
      setTimeout(() => {
        teamRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    }
  }, [scrollToTeam])

  return (
    <SEO 
      title="About Us | Vellum Tech"
      description="We are an independent digital development studio. We build things that work well, then make them look right."
      type="organization"
    >
      <div style={{ paddingTop: '62px' }}>
      {/* Header — large pull quote */}
      <section
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '80px 40px 120px',
          borderBottom: '1px solid var(--vt-border)',
        }}
      >
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '10px',
            letterSpacing: '0.12em',
            color: 'var(--vt-dim)',
            marginBottom: '64px',
            textTransform: 'uppercase',
          }}
        >
          About / Vellum Tech
        </div>
        <blockquote
          style={{
            fontFamily: 'Barlow Condensed, sans-serif',
            fontWeight: 700,
            fontStyle: 'italic',
            fontSize: 'clamp(36px, 6vw, 88px)',
            lineHeight: 1.0,
            letterSpacing: '-0.02em',
            color: 'var(--vt-fg)',
            margin: '0 0 64px',
            maxWidth: '1100px',
          }}
        >
          "We built this studio to make software we would actually want to use ourselves."
        </blockquote>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '220px 1fr',
            gap: '80px',
          }}
        >
          <div />
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '15px',
              fontWeight: 300,
              color: 'var(--vt-muted)',
              lineHeight: 1.8,
              margin: 0,
              maxWidth: '540px',
            }}
          >
            Vellum Tech is an independent digital development studio based in India, working with clients globally and remotely.
            We specialize in custom web applications, SaaS platforms, and native mobile products.
            Everything we build is handwritten, tested, and delivered with care.
          </p>
        </div>
      </section>

      {/* Values */}
      <section
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '80px 40px',
          borderBottom: '1px solid var(--vt-border)',
        }}
      >
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '10px',
            letterSpacing: '0.12em',
            color: 'var(--vt-dim)',
            textTransform: 'uppercase',
            marginBottom: '64px',
          }}
        >
          How We Think
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1px',
            background: 'var(--vt-border)',
            border: '1px solid var(--vt-border)',
          }}
        >
          {values.map((v, i) => (
            <div
              key={i}
              style={{
                background: 'var(--vt-bg)',
                padding: '60px 48px',
              }}
            >
              <h3
                style={{
                  fontFamily: 'Barlow Condensed, sans-serif',
                  fontWeight: 700,
                  fontSize: '28px',
                  letterSpacing: '-0.01em',
                  textTransform: 'uppercase',
                  color: 'var(--vt-fg)',
                  margin: '0 0 20px',
                }}
              >
                {v.label}
              </h3>
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '14px',
                  fontWeight: 300,
                  color: 'var(--vt-muted)',
                  lineHeight: 1.8,
                  margin: 0,
                }}
              >
                {v.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Studio facts */}
      <section
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '80px 40px',
          borderBottom: '1px solid var(--vt-border)',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
        }}
      >
        {[
          { value: '2024', label: 'Founded' },
          { value: 'India', label: 'Based in' },
          { value: 'Remote', label: 'Work mode' },
          { value: '5', label: 'Disciplines' },
        ].map(f => (
          <div
            key={f.label}
            style={{
              padding: '40px 40px',
              borderRight: '1px solid var(--vt-border)',
            }}
          >
            <div
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 900,
                fontSize: '56px',
                letterSpacing: '-0.02em',
                color: 'var(--vt-fg)',
                lineHeight: 1,
                marginBottom: '8px',
              }}
            >
              {f.value}
            </div>
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '10px',
                letterSpacing: '0.1em',
                color: 'var(--vt-dim)',
                textTransform: 'uppercase',
              }}
            >
              {f.label}
            </div>
          </div>
        ))}
      </section>

      {/* Founders */}
      <section
        ref={teamRef}
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '80px 40px',
          borderBottom: '1px solid var(--vt-border)',
          scrollMarginTop: '80px',
        }}
      >
        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '10px',
            letterSpacing: '0.12em',
            color: 'var(--vt-dim)',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}
        >
          Founders
        </div>
        <h2
          style={{
            fontFamily: 'Barlow Condensed, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(40px, 7vw, 96px)',
            lineHeight: 0.9,
            letterSpacing: '-0.025em',
            textTransform: 'uppercase',
            color: 'var(--vt-fg)',
            margin: '0 0 64px',
          }}
        >
          The Team
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1px',
            background: 'var(--vt-border)',
          }}
        >
          <FounderCard num={1} />
          <FounderCard num={2} />
        </div>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '13px',
            fontWeight: 300,
            color: 'var(--vt-dim)',
            lineHeight: 1.7,
            margin: '32px 0 0',
            maxWidth: '480px',
          }}
        >
          We keep the team small intentionally.
          Every project is touched by the founders, not delegated to a junior.
        </p>
      </section>

      {/* CTA */}
      <section
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '120px 40px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr',
            gap: '80px',
            alignItems: 'center',
          }}
        >
          <h2
            style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(44px, 7vw, 100px)',
              lineHeight: 0.9,
              letterSpacing: '-0.025em',
              textTransform: 'uppercase',
              color: 'var(--vt-fg)',
              margin: 0,
            }}
          >
            Work with<br />people who care.
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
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
              We have limited capacity. We work on projects we believe in.
              If that sounds like your kind of studio, let's talk.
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
              Start a Project ↗
            </button>
          </div>
        </div>
      </section>
    </div>
    </SEO>
  )
}
