// ─────────────────────────────────────────────────────────────────────────────
// Vellum Tech — Motion Primitive Components
//
// Thin, purpose-built wrappers that wire the motion system to the DOM.
// These are NOT design components — they carry no visual styles beyond motion.
// Use them to wrap any content that needs entrance, stagger, or interaction.
// ─────────────────────────────────────────────────────────────────────────────
import React, { useRef, useEffect, useState } from 'react'
import { useMotionReveal, useStaggerReveal, useMagnetic, prefersReducedMotion } from './hooks'
import { dur, ease } from './tokens'

type AsProp = React.ElementType

// ── MotionReveal ─────────────────────────────────────────────────────────────
// Wraps any element and reveals it when it enters the viewport.
// variant controls the entrance style.
//
// Usage:
//   <MotionReveal variant="up" delay={200}>
//     <p>Content that fades up on scroll.</p>
//   </MotionReveal>
interface MotionRevealProps {
  children: React.ReactNode
  variant?: 'up' | 'left' | 'fade' | 'scale'
  delay?: number
  threshold?: number
  className?: string
  as?: React.ElementType
}

const variantClass: Record<NonNullable<MotionRevealProps['variant']>, string> = {
  up:    'vt-fade-up-init',
  left:  'vt-fade-left-init',
  fade:  'vt-fade-init',
  scale: 'vt-scale-init',
}

export function MotionReveal({
  children,
  variant = 'up',
  delay = 0,
  threshold = 0.12,
  className = '',
  as: Component = 'div',
}: MotionRevealProps) {
  const ref = useMotionReveal(threshold)

  const delayStyle: React.CSSProperties = delay
    ? { transitionDelay: `${delay}ms` }
    : {}

  return (
    <Component
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`${variantClass[variant]} ${className}`}
      style={delayStyle}
    >
      {children}
    </Component>
  )
}

// ── StaggerGroup ─────────────────────────────────────────────────────────────
// Container that observes viewport entry and cascades .vt-enter onto children.
// Children must have a vt-*-init class — use StaggerItem for the common case.
//
// Usage:
//   <StaggerGroup staggerMs={70}>
//     {items.map(item => (
//       <StaggerItem key={item.id}>...</StaggerItem>
//     ))}
//   </StaggerGroup>
interface StaggerGroupProps {
  children: React.ReactNode
  staggerMs?: number
  delayFirst?: number
  threshold?: number
  className?: string
  style?: React.CSSProperties
  as?: React.ElementType
}

export function StaggerGroup({
  children,
  staggerMs = 65,
  delayFirst = 0,
  threshold = 0.08,
  className = '',
  style,
  as: Component = 'div',
}: StaggerGroupProps) {
  const ref = useStaggerReveal({ staggerMs, threshold, delayFirst })

  return (
    <Component
      ref={ref as React.RefObject<HTMLDivElement>}
      className={className}
      style={style}
    >
      {children}
    </Component>
  )
}

// ── StaggerItem ───────────────────────────────────────────────────────────────
// Individual item inside a StaggerGroup. Sets the default entrance variant.
interface StaggerItemProps {
  children: React.ReactNode
  variant?: 'up' | 'left' | 'fade' | 'scale'
  className?: string
  as?: React.ElementType
  style?: React.CSSProperties
}

export function StaggerItem({
  children,
  variant = 'up',
  className = '',
  as: Component = 'div',
  style,
}: StaggerItemProps) {
  return (
    <Component className={`${variantClass[variant]} ${className}`} style={style}>
      {children}
    </Component>
  )
}

// ── MotionCard ────────────────────────────────────────────────────────────────
// Card that reveals on scroll + has consistent hover lift behaviour.
// Pass all layout/visual styles via className and style — this adds only motion.
interface MotionCardProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  onClick?: () => void
  as?: React.ElementType
  delay?: number
}

export function MotionCard({
  children,
  className = '',
  style,
  onClick,
  as: Component = 'div',
  delay = 0,
}: MotionCardProps) {
  const ref = useMotionReveal(0.1)

  return (
    <Component
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`vt-fade-up-init vt-card-hover ${className}`}
      style={{ transitionDelay: delay ? `${delay}ms` : undefined, ...style }}
      onClick={onClick}
    >
      {children}
    </Component>
  )
}

// ── MagneticButton ────────────────────────────────────────────────────────────
// Primary CTA button with magnetic pull and press feedback.
// Intentionally generic — pass children for label/icon content.
interface MagneticButtonProps {
  children: React.ReactNode
  onClick?: () => void
  className?: string
  style?: React.CSSProperties
  type?: 'button' | 'submit'
  disabled?: boolean
  'aria-label'?: string
}

export function MagneticButton({
  children,
  onClick,
  className = '',
  style,
  type = 'button',
  disabled,
  'aria-label': ariaLabel,
}: MagneticButtonProps) {
  const { style: magneticStyle, handlers } = useMagnetic({ strength: 0.28 })

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`vt-focus ${className}`}
      style={{ ...magneticStyle, ...style }}
      {...handlers}
    >
      {children}
    </button>
  )
}

// ── AnimatedCounter ───────────────────────────────────────────────────────────
// Number that counts up when it enters the viewport.
// Used for stat tiles, KPIs.
interface AnimatedCounterProps {
  value: number
  duration?: number
  suffix?: string
  prefix?: string
  className?: string
  style?: React.CSSProperties
}

export function AnimatedCounter({
  value,
  duration = 1100,
  suffix = '',
  prefix = '',
  className = '',
  style,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [count, setCount] = useState(0)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (prefersReducedMotion()) {
      setCount(value)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [value])

  useEffect(() => {
    if (!active) return
    let raf: number
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.round(eased * value))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, value, duration])

  return (
    <span ref={ref} className={className} style={style}>
      {prefix}{count}{suffix}
    </span>
  )
}

// ── LineReveal ────────────────────────────────────────────────────────────────
// Horizontal rule that draws in from the left on scroll.
interface LineRevealProps {
  style?: React.CSSProperties
  className?: string
  delay?: number
}

export function LineReveal({ style, className = '', delay = 0 }: LineRevealProps) {
  const ref = useMotionReveal(0.3)

  return (
    <hr
      ref={ref as React.RefObject<HTMLHRElement>}
      className={`vt-fade-init ${className}`}
      style={{
        border: 'none',
        height: '1px',
        background: `linear-gradient(90deg, transparent, var(--vt-border) 20%, var(--vt-border) 80%, transparent)`,
        transform: 'scaleX(0)',
        transformOrigin: 'left',
        transitionDelay: delay ? `${delay}ms` : undefined,
        ...style,
      }}
    />
  )
}

// ── MotionSection ─────────────────────────────────────────────────────────────
// Top-level section wrapper. Reveals on scroll with a gentle fade-up.
// Replace raw <section> tags for consistent section entrance behaviour.
interface MotionSectionProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  id?: string
  delay?: number
  threshold?: number
}

export function MotionSection({
  children,
  className = '',
  style,
  id,
  delay = 0,
  threshold = 0.06,
}: MotionSectionProps) {
  const ref = useMotionReveal(threshold)

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id={id}
      className={`vt-fade-up-init ${className}`}
      style={{ transitionDelay: delay ? `${delay}ms` : undefined, ...style }}
    >
      {children}
    </section>
  )
}

// ── Tooltip ───────────────────────────────────────────────────────────────────
// Simple tooltip that uses the motion system's fade-up entrance.
interface TooltipProps {
  content: string
  children: React.ReactNode
  position?: 'top' | 'bottom' | 'left' | 'right'
}

export function Tooltip({ content, children, position = 'top' }: TooltipProps) {
  const [visible, setVisible] = useState(false)
  const [show, setShow] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const enter = () => {
    clearTimeout(timer.current)
    setVisible(true)
    timer.current = setTimeout(() => setShow(true), 10)
  }
  const leave = () => {
    setShow(false)
    timer.current = setTimeout(() => setVisible(false), dur.fast)
  }

  const positionStyle: Record<string, React.CSSProperties> = {
    top:    { bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '8px' },
    bottom: { top: '100%',   left: '50%', transform: 'translateX(-50%)', marginTop: '8px' },
    left:   { right: '100%', top: '50%',  transform: 'translateY(-50%)', marginRight: '8px' },
    right:  { left: '100%',  top: '50%',  transform: 'translateY(-50%)', marginLeft: '8px' },
  }

  return (
    <span style={{ position: 'relative', display: 'inline-flex' }} onMouseEnter={enter} onMouseLeave={leave}>
      {children}
      {visible && (
        <span
          role="tooltip"
          style={{
            position: 'absolute',
            zIndex: 9000,
            background: 'var(--vt-fg)',
            color: 'var(--vt-bg)',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '10px',
            letterSpacing: '0.06em',
            padding: '6px 10px',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            opacity: show ? 1 : 0,
            transform: show ? 'none' : 'translateY(4px)',
            transition: `opacity ${dur.fast}ms ${ease.hover}, transform ${dur.fast}ms ${ease.hover}`,
            ...positionStyle[position],
          }}
        >
          {content}
        </span>
      )}
    </span>
  )
}
