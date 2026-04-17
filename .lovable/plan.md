

The user wants to convert this multi-page VizeEst site into a **single-page marketing landing page** for campaigns, and remove all other pages. I need to plan a comprehensive, conversion-optimized landing page that consolidates the best content from across the existing site into one persuasive scroll experience.

Let me think through what a high-converting campaign landing page needs:
1. Strong hero with clear value prop + primary CTA
2. Social proof early (logos, stats)
3. Problem/agitation section
4. Solution overview
5. Feature/capability showcase
6. How it works (process)
7. Who it's for (audience targeting)
8. Deeper benefits / differentiators
9. Pricing teaser (campaign-friendly)
10. FAQ
11. Final CTA with form
12. Minimal footer

I'll reuse existing components where they shine and add new campaign-specific sections (lead capture form, urgency/offer banner, testimonial-style block, comparison block).

# Campaign Landing Page — Plan

## Goal
Convert the multi-page VizeEst site into one long-form, conversion-optimized landing page at `/`. Remove every other page and route.

## New Single-Page Structure (top to bottom)

1. **Announcement Bar** (new) — thin sticky bar with campaign offer (e.g. "Limited early-access for steel fabricators — Book a demo this month").
2. **Hero** — reuse `HeroSection` (slightly tightened copy + dual CTA: "Book Demo" + "See It In Action" scroll link).
3. **Trust Bar** — reuse `TrustBar` with client logos.
4. **Problem Section** (new) — "The hidden cost of slow, error-prone takeoffs" with 3-4 pain points + stat callouts.
5. **Solution / Why It Matters** — reuse `WhyItMatters`.
6. **Feature Grid (Capabilities)** — reuse `FeatureGrid`, expanded to show all 5 capabilities inline (no links out).
7. **How It Works** — reuse `HowItWorks`.
8. **Visual Proof Section** (new) — side-by-side "Before VizeEst / With VizeEst" using existing `BeforeAfterView` visual.
9. **Who It's For** — reuse `WhoItHelps` (Fabricators, Detailers, Estimators) as inline cards, no links out.
10. **Results / Outcomes** (new) — 3-4 big stat cards (e.g. "70% faster takeoffs", "90% fewer scope misses") with `useCountUp` animation.
11. **Pricing Teaser** — reuse `PricingTeaser`, all CTAs point to lead form / Calendly.
12. **FAQ** — reuse `FAQSection` with merged set of top questions from `FAQPage`.
13. **Lead Capture / Final CTA** (new) — full-width section with inline form (name, company, email, role) + Calendly fallback + reassurance copy.
14. **Minimal Footer** — slim version: logo, copyright, contact email, social. No nav links.

## Component Changes

**New components**
- `src/components/home/AnnouncementBar.tsx` — dismissible top bar.
- `src/components/home/ProblemSection.tsx` — pain points grid.
- `src/components/home/VisualProof.tsx` — wraps `BeforeAfterView` with copy.
- `src/components/home/ResultsSection.tsx` — animated stat cards.
- `src/components/home/LeadCaptureCTA.tsx` — form + Calendly CTA (form posts to a placeholder handler / mailto for now; can be wired to backend later).

**Edited**
- `src/pages/Index.tsx` — assemble the new section order above.
- `src/App.tsx` — strip all routes except `/` and `*` (NotFound).
- `src/components/Navbar.tsx` — replace dropdown nav with anchor links to in-page sections (`#features`, `#how-it-works`, `#pricing`, `#faq`) + primary CTA. Remove all multi-page navigation.
- `src/components/Footer.tsx` — slim down to logo + copyright + social/contact only.
- `src/index.css` — add scroll-margin to anchor sections so sticky navbar doesn't cover headings.

## Pages & Routes to Delete

Delete these files:
- All of `src/pages/capabilities/` (5 files)
- All of `src/pages/who-its-for/` (3 files)
- All of `src/pages/platform/` (3 files)
- All of `src/pages/company/` (4 files)
- `src/pages/Pricing.tsx`
- `src/pages/Privacy.tsx`
- `src/pages/Terms.tsx`
- `src/data/blogPosts.ts` (no longer referenced)
- `src/components/SubpageLayout.tsx` (no longer referenced)
- `src/components/ScrollToTop.tsx` (single page, not needed)

Keep: `Index.tsx`, `NotFound.tsx`.

Update `src/App.tsx` to only register `/` and `*` routes and remove all the deleted imports + `<ScrollToTop />`.

## Copy Direction (campaign tone)

- Action-oriented, benefit-led headlines.
- Quantified outcomes wherever possible ("Cut takeoff time in half", "Spot scope gaps before they cost you bids").
- Clear single CTA repeated through the page: **Book a Demo** (primary) with **Get Started Free** as secondary.
- Address steel-fabricator estimators specifically; keep human, no hyphenated AI buzzwords (per existing memory rule).

## Risks / Notes

- Anchor links require `id` attributes on each section wrapper — will add to `Index.tsx`.
- Navbar becomes single-page; mobile menu collapses to anchor links + CTA.
- Lead form has no backend; will submit to a `mailto:` or simply show a success toast. Can be wired to Lovable Cloud / a webhook later if desired.
- 404 page still exists for any stale links; it will redirect users back to `/`.

