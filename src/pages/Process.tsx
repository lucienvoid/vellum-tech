import { useEffect, useRef, useState } from 'react'
import type { Page } from '../App'

interface ProcessProps {
  navigate: (p: Page) => void
}

const steps = [
  {
    num: '01',
    phase: 'Discovery',
    duration: '1–2 weeks',
    title: 'Understand the problem before touching the code.',
    desc: 'We start with a discovery session — not a sales call. We study your users, your business model, your technical constraints, and what success actually looks like. Most projects fail because this phase is skipped.',
    deliverables: ['Product brief', 'Technical architecture proposal', 'Project estimate', 'Risk register'],
  },
  {
    num: '02',
    phase: 'Design',
    duration: '1–3 weeks',
    title: 'Design the experience, then the system.',
    desc: 'UX comes before UI. We map user flows, identify the critical paths, and only then produce interface designs. Everything is validated against the brief before a pixel is committed.',
    deliverables: ['User flow diagrams', 'Wireframes', 'UI designs (Figma)', 'Component inventory'],
  },
  {
    num: '03',
    phase: 'Engineering',
    duration: 'Project-dependent',
    title: 'Build systematically, review constantly.',
    desc: 'Development happens in sprints with regular client reviews. Code is reviewed before it merges. Nothing ships to production until it has been tested on the intended devices and browsers.',
    deliverables: ['Sprint deliverables', 'Staging environment', 'Weekly progress reports', 'Code review records'],
  },
  {
    num: '04',
    phase: 'Quality',
    duration: '1–2 weeks',
    title: 'Test until it is genuinely ready.',
    desc: 'We do not ship on a deadline and call bugs "known issues." QA covers functional testing, cross-device compatibility, performance benchmarks, and accessibility audit. We fix what we find.',
    deliverables: ['QA test plan', 'Bug report', 'Performance audit', 'Accessibility report'],
  },
  {
    num: '05',
    phase: 'Launch',
    duration: '2–5 days',
    title: 'Deploy with care, not with hope.',
    desc: 'Production deployments are planned, staged, and monitored. We configure error tracking, uptime monitoring, and analytics before handing over. You go live knowing what is running.',
    deliverables: ['Production deployment', 'Monitoring setup', 'Documentation', 'Handover session'],
  },
  {
    num: '06',
    phase: 'Support',
    duration: 'Ongoing',
    title: 'Stay available after the applause.',
    desc: 'Every project includes a support window. We offer ongoing maintenance retainers for clients who need continued technical attention. The relationship does not end at launch.',
    deliverables: ['30-day support window', 'Bug fixes', 'Maintenance retainer options', 'SLA documentation'],
  },
]

function useStepReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) { setVisible(true); return }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
      },
      { threshold: 0.06, rootMargin: '0px 0px -80px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}

function ProcessStep({ step, index, visible }: { step: typeof steps[0]; index: number; visible: boolean }) {
  const delay = index * 110
  const isLast = index === steps.length - 1

  return (
    <div
      style={{
        borderBottom: '1px solid var(--vt-border)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '72px 40px',
          display: 'grid',
          gridTemplateColumns: '80px 40px 1fr 1fr',
          gap: '0 48px',
          alignItems: 'start',
        }}
      >
        {/* Number + duration */}
        <div>
          <div
            style={{
              overflow: 'hidden',
              marginBottom: '8px',
            }}
          >
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '10px',
                letterSpacing: '0.1em',
                color: 'var(--vt-dim)',
                transform: visible ? 'translateY(0)' : 'translateY(100%)',
                transition: `transform 0.55s cubic-bezier(0.16,1,0.3,1) ${delay + 80}ms`,
              }}
            >
              {step.num}
            </div>
          </div>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '9px',
              letterSpacing: '0.08em',
              color: 'var(--vt-dim)',
              textTransform: 'uppercase',
              opacity: visible ? 1 : 0,
              transition: `opacity 0.5s ease ${delay + 180}ms`,
            }}
          >
            {step.duration}
          </div>
        </div>

        {/* Vertical connector line */}
        <div
          style={{
            width: '1px',
            background: !isLast ? 'var(--vt-border)' : 'transparent',
            alignSelf: 'stretch',
            marginTop: '6px',
            transformOrigin: 'top center',
            transform: visible ? 'scaleY(1)' : 'scaleY(0)',
            transition: `transform 0.8s cubic-bezier(0.16,1,0.3,1) ${delay + 200}ms`,
          }}
        />

        {/* Content */}
        <div>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              letterSpacing: '0.1em',
              color: 'var(--vt-dim)',
              textTransform: 'uppercase',
              marginBottom: '16px',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(-10px)',
              transition: `opacity 0.5s ease ${delay + 120}ms, transform 0.5s cubic-bezier(0.16,1,0.3,1) ${delay + 120}ms`,
            }}
          >
            {step.phase}
          </div>
          <h2
            style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(20px, 2.5vw, 36px)',
              letterSpacing: '-0.01em',
              color: 'var(--vt-fg)',
              margin: '0 0 20px',
              lineHeight: 1.1,
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(12px)',
              transition: `opacity 0.6s cubic-bezier(0.16,1,0.3,1) ${delay + 200}ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${delay + 200}ms`,
            }}
          >
            {step.title}
          </h2>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
              fontWeight: 300,
              color: 'var(--vt-muted)',
              lineHeight: 1.8,
              margin: 0,
              opacity: visible ? 1 : 0,
              transition: `opacity 0.6s ease ${delay + 280}ms`,
            }}
          >
            {step.desc}
          </p>
        </div>

        {/* Deliverables */}
        <div>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              letterSpacing: '0.1em',
              color: 'var(--vt-dim)',
              textTransform: 'uppercase',
              marginBottom: '16px',
              opacity: visible ? 1 : 0,
              transition: `opacity 0.5s ease ${delay + 160}ms`,
            }}
          >
            Deliverables
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {step.deliverables.map((d, di) => (
              <div
                key={d}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '13px',
                  fontWeight: 300,
                  color: 'var(--vt-muted)',
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateX(0)' : 'translateX(8px)',
                  transition: `opacity 0.5s ease ${delay + 280 + di * 60}ms, transform 0.5s cubic-bezier(0.16,1,0.3,1) ${delay + 280 + di * 60}ms`,
                }}
              >
                <span
                  style={{
                    width: '14px',
                    height: '1px',
                    background: 'var(--vt-dim)',
                    flexShrink: 0,
                    transform: visible ? 'scaleX(1)' : 'scaleX(0)',
                    transformOrigin: 'left',
                    transition: `transform 0.4s ease ${delay + 340 + di * 60}ms`,
                  }}
                />
                {d}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Process({ navigate }: ProcessProps) {
  const { ref: headerRef, visible: headerVisible } = useStepReveal()
  const { ref: stepsRef, visible: stepsVisible } = useStepReveal()

  return (
    <div style={{ paddingTop: '62px' }}>
      {/* Header */}
      <div
        ref={headerRef}
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '80px 40px 80px',
          borderBottom: '1px solid var(--vt-border)',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          alignItems: 'end',
          opacity: headerVisible ? 1 : 0,
          transform: headerVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              letterSpacing: '0.12em',
              color: 'var(--vt-dim)',
              textTransform: 'uppercase',
              marginBottom: '24px',
              opacity: headerVisible ? 1 : 0,
              transform: headerVisible ? 'translateX(0)' : 'translateX(-12px)',
              transition: 'opacity 0.6s ease 100ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) 100ms',
            }}
          >
            How We Work
          </div>
          <h1
            style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(56px, 10vw, 144px)',
              lineHeight: 0.88,
              letterSpacing: '-0.025em',
              textTransform: 'uppercase',
              color: 'var(--vt-fg)',
              margin: 0,
              overflow: 'hidden',
            }}
          >
            <span
              style={{
                display: 'block',
                transform: headerVisible ? 'translateY(0)' : 'translateY(105%)',
                transition: 'transform 0.8s cubic-bezier(0.16,1,0.3,1) 150ms',
              }}
            >
              Process
            </span>
          </h1>
        </div>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '15px',
            fontWeight: 300,
            color: 'var(--vt-muted)',
            lineHeight: 1.8,
            margin: 0,
            alignSelf: 'end',
            maxWidth: '480px',
            opacity: headerVisible ? 1 : 0,
            transition: 'opacity 0.7s ease 280ms',
          }}
        >
          Six phases. None optional. We follow the same process regardless of project size
          because the phases exist to prevent the mistakes that sink projects —
          not to fill billable hours.
        </p>
      </div>

      {/* Steps — sequential reveal */}
      <div ref={stepsRef}>
        {steps.map((step, i) => (
          <ProcessStep key={step.num} step={step} index={i} visible={stepsVisible} />
        ))}
      </div>

      {/* CTA */}
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '120px 40px',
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
          Ready to start<br />your project?
        </h2>
        <div>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
              fontWeight: 300,
              color: 'var(--vt-muted)',
              lineHeight: 1.75,
              margin: '0 0 24px',
            }}
          >
            The first step is a discovery session.
            No pressure. No commitment. Just a conversation about what you are building.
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
              transition: 'opacity 0.18s, transform 0.18s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = '0.82'
              e.currentTarget.style.transform = 'translateY(-1px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '1'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
            onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.97)')}
            onMouseUp={(e) => (e.currentTarget.style.transform = 'translateY(-1px)')}
          >
            Start a Project ↗
          </button>
        </div>
      </div>
    </div>
  )
}
