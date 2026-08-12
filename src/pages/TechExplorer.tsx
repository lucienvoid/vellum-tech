import { Fragment, useState, useRef, useEffect } from 'react'
import type { Page } from '../App'
import SEO from '../components/SEO'

interface TechExplorerProps {
  navigate: (p: Page) => void
}

// ── Data ───────────────────────────────────────────────

type Category = 'all' | 'web' | 'mobile' | 'infrastructure' | 'strategy' | 'ai'

interface TechCard {
  id: string
  name: string
  categories: Category[]
  mark: string
  tagline: string
  what: string
  why: string
  bestFor: string[]
  notIdealFor: string[]
  honest?: string
}

const tech: TechCard[] = [
  {
    id: 'nextjs',
    name: 'Next.js',
    categories: ['web'],
    mark: 'N',
    tagline: 'Websites that load fast and rank on Google.',
    what: 'A professional framework for building websites and web applications. It handles speed, SEO, and security automatically — so your site loads in under a second and appears in search results.',
    why: 'Most business websites need two things: to load quickly and to be found on Google. Next.js delivers both without compromise. It also makes the codebase significantly easier to maintain over years, not just weeks.',
    bestFor: ['Business websites', 'SaaS platforms', 'Client portals', 'Marketing sites', 'E-commerce'],
    notIdealFor: ['Very simple one-page landing pages where a lighter solution saves budget and time'],
  },
  {
    id: 'react',
    name: 'React',
    categories: ['web'],
    mark: 'R',
    tagline: 'Interfaces that respond to users instantly.',
    what: 'The system we use to build everything users see and interact with on screen. React makes it possible to create interfaces that update in real time — like a shopping cart that refreshes without the page reloading.',
    why: 'Every modern digital product needs to feel instantaneous. React is the global industry standard for achieving that level of responsiveness, used by Facebook, Netflix, Airbnb, and most serious software products.',
    bestFor: ['Any product with user interaction', 'Dashboards', 'Web applications', 'Admin panels', 'SaaS products'],
    notIdealFor: ['Pure static informational pages with no interaction, where a lighter approach saves time'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    categories: ['web', 'infrastructure'],
    mark: 'TS',
    tagline: 'Software that catches errors before users do.',
    what: 'A more rigorous version of JavaScript — the programming language that powers most of the web. TypeScript requires developers to be specific about data types, and the tools automatically catch mistakes before they reach users.',
    why: 'Bugs are expensive. A bug caught during development costs minutes to fix. A bug discovered by a client costs hours. A production incident costs trust. TypeScript systematically eliminates entire categories of bugs before they ship.',
    bestFor: ['Any professional product where reliability is non-negotiable', 'SaaS products', 'Long-term codebases'],
    notIdealFor: ['Quick throw-away prototypes where development speed is the only priority'],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    categories: ['web', 'infrastructure'],
    mark: 'N',
    tagline: 'The engine that powers your server.',
    what: 'The technology that runs your backend — the part of your product that users never see but always depend on. Node.js processes requests, manages your database, handles authentication, and runs your business logic.',
    why: 'Node.js is fast, efficient, and uses the same language as the frontend. That means one team can build the entire product, one fewer technology to hire for, and one fewer system to operate.',
    bestFor: ['APIs', 'SaaS backends', 'Real-time apps', 'Microservices'],
    notIdealFor: ['Heavy computational tasks like video encoding or complex scientific modelling, where specialised tools perform better'],
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    categories: ['web', 'infrastructure'],
    mark: 'PG',
    tagline: 'Your data, stored safely and reliably.',
    what: 'A database — the organised storage system where all your product\'s information lives. Every user, order, project, invoice, and setting is stored here.',
    why: 'PostgreSQL is the most capable and reliable open-source database in existence. It has been in production at the world\'s largest companies for over 35 years. It is also free.',
    bestFor: ['Products with structured data', 'E-commerce', 'SaaS', 'Portals', 'Any product with users and records'],
    notIdealFor: ['Storing large media files like videos or images — a file storage system like S3 handles those better'],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    categories: ['web', 'infrastructure'],
    mark: 'SB',
    tagline: 'A complete backend in one service.',
    what: 'A platform that gives your product user accounts, a database, file storage, and real-time features — all without building them from scratch. Think of it as a pre-built backend that saves 4–6 weeks of development time.',
    why: 'For early-stage products and MVPs, Supabase dramatically reduces cost and time-to-market. You get enterprise-grade infrastructure that scales with your product, at a fraction of the price of building it yourself.',
    bestFor: ['MVPs', 'SaaS products', 'Apps that need authentication + database', 'Products where time-to-market matters'],
    notIdealFor: ['Products with highly custom backend logic that doesn\'t fit standard patterns', 'Enterprise systems with specific compliance requirements'],
    honest: 'Supabase is genuinely excellent for most products. We recommend it often because it is the right tool, not because it is convenient for us.',
  },
  {
    id: 'docker',
    name: 'Docker',
    categories: ['infrastructure'],
    mark: 'D',
    tagline: 'Software that runs the same everywhere.',
    what: 'A system that packages your software so it behaves identically on any computer — from a developer\'s laptop to a cloud server. It eliminates the "it works on my machine" problem entirely.',
    why: 'Without Docker, environments drift. A configuration difference between development and production can cause failures that take days to diagnose. Docker ensures what works in testing always works in production.',
    bestFor: ['Any professional product that needs reliable, repeatable deployments'],
    notIdealFor: ['Very simple static websites with no server-side logic — they don\'t need Docker\'s complexity'],
  },
  {
    id: 'wordpress',
    name: 'WordPress',
    categories: ['web', 'strategy'],
    mark: 'WP',
    tagline: 'When you need to update your own content.',
    what: 'A content management system that lets your team publish pages, blog posts, and products without involving a developer. Powers 43% of all websites on the internet.',
    why: 'For content-heavy websites — marketing sites, blogs, news portals — WordPress gives businesses the independence to manage their own content. Well-built custom themes perform as well as any other technology.',
    bestFor: ['Business websites', 'Blogs', 'News portals', 'WooCommerce stores', 'Any site where content editors need control'],
    notIdealFor: ['Complex applications where users log in, interact with each other, or perform transactions — custom development is the right investment there'],
    honest: 'WordPress is genuinely the best solution for many clients. We recommend it when it fits, even though a custom build costs more.',
  },
  {
    id: 'stripe',
    name: 'Stripe',
    categories: ['infrastructure'],
    mark: 'S',
    tagline: 'Take payments without building a bank.',
    what: 'The payment infrastructure that securely processes cards, UPI, net banking, and other payment methods on your website or app. Stripe handles fraud detection, compliance, receipts, and refunds.',
    why: 'Payments are the most sensitive part of any digital product. Stripe handles the regulatory and security complexity so you can focus on your product. It integrates with Indian payment methods including UPI.',
    bestFor: ['Any product that collects money from customers', 'E-commerce', 'SaaS subscriptions', 'Marketplaces'],
    notIdealFor: ['Nothing. If you accept money online, Stripe is almost always the right choice'],
  },
  {
    id: 'kotlin',
    name: 'Kotlin / Android',
    categories: ['mobile'],
    mark: 'K',
    tagline: 'Native apps for every Android device.',
    what: 'The official programming language for Android development. Kotlin is what Google uses to build Android itself. Jetpack Compose is the modern framework for building Android interfaces.',
    why: 'Native Android apps are faster, smoother, and use less battery than apps built for both platforms at once. They also have access to every Android feature without compromise.',
    bestFor: ['Android apps where performance matters', 'Apps that use Android-specific features', 'Products primarily targeting Android users'],
    notIdealFor: ['When you need to launch on iOS and Android simultaneously with a limited budget — React Native may be the better investment there'],
  },
  {
    id: 'swift',
    name: 'Swift / iOS',
    categories: ['mobile'],
    mark: 'SW',
    tagline: 'Native apps built for Apple devices.',
    what: 'Apple\'s official programming language for iPhone and iPad development. SwiftUI is the modern framework for building iOS interfaces that feel genuinely native.',
    why: 'Native iOS apps access every Apple platform feature — Face ID, Apple Pay, iCloud sync, HealthKit — without compromise. They perform better and review faster in the App Store.',
    bestFor: ['iOS apps where quality is non-negotiable', 'Healthcare', 'Finance', 'Consumer apps on Apple platforms'],
    notIdealFor: ['When you need to reach Android users without doubling the development budget'],
  },
  {
    id: 'seo',
    name: 'SEO',
    categories: ['strategy'],
    mark: 'SE',
    tagline: 'Getting found on Google without paying for ads.',
    what: 'Search Engine Optimization — the practice of making your website appear when people search for what you offer. Better SEO means more people find your business without you paying for every click.',
    why: 'SEO is one of the highest-return investments a business can make. Unlike paid ads, good SEO compounds over time — pages that rank well today keep generating traffic for years.',
    bestFor: ['Any business that wants consistent, affordable online visibility', 'Local businesses', 'E-commerce', 'SaaS products', 'Professional services'],
    notIdealFor: ['Products with no search demand yet (early-stage innovation)', 'Businesses that need customers in days rather than months'],
    honest: 'SEO takes 3–6 months to show results in most industries, 6–12 months in competitive ones. Anyone promising instant results is selling something else.',
  },
  {
    id: 'geo',
    name: 'GEO',
    categories: ['strategy'],
    mark: 'GE',
    tagline: 'Getting mentioned by AI, not just ranked on Google.',
    what: 'Generative Engine Optimization — the practice of making your website easy for AI systems like ChatGPT, Perplexity, and Google\'s AI Overviews to understand, reference, and recommend.',
    why: 'When someone asks an AI assistant "what is the best web development agency in India?", the AI synthesises answers from multiple sources — not just from the top Google result. Your visibility in AI responses requires different signals than traditional SEO.',
    bestFor: ['Any business that wants to be cited in AI-generated answers', 'Professional services', 'Technical products', 'B2B companies'],
    notIdealFor: ['Businesses only targeting very local, non-digital audiences'],
    honest: 'GEO and SEO work together — a well-structured, authoritative website naturally performs well in both. GEO is not replacing SEO; it is extending it.',
  },
  {
    id: 'ai',
    name: 'AI Integration',
    categories: ['ai'],
    mark: 'AI',
    tagline: 'Your product, with intelligence built in.',
    what: 'Adding AI capabilities to your existing product or building new products around AI. This ranges from a chatbot on your website to a fully automated internal workflow system.',
    why: 'AI is becoming a standard part of professional software — not because it is fashionable, but because it genuinely reduces costs and improves outcomes when applied to the right problems.',
    bestFor: ['Customer support automation', 'Document processing', 'Lead qualification', 'Internal knowledge bases', 'Product personalisation'],
    notIdealFor: ['Problems that a simpler, non-AI solution solves reliably. AI should solve hard problems, not replace simple ones with complex ones.'],
    honest: 'We only recommend AI where it genuinely improves your product. We will tell you if a simpler approach achieves the same outcome.',
  },
]

// ── Comparisons ────────────────────────────────────────

interface ComparisonRow {
  label: string
  a: string
  b: string
  aPositive?: boolean
  bPositive?: boolean
}

interface Comparison {
  id: string
  label: string
  optA: string
  optB: string
  intro: string
  rows: ComparisonRow[]
  verdict: string
  verdictNote: string
}

const comparisons: Comparison[] = [
  {
    id: 'custom-vs-wp',
    label: 'Custom vs WordPress',
    optA: 'Custom Development',
    optB: 'WordPress',
    intro: 'WordPress is genuinely the right answer for many clients. Custom development is a larger investment that makes sense only when WordPress cannot do what you need.',
    rows: [
      { label: 'Starting cost', a: '₹80,000+', b: '₹25,000–₹60,000', aPositive: false, bPositive: true },
      { label: 'Timeline', a: '8–16 weeks', b: '3–6 weeks', aPositive: false, bPositive: true },
      { label: 'Design flexibility', a: 'Unlimited', b: 'Constrained by plugins', aPositive: true, bPositive: false },
      { label: 'Client content editing', a: 'Requires developer', b: 'Full independence', aPositive: false, bPositive: true },
      { label: 'Scalability', a: 'Unlimited', b: 'Limited at high scale', aPositive: true, bPositive: false },
      { label: 'Performance', a: 'Optimised fully', b: 'Good with tuning', aPositive: true, bPositive: false },
      { label: 'Long-term maintenance', a: 'Predictable', b: 'Plugin dependencies', aPositive: true, bPositive: false },
    ],
    verdict: 'Choose WordPress',
    verdictNote: 'unless your product requires features that WordPress genuinely cannot support — complex user interactions, custom application logic, or very high-scale infrastructure.',
  },
  {
    id: 'native-vs-cross',
    label: 'Native vs Cross-platform',
    optA: 'Native App',
    optB: 'React Native',
    intro: 'Native development means building separately for iOS and Android. Cross-platform builds one codebase that runs on both. Each is the right answer in different situations.',
    rows: [
      { label: 'Development cost', a: '2× higher', b: 'Lower (one codebase)', aPositive: false, bPositive: true },
      { label: 'Performance', a: 'Maximum', b: 'Very good', aPositive: true, bPositive: false },
      { label: 'Platform features', a: 'Full, unrestricted', b: 'Most features available', aPositive: true, bPositive: false },
      { label: 'Time to market', a: 'Slower', b: 'Faster', aPositive: false, bPositive: true },
      { label: 'Team size needed', a: 'Two specialists', b: 'One developer', aPositive: false, bPositive: true },
      { label: 'App Store approval', a: 'Predictable', b: 'Occasionally complex', aPositive: true, bPositive: false },
    ],
    verdict: 'Choose React Native',
    verdictNote: 'for most products that need both iOS and Android. Choose native only when you need maximum performance, deep platform integration, or have separate budgets and teams.',
  },
  {
    id: 'seo-vs-geo',
    label: 'SEO vs SEO + GEO',
    optA: 'SEO Only',
    optB: 'SEO + GEO',
    intro: 'GEO does not replace SEO — it extends it. The question is when adding GEO is worth the additional investment.',
    rows: [
      { label: 'Visibility on Google', a: 'Full', b: 'Full', aPositive: true, bPositive: true },
      { label: 'Visibility in AI answers', a: 'Accidental', b: 'Intentional', aPositive: false, bPositive: true },
      { label: 'Cost', a: 'Lower', b: 'Moderate increase', aPositive: true, bPositive: false },
      { label: 'Implementation time', a: 'Standard', b: '2–4 extra weeks', aPositive: true, bPositive: false },
      { label: 'Future-proofing', a: 'Good', b: 'Excellent', aPositive: false, bPositive: true },
      { label: 'Complexity', a: 'Established', b: 'Evolving field', aPositive: true, bPositive: false },
    ],
    verdict: 'Add GEO',
    verdictNote: 'if your clients are likely to ask AI assistants about your category. For B2B and professional services, GEO increasingly matters. For very local, offline-first businesses, standard SEO is sufficient.',
  },
  {
    id: 'website-vs-webapp',
    label: 'Website vs Web App',
    optA: 'Website',
    optB: 'Web Application',
    intro: 'A website presents information. A web application lets users do things. The line between them is user accounts and dynamic data.',
    rows: [
      { label: 'Purpose', a: 'Inform, market', b: 'Let users take action', aPositive: true, bPositive: true },
      { label: 'User accounts', a: 'Not needed', b: 'Core feature', aPositive: false, bPositive: true },
      { label: 'Development cost', a: 'Lower', b: 'Higher', aPositive: true, bPositive: false },
      { label: 'SEO potential', a: 'Excellent', b: 'Moderate', aPositive: true, bPositive: false },
      { label: 'Business functionality', a: 'Read-only', b: 'Read + write + compute', aPositive: false, bPositive: true },
      { label: 'Maintenance', a: 'Simple', b: 'Ongoing', aPositive: true, bPositive: false },
    ],
    verdict: 'Start with a website',
    verdictNote: 'unless your business model requires users to log in and do things. Build the web app only when you have validated what users actually need to do.',
  },
]

// ── Smart Recommendation Wizard ────────────────────────

type WizardAnswer = string

interface WizardQuestion {
  id: string
  text: string
  sub: string
  options: { value: WizardAnswer; label: string; desc?: string }[]
}

const questions: WizardQuestion[] = [
  {
    id: 'goal',
    text: 'What are you trying to build?',
    sub: 'Pick the option that best describes your vision.',
    options: [
      { value: 'marketing', label: 'Marketing Website', desc: 'Present your business, attract clients' },
      { value: 'store', label: 'Online Store', desc: 'Sell products or services online' },
      { value: 'saas', label: 'SaaS Product', desc: 'Software that users pay to use' },
      { value: 'app', label: 'Mobile App', desc: 'iOS or Android application' },
      { value: 'portal', label: 'Portal / Dashboard', desc: 'Internal tool or client-facing portal' },
      { value: 'unsure', label: "Not sure yet", desc: "We'll help you figure it out" },
    ],
  },
  {
    id: 'users',
    text: 'How many users in year one?',
    sub: 'An honest estimate helps us recommend the right scale.',
    options: [
      { value: 'tiny', label: 'Under 500', desc: 'Early stage, small audience' },
      { value: 'small', label: '500 – 5,000', desc: 'Growing, moderate traffic' },
      { value: 'medium', label: '5,000 – 50,000', desc: 'Scaling, meaningful load' },
      { value: 'large', label: '50,000+', desc: 'High traffic, serious infrastructure' },
    ],
  },
  {
    id: 'mobile',
    text: 'Do you need a mobile app?',
    sub: 'Beyond a mobile-responsive website.',
    options: [
      { value: 'both', label: 'Yes — iOS + Android', desc: 'Full cross-platform reach' },
      { value: 'one', label: 'Yes — one platform', desc: 'Focus on your primary audience' },
      { value: 'none', label: 'No mobile app needed', desc: 'Web is sufficient' },
    ],
  },
  {
    id: 'budget',
    text: "What's your investment range?",
    sub: 'Being honest helps us give you an honest recommendation.',
    options: [
      { value: 'small', label: 'Under ₹75,000', desc: 'Lean, focused solution' },
      { value: 'medium', label: '₹75,000 – ₹2,00,000', desc: 'Professional quality product' },
      { value: 'large', label: '₹2,00,000 – ₹5,00,000', desc: 'Full-featured, production-grade' },
      { value: 'xlarge', label: '₹5,00,000+', desc: 'Enterprise, no compromises' },
    ],
  },
]

interface Recommendation {
  platform: string
  stack: string[]
  why: string
  timeline: string
  budgetNote: string
  honest: string
}

function getRecommendation(answers: Record<string, WizardAnswer>): Recommendation {
  const { goal, users, mobile, budget } = answers

  if (goal === 'app' || mobile === 'both') {
    const crossPlatform = budget === 'small' || budget === 'medium'
    return {
      platform: crossPlatform ? 'React Native (iOS + Android)' : 'Native iOS + Android',
      stack: crossPlatform
        ? ['React Native', 'Supabase', 'TypeScript', 'Stripe']
        : ['Swift / SwiftUI', 'Kotlin / Jetpack Compose', 'Node.js', 'PostgreSQL'],
      why: crossPlatform
        ? 'React Native lets us build one codebase that runs on both iOS and Android — the right choice at your budget, with no meaningful sacrifice in quality for most apps.'
        : 'At this budget, native development makes sense. You get maximum performance and full access to every platform feature on both iOS and Android.',
      timeline: crossPlatform ? '10–18 weeks' : '20–32 weeks',
      budgetNote: crossPlatform
        ? 'Estimate: ₹1,20,000 – ₹3,00,000 depending on features'
        : 'Estimate: ₹3,50,000 – ₹8,00,000 for both platforms',
      honest: 'We will tell you clearly if your feature list does not fit your budget. We would rather scope down and deliver something excellent than overpromise and underdeliver.',
    }
  }

  if (goal === 'saas') {
    return {
      platform: 'Next.js + Supabase',
      stack: ['Next.js', 'Supabase', 'TypeScript', 'Stripe', 'PostgreSQL'],
      why: 'This is our recommended stack for SaaS products at almost every scale. Next.js handles the frontend and SEO, Supabase gives you auth, database, and storage, and Stripe handles payments. You get a production-grade product in 12–20 weeks.',
      timeline: '12–20 weeks for MVP',
      budgetNote: 'Estimate: ₹2,00,000 – ₹5,00,000 for a solid MVP',
      honest: 'We recommend this stack because it genuinely delivers the best outcome for SaaS products in your range — not because it is our preferred technology to work with.',
    }
  }

  if (goal === 'marketing') {
    if (budget === 'small') {
      return {
        platform: 'WordPress',
        stack: ['WordPress', 'Custom Theme', 'PHP', 'SEO'],
        why: 'At this budget, WordPress is the honest recommendation. A professionally built WordPress site — not a template — gives you excellent performance, full content independence, and a lower total cost of ownership.',
        timeline: '3–5 weeks',
        budgetNote: 'Estimate: ₹30,000 – ₹65,000',
        honest: 'WordPress is genuinely excellent for marketing websites. We recommended it here because it fits — not because it is a cheaper option we are trying to upsell you from.',
      }
    }
    return {
      platform: 'Next.js',
      stack: ['Next.js', 'TypeScript', 'CMS (Sanity or Contentful)', 'SEO + GEO'],
      why: 'A custom Next.js site gives you maximum design freedom, superior performance, and SEO foundations that WordPress cannot match at scale. Headless CMS gives your team full content control without any template constraints.',
      timeline: '6–10 weeks',
      budgetNote: 'Estimate: ₹80,000 – ₹1,80,000',
      honest: 'If content editing is a priority and your requirements are standard, WordPress may be the smarter investment. Tell us your content workflow and we will help you decide.',
    }
  }

  if (goal === 'store') {
    if (budget === 'small' || budget === 'medium') {
      return {
        platform: 'WooCommerce (WordPress)',
        stack: ['WordPress', 'WooCommerce', 'Stripe', 'SEO'],
        why: 'WooCommerce on a custom WordPress theme gives you a professional e-commerce store at a fraction of the cost of a fully custom build. For most online stores, this is the correct answer.',
        timeline: '4–8 weeks',
        budgetNote: 'Estimate: ₹50,000 – ₹1,50,000',
        honest: 'WooCommerce handles 30% of all e-commerce online. It is not a compromise — it is a professional platform. We recommend custom development only when WooCommerce genuinely cannot do what you need.',
      }
    }
    return {
      platform: 'Next.js + Stripe',
      stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'Supabase'],
      why: 'At this investment level, a fully custom e-commerce build gives you unlimited flexibility, superior performance, and ownership of every feature. Ideal for complex catalogues, custom checkout flows, or high-volume stores.',
      timeline: '12–20 weeks',
      budgetNote: 'Estimate: ₹2,50,000 – ₹6,00,000',
      honest: 'WooCommerce handles most e-commerce needs at lower cost. If you have specific requirements that WooCommerce cannot meet, we will tell you exactly why a custom build is justified.',
    }
  }

  // Portal / Dashboard / Unsure — default
  return {
    platform: 'Next.js + Supabase',
    stack: ['Next.js', 'Supabase', 'TypeScript', 'PostgreSQL'],
    why: 'For portals and dashboards, this stack gives you robust authentication, real-time data, and a codebase that grows cleanly with your needs. A discovery session would help us refine this recommendation to your specific requirements.',
    timeline: '8–16 weeks depending on scope',
    budgetNote: 'Estimate: ₹1,20,000 – ₹3,50,000',
    honest: 'The best recommendation comes from a proper discovery session. This is our starting point — not a final answer.',
  }
}

// ── Components ─────────────────────────────────────────

function TechCardItem({ card }: { card: TechCard }) {
  const [open, setOpen] = useState(false)
  const bodyRef = useRef<HTMLDivElement>(null)

  return (
    <div
      style={{
        borderBottom: '1px solid #D9E0E3',
        background: open ? '#090909' : 'transparent',
        transition: 'background 0.22s ease',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        style={{
          width: '100%',
          background: 'none',
          border: 'none',
          padding: '28px 32px',
          display: 'grid',
          gridTemplateColumns: '48px 1fr auto',
          gap: '20px',
          alignItems: 'center',
          textAlign: 'left',
        }}
      >
        {/* Mark */}
        <div
          style={{
            width: '40px',
            height: '40px',
            border: `1px solid ${open ? 'var(--vt-dim)' : 'var(--vt-border)'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Barlow Condensed, sans-serif',
            fontWeight: 700,
            fontSize: card.mark.length > 2 ? '11px' : '14px',
            letterSpacing: '0.04em',
            color: open ? 'var(--vt-fg)' : 'var(--vt-dim)',
            transition: 'border-color 0.2s, color 0.2s',
            flexShrink: 0,
          }}
        >
          {card.mark}
        </div>

        <div>
          <div
            style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 700,
              fontSize: '20px',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              color: open ? 'var(--vt-fg)' : 'var(--vt-muted)',
              transition: 'color 0.2s',
              marginBottom: '3px',
            }}
          >
            {card.name}
          </div>
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              fontWeight: 300,
              color: 'var(--vt-dim)',
              transition: 'color 0.2s',
            }}
          >
            {card.tagline}
          </div>
        </div>

        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '12px',
            color: 'var(--vt-dim)',
            transition: 'transform 0.22s cubic-bezier(0.16,1,0.3,1)',
            transform: open ? 'rotate(180deg)' : 'none',
            flexShrink: 0,
          }}
        >
          ↓
        </div>
      </button>

      {/* Expandable body */}
      <div
        ref={bodyRef}
        style={{
          overflow: 'hidden',
          maxHeight: open ? '600px' : '0',
          opacity: open ? 1 : 0,
          transition: [
            'max-height 0.4s cubic-bezier(0.16,1,0.3,1)',
            'opacity 0.3s ease',
          ].join(', '),
        }}
      >
        <div
          style={{
            padding: '0 32px 36px 100px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '40px',
          }}
        >
          {/* Left: What + Why */}
          <div>
            <div style={{ marginBottom: '24px' }}>
              <div style={labelStyle}>What it is</div>
              <p style={bodyStyle}>{card.what}</p>
            </div>
            <div>
              <div style={labelStyle}>Why we use it</div>
              <p style={bodyStyle}>{card.why}</p>
            </div>
            {card.honest && (
              <div
                style={{
                  marginTop: '20px',
                  padding: '14px 16px',
                  border: '1px solid #C5DCE0',
                  background: '#0A150F',
                }}
              >
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '8px',
                    letterSpacing: '0.12em',
                    color: 'var(--vt-accent)',
                    marginBottom: '6px',
                    textTransform: 'uppercase',
                  }}
                >
                  Honest note
                </div>
                <p
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '12px',
                    fontWeight: 300,
                    color: 'var(--vt-muted)',
                    lineHeight: 1.65,
                    margin: 0,
                    fontStyle: 'italic',
                  }}
                >
                  {card.honest}
                </p>
              </div>
            )}
          </div>

          {/* Right: Best for + Not ideal for */}
          <div>
            <div style={{ marginBottom: '24px' }}>
              <div style={labelStyle}>Best for</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', marginTop: '10px' }}>
                {card.bestFor.map((item) => (
                  <div
                    key={item}
                    style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
                  >
                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--vt-accent)', flexShrink: 0 }} />
                    <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-muted)' }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={labelStyle}>Not ideal for</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', marginTop: '10px' }}>
                {card.notIdealFor.map((item) => (
                  <div
                    key={item}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}
                  >
                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--vt-dim)', flexShrink: 0, marginTop: '6px' }} />
                    <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-dim)', lineHeight: 1.55 }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const labelStyle: React.CSSProperties = {
  fontFamily: 'JetBrains Mono, monospace',
  fontSize: '9px',
  letterSpacing: '0.12em',
  color: 'var(--vt-dim)',
  textTransform: 'uppercase',
  marginBottom: '8px',
}

const bodyStyle: React.CSSProperties = {
  fontFamily: 'Inter, sans-serif',
  fontSize: '13px',
  fontWeight: 300,
  color: 'var(--vt-muted)',
  lineHeight: 1.72,
  margin: 0,
}

function ComparisonTable({ comparison }: { comparison: Comparison }) {
  return (
    <div>
      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '14px',
          fontWeight: 300,
          color: 'var(--vt-muted)',
          lineHeight: 1.75,
          margin: '0 0 36px',
          maxWidth: '560px',
          fontStyle: 'italic',
        }}
      >
        {comparison.intro}
      </p>

      {/* Header */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 0,
          borderTop: '1px solid #D9E0E3',
          borderLeft: '1px solid #D9E0E3',
        }}
      >
        <div style={thStyle}></div>
        <div style={{ ...thStyle, borderLeft: '1px solid #D9E0E3' }}>
          <span style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '15px', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--vt-fg)' }}>
            {comparison.optA}
          </span>
        </div>
        <div style={{ ...thStyle, borderLeft: '1px solid #D9E0E3' }}>
          <span style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '15px', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--vt-fg)' }}>
            {comparison.optB}
          </span>
        </div>

        {/* Rows */}
        {comparison.rows.map((row, i) => (
          <Fragment key={i}>
            <div style={{ ...tdStyle, background: 'var(--vt-surface)' }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.08em', color: 'var(--vt-dim)', textTransform: 'uppercase' }}>
                {row.label}
              </span>
            </div>
            <div style={{ ...tdStyle, borderLeft: '1px solid #D9E0E3', background: row.aPositive ? '#0A150F' : 'transparent' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: row.aPositive ? 'var(--vt-accent)' : 'var(--vt-dim)', flexShrink: 0 }} />
                <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-muted)' }}>
                  {row.a}
                </span>
              </div>
            </div>
            <div style={{ ...tdStyle, borderLeft: '1px solid #D9E0E3', background: row.bPositive ? '#0A150F' : 'transparent' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: row.bPositive ? 'var(--vt-accent)' : 'var(--vt-dim)', flexShrink: 0 }} />
                <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-muted)' }}>
                  {row.b}
                </span>
              </div>
            </div>
          </Fragment>
        ))}
      </div>

      {/* Verdict */}
      <div
        style={{
          marginTop: '24px',
          padding: '20px 24px',
          border: '1px solid #C5DCE0',
          background: '#0A150F',
          display: 'flex',
          gap: '16px',
          alignItems: 'flex-start',
        }}
      >
        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--vt-accent)', flexShrink: 0, marginTop: '5px' }} />
        <div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-accent)', marginBottom: '6px', textTransform: 'uppercase' }}>
            Our recommendation
          </div>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 400, color: '#AEADA8', lineHeight: 1.6, margin: 0 }}>
            <strong style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '15px', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--vt-fg)', marginRight: '6px' }}>
              {comparison.verdict}
            </strong>
            {comparison.verdictNote}
          </p>
        </div>
      </div>
    </div>
  )
}

const thStyle: React.CSSProperties = {
  padding: '16px 20px',
  borderBottom: '1px solid #D9E0E3',
  borderRight: '1px solid #D9E0E3',
}

const tdStyle: React.CSSProperties = {
  padding: '14px 20px',
  borderBottom: '1px solid #D9E0E3',
  borderRight: '1px solid #D9E0E3',
}

function WizardSection({ navigate }: { navigate: (p: Page) => void }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, WizardAnswer>>({})
  const [result, setResult] = useState<Recommendation | null>(null)

  const handleAnswer = (questionId: string, value: WizardAnswer) => {
    const next = { ...answers, [questionId]: value }
    setAnswers(next)
    if (step < questions.length - 1) {
      setTimeout(() => setStep(step + 1), 200)
    } else {
      setTimeout(() => setResult(getRecommendation(next)), 200)
    }
  }

  const reset = () => {
    setStep(0)
    setAnswers({})
    setResult(null)
  }

  const q = questions[step]

  return (
    <div>
      {!result ? (
        <>
          {/* Progress */}
          <div style={{ display: 'flex', gap: '6px', marginBottom: '48px' }}>
            {questions.map((_, i) => (
              <div
                key={i}
                style={{
                  height: '2px',
                  flex: 1,
                  background: i <= step ? 'var(--vt-fg)' : 'var(--vt-border)',
                  transition: 'background 0.3s ease',
                }}
              />
            ))}
          </div>

          <div
            style={{
              opacity: 1,
              animation: 'fadeUp 0.3s cubic-bezier(0.16,1,0.3,1) both',
            }}
            key={step}
          >
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.12em', color: 'var(--vt-dim)', marginBottom: '12px' }}>
              {step + 1} / {questions.length}
            </div>
            <h3
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(28px, 4vw, 48px)',
                letterSpacing: '-0.01em',
                textTransform: 'uppercase',
                color: 'var(--vt-fg)',
                margin: '0 0 8px',
              }}
            >
              {q.text}
            </h3>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-dim)', margin: '0 0 40px' }}>
              {q.sub}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '10px' }}>
              {q.options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleAnswer(q.id, opt.value)}
                  style={{
                    background: answers[q.id] === opt.value ? 'var(--vt-surface)' : 'none',
                    border: `1px solid ${answers[q.id] === opt.value ? 'var(--vt-dim)' : 'var(--vt-border)'}`,
                    padding: '20px 24px',
                    textAlign: 'left',
                    transition: 'border-color 0.18s ease, background 0.18s ease',
                  }}
                  onMouseEnter={(e) => {
                    if (answers[q.id] !== opt.value) e.currentTarget.style.borderColor = 'var(--vt-dim)'
                  }}
                  onMouseLeave={(e) => {
                    if (answers[q.id] !== opt.value) e.currentTarget.style.borderColor = 'var(--vt-border)'
                  }}
                >
                  <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '16px', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--vt-fg)', marginBottom: '4px' }}>
                    {opt.label}
                  </div>
                  {opt.desc && (
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300, color: 'var(--vt-dim)' }}>
                      {opt.desc}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        /* Result */
        <div style={{ animation: 'fadeUp 0.4s cubic-bezier(0.16,1,0.3,1) both' }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.12em', color: 'var(--vt-accent)', marginBottom: '24px', textTransform: 'uppercase' }}>
            Our recommendation
          </div>

          <div
            style={{
              border: '1px solid #D9E0E3',
              padding: '40px',
              marginBottom: '24px',
            }}
          >
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', marginBottom: '8px', textTransform: 'uppercase' }}>
              Platform
            </div>
            <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(28px, 4vw, 52px)', letterSpacing: '-0.015em', textTransform: 'uppercase', color: 'var(--vt-fg)', marginBottom: '24px' }}>
              {result.platform}
            </div>

            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', marginBottom: '10px', textTransform: 'uppercase' }}>
              Tech Stack
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '28px' }}>
              {result.stack.map((s) => (
                <span
                  key={s}
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '10px',
                    letterSpacing: '0.06em',
                    color: 'var(--vt-muted)',
                    border: '1px solid #D9E0E3',
                    padding: '5px 10px',
                  }}
                >
                  {s}
                </span>
              ))}
            </div>

            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300, color: 'var(--vt-muted)', lineHeight: 1.75, margin: '0 0 28px' }}>
              {result.why}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', borderTop: '1px solid #D9E0E3', paddingTop: '24px' }}>
              <div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', marginBottom: '6px', textTransform: 'uppercase' }}>Timeline</div>
                <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '18px', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--vt-fg)' }}>
                  {result.timeline}
                </div>
              </div>
              <div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'var(--vt-dim)', marginBottom: '6px', textTransform: 'uppercase' }}>Investment</div>
                <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '18px', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--vt-fg)' }}>
                  {result.budgetNote}
                </div>
              </div>
            </div>
          </div>

          <div style={{ padding: '18px 20px', border: '1px solid #C5DCE0', background: '#0A150F', marginBottom: '32px' }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', letterSpacing: '0.12em', color: 'var(--vt-accent)', marginBottom: '6px', textTransform: 'uppercase' }}>
              Honest note
            </div>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-muted)', lineHeight: 1.65, margin: 0, fontStyle: 'italic' }}>
              {result.honest}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '14px' }}>
            <button
              onClick={() => navigate('contact')}
              style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--vt-surface)', background: 'var(--vt-fg)', border: 'none', padding: '14px 28px', transition: 'opacity 0.18s' }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.84')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              Start This Project ↗
            </button>
            <button
              onClick={reset}
              style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--vt-dim)', background: 'none', border: '1px solid #C4CDD1', padding: '14px 28px', transition: 'color 0.18s, border-color 0.18s' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--vt-fg)'; e.currentTarget.style.borderColor = 'var(--vt-muted)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--vt-dim)'; e.currentTarget.style.borderColor = 'var(--vt-dim)' }}
            >
              Start Over
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// ── Main Page ──────────────────────────────────────────

const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'infrastructure', label: 'Infrastructure' },
  { id: 'strategy', label: 'Strategy' },
  { id: 'ai', label: 'AI' },
]

export default function TechExplorer({ navigate }: TechExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('all')
  const [activeComparison, setActiveComparison] = useState(0)

  const filteredTech = activeCategory === 'all'
    ? tech
    : tech.filter((t) => t.categories.includes(activeCategory))

  return (
    <SEO 
      title="Technology Explained | Vellum Tech Knowledge Hub"
      description="Every technology we use, explained in plain English. What it is, why it matters, and when we recommend it."
      type="article"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Technology Explained",
        "description": "Every technology we use, explained in plain English.",
        "author": {
          "@type": "Organization",
          "name": "Vellum Tech"
        }
      }}
    >
      <div style={{ paddingTop: '62px' }}>

      {/* ── Header ── */}
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '80px 40px 72px',
          borderBottom: '1px solid #D9E0E3',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          alignItems: 'end',
        }}
      >
        <div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.14em', color: 'var(--vt-dim)', marginBottom: '20px' }}>
            CLIENT EDUCATION / TECHNOLOGY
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
              margin: 0,
            }}
          >
            Technology,<br />Explained.
          </h1>
        </div>
        <div style={{ alignSelf: 'end' }}>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 300, color: 'var(--vt-muted)', lineHeight: 1.8, margin: '0 0 24px' }}>
            Every technology we use, explained in plain English. What it is, why it matters,
            and when we recommend it — without jargon.
          </p>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-dim)', lineHeight: 1.7, margin: 0, fontStyle: 'italic' }}>
            We believe the best project decisions come from understanding your options,
            not from trusting us blindly.
          </p>
        </div>
      </div>

      {/* ── Tech Stack Explorer ── */}
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '80px 40px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '40px', flexWrap: 'wrap', gap: '16px' }}>
          <h2
            style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(32px, 4vw, 56px)',
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
              color: 'var(--vt-fg)',
              margin: 0,
            }}
          >
            Stack Explorer
          </h2>

          {/* Category filters */}
          <div style={{ display: 'flex', gap: '4px' }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '9px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: activeCategory === cat.id ? 'var(--vt-surface)' : 'var(--vt-dim)',
                  background: activeCategory === cat.id ? 'var(--vt-fg)' : 'none',
                  border: `1px solid ${activeCategory === cat.id ? 'var(--vt-fg)' : 'var(--vt-border)'}`,
                  padding: '6px 12px',
                  transition: 'all 0.18s ease',
                }}
                onMouseEnter={(e) => {
                  if (activeCategory !== cat.id) {
                    e.currentTarget.style.borderColor = 'var(--vt-dim)'
                    e.currentTarget.style.color = 'var(--vt-fg)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeCategory !== cat.id) {
                    e.currentTarget.style.borderColor = 'var(--vt-border)'
                    e.currentTarget.style.color = 'var(--vt-dim)'
                  }
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div style={{ border: '1px solid #D9E0E3' }}>
          {filteredTech.length === 0 ? (
            <div style={{ padding: '60px', textAlign: 'center', fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', color: 'var(--vt-dim)', letterSpacing: '0.1em' }}>
              No technologies in this category yet
            </div>
          ) : (
            filteredTech.map((card) => (
              <TechCardItem key={card.id} card={card} />
            ))
          )}
        </div>
      </div>

      {/* ── Comparisons ── */}
      <div style={{ borderTop: '1px solid #D9E0E3' }}>
        <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '80px 40px' }}>
          <div style={{ marginBottom: '48px' }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.12em', color: 'var(--vt-dim)', marginBottom: '12px', textTransform: 'uppercase' }}>
              Compare Options
            </div>
            <h2
              style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(32px, 4vw, 56px)',
                letterSpacing: '-0.02em',
                textTransform: 'uppercase',
                color: 'var(--vt-fg)',
                margin: '0 0 32px',
              }}
            >
              Side by Side
            </h2>

            {/* Comparison tabs */}
            <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid #D9E0E3' }}>
              {comparisons.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => setActiveComparison(i)}
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '9px',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: activeComparison === i ? 'var(--vt-fg)' : 'var(--vt-dim)',
                    background: 'none',
                    border: 'none',
                    borderBottom: `2px solid ${activeComparison === i ? 'var(--vt-fg)' : 'transparent'}`,
                    padding: '14px 20px',
                    transition: 'color 0.2s, border-color 0.2s',
                    marginBottom: '-1px',
                  }}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <ComparisonTable comparison={comparisons[activeComparison]} />
        </div>
      </div>

      {/* ── Smart Recommendations ── */}
      <div style={{ borderTop: '1px solid #D9E0E3', background: '#0A0A0A' }}>
        <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '80px 40px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '80px', alignItems: 'start' }}>
            <div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.12em', color: 'var(--vt-dim)', marginBottom: '12px', textTransform: 'uppercase' }}>
                Recommendations
              </div>
              <h2
                style={{
                  fontFamily: 'Barlow Condensed, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(32px, 4vw, 56px)',
                  letterSpacing: '-0.02em',
                  textTransform: 'uppercase',
                  color: 'var(--vt-fg)',
                  margin: '0 0 20px',
                  lineHeight: 0.95,
                }}
              >
                What do you need?
              </h2>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-dim)', lineHeight: 1.7, margin: 0 }}>
                Answer four questions and we will tell you exactly what we would recommend — and why.
              </p>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300, color: 'var(--vt-dim)', lineHeight: 1.7, margin: '12px 0 0', fontStyle: 'italic' }}>
                We recommend what is right, not what is most profitable.
              </p>
            </div>

            <WizardSection navigate={navigate} />
          </div>
        </div>
      </div>

      {/* ── Honest Consulting ── */}
      <div style={{ borderTop: '1px solid #D9E0E3' }}>
        <div
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            padding: '80px 40px 120px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'center',
          }}
        >
          <h2
            style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(40px, 6vw, 88px)',
              lineHeight: 0.9,
              letterSpacing: '-0.025em',
              textTransform: 'uppercase',
              color: 'var(--vt-fg)',
              margin: 0,
            }}
          >
            The right tool,<br />not the most<br />expensive one.
          </h2>
          <div>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300, color: 'var(--vt-muted)', lineHeight: 1.85, margin: '0 0 20px' }}>
              If a landing page solves your problem, we will recommend a landing page.
              If WordPress is the right tool, we will recommend WordPress.
              We do not upsell custom development to clients who do not need it.
            </p>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300, color: 'var(--vt-muted)', lineHeight: 1.85, margin: '0 0 32px' }}>
              Our reputation is built on clients who trust our advice — because that advice has always been in their interest, not ours.
            </p>
            <button
              onClick={() => navigate('contact')}
              style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--vt-surface)', background: 'var(--vt-fg)', border: 'none', padding: '14px 28px', transition: 'opacity 0.18s' }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.84')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              Start a Conversation ↗
            </button>
          </div>
        </div>
      </div>
    </div>
    </SEO>
  )
}
