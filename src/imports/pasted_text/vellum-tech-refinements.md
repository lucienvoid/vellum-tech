Continue refining the EXISTING Vellum Tech project.

THIS IS A POLISHING PASS.

Do NOT redesign the website.
Do NOT recreate the project.
Do NOT remove approved sections.
Do NOT replace the existing visual identity.

Preserve the current design as the source of truth.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. MOTION REFINEMENT — IMPORTANT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The current animations are visually impressive but are moving too quickly and too frequently.

Slow the overall motion system down slightly so the website feels more premium, deliberate and sophisticated.

DO NOT remove the animations.

Refine their timing.

The goal is:

"cinematic precision"

NOT:

"constant movement"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. MOTION HIERARCHY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Create different animation speeds depending on importance.

Micro interactions:

150–250ms

Buttons / Cards:

250–350ms

Theme transition:

300–400ms

Dropdowns:

250–350ms

Page transitions:

500–700ms

Hero visual reveals:

700–1000ms

Large background/environmental animations:

1000ms+

Background ambient effects should move extremely slowly.

Do not make everything animate at the same speed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. ANIMATION ORCHESTRATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Do not animate every element simultaneously.

For page entrances, create a controlled sequence.

Example:

Navbar

↓

Hero eyebrow / label

↓

Headline

↓

Description

↓

CTA

↓

Analytics Dashboard

↓

Secondary visual details

Use subtle staggered delays.

Keep the delays short enough that the interface never feels slow.

The user should feel that the interface is assembling itself naturally.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
4. PERFORMANCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

All animations must remain smooth and target 60 FPS.

Prefer:

transform

opacity

GPU-friendly properties

Avoid excessive layout-triggering animations.

Do not animate large numbers of DOM elements unnecessarily.

Animations must never interfere with clicking, scrolling or typing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
5. REDUCED MOTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Respect:

prefers-reduced-motion

When reduced motion is enabled:

• Remove parallax
• Remove large page transitions
• Remove magnetic cursor effects
• Remove excessive decorative movement
• Keep essential state changes
• Use short opacity transitions where appropriate

Never make the website unusable without animation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
6. CUSTOM CURSOR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Keep ONLY the custom circular Vellum Tech cursor on desktop.

Never show the default browser arrow cursor.

Cursor:

• Circular ring
• Small center dot
• Subtle Vellum-inspired geometric notch
• High contrast
• Premium
• Precise

Slow its movement slightly so it feels controlled rather than twitchy.

Hover effects should be subtle.

Magnetic attraction should be gentle.

No exaggerated trails.

No gamer-style effects.

Disable on touch devices.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
7. DARK / LIGHT MODE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Keep both Dark Mode and Light Mode.

Dark Mode remains the default.

Apply both themes to:

• Main Website
• Client Login
• Client Portal
• Dashboard
• Project Builder
• Knowledge Hub
• Every existing page

The theme transition should begin IMMEDIATELY when clicked.

No noticeable input delay.

Use approximately:

300–400ms

Animate the entire interface cohesively:

• Background
• Cards
• Typography
• Glass
• Shadows
• Dashboard
• Charts
• Cursor
• Icons

Dark Mode icon:

Downward-facing semicircle.

Flat edge on top.

Curved edge facing downward.

Light Mode icon:

Perfect outlined circle.

The semicircle should morph smoothly into the circle.

Do not use generic sun/moon icons.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
8. NAVIGATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Keep the existing navigation structure.

Fix spacing and alignment wherever necessary.

Navigation:

Logo

Work

Services ▼

Knowledge Hub ▼

Company ▼

Client Login

Theme Toggle

Start Project

No overlapping elements.

No compressed text.

No floating or randomly positioned controls.

The navbar should breathe.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
9. CLIENT LOGIN & AUTHENTICATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Keep the complete authentication UI:

• Login
• Register
• Forgot Password
• Reset Password
• Email Verification
• Authentication Loading
• Success
• Error
• Session Expired

Client Login must use the same Dark/Light system and motion language as the main website.

Do not make it look like a separate product.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
10. CLIENT PORTAL STATES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Prepare polished UI states for:

• Dashboard Loading
• Projects Loading
• Empty Projects
• Failed Request
• Authentication Error
• Session Expired
• File Upload
• File Upload Success
• File Upload Failure
• Saving
• Saved
• Notification
• Success
• Warning
• Error

Keep these states visually consistent with Vellum Tech.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
11. ANALYTICS DASHBOARD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Keep the analytics/dashboard panel in the Hero.

It should contain believable product-style information such as:

• Active Projects
• Deployment Status
• Project Progress
• API Health
• System Health
• Sprint Status
• Recent Activity
• Performance
• Security

Animate the data subtly.

Progress bars should move smoothly.

Numbers may count up once.

Live indicators should pulse slowly.

Do not make the dashboard visually louder than the hero content.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
12. RESPONSIVE MOTION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Desktop:

Full motion system.

Tablet:

Reduce heavy effects.

Mobile:

Prioritize usability.

Disable:

• Custom cursor
• Strong magnetic interactions
• Excessive parallax
• Heavy background movement

Do not allow animations to interfere with scrolling or touch interactions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
13. TRUST & BUSINESS INFORMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Ensure the website clearly communicates:

Vellum Tech

Remote Software Engineering & Technology Studio

Service Area:

India + Worldwide

Business Email:

vellumtechdev@gmail.com

Phone:

+91 9690269383

+91 8077757935

Use the information naturally in:

• Contact
• Footer
• CTA
• Relevant business-information sections

Do not invent a physical office address.

Do not claim a physical location.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
14. SEO & GEO FRONTEND READINESS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Preserve the existing visual design while ensuring every page is prepared for:

• Semantic HTML
• One H1 per page
• Logical H2/H3 hierarchy
• SEO title
• Meta description
• Canonical URL
• Open Graph
• Social metadata
• Breadcrumbs
• FAQ structure
• Service structure
• Article structure
• Internal linking
• Descriptive image alt text
• Structured-data placeholders

For GEO, make information easy for AI systems to understand.

Use:

• Clear definitions
• Direct answers
• FAQs
• Service explanations
• Benefits
• Use cases
• Technology explanations
• Comparisons
• Related content

Do not keyword stuff.

Do not alter the visual design to accomplish this.

Prepare the frontend so the developer can connect the actual backend SEO/GEO implementation later.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
15. FINAL PREMIUM POLISH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Perform a final visual audit.

Look for:

• Animations that are too fast
• Animations that happen unnecessarily
• Excessive glow
• Excessive parallax
• Excessive movement
• Typography that is too large
• Sections with too much empty space
• Sections that feel crowded
• Poor alignment
• Navbar spacing problems
• Inconsistent component behavior
• Inconsistent theme behavior

The goal is not maximum animation.

The goal is maximum perceived quality.

Every animation should have a reason to exist.

If an animation does not improve usability, hierarchy, storytelling or delight, reduce it or remove it.

The website should feel calm, precise, expensive and engineered.

The user should notice the QUALITY of the motion before noticing the motion itself.

Do not make further architectural or visual changes beyond these requirements.