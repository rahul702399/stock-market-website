# Project memory

## Product intent & audience

- Personal brand site for Pankaj Bhardwaj — stock market trader and educator (15+ years experience).
- Primary conversion goal: drive visitors to join the Telegram community; site-wide oval "Join Telegram" pill button with Telegram icon pinned to the right side of the screen, with entrance animation.
- Simplified single-page landing: hero (profile image + intro), Experience/Philosophy stats, Telegram community banner, Contact, Footer with risk disclaimer.
- The "The Person Behind the Process" (About) and "What I Do" (Services) sections were removed per user request, along with their navigation links.
- Audience: aspiring and active traders seeking stock education and disciplined market analysis.

## Brand personality & voice

- Premium, trustworthy, disciplined; professional rather than flashy.
- Educational, honest tone — no invented awards, certifications, or performance/return claims; risk disclaimers required.

## Visual design & UX direction

- Dark forest-green financial theme with dark-green gradients, subtle glow accents, premium/elegant typography.
- Global background: a stock-chart themed image now used as a site-wide backdrop behind all sections (hero, experience, Telegram, contact, footer), with a dark forest-green overlay so text contrast is preserved; adapts to mobile.
- Profile image (`manoj.jpeg`, user-uploaded) remains the hero centerpiece: original appearance preserved, elegant premium frame, subtle green lighting, responsive cropping, reveal animation.
- Content bands render translucent above the global background so the chart texture carries through the page.
- Horizontal stats band for experience; animations kept subtle and fast (smooth scrolling, viewport fade-ins, animated CTAs).
- Floating Telegram control: oval pill (right side) with icon + "Join Telegram" label, glow/pulse styling; must not cover content on mobile.
- Fully responsive (desktop → mobile): touch-friendly buttons, no horizontal scroll.
- Stack: React + TypeScript + Tailwind CSS + lucide-react only; `@/` path alias; reusable components.

## Decisions, constraints & rationale

- Site-wide wording change: "trading" replaced with "stock" everywhere; "disciplane" normalized to "discipline" ("Stock with Discipline").
- Contact form validates input but has no backend — feedback must not fake success; it currently opens the visitor's email app.
- Contact email on site: Pankajbhardwaj0016@gmail.com (public contact, fine to store).
- SEO metadata, optimized image loading, and accessibility (labels, focus states) required; production build and type checks pass.

## Open questions & assumptions

- Contact form backend/submission service not chosen yet (email-app workaround in place).
- Whether removed sections might return as separate pages later, or the site stays minimal single-page.
- Hero image asset is the user-uploaded `manoj.jpeg`; confirm optimization/format if performance issues arise.
- Global background image: confirm exact asset name/optimization (overlay opacity balance between texture visibility and readability may need tuning per section).