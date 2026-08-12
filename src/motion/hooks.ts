// ─────────────────────────────────────────────────────────────────────────────
// Vellum Tech — Motion Hooks
//
// All motion behavior that requires JavaScript.
// CSS-driven animations are preferred; these hooks handle:
//   - Scroll-triggered entrance sequencing
//   - Stagger orchestration for lists and grids
//   - Magnetic cursor pull
//   - Parallax depth layers
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect, useRef, useState, useCallback } from 'react'
import { dur, ease, stagger } from './tokens'

// ── Reduced-motion detection ────────────────────────────────────────────────
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// ── useMotionReveal ─────────────────────────────────────────────────────────
// Attaches an IntersectionObserver to an element and adds `.vt-enter` once
// it crosses into the viewport. Respects reduced-motion.
//
// Usage:
//   const ref = useMotionReveal()
//   <div ref={ref} className="vt-fade-up-init">...</div>
export function useMotionReveal(threshold = 0.12) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (prefersReducedMotion()) {
      el.classList.add('vt-enter')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('vt-enter')
          observer.unobserve(el)
        }
      },
      { threshold },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return ref
}

// ── useStaggerReveal ────────────────────────────────────────────────────────
// Attaches IntersectionObserver to a container and adds `.vt-enter` to each
// child with a CSS-variable stagger delay. Children must already have one of
// the vt-fade-*-init classes.
//
// Usage:
//   const containerRef = useStaggerReveal({ staggerMs: 65 })
//   <ul ref={containerRef}>
//     {items.map(item => <li className="vt-fade-up-init">...</li>)}
//   </ul>
interface StaggerOptions {
  staggerMs?: number
  threshold?: number
  selector?: string   // defaults to direct children
  delayFirst?: number // optional initial delay before first child
}

export function useStaggerReveal({
  staggerMs = stagger.base,
  threshold = 0.08,
  selector,
  delayFirst = 0,
}: StaggerOptions = {}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const container = ref.current
    if (!container) return

    const reduced = prefersReducedMotion()
    const children = selector
      ? Array.from(container.querySelectorAll<HTMLElement>(selector))
      : Array.from(container.children) as HTMLElement[]

    if (reduced) {
      children.forEach((el) => el.classList.add('vt-enter'))
      return
    }

    // Pre-assign stagger delays via inline style
    children.forEach((el, i) => {
      el.style.transitionDelay = `${delayFirst + i * staggerMs}ms`
    })

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          children.forEach((el) => el.classList.add('vt-enter'))
          observer.unobserve(container)
        }
      },
      { threshold },
    )
    observer.observe(container)
    return () => observer.disconnect()
  }, [staggerMs, threshold, selector, delayFirst])

  return ref
}

// ── useMagnetic ─────────────────────────────────────────────────────────────
// Applies a magnetic pull effect to a button/element.
// Returns { ref, style } — spread style onto the element.
//
// Usage:
//   const { ref, style, handlers } = useMagnetic({ strength: 0.3 })
//   <button ref={ref} style={style} {...handlers}>...</button>
interface MagneticOptions {
  strength?: number  // 0–1, pull factor
  scale?: number     // optional scale on hover
}

export function useMagnetic({ strength = 0.28, scale = 1 }: MagneticOptions = {}) {
  const ref = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [pressed, setPressed] = useState(false)

  const onMove = useCallback((e: React.MouseEvent) => {
    if (prefersReducedMotion()) return
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    setOffset({
      x: (e.clientX - rect.left - rect.width / 2) * strength,
      y: (e.clientY - rect.top - rect.height / 2) * strength,
    })
  }, [strength])

  const onLeave = useCallback(() => setOffset({ x: 0, y: 0 }), [])

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${pressed ? 0.96 : scale})`,
    transition: pressed
      ? `transform ${dur.micro}ms ${ease.spring}`
      : `transform ${dur.fast * 1.5}ms ${ease.hover}`,
    willChange: 'transform',
  }

  const handlers = {
    onMouseMove: onMove,
    onMouseLeave: (e: React.MouseEvent) => { onLeave(); setPressed(false) },
    onMouseDown: () => setPressed(true),
    onMouseUp: () => setPressed(false),
  }

  return { ref, style, handlers }
}

// ── useParallax ─────────────────────────────────────────────────────────────
// Subtle depth scroll parallax. Returns a style object with the Y transform.
// Keep depth values small (0.05–0.2) to avoid sea-sickness.
//
// Usage:
//   const parallaxStyle = useParallax(0.08)
//   <div style={parallaxStyle}>...</div>
export function useParallax(depth = 0.08) {
  const [y, setY] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion()) return

    let raf: number
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        setY(window.scrollY * depth)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [depth])

  return {
    transform: `translate3d(0, ${y}px, 0)`,
    willChange: 'transform' as const,
  }
}

// ── useCountUp ──────────────────────────────────────────────────────────────
// Animates a number from 0 to target when `active` flips to true.
// Used for stat tiles on the homepage / dashboard.
//
// Usage:
//   const count = useCountUp(142, 1200, isVisible)
export function useCountUp(target: number, duration: number = dur.crawl, active = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) return
    if (prefersReducedMotion()) { setCount(target); return }

    let raf: number
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, duration, active])

  return count
}

// ── useHoverState ───────────────────────────────────────────────────────────
// Simple hover boolean with optional enter/leave callbacks.
// Avoids CSS :hover limitations in complex compositions.
export function useHoverState(onEnter?: () => void, onLeave?: () => void) {
  const [hovered, setHovered] = useState(false)

  const handlers = {
    onMouseEnter: () => { setHovered(true); onEnter?.() },
    onMouseLeave: () => { setHovered(false); onLeave?.() },
  }

  return { hovered, handlers }
}

// ── usePageReveal ───────────────────────────────────────────────────────────
// Triggers a full-page entrance animation after mount.
// Returns a `ready` boolean — mount your content once `ready` is true.
export function usePageReveal(delayMs = 80) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), delayMs)
    return () => clearTimeout(timer)
  }, [delayMs])

  return ready
}
