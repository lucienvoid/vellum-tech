import { useEffect, useRef } from 'react'

// ── Premium circular cursor ───────────────────────────────────────────────────
// Ring: thin 20px circle, trails cursor with tight lerp for spring feel
// Dot: 4px solid, snaps to exact mouse position with no lag
// Colors: CSS variables — adapts instantly to dark/light theme
// States: default, hover, button (magnetic), link, card, input, loading, drag

export default function Cursor() {
  const dotRef   = useRef<HTMLDivElement>(null)
  const ringRef  = useRef<HTMLDivElement>(null)
  const notchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return

    document.body.classList.add('custom-cursor')

    const mouse  = { x: -200, y: -200 }
    const ring   = { x: -200, y: -200 }
    let raf: number
    let spinning   = false
    let rotation   = 0
    let cursorVisible = false

    // ── Position loop — tight lerp gives spring-like feel without lag ──────
    const tick = () => {
      // lerp 0.14 — controlled trailing, feels precise rather than twitchy
      ring.x += (mouse.x - ring.x) * 0.14
      ring.y += (mouse.y - ring.y) * 0.14

      if (ringRef.current) {
        if (spinning) rotation = (rotation + 2.4) % 360
        const extra = ringRef.current.dataset.extra || ''
        ringRef.current.style.transform =
          `translate3d(${ring.x}px,${ring.y}px,0) translate(-50%,-50%) rotate(${rotation}deg)${extra}`
      }

      raf = requestAnimationFrame(tick)
    }

    const show = (v: boolean) => {
      cursorVisible = v
      if (dotRef.current)  dotRef.current.style.opacity  = v ? '1'  : '0'
      if (ringRef.current) ringRef.current.style.opacity = v ? '1'  : '0'
    }

    // ── Mouse tracking ─────────────────────────────────────────────────────
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate3d(${e.clientX}px,${e.clientY}px,0) translate(-50%,-50%)`
      }
      if (!cursorVisible) show(true)
    }

    // ── State machine ──────────────────────────────────────────────────────
    type CursorState = 'default' | 'hover' | 'button' | 'link' | 'card' | 'input' | 'loading' | 'drag'

    const setState = (state: CursorState) => {
      if (!ringRef.current || !dotRef.current) return
      spinning = false

      // Defaults
      let rW = 20, rH = 20, rRadius = '50%'
      let rBorderW = '1.5px', rBorderStyle = 'solid'
      let rBorderColor = 'var(--vt-cursor-ring)'
      let rBg = 'transparent'
      let dotS = '4px', dotOpacity = '1', dotBg = 'var(--vt-cursor-dot)'
      let ringExtraTransform = ''

      switch (state) {
        case 'hover':
          rW = 26; rH = 26
          rBorderColor = 'var(--vt-cursor-active)'
          dotS = '5px'
          break

        case 'button':
          // Slightly larger, brighter border, dot expands — magnetic pull is on the button itself
          rW = 28; rH = 28
          rBorderW = '2px'
          rBorderColor = 'var(--vt-cursor-active)'
          rBg = 'rgba(from var(--vt-cursor-ring) r g b / 0.06)'
          dotS = '5px'
          break

        case 'link':
          rW = 32; rH = 32
          rBorderColor = 'var(--vt-cursor-active)'
          dotS = '3px'
          break

        case 'card':
          rW = 42; rH = 42
          rBorderW = '1px'
          rBorderColor = 'var(--vt-cursor-ring)'
          dotS = '3px'
          dotOpacity = '0.6'
          break

        case 'input':
          // Morph to text cursor: tall narrow rounded bar
          rW = 2; rH = 20
          rRadius = '2px'
          rBorderW = '0px'
          rBg = 'var(--vt-cursor-active)'
          dotOpacity = '0'
          break

        case 'loading':
          rW = 24; rH = 24
          rBorderStyle = 'dashed'
          rBorderColor = 'var(--vt-cursor-ring)'
          dotOpacity = '0.4'
          spinning = true
          break

        case 'drag':
          rW = 24; rH = 20
          rBorderColor = 'var(--vt-cursor-active)'
          ringExtraTransform = ' scaleX(0.82)'
          break

        default:
          break
      }

      const el  = ringRef.current
      const dot = dotRef.current

      el.style.width        = `${rW}px`
      el.style.height       = `${rH}px`
      el.style.borderRadius = rRadius
      el.style.border       = `${rBorderW} ${rBorderStyle} ${rBorderColor}`
      el.style.background   = rBg
      el.dataset.extra      = ringExtraTransform

      dot.style.width       = dotS
      dot.style.height      = dotS
      dot.style.opacity     = dotOpacity
      dot.style.background  = dotBg

      // Notch: hide during non-circular or distorted states
      if (notchRef.current) {
        notchRef.current.style.opacity =
          (state === 'input' || state === 'drag') ? '0' : '0.65'
      }
    }

    // ── Element detection ──────────────────────────────────────────────────
    const onOver = (e: MouseEvent) => {
      const target = e.target as Element
      if (!target?.closest) return

      const data    = target.closest('[data-cursor]')?.getAttribute('data-cursor')
      const btn     = target.closest('button, [role="button"]')
      const anchor  = target.closest('a')
      const input   = target.closest('input, textarea, select, [contenteditable]')
      const card    = target.closest('[data-cursor="card"]')
      const drag    = target.closest('[draggable="true"]')
      const loading = target.closest('[data-cursor="loading"]')

      if      (data === 'loading') setState('loading')
      else if (data === 'card' || card) setState('card')
      else if (drag)                     setState('drag')
      else if (input)                    setState('input')
      else if (btn)                      setState('button')
      else if (anchor)                   setState('link')
      else if (data === 'hover')         setState('hover')
      else                               setState('default')
    }

    document.addEventListener('mousemove',  onMove, { passive: true })
    document.addEventListener('mouseover',  onOver, { passive: true })
    document.addEventListener('mouseleave', () => show(false))
    document.addEventListener('mouseenter', () => show(true))

    raf = requestAnimationFrame(tick)

    return () => {
      document.body.classList.remove('custom-cursor')
      document.removeEventListener('mousemove',  onMove)
      document.removeEventListener('mouseover',  onOver)
      document.removeEventListener('mouseleave', () => show(false))
      document.removeEventListener('mouseenter', () => show(true))
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      {/* Center dot — tracks mouse exactly, no lag */}
      <div
        ref={dotRef}
        style={{
          position:      'fixed',
          top: 0, left: 0,
          width:         '4px',
          height:        '4px',
          borderRadius:  '50%',
          background:    'var(--vt-cursor-dot)',
          pointerEvents: 'none',
          zIndex:        999999,
          opacity:       0,
          willChange:    'transform, opacity',
          transition:    'width 0.18s cubic-bezier(0.34,1.52,0.64,1), height 0.18s cubic-bezier(0.34,1.52,0.64,1), opacity 0.12s ease',
        }}
      />

      {/* Outer ring — tight spring follow */}
      <div
        ref={ringRef}
        style={{
          position:      'fixed',
          top: 0, left: 0,
          width:         '20px',
          height:        '20px',
          borderRadius:  '50%',
          border:        '1.5px solid var(--vt-cursor-ring)',
          background:    'transparent',
          pointerEvents: 'none',
          zIndex:        999998,
          opacity:       0,
          willChange:    'transform, width, height, border-color, opacity',
          transition: [
            'width 0.22s cubic-bezier(0.34,1.52,0.64,1)',
            'height 0.22s cubic-bezier(0.34,1.52,0.64,1)',
            'border-radius 0.22s cubic-bezier(0.34,1.52,0.64,1)',
            'border-color 0.18s ease',
            'border-width 0.18s ease',
            'background 0.18s ease',
            'opacity 0.14s ease',
          ].join(', '),
        }}
      >
        {/* Precision notch — logo-geometry reference mark at 12 o'clock.
            A tiny tick inspired by the V node geometry: a measurement mark
            on a precision instrument, discovered rather than immediately noticed. */}
        <div
          ref={notchRef}
          style={{
            position:   'absolute',
            top:        '-4px',
            left:       '50%',
            transform:  'translateX(-50%)',
            width:      '1.5px',
            height:     '4px',
            background: 'var(--vt-cursor-active)',
            opacity:    0.65,
            transition: 'opacity 0.18s ease',
          }}
        />
      </div>
    </>
  )
}
