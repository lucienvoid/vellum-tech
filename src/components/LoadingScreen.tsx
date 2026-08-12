import { useState, useEffect } from 'react'
import { dur, ease } from '../motion/tokens'

const DURATION_DRAW = 1800
const DURATION_HOLD = 360
const DURATION_EXIT = dur.complex
const TOTAL = DURATION_DRAW + DURATION_HOLD

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [drawn, setDrawn]           = useState(false)
  const [textVisible, setTextVisible] = useState(false)
  const [exiting, setExiting]       = useState(false)

  useEffect(() => {
    const drawTimer = setTimeout(() => setDrawn(true), 60)
    const textTimer = setTimeout(() => setTextVisible(true), 900)
    const exitTimer = setTimeout(() => setExiting(true), TOTAL)
    const doneTimer = setTimeout(() => onDone(), TOTAL + DURATION_EXIT)
    return () => { clearTimeout(drawTimer); clearTimeout(textTimer); clearTimeout(exitTimer); clearTimeout(doneTimer) }
  }, [onDone])

  const transBase = `stroke-dashoffset 0.65s ${ease.out}`

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99990,
        background: 'var(--vt-bg)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: exiting ? 0 : 1,
        transform: exiting ? 'translateY(-16px)' : 'translateY(0)',
        transition: exiting
          ? `opacity ${DURATION_EXIT}ms ${ease.in}, transform ${DURATION_EXIT}ms ${ease.in}`
          : 'none',
        pointerEvents: 'none',
      }}
    >
      <svg width="80" height="67" viewBox="0 0 48 40" fill="none" style={{ display: 'block', marginBottom: '28px' }}>
        {/* Main V strokes */}
        <line x1="3" y1="1" x2="15" y2="17" stroke="var(--vt-fg)" strokeWidth="1.6" strokeDasharray="21" strokeDashoffset={drawn ? 0 : 21} style={{ transition: `${transBase} 0ms` }} />
        <line x1="45" y1="1" x2="33" y2="17" stroke="var(--vt-fg)" strokeWidth="1.6" strokeDasharray="21" strokeDashoffset={drawn ? 0 : 21} style={{ transition: `${transBase} 100ms` }} />
        <line x1="15" y1="17" x2="24" y2="38" stroke="var(--vt-fg)" strokeWidth="1.6" strokeDasharray="24" strokeDashoffset={drawn ? 0 : 24} style={{ transition: `${transBase} 350ms` }} />
        <line x1="33" y1="17" x2="24" y2="38" stroke="var(--vt-fg)" strokeWidth="1.6" strokeDasharray="24" strokeDashoffset={drawn ? 0 : 24} style={{ transition: `${transBase} 480ms` }} />

        {/* Ghost connectors */}
        <line x1="3" y1="1" x2="33" y2="17" stroke="var(--vt-accent)" strokeWidth="0.7" strokeDasharray="34" strokeDashoffset={drawn ? 0 : 34} opacity={drawn ? 0.5 : 0} style={{ transition: `${transBase} 700ms, opacity 0.5s ease 700ms` }} />
        <line x1="45" y1="1" x2="15" y2="17" stroke="var(--vt-accent)" strokeWidth="0.7" strokeDasharray="34" strokeDashoffset={drawn ? 0 : 34} opacity={drawn ? 0.5 : 0} style={{ transition: `${transBase} 820ms, opacity 0.5s ease 820ms` }} />
        <line x1="15" y1="17" x2="33" y2="17" stroke="var(--vt-accent)" strokeWidth="0.7" strokeDasharray="18" strokeDashoffset={drawn ? 0 : 18} opacity={drawn ? 0.5 : 0} style={{ transition: `${transBase} 940ms, opacity 0.5s ease 940ms` }} />

        {/* Nodes */}
        {[
          { cx: 3,  cy: 1,  r: 2,   delay: 80,  accent: true },
          { cx: 45, cy: 1,  r: 2,   delay: 180, accent: true },
          { cx: 15, cy: 17, r: 1.8, delay: 430, accent: false },
          { cx: 33, cy: 17, r: 1.8, delay: 560, accent: false },
          { cx: 24, cy: 38, r: 2,   delay: 700, accent: false },
        ].map((node, i) => (
          <circle
            key={i}
            cx={node.cx}
            cy={node.cy}
            r={node.r}
            fill={node.accent ? 'var(--vt-accent)' : 'var(--vt-fg)'}
            opacity={drawn ? 1 : 0}
            style={{
              transform: drawn ? 'scale(1)' : 'scale(0)',
              transformOrigin: `${node.cx}px ${node.cy}px`,
              transition: `opacity ${dur.base}ms ${ease.out} ${node.delay}ms, transform ${dur.enter}ms ${ease.spring} ${node.delay}ms`,
            }}
          />
        ))}
      </svg>

      {/* Wordmark */}
      <div style={{ opacity: textVisible ? 1 : 0, transform: textVisible ? 'translateY(0)' : 'translateY(6px)', transition: `opacity ${dur.enter}ms ${ease.out}, transform ${dur.enter}ms ${ease.out}`, textAlign: 'center' }}>
        <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '16px', letterSpacing: '0.28em', color: 'var(--vt-fg)', textTransform: 'uppercase', marginBottom: '10px' }}>
          Vellum Tech
        </div>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.14em', color: 'var(--vt-dim)', textTransform: 'uppercase', opacity: textVisible ? 1 : 0, transition: 'opacity 0.4s ease 200ms' }}>
          India — Remote
        </div>
      </div>

      {/* Progress line */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px', background: 'var(--vt-border)', overflow: 'hidden' }}>
        <div style={{ height: '100%', background: 'var(--vt-accent)', transformOrigin: 'left', transform: drawn ? 'scaleX(1)' : 'scaleX(0)', transition: `transform ${DURATION_DRAW - 200}ms cubic-bezier(0.16,1,0.3,1) 200ms` }} />
      </div>
    </div>
  )
}
