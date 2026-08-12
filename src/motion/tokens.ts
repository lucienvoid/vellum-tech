// ─────────────────────────────────────────────────────────────────────────────
// Vellum Tech — Motion Design System Tokens
//
// These constants are the single source of truth for every timed interaction.
// Import and use them in inline styles. The matching CSS custom properties
// live in index.css and must stay in sync.
// ─────────────────────────────────────────────────────────────────────────────

// ── Duration scale ────────────────────────────────────────────────────────────
// Hierarchy: micro 150–250 · buttons/cards 250–350 · dropdowns 250–350
//            theme 300–400 · page transitions 500–700 · hero reveals 700–1000
//            background/ambient 1000+
// "Cinematic precision" — every duration earns its place.
export const dur = {
  micro:   160,   // Press feedback, icon swap, badge pop
  fast:    240,   // Hover enter/leave, tooltip fade
  base:    320,   // State changes, color transitions, buttons/cards
  enter:   500,   // Element entering: fade-up, clip reveal
  complex: 640,   // Multi-element entrances, mega menus, dropdowns
  hero:    900,   // Hero lines, page-level reveals
  crawl:   1800,  // Counter increments, chart draw — slow & deliberate
} as const

// ── Easing vocabulary ────────────────────────────────────────────────────────
// Each curve has one purpose. Do not substitute.
export const ease = {
  // Entrances: fast start, exponential decel → content "arrives"
  out:     'cubic-bezier(0.16, 1, 0.3, 1)',
  // Exits: linear start, sharp accel → content "leaves cleanly"
  in:      'cubic-bezier(0.55, 0, 1, 0.45)',
  // State changes, color shifts: symmetric, deliberate
  inOut:   'cubic-bezier(0.76, 0, 0.24, 1)',
  // Hover feedback: very fast initial response
  hover:   'cubic-bezier(0.25, 1, 0.5, 1)',
  // Press/release: micro overshoot signals physical response
  spring:  'cubic-bezier(0.34, 1.52, 0.64, 1)',
  // Pure looping (marquee, spinner): no personality
  linear:  'linear',
} as const

// ── Stagger offsets ───────────────────────────────────────────────────────────
// Used for list/grid cascade. Offset per item index.
export const stagger = {
  tight:  65,   // Dense lists: nav items, tag clouds
  base:   90,   // Cards, feature rows
  loose:  130,  // Hero lines, large sections
} as const

// ── Interaction deltas ────────────────────────────────────────────────────────
// Pixel/scale values for hover/press states. Consistency across all components.
export const delta = {
  liftY:    '-2px',         // Card / button hover lift
  pressS:    0.97,          // Button press scale
  pressMagS: 0.96,          // Magnetic button press scale
  imageBg:   1.03,          // Image hover scale (inside overflow:hidden)
} as const

// ── CSS custom property references (for use in template literals) ─────────────
export const cssVar = {
  durMicro:   'var(--vt-dur-micro)',
  durFast:    'var(--vt-dur-fast)',
  durBase:    'var(--vt-dur-base)',
  durEnter:   'var(--vt-dur-enter)',
  durComplex: 'var(--vt-dur-complex)',
  durHero:    'var(--vt-dur-hero)',
  durCrawl:   'var(--vt-dur-crawl)',
  easeOut:    'var(--vt-ease-out)',
  easeIn:     'var(--vt-ease-in)',
  easeInOut:  'var(--vt-ease-inout)',
  easeHover:  'var(--vt-ease-hover)',
  easeSpring: 'var(--vt-ease-spring)',
} as const

// ── Transition shorthand builders ─────────────────────────────────────────────
// Build consistent transition strings from token names.
export function transition(
  props: string | string[],
  durationMs: number,
  easingStr: string,
  delayMs = 0,
): string {
  const ps = Array.isArray(props) ? props : [props]
  const delay = delayMs ? ` ${delayMs}ms` : ''
  return ps.map((p) => `${p} ${durationMs}ms ${easingStr}${delay}`).join(', ')
}

// ── Prebuilt transition strings (most-used combinations) ─────────────────────
export const tx = {
  // Hover color/opacity change
  hover:   `color ${dur.fast}ms ${ease.hover}, opacity ${dur.fast}ms ${ease.hover}`,
  // Hover lift
  lift:    `transform ${dur.fast}ms ${ease.hover}`,
  // Press (instant feel)
  press:   `transform ${dur.micro}ms ${ease.spring}`,
  // State change (background, border)
  state:   `background ${dur.base}ms ${ease.inOut}, border-color ${dur.base}ms ${ease.inOut}`,
  // Combined interactive (button)
  button:  `background ${dur.base}ms ${ease.inOut}, color ${dur.base}ms ${ease.inOut}, border-color ${dur.base}ms ${ease.inOut}, transform ${dur.fast}ms ${ease.hover}, opacity ${dur.fast}ms ${ease.hover}`,
  // Fade in/out (overlay, tooltip)
  fade:    `opacity ${dur.fast}ms ${ease.hover}`,
  // Complex multi-prop
  card:    `transform ${dur.fast}ms ${ease.hover}, box-shadow ${dur.fast}ms ${ease.hover}, border-color ${dur.base}ms ${ease.inOut}`,
} as const
