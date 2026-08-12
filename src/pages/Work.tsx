import type { Page } from '../App'
import SEO from '../components/SEO'

interface WorkProps {
  navigate: (p: Page) => void
}

const categories = ['All', 'Web', 'SaaS', 'Android', 'iOS', 'WordPress']

export default function Work({ navigate }: WorkProps) {
  return (
    <SEO 
      title="Selected Work | Vellum Tech"
      description="Portfolio of engineering projects including web applications, SaaS platforms, and mobile apps."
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
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            alignItems: 'end',
            gap: '40px',
            marginBottom: '48px',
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
            Work
          </h1>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              letterSpacing: '0.1em',
              color: 'var(--vt-dim)',
              paddingBottom: '8px',
            }}
          >
            SELECTED PROJECTS
          </div>
        </div>

        {/* Category filter */}
        <div style={{ display: 'flex', gap: '4px' }}>
          {categories.map((c, i) => (
            <button
              key={c}
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '10px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: i === 0 ? 'var(--vt-surface)' : 'var(--vt-dim)',
                background: i === 0 ? 'var(--vt-fg)' : 'none',
                border: '1px solid var(--vt-border)',
                padding: '8px 16px',
                transition: 'color 0.18s, background 0.18s',
              }}
              onMouseEnter={e => {
                if (i !== 0) e.currentTarget.style.color = 'var(--vt-fg)'
              }}
              onMouseLeave={e => {
                if (i !== 0) e.currentTarget.style.color = 'var(--vt-dim)'
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Empty state — editorial */}
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '0 40px',
        }}
      >
        {/* Big number */}
        <div
          style={{
            padding: '120px 0 80px',
            borderBottom: '1px solid var(--vt-border)',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'center',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(120px, 22vw, 320px)',
                lineHeight: 1,
                letterSpacing: '-0.04em',
                color: 'var(--vt-surface)',
                margin: 0,
                userSelect: 'none',
              }}
            >
              00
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
                textTransform: 'uppercase',
              }}
            >
              Portfolio Status
            </div>
            <p
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 600,
                fontSize: 'clamp(24px, 3vw, 44px)',
                lineHeight: 1.1,
                color: 'var(--vt-fg)',
                margin: '0 0 24px',
                letterSpacing: '-0.01em',
              }}
            >
              Work in progress.
              <br />
              Projects currently under NDA.
            </p>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                fontWeight: 300,
                color: 'var(--vt-muted)',
                lineHeight: 1.8,
                margin: '0 0 36px',
                maxWidth: '400px',
              }}
            >
              We take client confidentiality seriously. Published case studies are being prepared
              and will be released with client permission. In the meantime, we are happy to discuss
              our work on a call.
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
              {"Let's Talk →"}
            </button>
          </div>
        </div>

        {/* What we're building */}
        <div style={{ padding: '80px 0' }}>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              letterSpacing: '0.12em',
              color: 'var(--vt-dim)',
              textTransform: 'uppercase',
              marginBottom: '48px',
            }}
          >
            Currently building
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1px',
              background: 'var(--vt-border)',
              border: '1px solid var(--vt-border)',
            }}
          >
            {[
              { platform: 'SaaS', desc: 'Analytics platform for a logistics startup.', status: 'In development' },
              { platform: 'iOS', desc: 'Fintech mobile app for personal budgeting.', status: 'In development' },
              { platform: 'Web', desc: 'E-commerce replatform for a fashion brand.', status: 'Design review' },
            ].map(p => (
              <div
                key={p.platform}
                style={{
                  background: 'var(--vt-bg)',
                  padding: '48px 40px',
                }}
              >
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '10px',
                    letterSpacing: '0.1em',
                    color: 'var(--vt-dim)',
                    textTransform: 'uppercase',
                    marginBottom: '20px',
                  }}
                >
                  {p.platform}
                </div>
                <p
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '14px',
                    fontWeight: 300,
                    color: 'var(--vt-muted)',
                    lineHeight: 1.7,
                    margin: '0 0 24px',
                  }}
                >
                  {p.desc}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: 'var(--vt-accent)',
                    }}
                  />
                  <span
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '10px',
                      letterSpacing: '0.08em',
                      color: 'var(--vt-accent)',
                    }}
                  >
                    {p.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    </SEO>
  )
}
