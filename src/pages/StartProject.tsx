import { useState, useRef } from 'react'
import type { Page } from '../App'
import SEO from '../components/SEO'
import { dur, ease } from '../motion/tokens'

interface StartProjectProps {
  navigate: (p: Page) => void
}

// ── Data ───────────────────────────────────────────────

const projectTypes = [
  { id: 'website', label: 'Website' },
  { id: 'saas', label: 'SaaS Product' },
  { id: 'android', label: 'Android App' },
  { id: 'ios', label: 'iOS App' },
  { id: 'wordpress', label: 'WordPress / CMS' },
  { id: 'portal', label: 'Client Portal' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'ai', label: 'AI Integration' },
  { id: 'custom', label: 'Something Else' },
]

const budgetRanges = [
  { id: 'b1', label: 'Under ₹50,000', sub: 'Focused, lean solution' },
  { id: 'b2', label: '₹50,000 – ₹1,50,000', sub: 'Professional quality' },
  { id: 'b3', label: '₹1,50,000 – ₹3,50,000', sub: 'Full-featured product' },
  { id: 'b4', label: '₹3,50,000 – ₹7,50,000', sub: 'Production-grade, scalable' },
  { id: 'b5', label: '₹7,50,000+', sub: 'Enterprise, no compromises' },
  { id: 'b6', label: "Let's discuss", sub: 'Tell us your goals first' },
]

const timelines = [
  { id: 't1', label: 'ASAP', sub: 'Within 4 weeks' },
  { id: 't2', label: '1–3 Months', sub: 'Thoughtful pace' },
  { id: 't3', label: '3–6 Months', sub: 'Full development cycle' },
  { id: 't4', label: '6+ Months', sub: 'Complex or phased' },
  { id: 't5', label: 'Flexible', sub: 'No fixed deadline' },
]

const countries = [
  'India', 'United States', 'United Kingdom', 'United Arab Emirates',
  'Canada', 'Australia', 'Singapore', 'Germany', 'Netherlands', 'Other',
]

const contactMethods = [
  { id: 'email', label: 'Email' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'call', label: 'Phone Call' },
  { id: 'video', label: 'Video Call' },
]

const nextSteps = [
  {
    num: '01',
    title: 'We review your submission',
    desc: 'Every inquiry is read personally by the founders. No ticket system, no outsourced screening.',
  },
  {
    num: '02',
    title: 'We respond within 24 hours',
    desc: 'You receive a personal response — not an automated confirmation — with specific thoughts on your project.',
  },
  {
    num: '03',
    title: 'Discovery session (if needed)',
    desc: 'For larger or complex projects we schedule a 30-minute discovery call. Free, no commitment.',
  },
  {
    num: '04',
    title: 'You receive a tailored proposal',
    desc: 'A specific, honest proposal: recommended approach, technology, timeline and investment. No fluff.',
  },
]

const socialLinks = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    id: 'github',
    label: 'GitHub',
    href: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
      </svg>
    ),
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    ),
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    href: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    id: 'behance',
    label: 'Behance',
    href: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M1 6h8a4 4 0 0 1 0 8H1V6z"/>
        <path d="M1 14h9a4 4 0 0 1 0 8H1v-8z"/>
        <path d="M14 8h9"/>
        <path d="M14 12a5 5 0 0 1 10 0c0 .5-.1 1-.1 1H14s-.1-.5 0-1z"/>
        <path d="M19 16a2 2 0 0 0 4 0"/>
      </svg>
    ),
  },
  {
    id: 'dribbble',
    label: 'Dribbble',
    href: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/>
      </svg>
    ),
  },
]

// ── Shared styles ──────────────────────────────────────

const labelSt: React.CSSProperties = {
  fontFamily: 'JetBrains Mono, monospace',
  fontSize: '9px',
  letterSpacing: '0.14em',
  color: 'var(--vt-dim)',
  textTransform: 'uppercase',
  display: 'block',
  marginBottom: '10px',
}

// ── Success Screen ─────────────────────────────────────

function SuccessScreen({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <div
      style={{
        paddingTop: '62px',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top confirmation banner */}
      <div
        style={{
          borderBottom: '1px solid #D9E0E3',
          padding: '20px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          animation: 'fadeUp 0.5s ease both',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: 'var(--vt-accent)',
              animation: 'statPop 0.5s ease 0.2s both',
            }}
          />
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '9px',
              letterSpacing: '0.14em',
              color: 'var(--vt-accent)',
              textTransform: 'uppercase',
            }}
          >
            Submission Received
          </span>
        </div>
        <span
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '9px',
            letterSpacing: '0.1em',
            color: 'var(--vt-dim)',
          }}
        >
          {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
        </span>
      </div>

      {/* Hero */}
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '100px 40px 80px',
          width: '100%',
        }}
      >
        <div style={{ maxWidth: '760px', animation: 'fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s both' }}>
          <h1
            style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(64px, 10vw, 144px)',
              lineHeight: 0.88,
              letterSpacing: '-0.025em',
              textTransform: 'uppercase',
              color: 'var(--vt-fg)',
              margin: '0 0 40px',
            }}
          >
            Thank<br />You.
          </h1>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '16px',
              fontWeight: 300,
              color: 'var(--vt-muted)',
              lineHeight: 1.85,
              margin: '0 0 16px',
              maxWidth: '520px',
            }}
          >
            We've received your project inquiry and will read it personally.
            Every submission is reviewed by the founders — not filtered by a form system.
          </p>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
              fontWeight: 300,
              color: 'var(--vt-dim)',
              lineHeight: 1.75,
              margin: 0,
              fontStyle: 'italic',
            }}
          >
            You'll hear from us within 24 hours. No automated reply.
          </p>
        </div>
      </div>

      {/* What happens next */}
      <div style={{ borderTop: '1px solid #D9E0E3' }}>
        <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '80px 40px' }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.14em', color: 'var(--vt-dim)', textTransform: 'uppercase', marginBottom: '48px' }}>
            What happens next
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'var(--vt-border)' }}>
            {nextSteps.map((step, i) => (
              <div
                key={step.num}
                style={{
                  background: 'var(--vt-bg)',
                  padding: '36px 28px',
                  animation: `fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) ${0.2 + i * 0.08}s both`,
                }}
              >
                <div
                  style={{
                    fontFamily: 'Barlow Condensed, sans-serif',
                    fontWeight: 900,
                    fontSize: '48px',
                    letterSpacing: '-0.04em',
                    color: 'var(--vt-surface)',
                    lineHeight: 1,
                    marginBottom: '20px',
                  }}
                >
                  {step.num}
                </div>
                <div
                  style={{
                    fontFamily: 'Barlow Condensed, sans-serif',
                    fontWeight: 700,
                    fontSize: '16px',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    color: 'var(--vt-fg)',
                    marginBottom: '10px',
                  }}
                >
                  {step.title}
                </div>
                <p
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '12px',
                    fontWeight: 300,
                    color: 'var(--vt-dim)',
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div
        style={{
          borderTop: '1px solid #D9E0E3',
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '60px 40px 100px',
          width: '100%',
          display: 'flex',
          gap: '14px',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        <button
          onClick={() => navigate('home')}
          style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--vt-surface)', background: 'var(--vt-fg)', border: 'none', padding: '14px 28px', transition: 'opacity 0.18s' }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.82')}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
        >
          Return Home ↗
        </button>
        <button
          onClick={() => navigate('process')}
          style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--vt-muted)', background: 'none', border: '1px solid #C4CDD1', padding: '14px 28px', transition: `color ${dur.fast}ms ${ease.hover}, border-color ${dur.base}ms ${ease.inOut}` }}
          onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--vt-fg)'; e.currentTarget.style.borderColor = 'var(--vt-muted)' }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--vt-muted)'; e.currentTarget.style.borderColor = 'var(--vt-dim)' }}
        >
          Read Our Process
        </button>
        <button
          onClick={() => navigate('technology')}
          style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--vt-muted)', background: 'none', border: '1px solid #C4CDD1', padding: '14px 28px', transition: `color ${dur.fast}ms ${ease.hover}, border-color ${dur.base}ms ${ease.inOut}` }}
          onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--vt-fg)'; e.currentTarget.style.borderColor = 'var(--vt-muted)' }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--vt-muted)'; e.currentTarget.style.borderColor = 'var(--vt-dim)' }}
        >
          Explore Technology
        </button>
      </div>
    </div>
  )
}

// ── Main form ──────────────────────────────────────────

export default function StartProject({ navigate }: StartProjectProps) {
  const [submitted, setSubmitted] = useState(false)
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [budget, setBudget] = useState('')
  const [timeline, setTimeline] = useState('')
  const [contactMethod, setContactMethod] = useState('')
  const [ndaCheck, setNdaCheck] = useState(false)
  const [consentCheck, setConsentCheck] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [fileLabel, setFileLabel] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    description: '',
  })

  const toggleType = (id: string) =>
    setSelectedTypes((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!form.name.trim()) errs.name = 'Your name is required.'
    if (!form.email.trim()) errs.email = 'Email address is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Please enter a valid email.'
    if (!form.description.trim()) errs.description = 'Please describe your project.'
    if (!consentCheck) errs.consent = 'Please accept the privacy terms to continue.'
    return errs
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      const firstKey = Object.keys(errs)[0]
      document.getElementById(`field-${firstKey}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setErrors({})
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 1200)
  }

  const inputSt = (name: string): React.CSSProperties => ({
    width: '100%',
    background: 'none',
    border: 'none',
    borderBottom: `1px solid ${errors[name] ? '#7A3D3D' : focused === name ? 'var(--vt-fg)' : 'var(--vt-dim)'}`,
    padding: '12px 0',
    fontFamily: 'Inter, sans-serif',
    fontSize: '14px',
    fontWeight: 300,
    color: 'var(--vt-fg)',
    transition: `border-bottom-color ${dur.base}ms ${ease.inOut}`,
    caretColor: 'var(--vt-fg)',
    outline: 'none',
    boxSizing: 'border-box',
  })

  const errMsg = (key: string) =>
    errors[key] ? (
      <div
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '9px',
          letterSpacing: '0.1em',
          color: '#7A3D3D',
          marginTop: '6px',
          animation: 'slideDown 0.2s ease both',
        }}
      >
        {errors[key]}
      </div>
    ) : null

  if (submitted) return <SuccessScreen navigate={navigate} />

  return (
    <SEO 
      title="Start a Project | Vellum Tech"
      description="Tell us about your project, timeline, and goals. We'll get back to you with a clear perspective on how to build it."
      type="website"
    >
      <div style={{ paddingTop: '62px' }}>

      {/* ── Hero ── */}
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '100px 40px 80px',
          borderBottom: '1px solid #D9E0E3',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'end' }}>
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.14em', color: 'var(--vt-dim)', marginBottom: '24px', textTransform: 'uppercase' }}>
              New Project Inquiry
            </div>
            <h1
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(56px, 9vw, 128px)',
                lineHeight: 0.88,
                letterSpacing: '-0.025em',
                textTransform: 'uppercase',
                color: 'var(--vt-fg)',
                margin: '0 0 40px',
              }}
            >
              Let's Build<br />Something<br />Worth Using.
            </h1>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href="#form"
                style={{
                  fontFamily: 'Barlow Condensed, sans-serif',
                  fontWeight: 700,
                  fontSize: '12px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--vt-surface)',
                  background: 'var(--vt-fg)',
                  border: 'none',
                  padding: '14px 28px',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'opacity 0.18s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.84')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
              >
                Start Your Project →
              </a>
              <a
                href="mailto:vellumtechdev@gmail.com"
                style={{
                  fontFamily: 'Barlow Condensed, sans-serif',
                  fontWeight: 700,
                  fontSize: '12px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--vt-muted)',
                  background: 'none',
                  border: '1px solid #C4CDD1',
                  padding: '14px 28px',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: `color ${dur.fast}ms ${ease.hover}, border-color ${dur.base}ms ${ease.inOut}`,
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--vt-fg)'; e.currentTarget.style.borderColor = 'var(--vt-muted)' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--vt-muted)'; e.currentTarget.style.borderColor = 'var(--vt-dim)' }}
              >
                Book a Discovery Call
              </a>
            </div>
          </div>

          {/* Right: contact info + social */}
          <div>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '15px',
                fontWeight: 300,
                color: 'var(--vt-muted)',
                lineHeight: 1.85,
                margin: '0 0 40px',
              }}
            >
              Tell us what you're trying to build. We'll figure out the engineering,
              the architecture, and the honest best path to get there.
            </p>

            {/* Contact details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0', borderTop: '1px solid #D9E0E3' }}>
              {[
                { label: 'Email', value: 'vellumtechdev@gmail.com', href: 'mailto:vellumtechdev@gmail.com' },
                { label: 'Phone', value: '+91 9690269383', href: 'tel:+919690269383' },
                { label: 'Phone', value: '+91 8077757935', href: 'tel:+918077757935' },
                { label: 'Studio', value: 'Remote · India + Worldwide', href: undefined },
                { label: 'Response', value: 'Within 24 hours · Mon – Sat', href: undefined },
              ].map((row, idx) => (
                <div
                  key={`${row.label}-${idx}`}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '14px 0',
                    borderBottom: '1px solid #D9E0E3',
                  }}
                >
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', textTransform: 'uppercase' }}>
                    {row.label}
                  </span>
                  {row.href ? (
                    <a
                      href={row.href}
                      style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-muted)', textDecoration: 'none', transition: 'color 0.18s' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--vt-fg)')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--vt-muted)')}
                    >
                      {row.value}
                    </a>
                  ) : (
                    <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-dim)' }}>
                      {row.value}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Social links */}
            <div style={{ display: 'flex', gap: '6px', marginTop: '24px', flexWrap: 'wrap' }}>
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  title={link.label}
                  style={{
                    width: '36px',
                    height: '36px',
                    border: '1px solid #D9E0E3',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--vt-dim)',
                    textDecoration: 'none',
                    transition: `border-color ${dur.base}ms ${ease.inOut}, color ${dur.fast}ms ${ease.hover}`,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--vt-muted)'; e.currentTarget.style.color = 'var(--vt-fg)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--vt-border)'; e.currentTarget.style.color = 'var(--vt-dim)' }}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Trust strip ── */}
      <div style={{ borderBottom: '1px solid #D9E0E3' }}>
        <div
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 0,
          }}
        >
          {[
            { label: 'Response time', value: 'Within 24 hours', note: 'Personal reply from the founders' },
            { label: 'Discovery call', value: 'Free', note: 'No commitment, no pressure' },
            { label: 'Data handling', value: 'Confidential', note: 'Your project details stay private' },
            { label: 'Languages', value: 'English · Hindi', note: 'India-based, globally experienced' },
          ].map((item, i) => (
            <div
              key={item.label}
              style={{
                padding: '28px 32px',
                borderRight: i < 3 ? '1px solid #D9E0E3' : 'none',
              }}
            >
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', textTransform: 'uppercase', marginBottom: '8px' }}>
                {item.label}
              </div>
              <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '20px', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--vt-fg)', marginBottom: '4px' }}>
                {item.value}
              </div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 300, color: 'var(--vt-dim)' }}>
                {item.note}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Form + sidebar ── */}
      <div id="form" style={{ maxWidth: '1440px', margin: '0 auto', padding: '80px 40px 120px', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '100px', alignItems: 'start' }}>

        {/* Left sidebar: sticky */}
        <div style={{ position: 'sticky', top: '90px' }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.14em', color: 'var(--vt-dim)', textTransform: 'uppercase', marginBottom: '20px' }}>
            What to expect
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', marginBottom: '48px' }}>
            {nextSteps.map((step) => (
              <div key={step.num} style={{ display: 'grid', gridTemplateColumns: '32px 1fr', gap: '16px' }}>
                <div
                  style={{
                    fontFamily: 'Barlow Condensed, sans-serif',
                    fontWeight: 700,
                    fontSize: '14px',
                    letterSpacing: '0.08em',
                    color: 'var(--vt-border)',
                    paddingTop: '2px',
                  }}
                >
                  {step.num}
                </div>
                <div>
                  <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '14px', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--vt-dim)', marginBottom: '4px' }}>
                    {step.title}
                  </div>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 300, color: 'var(--vt-dim)', lineHeight: 1.7, margin: 0 }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Privacy note */}
          <div style={{ padding: '16px', border: '1px solid #E8EBED', background: '#090909' }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', letterSpacing: '0.12em', color: 'var(--vt-dim)', marginBottom: '6px', textTransform: 'uppercase' }}>
              Privacy &amp; Security
            </div>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 300, color: 'var(--vt-dim)', lineHeight: 1.7, margin: 0, fontStyle: 'italic' }}>
              Your project details are never shared with third parties.
              We handle all submitted information with care. If required, we are happy to sign an NDA before any discussion.
            </p>
          </div>
        </div>

        {/* ── Right: Form ── */}
        <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '52px' }}>

          {/* Section: About you */}
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.14em', color: 'var(--vt-dim)', textTransform: 'uppercase', marginBottom: '32px', paddingBottom: '14px', borderBottom: '1px solid #E8EBED' }}>
              01 / About you
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px 40px' }}>
              <div id="field-name">
                <label style={labelSt}>Full Name *</label>
                <input
                  type="text"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => { setForm((f) => ({ ...f, name: e.target.value })); setErrors((er) => ({ ...er, name: '' })) }}
                  style={inputSt('name')}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused(null)}
                />
                {errMsg('name')}
              </div>
              <div>
                <label style={labelSt}>Company / Organisation</label>
                <input
                  type="text"
                  placeholder="Optional"
                  value={form.company}
                  onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                  style={inputSt('company')}
                  onFocus={() => setFocused('company')}
                  onBlur={() => setFocused(null)}
                />
              </div>
              <div id="field-email">
                <label style={labelSt}>Email Address *</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => { setForm((f) => ({ ...f, email: e.target.value })); setErrors((er) => ({ ...er, email: '' })) }}
                  style={inputSt('email')}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                />
                {errMsg('email')}
              </div>
              <div>
                <label style={labelSt}>Phone / WhatsApp</label>
                <input
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  style={inputSt('phone')}
                  onFocus={() => setFocused('phone')}
                  onBlur={() => setFocused(null)}
                />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={labelSt}>Country</label>
                <select
                  value={form.country}
                  onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
                  onFocus={() => setFocused('country')}
                  onBlur={() => setFocused(null)}
                  style={{
                    ...inputSt('country'),
                    appearance: 'none',
                    paddingRight: '24px',
                    backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236B7280' strokeWidth='1.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 4px center',
                    cursor: 'pointer',
                  }}
                >
                  <option value="">Select your country…</option>
                  {countries.map((c) => (
                    <option key={c} value={c} style={{ background: 'var(--vt-surface)' }}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Section: Project */}
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.14em', color: 'var(--vt-dim)', textTransform: 'uppercase', marginBottom: '32px', paddingBottom: '14px', borderBottom: '1px solid #E8EBED' }}>
              02 / Your project
            </div>

            {/* Project type */}
            <div style={{ marginBottom: '44px' }}>
              <label style={labelSt}>What are you building?</label>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 300, color: 'var(--vt-dim)', margin: '0 0 16px' }}>
                Select all that apply.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {projectTypes.map((t) => {
                  const sel = selectedTypes.includes(t.id)
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => toggleType(t.id)}
                      style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '9px',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: sel ? 'var(--vt-surface)' : 'var(--vt-dim)',
                        background: sel ? 'var(--vt-fg)' : 'none',
                        border: `1px solid ${sel ? 'var(--vt-fg)' : 'var(--vt-border)'}`,
                        padding: '9px 16px',
                        transition: 'all 0.18s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                      onMouseEnter={(e) => {
                        if (!sel) { e.currentTarget.style.borderColor = 'var(--vt-dim)'; e.currentTarget.style.color = 'var(--vt-fg)' }
                      }}
                      onMouseLeave={(e) => {
                        if (!sel) { e.currentTarget.style.borderColor = 'var(--vt-border)'; e.currentTarget.style.color = 'var(--vt-dim)' }
                      }}
                    >
                      <span style={{ width: '8px', height: '8px', border: `1px solid ${sel ? 'var(--vt-surface)' : 'var(--vt-dim)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '7px', color: 'var(--vt-surface)', flexShrink: 0 }}>
                        {sel && '✓'}
                      </span>
                      {t.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Description */}
            <div id="field-description" style={{ marginBottom: '44px' }}>
              <label style={labelSt}>Project Description *</label>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 300, color: 'var(--vt-dim)', margin: '0 0 14px' }}>
                Describe what you want to build. Include the problem it solves, who uses it, and any features or constraints you have in mind.
              </p>
              <textarea
                rows={7}
                placeholder="Tell us about your project in your own words. You don't need to know the technology — just describe the outcome you're looking for."
                value={form.description}
                onChange={(e) => { setForm((f) => ({ ...f, description: e.target.value })); setErrors((er) => ({ ...er, description: '' })) }}
                style={{
                  width: '100%',
                  background: 'var(--vt-surface)',
                  border: `1px solid ${errors.description ? '#7A3D3D' : focused === 'desc' ? 'var(--vt-dim)' : 'var(--vt-border)'}`,
                  padding: '16px 18px',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '13px',
                  fontWeight: 300,
                  color: 'var(--vt-fg)',
                  lineHeight: 1.75,
                  resize: 'vertical',
                  transition: `border-color ${dur.base}ms ${ease.inOut}`,
                  caretColor: 'var(--vt-fg)',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
                onFocus={() => setFocused('desc')}
                onBlur={() => setFocused(null)}
              />
              {errMsg('description')}
            </div>

            {/* File upload */}
            <div>
              <label style={labelSt}>Attachments</label>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 300, color: 'var(--vt-dim)', margin: '0 0 14px' }}>
                Optional — wireframes, brand assets, reference designs, or briefs.
              </p>
              <input
                ref={fileRef}
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.zip,.fig"
                onChange={(e) => {
                  const files = e.target.files
                  if (files && files.length > 0) {
                    setFileLabel(files.length === 1 ? files[0].name : `${files.length} files selected`)
                  } else {
                    setFileLabel(null)
                  }
                }}
                style={{ display: 'none' }}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '9px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: fileLabel ? 'var(--vt-accent)' : 'var(--vt-dim)',
                  background: 'none',
                  border: `1px solid ${fileLabel ? '#1A2E3A' : 'var(--vt-border)'}`,
                  padding: '12px 20px',
                  transition: 'all 0.18s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
                onMouseEnter={(e) => { if (!fileLabel) { e.currentTarget.style.borderColor = 'var(--vt-dim)'; e.currentTarget.style.color = 'var(--vt-fg)' } }}
                onMouseLeave={(e) => { if (!fileLabel) { e.currentTarget.style.borderColor = 'var(--vt-border)'; e.currentTarget.style.color = 'var(--vt-dim)' } }}
              >
                <span>{fileLabel ? '✓' : '↑'}</span>
                {fileLabel ?? 'Upload Files'}
              </button>
            </div>
          </div>

          {/* Section: Scope */}
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.14em', color: 'var(--vt-dim)', textTransform: 'uppercase', marginBottom: '32px', paddingBottom: '14px', borderBottom: '1px solid #E8EBED' }}>
              03 / Scope &amp; timeline
            </div>

            {/* Budget */}
            <div style={{ marginBottom: '44px' }}>
              <label style={labelSt}>Investment Range</label>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 300, color: 'var(--vt-dim)', margin: '0 0 16px' }}>
                Optional, but helps us recommend the right scope.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', border: '1px solid #E8EBED' }}>
                {budgetRanges.map((r) => {
                  const sel = budget === r.id
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setBudget(sel ? '' : r.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '14px 18px',
                        background: sel ? '#0D1A14' : 'transparent',
                        border: 'none',
                        borderLeft: `2px solid ${sel ? 'var(--vt-accent)' : 'transparent'}`,
                        borderBottom: '1px solid #E8EBED',
                        textAlign: 'left',
                        transition: 'all 0.18s ease',
                        width: '100%',
                        cursor: 'pointer',
                      }}
                      onMouseEnter={(e) => { if (!sel) e.currentTarget.style.background = 'var(--vt-surface)' }}
                      onMouseLeave={(e) => { if (!sel) e.currentTarget.style.background = 'transparent' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <span style={{ width: '12px', height: '12px', border: `1px solid ${sel ? 'var(--vt-accent)' : 'var(--vt-dim)'}`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: `border-color ${dur.base}ms ${ease.inOut}` }}>
                          {sel && <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--vt-accent)', display: 'block' }} />}
                        </span>
                        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: sel ? 400 : 300, color: sel ? 'var(--vt-fg)' : 'var(--vt-muted)', transition: 'color 0.18s' }}>
                          {r.label}
                        </span>
                      </div>
                      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 300, color: 'var(--vt-dim)' }}>
                        {r.sub}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Timeline */}
            <div>
              <label style={labelSt}>Desired Timeline</label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px' }}>
                {timelines.map((t) => {
                  const sel = timeline === t.id
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTimeline(sel ? '' : t.id)}
                      style={{
                        background: sel ? 'var(--vt-surface)' : 'none',
                        border: `1px solid ${sel ? 'var(--vt-dim)' : 'var(--vt-border)'}`,
                        padding: '10px 16px',
                        transition: 'all 0.18s ease',
                        textAlign: 'left',
                      }}
                      onMouseEnter={(e) => { if (!sel) e.currentTarget.style.borderColor = 'var(--vt-dim)' }}
                      onMouseLeave={(e) => { if (!sel) e.currentTarget.style.borderColor = 'var(--vt-border)' }}
                    >
                      <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '14px', letterSpacing: '0.06em', textTransform: 'uppercase', color: sel ? 'var(--vt-fg)' : 'var(--vt-muted)', transition: 'color 0.18s' }}>
                        {t.label}
                      </div>
                      <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', fontWeight: 300, color: 'var(--vt-dim)', marginTop: '2px' }}>
                        {t.sub}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Section: Preferences */}
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.14em', color: 'var(--vt-dim)', textTransform: 'uppercase', marginBottom: '32px', paddingBottom: '14px', borderBottom: '1px solid #E8EBED' }}>
              04 / Preferences
            </div>

            {/* Preferred contact method */}
            <div style={{ marginBottom: '44px' }}>
              <label style={labelSt}>Preferred Contact Method</label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px' }}>
                {contactMethods.map((m) => {
                  const sel = contactMethod === m.id
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setContactMethod(sel ? '' : m.id)}
                      style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '9px',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: sel ? 'var(--vt-surface)' : 'var(--vt-dim)',
                        background: sel ? 'var(--vt-fg)' : 'none',
                        border: `1px solid ${sel ? 'var(--vt-fg)' : 'var(--vt-border)'}`,
                        padding: '9px 16px',
                        transition: 'all 0.18s ease',
                      }}
                      onMouseEnter={(e) => { if (!sel) { e.currentTarget.style.borderColor = 'var(--vt-dim)'; e.currentTarget.style.color = 'var(--vt-fg)' } }}
                      onMouseLeave={(e) => { if (!sel) { e.currentTarget.style.borderColor = 'var(--vt-border)'; e.currentTarget.style.color = 'var(--vt-dim)' } }}
                    >
                      {m.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* NDA + Consent */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* NDA */}
              <button
                type="button"
                onClick={() => setNdaCheck(!ndaCheck)}
                style={{
                  display: 'flex',
                  gap: '14px',
                  alignItems: 'flex-start',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <span
                  style={{
                    width: '16px',
                    height: '16px',
                    border: `1px solid ${ndaCheck ? 'var(--vt-fg)' : 'var(--vt-dim)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '10px',
                    color: 'var(--vt-surface)',
                    background: ndaCheck ? 'var(--vt-fg)' : 'transparent',
                    flexShrink: 0,
                    marginTop: '2px',
                    transition: 'all 0.18s',
                  }}
                >
                  {ndaCheck && '✓'}
                </span>
                <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: 'var(--vt-dim)', lineHeight: 1.6 }}>
                  I'd like to discuss an NDA before sharing project details.
                  <span style={{ display: 'block', fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.06em', color: 'var(--vt-dim)', marginTop: '3px' }}>
                    Optional — we're happy to sign an NDA at any stage.
                  </span>
                </span>
              </button>

              {/* Consent */}
              <div id="field-consent">
                <button
                  type="button"
                  onClick={() => { setConsentCheck(!consentCheck); setErrors((er) => ({ ...er, consent: '' })) }}
                  style={{
                    display: 'flex',
                    gap: '14px',
                    alignItems: 'flex-start',
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  <span
                    style={{
                      width: '16px',
                      height: '16px',
                      border: `1px solid ${errors.consent ? '#7A3D3D' : consentCheck ? 'var(--vt-fg)' : 'var(--vt-dim)'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      color: 'var(--vt-surface)',
                      background: consentCheck ? 'var(--vt-fg)' : 'transparent',
                      flexShrink: 0,
                      marginTop: '2px',
                      transition: 'all 0.18s',
                    }}
                  >
                    {consentCheck && '✓'}
                  </span>
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: 'var(--vt-dim)', lineHeight: 1.6 }}>
                    I understand that Vellum Tech will handle my submitted information with care and will not share it with third parties. *
                  </span>
                </button>
                {errMsg('consent')}
              </div>
            </div>
          </div>

          {/* Submit */}
          <div style={{ borderTop: '1px solid #E8EBED', paddingTop: '40px' }}>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: 'var(--vt-dim)', margin: '0 0 24px', lineHeight: 1.65, fontStyle: 'italic' }}>
              Don't know your technology stack? Leave it blank — we'll recommend the right approach after understanding your goals.
            </p>
            <button
              type="submit"
              disabled={submitting}
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 700,
                fontSize: '12px',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: submitting ? 'var(--vt-dim)' : 'var(--vt-surface)',
                background: submitting ? '#1A1A1A' : 'var(--vt-fg)',
                border: 'none',
                padding: '18px 48px',
                width: '100%',
                transition: 'all 0.22s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                cursor: submitting ? 'default' : 'pointer',
              }}
              onMouseEnter={(e) => { if (!submitting) e.currentTarget.style.opacity = '0.88' }}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              {submitting ? (
                <>
                  <span
                    style={{
                      display: 'inline-block',
                      width: '12px',
                      height: '12px',
                      border: '1px solid #9CA3AF',
                      borderTopColor: 'var(--vt-muted)',
                      borderRadius: '50%',
                      animation: 'spin 0.7s linear infinite',
                    }}
                  />
                  Sending…
                </>
              ) : (
                'Submit Project Inquiry →'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
    </SEO>
  )
}
