import { dur, ease } from "../motion/tokens"
import type { Page } from '../App'

interface FooterProps {
  navigate: (p: Page) => void
}

function LogoMark() {
  return (
    <svg width="20" height="17" viewBox="0 0 48 40" fill="none">
      <line x1="3" y1="1" x2="15" y2="17" stroke="var(--vt-fg)" strokeWidth="1.6" />
      <line x1="15" y1="17" x2="24" y2="38" stroke="var(--vt-fg)" strokeWidth="1.6" />
      <line x1="45" y1="1" x2="33" y2="17" stroke="var(--vt-fg)" strokeWidth="1.6" />
      <line x1="33" y1="17" x2="24" y2="38" stroke="var(--vt-fg)" strokeWidth="1.6" />
      <line x1="3" y1="1" x2="33" y2="17" stroke="var(--vt-fg)" strokeWidth="0.7" opacity="0.3" />
      <line x1="45" y1="1" x2="15" y2="17" stroke="var(--vt-fg)" strokeWidth="0.7" opacity="0.3" />
      <line x1="15" y1="17" x2="33" y2="17" stroke="var(--vt-fg)" strokeWidth="0.7" opacity="0.3" />
      <circle cx="3" cy="1" r="2" fill="var(--vt-accent)" />
      <circle cx="45" cy="1" r="2" fill="var(--vt-accent)" />
      <circle cx="15" cy="17" r="1.8" fill="var(--vt-fg)" />
      <circle cx="33" cy="17" r="1.8" fill="var(--vt-fg)" />
      <circle cx="24" cy="38" r="2" fill="var(--vt-fg)" />
    </svg>
  )
}

function FooterLink({ label, page, navigate }: { label: string; page?: Page; navigate: (p: Page) => void }) {
  return (
    <button
      onClick={page ? () => navigate(page) : undefined}
      style={{
        background: 'none', border: 'none', padding: 0, textAlign: 'left',
        fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300,
        color: 'var(--vt-dim)', cursor: page ? 'pointer' : 'default',
        transition: `color ${dur.fast}ms ${ease.hover}`, width: 'fit-content', lineHeight: 1.8,
      }}
      onMouseEnter={(e) => { if (page) e.currentTarget.style.color = 'var(--vt-fg)' }}
      onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--vt-dim)' }}
    >
      {label}
    </button>
  )
}

function ColHead({ label }: { label: string }) {
  return (
    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.14em', color: 'var(--vt-accent)', textTransform: 'uppercase', marginBottom: '18px' }}>
      {label}
    </div>
  )
}

const socialLinks = [
  {
    label: 'GitHub',
    href: '#',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'X / Twitter',
    href: '#',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
]

export default function Footer({ navigate }: FooterProps) {
  return (
    <footer style={{ background: '#080808', borderTop: '1px solid var(--vt-border)' }}>
      {/* ── Main grid ── */}
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '72px 40px 0' }}>
        <div
          className="footer-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
            gap: '48px',
            paddingBottom: '56px',
            borderBottom: '1px solid var(--vt-border)',
          }}
        >
          {/* Brand column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <LogoMark />
              <span style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '14px', letterSpacing: '0.2em', color: 'var(--vt-fg)', textTransform: 'uppercase' }}>
                Vellum Tech
              </span>
            </div>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-dim)', lineHeight: 1.75, margin: '0 0 24px', maxWidth: '220px' }}>
              Independent digital engineering studio. We build software worth using.
            </p>
            <button
              onClick={() => navigate('contact')}
              style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '10px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--vt-bg)', background: 'var(--vt-accent)', border: 'none', padding: '10px 18px', transition: `opacity ${dur.fast}ms ${ease.hover}`, marginBottom: '28px', display: 'block' }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.82')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              Start a Project ↗
            </button>
            {/* Social links */}
            <div style={{ display: 'flex', gap: '12px' }}>
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  style={{ width: '32px', height: '32px', border: '1px solid var(--vt-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--vt-dim)', transition: 'border-color 0.18s, color 0.18s', textDecoration: 'none' }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--vt-accent)'; e.currentTarget.style.color = 'var(--vt-accent)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--vt-border)'; e.currentTarget.style.color = 'var(--vt-dim)' }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <ColHead label="Company" />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <FooterLink label="About Us" page="about" navigate={navigate} />
              <FooterLink label="Our Team" page="team" navigate={navigate} />
              <FooterLink label="Process" page="process" navigate={navigate} />
              <FooterLink label="Work" page="work" navigate={navigate} />
              <FooterLink label="Site Architecture" page="sitemap" navigate={navigate} />
            </div>
          </div>

          {/* Services */}
          <div>
            <ColHead label="Services" />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <FooterLink label="Web Development" page="services" navigate={navigate} />
              <FooterLink label="SaaS Development" page="services" navigate={navigate} />
              <FooterLink label="Android Apps" page="services" navigate={navigate} />
              <FooterLink label="iOS Apps" page="services" navigate={navigate} />
              <FooterLink label="WordPress / CMS" page="services" navigate={navigate} />
              <FooterLink label="AI Solutions" page="services" navigate={navigate} />
            </div>
          </div>

          {/* Knowledge Hub */}
          <div>
            <ColHead label="Knowledge Hub" />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <FooterLink label="Technology Explorer" page="technology" navigate={navigate} />
              <FooterLink label="Guides" page="technology" navigate={navigate} />
              <FooterLink label="Business Decisions" page="technology" navigate={navigate} />
              <FooterLink label="Comparisons" page="technology" navigate={navigate} />
              <FooterLink label="Resources" page="technology" navigate={navigate} />
            </div>
          </div>

          {/* Trust + Legal */}
          <div>
            <ColHead label="Trust Center" />
            <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '24px' }}>
              <FooterLink label="Engineering Principles" navigate={navigate} />
              <FooterLink label="Security Practices" navigate={navigate} />
              <FooterLink label="Accessibility" navigate={navigate} />
              <FooterLink label="Public Changelog" navigate={navigate} />
            </div>
            <ColHead label="Legal" />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <FooterLink label="Privacy Policy" navigate={navigate} />
              <FooterLink label="Terms of Service" navigate={navigate} />
              <FooterLink label="Refund Policy" navigate={navigate} />
              <FooterLink label="Support Policy" navigate={navigate} />
            </div>
          </div>
        </div>

        {/* ── Contact strip ── */}
        <div
          style={{
            padding: '28px 0',
            borderBottom: '1px solid var(--vt-border)',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '24px',
          }}
        >
          {/* Email */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', color: 'var(--vt-accent)', marginTop: '2px', flexShrink: 0 }}>✉</span>
            <div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', letterSpacing: '0.12em', color: 'var(--vt-dim)', textTransform: 'uppercase', marginBottom: '4px' }}>Email</div>
              <a
                href="mailto:vellumtechdev@gmail.com"
                style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: 'var(--vt-muted)', textDecoration: 'none', transition: 'color 0.18s' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--vt-accent)' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--vt-muted)' }}
              >
                vellumtechdev@gmail.com
              </a>
            </div>
          </div>

          {/* Phone — two numbers stacked */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', color: 'var(--vt-accent)', marginTop: '2px', flexShrink: 0 }}>☎</span>
            <div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', letterSpacing: '0.12em', color: 'var(--vt-dim)', textTransform: 'uppercase', marginBottom: '4px' }}>Phone</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                {['+91 9690269383', '+91 8077757935'].map((num) => (
                  <a
                    key={num}
                    href={`tel:${num.replace(/\s/g, '')}`}
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: 'var(--vt-muted)', textDecoration: 'none', transition: 'color 0.18s', display: 'block' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--vt-accent)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--vt-muted)' }}
                  >
                    {num}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Studio location */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', color: 'var(--vt-accent)', marginTop: '2px', flexShrink: 0 }}>⊡</span>
            <div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', letterSpacing: '0.12em', color: 'var(--vt-dim)', textTransform: 'uppercase', marginBottom: '4px' }}>Studio</div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: 'var(--vt-muted)', lineHeight: 1.6 }}>
                Remote-first<br />India + Worldwide
              </div>
            </div>
          </div>

          {/* Response time */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', color: 'var(--vt-accent)', marginTop: '2px', flexShrink: 0 }}>○</span>
            <div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', letterSpacing: '0.12em', color: 'var(--vt-dim)', textTransform: 'uppercase', marginBottom: '4px' }}>Response</div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: 'var(--vt-muted)', lineHeight: 1.6 }}>
                Within 24 hours<br />Mon – Sat, IST
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div style={{ padding: '20px 0 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)' }}>
            © 2026 VELLUM TECH — INDIA / REMOTE
          </span>
          <div style={{ display: 'flex', gap: '28px', alignItems: 'center' }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-border)' }}>
              v2.0.0
            </span>
            <button
              style={{ background: 'none', border: 'none', padding: 0, fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', transition: `color ${dur.fast}ms ${ease.hover}` }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--vt-accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--vt-dim)')}
            >
              Changelog →
            </button>
            <button
              onClick={() => navigate('technology')}
              style={{ background: 'none', border: 'none', padding: 0, fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', transition: `color ${dur.fast}ms ${ease.hover}` }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--vt-accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--vt-dim)')}
            >
              Knowledge Hub →
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
