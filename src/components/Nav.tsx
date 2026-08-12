import { useState, useEffect, useRef } from 'react'
import type { Page } from '../App'
import { useTheme } from '../hooks/useTheme'
import { dur, ease } from '../motion/tokens'
import ThemeToggle from './ThemeToggle'

interface NavProps {
  page: Page
  navigate: (p: Page) => void
  onOpenCmd?: () => void
}

function LogoMark() {
  return (
    <svg width="26" height="22" viewBox="0 0 48 40" fill="none">
      <line x1="3" y1="1" x2="15" y2="17" stroke="var(--vt-fg)" strokeWidth="1.6" />
      <line x1="15" y1="17" x2="24" y2="38" stroke="var(--vt-fg)" strokeWidth="1.6" />
      <line x1="45" y1="1" x2="33" y2="17" stroke="var(--vt-fg)" strokeWidth="1.6" />
      <line x1="33" y1="17" x2="24" y2="38" stroke="var(--vt-fg)" strokeWidth="1.6" />
      <line x1="3" y1="1" x2="33" y2="17" stroke="var(--vt-fg)" strokeWidth="0.7" opacity="0.22" />
      <line x1="45" y1="1" x2="15" y2="17" stroke="var(--vt-fg)" strokeWidth="0.7" opacity="0.22" />
      <line x1="15" y1="17" x2="33" y2="17" stroke="var(--vt-fg)" strokeWidth="0.7" opacity="0.22" />
      <circle cx="3" cy="1" r="2" fill="var(--vt-accent)" />
      <circle cx="45" cy="1" r="2" fill="var(--vt-accent)" />
      <circle cx="15" cy="17" r="1.8" fill="var(--vt-fg)" />
      <circle cx="33" cy="17" r="1.8" fill="var(--vt-fg)" />
      <circle cx="24" cy="38" r="2" fill="var(--vt-fg)" />
    </svg>
  )
}

const megaServices = [
  { key: 'web',     num: '01', title: 'Web Development',  desc: 'Custom websites, portals & web apps' },
  { key: 'saas',    num: '02', title: 'SaaS Development', desc: 'Platform engineering at scale' },
  { key: 'android', num: '03', title: 'Android Apps',     desc: 'Native Kotlin & Jetpack Compose' },
  { key: 'ios',     num: '04', title: 'iOS Apps',         desc: 'Swift, SwiftUI, App Store ready' },
  { key: 'wp',      num: '05', title: 'WordPress',        desc: 'Custom themes & CMS solutions' },
]

const hubCategories = [
  {
    key: 'guides',
    icon: '≡',
    title: 'Guides',
    sub: 'Plain-language decisions for founders',
    links: ['Website vs Web App', 'Custom vs WordPress', 'Landing vs Full Site', 'When to go custom?'],
    page: 'technology' as Page,
  },
  {
    key: 'technology',
    icon: '◈',
    title: 'Technology',
    sub: 'Every stack we use, explained clearly',
    links: ['Technology Explorer', 'Mobile Development', 'AI Solutions', 'Infrastructure'],
    page: 'technology' as Page,
  },
  {
    key: 'business',
    icon: '◇',
    title: 'Business',
    sub: 'Strategy and product decisions',
    links: ['SEO & GEO Explained', 'Build vs Buy', 'Choosing Your Stack', 'Cost Planning'],
    page: 'technology' as Page,
  },
  {
    key: 'resources',
    icon: '⊞',
    title: 'Resources',
    sub: 'References and quick references',
    links: ['Comparison Tables', 'Glossary', 'Process Overview', 'Site Architecture'],
    page: 'technology' as Page,
  },
]


const companyItems = [
  { key: 'about',   num: '01', title: 'About Vellum',  desc: 'Independent studio since 2024',        page: 'about'   as Page },
  { key: 'process', num: '02', title: 'Our Process',   desc: 'From brief to launch',                  page: 'process' as Page },
  { key: 'team',    num: '03', title: 'The Team',      desc: 'Who builds your product',               page: 'about'   as Page },
]

export default function Nav({ page, navigate, onOpenCmd }: NavProps) {
  const { theme, toggle } = useTheme()
  const [scrolled, setScrolled]         = useState(false)
  const [menuOpen, setMenuOpen]         = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [learnOpen, setLearnOpen]       = useState(false)
  const [companyOpen, setCompanyOpen]   = useState(false)
  const [hoveredSvc, setHoveredSvc]     = useState<string | null>(null)
  const [hoveredLearn, setHoveredLearn] = useState<string | null>(null)
  const [hoveredCo, setHoveredCo]       = useState<string | null>(null)
  const sTimer                          = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const lTimer                          = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const cTimer                          = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const logTimer                        = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const [loginOpen, setLoginOpen]       = useState(false)

  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [mobileLearnOpen, setMobileLearnOpen]       = useState(false)
  const [mobileCompanyOpen, setMobileCompanyOpen]   = useState(false)
  const [mobileLoginOpen, setMobileLoginOpen]       = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (p: Page) => {
    navigate(p)
    setMenuOpen(false)
    setServicesOpen(false)
    setLearnOpen(false)
    setCompanyOpen(false)
    setLoginOpen(false)
    if (sTimer.current) clearTimeout(sTimer.current)
    if (lTimer.current) clearTimeout(lTimer.current)
    if (cTimer.current) clearTimeout(cTimer.current)
    if (logTimer.current) clearTimeout(logTimer.current)
  }

  const openSvc = () => { if (sTimer.current) clearTimeout(sTimer.current); setServicesOpen(true); setLearnOpen(false); setCompanyOpen(false); setLoginOpen(false) }
  const closeSvc = () => { sTimer.current = setTimeout(() => setServicesOpen(false), 200) }

  const openLearn = () => { if (lTimer.current) clearTimeout(lTimer.current); setLearnOpen(true); setServicesOpen(false); setCompanyOpen(false); setLoginOpen(false) }
  const closeLearn = () => { lTimer.current = setTimeout(() => setLearnOpen(false), 200) }

  const openCo = () => { if (cTimer.current) clearTimeout(cTimer.current); setCompanyOpen(true); setServicesOpen(false); setLearnOpen(false); setLoginOpen(false) }
  const closeCo = () => { cTimer.current = setTimeout(() => setCompanyOpen(false), 200) }

  const openLogin = () => { if (logTimer.current) clearTimeout(logTimer.current); setLoginOpen(true); setServicesOpen(false); setLearnOpen(false); setCompanyOpen(false) }
  const closeLogin = () => { logTimer.current = setTimeout(() => setLoginOpen(false), 200) }

  const navH = scrolled ? '54px' : '62px'

  const isLearnActive   = page === 'technology'
  const isCompanyActive = page === 'about' || page === 'process' || page === 'team'

  const megaBg     = 'var(--vt-mega-bg)'
  const megaBorder = 'var(--vt-mega-border)'

  const navBtnStyle = (active: boolean): React.CSSProperties => ({
    background: 'none',
    border: 'none',
    padding: '4px 0',
    fontFamily: 'Inter, sans-serif',
    fontSize: '11px',
    fontWeight: 500,
    letterSpacing: '0.09em',
    textTransform: 'uppercase',
    color: active ? 'var(--vt-fg)' : 'var(--vt-muted)',
    cursor: 'pointer',
    transition: `color ${dur.fast}ms ${ease.hover}`,
  })

  return (
    <>
      {/* ── Main nav bar ── */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 200,
          background: scrolled ? 'var(--vt-nav-bg)' : 'var(--vt-nav-bg-top)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: `1px solid ${scrolled ? 'var(--vt-border)' : 'transparent'}`,
          transition: `background ${dur.base}ms ${ease.inOut}, border-color ${dur.base}ms ${ease.inOut}, box-shadow ${dur.base}ms ${ease.inOut}`,
          boxShadow: scrolled ? '0 1px 0 rgba(0,0,0,0.4)' : 'none',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 40px',
            height: navH,
            maxWidth: '1440px',
            margin: '0 auto',
            transition: `height ${dur.base}ms ${ease.out}`,
          }}
        >
          {/* Logo */}
          <button
            onClick={() => go('home')}
            style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'none', border: 'none', padding: 0, cursor: 'pointer', transition: 'opacity 0.2s', flexShrink: 0 }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.7')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
          >
            <LogoMark />
            <span style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '14px', letterSpacing: '0.2em', color: 'var(--vt-fg)', textTransform: 'uppercase' }}>
              Vellum Tech
            </span>
          </button>

          {/* Center nav — absolute centered */}
          <div
            className="nav-center"
            style={{ display: 'flex', gap: '32px', alignItems: 'center', position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}
          >
            {/* Work */}
            <button
              onClick={() => go('work')}
              style={navBtnStyle(page === 'work')}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--vt-fg)')}
              onMouseLeave={(e) => { if (page !== 'work') e.currentTarget.style.color = 'var(--vt-muted)' }}
            >
              <span className={`nav-link-inner${page === 'work' ? ' active' : ''}`}>Work</span>
            </button>

            {/* Services ▼ */}
            <div style={{ position: 'relative' }} onMouseEnter={openSvc} onMouseLeave={closeSvc}>
              <button
                onClick={() => go('services')}
                style={{ ...navBtnStyle(page === 'services'), display: 'flex', alignItems: 'center', gap: '4px' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--vt-fg)')}
                onMouseLeave={(e) => { if (page !== 'services') e.currentTarget.style.color = 'var(--vt-muted)' }}
              >
                <span className={`nav-link-inner${page === 'services' ? ' active' : ''}`}>Services</span>
                <span style={{ fontSize: '8px', opacity: 0.35, transition: `transform ${dur.fast}ms ${ease.hover}`, transform: servicesOpen ? 'rotate(180deg)' : 'none', display: 'inline-block', marginTop: '1px' }}>▾</span>
              </button>
            </div>

            {/* Knowledge Hub ▼ */}
            <div style={{ position: 'relative' }} onMouseEnter={openLearn} onMouseLeave={closeLearn}>
              <button
                onClick={() => go('technology')}
                style={{ ...navBtnStyle(isLearnActive), display: 'flex', alignItems: 'center', gap: '4px' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--vt-fg)')}
                onMouseLeave={(e) => { if (!isLearnActive) e.currentTarget.style.color = 'var(--vt-muted)' }}
              >
                <span className={`nav-link-inner${isLearnActive ? ' active' : ''}`}>Knowledge Hub</span>
                <span style={{ fontSize: '8px', opacity: 0.35, transition: `transform ${dur.fast}ms ${ease.hover}`, transform: learnOpen ? 'rotate(180deg)' : 'none', display: 'inline-block', marginTop: '1px' }}>▾</span>
              </button>
            </div>

            {/* Company ▼ */}
            <div style={{ position: 'relative' }} onMouseEnter={openCo} onMouseLeave={closeCo}>
              <button
                onClick={() => go('about')}
                style={{ ...navBtnStyle(isCompanyActive), display: 'flex', alignItems: 'center', gap: '4px' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--vt-fg)')}
                onMouseLeave={(e) => { if (!isCompanyActive) e.currentTarget.style.color = 'var(--vt-muted)' }}
              >
                <span className={`nav-link-inner${isCompanyActive ? ' active' : ''}`}>Company</span>
                <span style={{ fontSize: '8px', opacity: 0.35, transition: `transform ${dur.fast}ms ${ease.hover}`, transform: companyOpen ? 'rotate(180deg)' : 'none', display: 'inline-block', marginTop: '1px' }}>▾</span>
              </button>
            </div>
          </div>

          {/* Right side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexShrink: 0 }}>
            {/* Login Dropdown */}
            <div style={{ position: 'relative' }} onMouseEnter={openLogin} onMouseLeave={closeLogin} className="nav-hide-mobile">
              <button
                onClick={() => go('auth')}
                style={{ ...navBtnStyle(false), display: 'flex', alignItems: 'center', gap: '4px' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--vt-fg)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--vt-muted)')}
              >
                <span className="nav-link-inner">Portal Login</span>
                <span style={{ fontSize: '8px', opacity: 0.35, transition: `transform ${dur.fast}ms ${ease.hover}`, transform: loginOpen ? 'rotate(180deg)' : 'none', display: 'inline-block', marginTop: '1px' }}>▾</span>
              </button>
              
              {/* Login Dropdown Menu */}
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  width: '260px',
                  background: 'var(--vt-nav-bg)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid var(--vt-border)',
                  borderTop: 'none',
                  padding: '8px',
                  pointerEvents: loginOpen ? 'all' : 'none',
                  opacity: loginOpen ? 1 : 0,
                  transform: loginOpen ? 'translateY(0)' : 'translateY(-4px)',
                  transition: `opacity ${dur.fast}ms ${ease.hover}, transform ${dur.fast}ms ${ease.out}`,
                  boxShadow: '0 12px 40px rgba(0,0,0,0.12)',
                  zIndex: 201,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px'
                }}
              >
                <div style={{ padding: '8px 12px', fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.14em', color: 'var(--vt-dim)', textTransform: 'uppercase' }}>
                  Client Portal
                </div>
                <button
                  onClick={() => { setLoginOpen(false); go('auth') }}
                  style={{ textAlign: 'left', background: 'none', border: 'none', padding: '10px 12px', fontFamily: 'Inter, sans-serif', fontSize: '13px', color: 'var(--vt-fg)', cursor: 'pointer', borderRadius: '4px', transition: `background ${dur.fast}ms ${ease.hover}` }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(61,122,95,0.06)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  Login as Client
                </button>
                <button
                  onClick={() => { setLoginOpen(false); go('auth') }}
                  style={{ textAlign: 'left', background: 'none', border: 'none', padding: '10px 12px', fontFamily: 'Inter, sans-serif', fontSize: '13px', color: 'var(--vt-fg)', cursor: 'pointer', borderRadius: '4px', transition: `background ${dur.fast}ms ${ease.hover}` }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(61,122,95,0.06)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  Register as Client
                </button>
                <button
                  onClick={() => { setLoginOpen(false); go('auth') }}
                  style={{ textAlign: 'left', background: 'none', border: 'none', padding: '10px 12px', fontFamily: 'Inter, sans-serif', fontSize: '13px', color: 'var(--vt-fg)', cursor: 'pointer', borderRadius: '4px', transition: `background ${dur.fast}ms ${ease.hover}`, display: 'flex', alignItems: 'center', gap: '8px' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(61,122,95,0.06)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                  Login with Google
                </button>
                <div style={{ height: '1px', background: 'var(--vt-border-mid)', margin: '4px 0' }} />
                <div style={{ padding: '8px 12px', fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.14em', color: 'var(--vt-dim)', textTransform: 'uppercase' }}>
                  Developer Portal
                </div>
                <button
                  onClick={() => { setLoginOpen(false); go('dev-auth') }}
                  style={{ textAlign: 'left', background: 'none', border: 'none', padding: '10px 12px', fontFamily: 'Inter, sans-serif', fontSize: '13px', color: 'var(--vt-fg)', cursor: 'pointer', borderRadius: '4px', transition: `background ${dur.fast}ms ${ease.hover}` }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(61,122,95,0.06)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  Login as Developer
                </button>
              </div>
            </div>

            {/* Theme toggle — animated crescent ↔ circle */}
            <ThemeToggle className="nav-hide-mobile" />

            {/* Start a Project CTA */}
            <button
              onClick={() => go('contact')}
              className="nav-hide-mobile"
              style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--vt-cta-fg)', background: 'var(--vt-cta-bg)', border: '1px solid var(--vt-cta-bg)', padding: '9px 22px', cursor: 'pointer', transition: 'background 0.2s ease, color 0.2s ease, border-color 0.2s ease, transform 0.18s ease', whiteSpace: 'nowrap' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--vt-accent)'; e.currentTarget.style.borderColor = 'var(--vt-accent)'; e.currentTarget.style.color = '#EDECE7'; e.currentTarget.style.transform = 'translateY(-1px)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--vt-cta-bg)'; e.currentTarget.style.borderColor = 'var(--vt-cta-bg)'; e.currentTarget.style.color = 'var(--vt-cta-fg)'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              Start a Project ↗
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="nav-hamburger"
              style={{ display: 'none', flexDirection: 'column', gap: '5px', background: 'none', border: 'none', padding: '4px', cursor: 'pointer' }}
              aria-label="Toggle menu"
            >
              <span style={{ display: 'block', width: '22px', height: '1.5px', background: 'var(--vt-fg)', transition: `transform ${dur.base}ms ${ease.inOut}`, transform: menuOpen ? 'rotate(45deg) translateY(3px)' : 'none' }} />
              <span style={{ display: 'block', width: '22px', height: '1.5px', background: 'var(--vt-fg)', transition: `transform ${dur.base}ms ${ease.inOut}`, transform: menuOpen ? 'rotate(-45deg) translateY(-3px)' : 'none' }} />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Services Mega Dropdown ── */}
      <div
        onMouseEnter={() => { if (sTimer.current) clearTimeout(sTimer.current) }}
        onMouseLeave={closeSvc}
        style={{
          position: 'fixed',
          top: navH,
          left: 0,
          right: 0,
          zIndex: 199,
          background: megaBg,
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderBottom: `1px solid ${megaBorder}`,
          pointerEvents: servicesOpen ? 'all' : 'none',
          opacity: servicesOpen ? 1 : 0,
          transform: servicesOpen ? 'translateY(0)' : 'translateY(-8px)',
          transition: `opacity ${dur.fast}ms ${ease.hover}, transform ${dur.fast}ms ${ease.out}, top ${dur.base}ms ${ease.out}`,
        }}
      >
        <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 40px', display: 'grid', gridTemplateColumns: '1fr auto', gap: '64px', alignItems: 'stretch' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)' }}>
            {megaServices.map((s, i) => (
              <button
                key={s.key}
                onClick={() => go('services')}
                onMouseEnter={() => setHoveredSvc(s.key)}
                onMouseLeave={() => setHoveredSvc(null)}
                style={{
                  background: hoveredSvc === s.key ? 'rgba(61,122,95,0.08)' : 'transparent',
                  border: 'none',
                  borderTop: `1px solid ${megaBorder}`,
                  borderBottom: `1px solid ${megaBorder}`,
                  borderLeft: i > 0 ? `1px solid ${megaBorder}` : 'none',
                  padding: '32px 24px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: `background ${dur.fast}ms ${ease.hover}`,
                }}
              >
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: hoveredSvc === s.key ? 'var(--vt-accent)' : 'var(--vt-dim)', marginBottom: '14px', transition: `color ${dur.fast}ms ${ease.hover}` }}>
                  {s.num}
                </div>
                <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '17px', letterSpacing: '0.04em', textTransform: 'uppercase', color: hoveredSvc === s.key ? 'var(--vt-fg)' : 'var(--vt-dim)', marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px', transition: `color ${dur.fast}ms ${ease.hover}` }}>
                  {s.title}
                  <span style={{ opacity: hoveredSvc === s.key ? 1 : 0, transition: `opacity ${dur.fast}ms ${ease.hover}`, fontSize: '12px', flexShrink: 0, marginTop: '2px', color: 'var(--vt-accent)' }}>↗</span>
                </div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: 'var(--vt-dim)', lineHeight: 1.5 }}>
                  {s.desc}
                </div>
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '16px', padding: '32px 0', minWidth: '180px' }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.12em', color: 'var(--vt-dim)', textTransform: 'uppercase' }}>
              Ready to build?
            </div>
            <button
              onClick={() => go('contact')}
              style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--vt-cta-fg)', background: 'var(--vt-cta-bg)', border: 'none', padding: '14px 22px', whiteSpace: 'nowrap', cursor: 'pointer', transition: `opacity ${dur.fast}ms ${ease.hover}` }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.84')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              Start a Project ↗
            </button>
            <button
              onClick={() => go('services')}
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 400, letterSpacing: '0.04em', color: 'var(--vt-dim)', background: 'none', border: 'none', padding: '0', textAlign: 'left', cursor: 'pointer', transition: `color ${dur.fast}ms ${ease.hover}` }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--vt-fg)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--vt-dim)')}
            >
              View all services →
            </button>
          </div>
        </div>
      </div>

      {/* ── Knowledge Hub Mega Dropdown ── */}
      <div
        onMouseEnter={() => { if (lTimer.current) clearTimeout(lTimer.current) }}
        onMouseLeave={closeLearn}
        style={{
          position: 'fixed',
          top: navH,
          left: 0,
          right: 0,
          zIndex: 199,
          background: megaBg,
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderBottom: `1px solid ${megaBorder}`,
          pointerEvents: learnOpen ? 'all' : 'none',
          opacity: learnOpen ? 1 : 0,
          transform: learnOpen ? 'translateY(0)' : 'translateY(-8px)',
          transition: `opacity ${dur.fast}ms ${ease.hover}, transform ${dur.fast}ms ${ease.out}, top ${dur.base}ms ${ease.out}`,
        }}
      >
        <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 40px' }}>
          <div style={{ padding: '20px 0 0', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: `1px solid ${megaBorder}` }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.14em', color: 'var(--vt-dim)', textTransform: 'uppercase', paddingBottom: '20px' }}>
              Knowledge Hub — learn how software works before you build it
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {hubCategories.map((cat, i) => (
              <button
                key={cat.key}
                onClick={() => go(cat.page)}
                onMouseEnter={() => setHoveredLearn(cat.key)}
                onMouseLeave={() => setHoveredLearn(null)}
                style={{
                  background: hoveredLearn === cat.key ? 'rgba(61,122,95,0.06)' : 'transparent',
                  border: 'none',
                  borderLeft: i > 0 ? `1px solid ${megaBorder}` : 'none',
                  padding: '28px 24px 32px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: `background ${dur.fast}ms ${ease.hover}`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '15px', color: hoveredLearn === cat.key ? 'var(--vt-accent)' : 'var(--vt-dim)', transition: `color ${dur.fast}ms ${ease.hover}`, lineHeight: 1 }}>{cat.icon}</span>
                  <span style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '16px', letterSpacing: '0.06em', textTransform: 'uppercase', color: hoveredLearn === cat.key ? 'var(--vt-fg)' : 'var(--vt-muted)', transition: `color ${dur.fast}ms ${ease.hover}` }}>
                    {cat.title}
                  </span>
                </div>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 300, color: 'var(--vt-dim)', lineHeight: 1.5, margin: '0 0 18px' }}>
                  {cat.sub}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {cat.links.map((link) => (
                    <div key={link} style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: hoveredLearn === cat.key ? 'var(--vt-muted)' : 'var(--vt-border-mid)', display: 'flex', alignItems: 'center', gap: '6px', transition: `color ${dur.fast}ms ${ease.hover}` }}>
                      <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: hoveredLearn === cat.key ? 'var(--vt-accent)' : 'var(--vt-dim)', flexShrink: 0, display: 'inline-block', transition: 'background 0.18s' }} />
                      {link}
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: '20px', fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.08em', color: hoveredLearn === cat.key ? 'var(--vt-accent)' : 'var(--vt-border-mid)', transition: `color ${dur.fast}ms ${ease.hover}` }}>
                  Explore {cat.title} →
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Company Dropdown ── */}
      <div
        onMouseEnter={() => { if (cTimer.current) clearTimeout(cTimer.current) }}
        onMouseLeave={closeCo}
        style={{
          position: 'fixed',
          top: navH,
          left: 0,
          right: 0,
          zIndex: 199,
          background: megaBg,
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderBottom: `1px solid ${megaBorder}`,
          pointerEvents: companyOpen ? 'all' : 'none',
          opacity: companyOpen ? 1 : 0,
          transform: companyOpen ? 'translateY(0)' : 'translateY(-8px)',
          transition: `opacity ${dur.fast}ms ${ease.hover}, transform ${dur.fast}ms ${ease.out}, top ${dur.base}ms ${ease.out}`,
        }}
      >
        <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 40px', display: 'grid', gridTemplateColumns: '1fr auto', gap: '64px', alignItems: 'stretch' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {companyItems.map((s, i) => (
              <button
                key={s.key}
                onClick={() => go(s.page)}
                onMouseEnter={() => setHoveredCo(s.key)}
                onMouseLeave={() => setHoveredCo(null)}
                style={{
                  background: hoveredCo === s.key ? 'rgba(61,122,95,0.08)' : 'transparent',
                  border: 'none',
                  borderTop: `1px solid ${megaBorder}`,
                  borderBottom: `1px solid ${megaBorder}`,
                  borderLeft: i > 0 ? `1px solid ${megaBorder}` : 'none',
                  padding: '32px 28px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: `background ${dur.fast}ms ${ease.hover}`,
                }}
              >
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: hoveredCo === s.key ? 'var(--vt-accent)' : 'var(--vt-dim)', marginBottom: '14px', transition: `color ${dur.fast}ms ${ease.hover}` }}>
                  {s.num}
                </div>
                <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '17px', letterSpacing: '0.04em', textTransform: 'uppercase', color: hoveredCo === s.key ? 'var(--vt-fg)' : 'var(--vt-dim)', marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px', transition: `color ${dur.fast}ms ${ease.hover}` }}>
                  {s.title}
                  <span style={{ opacity: hoveredCo === s.key ? 1 : 0, transition: `opacity ${dur.fast}ms ${ease.hover}`, fontSize: '12px', flexShrink: 0, marginTop: '2px', color: 'var(--vt-accent)' }}>↗</span>
                </div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: 'var(--vt-dim)', lineHeight: 1.5 }}>
                  {s.desc}
                </div>
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '16px', padding: '32px 0', minWidth: '180px' }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.12em', color: 'var(--vt-dim)', textTransform: 'uppercase' }}>
              Work with us
            </div>
            <button
              onClick={() => go('contact')}
              style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--vt-cta-fg)', background: 'var(--vt-cta-bg)', border: 'none', padding: '14px 22px', whiteSpace: 'nowrap', cursor: 'pointer', transition: `opacity ${dur.fast}ms ${ease.hover}` }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.84')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              Start a Project ↗
            </button>
            <button
              onClick={() => go('about')}
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 400, letterSpacing: '0.04em', color: 'var(--vt-dim)', background: 'none', border: 'none', padding: '0', textAlign: 'left', cursor: 'pointer', transition: `color ${dur.fast}ms ${ease.hover}` }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--vt-fg)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--vt-dim)')}
            >
              Learn about us →
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile full-screen menu ── */}
      {menuOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 198,
            background: 'var(--vt-bg)',
            overflowY: 'auto',
            paddingTop: navH,
            animation: 'fadeBlur 0.2s ease both',
          }}
        >
          <div style={{ padding: '32px 28px', display: 'flex', flexDirection: 'column', gap: '0' }}>
            {[
              { label: 'Work', p: 'work' as Page },
              { label: 'Services', p: 'services' as Page, hasChildren: true, childrenKey: 'services' },
              { label: 'Knowledge Hub', p: 'technology' as Page, hasChildren: true, childrenKey: 'learn' },
              { label: 'Company', p: 'about' as Page, hasChildren: true, childrenKey: 'company' },
              { label: 'Client Login', p: 'auth' as Page, hasChildren: true, childrenKey: 'login' },
            ].map((item) => {
              const isServicesGroup = item.childrenKey === 'services'
              const isLearnGroup    = item.childrenKey === 'learn'
              const isCompanyGroup  = item.childrenKey === 'company'
              const isLoginGroup    = item.childrenKey === 'login'
              const isExpanded      = isServicesGroup ? mobileServicesOpen : (isLearnGroup ? mobileLearnOpen : (isCompanyGroup ? mobileCompanyOpen : (isLoginGroup ? mobileLoginOpen : false)))
              const companyChildren = companyItems.map(c => ({ label: c.title, page: c.page }))
              return (
                <div key={item.label} style={{ borderBottom: '1px solid var(--vt-border)' }}>
                  <button
                    onClick={() => {
                      if (item.hasChildren) {
                        if (isServicesGroup) setMobileServicesOpen(!mobileServicesOpen)
                        else if (isLearnGroup) setMobileLearnOpen(!mobileLearnOpen)
                        else if (isCompanyGroup) setMobileCompanyOpen(!mobileCompanyOpen)
                        else if (isLoginGroup) setMobileLoginOpen(!mobileLoginOpen)
                      } else {
                        go(item.p)
                      }
                    }}
                    style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', padding: '20px 0', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '24px', letterSpacing: '0.08em', textTransform: 'uppercase', color: page === item.p ? 'var(--vt-fg)' : 'var(--vt-dim)', textAlign: 'left', cursor: 'pointer' }}
                  >
                    {item.label}
                    {item.hasChildren && <span style={{ fontSize: '14px', transform: isExpanded ? 'rotate(180deg)' : 'none', transition: `transform ${dur.fast}ms ${ease.hover}`, opacity: 0.4 }}>▾</span>}
                  </button>
                  {item.hasChildren && isExpanded && (
                    <div style={{ paddingBottom: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {(isServicesGroup
                        ? megaServices.map(s => ({ label: s.title, page: 'services' as Page }))
                        : isLearnGroup
                          ? hubCategories.map(l => ({ label: l.title, page: l.page }))
                          : companyChildren
                      ).map((child) => (
                        <button
                          key={child.label}
                          onClick={() => go(child.page)}
                          style={{ background: 'none', border: 'none', padding: '8px 0', fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300, color: 'var(--vt-muted)', textAlign: 'left', cursor: 'pointer', transition: `color ${dur.fast}ms ${ease.hover}` }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--vt-fg)')}
                          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--vt-muted)')}
                        >
                          → {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
            <div style={{ marginTop: '32px' }}>
              <button
                onClick={() => go('contact')}
                style={{ width: '100%', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '16px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--vt-cta-fg)', background: 'var(--vt-cta-bg)', border: 'none', padding: '18px 28px', textAlign: 'center', cursor: 'pointer', transition: 'opacity 0.18s' }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.84')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
              >
                Start a Project ↗
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
