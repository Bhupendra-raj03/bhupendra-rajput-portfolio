# Portfolio Reimagined — Blank Canvas Rebuild

Rebuild `src/routes/index.tsx` from zero. Same brand, typography, projects, and light premium palette — everything else changes. The portfolio becomes a chaptered interactive story organized around the questions a recruiter actually asks, with a different visual system per chapter so no two viewports feel the same.

---

## Structure — 9 chapters, each visually distinct

Each chapter is a self-contained "scene" with its own layout language. A thin persistent chapter indicator (top-right, non-intrusive) shows progress: `01 / 09 · Who are you?`. No traditional nav bar.

### 01 · Overture — "Who are you?"
**Layout:** Full-viewport editorial cover. Oversized display type ("Bhupendra Rajput") that mask-reveals on load. Portrait sits as a small pinned tile bottom-left. Right side: a live-typed one-liner ("Product designer. Fintech. AI. Enterprise."). Bottom: a single line — *"Scroll. This is not a portfolio. It's a walkthrough."*
**Interaction:** Cursor moves a subtle spotlight across the type. Scroll indicator is a thin vertical progress rail on the right edge.

### 02 · Signal — "Can I trust you?"
**Layout:** Horizontal ticker of hard facts (1+ yr · India · Fintech · AI · SaaS · Enterprise · Previously Averybit Solutions · 2 live products · 2 concept explorations) scrolling once, then locking into a compact 3-column fact block. No cards. No badges. Just typography and rules.
**Interaction:** Sticky headline "Here's what's real." — the ticker resolves into the fact block on scroll pin.

### 03 · The Vault — "Show me your best work" (LIVE work, emphasized)
Two live projects get **80% of the visual weight**. Concepts live in a separate later chapter.

**LUCA Plus — Editorial Story**
Full-bleed hero image, magazine layout: oversized project name as marginalia running vertically, prose column center, three inline detail frames (problem / design / result) that scale up on scroll into view. Sticky "LIVE · LUCA Plus" tag follows.

**PropFlo AI — Interactive Product Demo**
Split layout: left column = scroll-controlled walkthrough narration; right column = pinned device frame where the homepage image cross-fades through 3 states as user scrolls. Ends with a "See it live ↗" link.

### 04 · Method — "How do you solve problems?"
**Layout:** Horizontal-scroll storyboard (4 panels wide, snapping). Each panel = one step of the process (Listen → Frame → Prototype → Ship), each with a hand-drawn-style annotation over a real project artifact. Not a generic process diagram.
**Interaction:** Panels snap on horizontal scroll; a bottom progress bar shows position.

### 05 · Mind — "How do you think?"
**Layout:** Dense typographic manifesto. 6 principles as oversized numbered statements ("01 — Users don't read. They scan.") stacked with tight leading. Each principle expands on hover to reveal a one-sentence application drawn from a real project.
**Interaction:** Hover reveal only. No cards.

### 06 · Concepts — "What do you explore on your own?"
**Layout:** Asymmetric split. Left half = OneTap presented as a **phone-first mockup** floating with a soft parallax shadow, one-line concept caption. Right half = SkillNest presented as a **journey map ribbon** — user steps drawn as a horizontal path with 4 waypoints. Clearly labeled "CONCEPT · self-initiated."
**Interaction:** Phone tilts subtly with cursor. Journey ribbon draws in on scroll.

### 07 · Craft — "How do you collaborate & ship?"
**Layout:** Three-column editorial: Design Tools · Product Thinking · Developer Handoff. No progress bars, no percentages. Each column is a short prose paragraph followed by a compact inline tag list. Feels like a magazine sidebar, not a skills grid.

### 08 · Lessons — "How honest are you?"
**Layout:** Sticky-left prompt ("What I got wrong.") with a right-side vertical stack of 4 short first-person notes. Each note ~2 sentences, timestamped ("Month 3", "Month 7", …). No embellishment.

### 09 · Close — "Let's work together"
**Layout:** Single centered viewport. Oversized statement: "I'm looking for a product team that ships." Below: three actions as inline typographic links (not buttons) — `Email →` · `LinkedIn →` · `Download CV ↓`. Footer line: one signature + timezone.
**Interaction:** Cursor becomes a subtle circle over the actions; magnetic pull.

---

## What gets removed
- Snake game, snake score, entry overlay (already removed — stays out).
- All existing card grids (WhyHire pills, project card grid, tool group cards).
- Traditional About and Tools sections as they currently exist.
- Recruiter fact strip in current form (folded into Chapter 02).
- Duplicated CTA blocks.
- Any repeated "section with heading + subheading + grid" pattern.

## What is preserved
- Palette in `src/styles.css` (light premium, indigo primary, coral accent, cyan highlight).
- Type stack (Clash Display + Satoshi) and `text-hero` / `text-section` utilities.
- All real project data, portrait, CV asset, existing image assets.
- SEO metadata in `__root.tsx`.
- `sitemap.xml` route, error boundaries, routing shell.

## Density & motion rules
- Every viewport must carry meaningful content — no empty hero-sized transitions.
- Motion only on: chapter entry, sticky element pins, hover reveals in Chapter 05, cursor spotlight in Chapters 01 and 09, horizontal snap in Chapter 04, parallax in Chapter 06.
- Everything else is static. No decorative floating shapes, no ambient particles, no marquee loops except the single ticker in Chapter 02.

## Technical notes
- Single file rewrite: `src/routes/index.tsx`. Keep `createFileRoute("/")`, keep `head()` unchanged.
- Use Motion for React (`motion/react`) already-in-project patterns (`useScroll`, `useTransform`, `useInView`) — no new dependencies.
- Chapter progress indicator = single fixed element reading `useScroll()` on `document`, mapped to chapter index via a ref array.
- Horizontal snap chapter uses CSS `scroll-snap-type: x mandatory` inside a `overflow-x-auto` container — no JS scroll hijacking.
- All images already in `src/assets/*` — reuse existing `.asset.json` paths.
- Ship in one pass. Type-check with `tsgo` after write.

## Deliverable
One rewritten `src/routes/index.tsx` implementing all 9 chapters end-to-end. Nothing else changes.
