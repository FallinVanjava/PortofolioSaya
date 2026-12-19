# PLAN.md — Next.js Interactive Portfolio Implementation Plan

## Phase 1: Project Initialization & Design System Foundation
- [x] Initialize Next.js (App Router, TypeScript, Tailwind CSS, ESLint, `src/` directory).
- [x] Install core dependencies: `motion`, `lucide-react`, `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`.
- [x] Configure typography in `src/app/layout.tsx` via `next/font/google` (editorial display serif + clean geometric sans + mono for tech tags).
- [x] Create `src/lib/motion.ts` containing unified transition tokens (e.g., `FAST_UI: 0.15s`, `STANDARD_SPRING`, `EASE_OUT_EXPO`).
- [x] Implement `src/components/motion/MotionProvider.tsx` wrapping children with `<MotionConfig reducedMotion="user">` and `<LazyMotion features={domMax} strict>`.
- [x] Define CSS tokens, `@media (hover: hover) and (pointer: fine)` utility helpers, and `@supports (animation-timeline: view())` rules in `src/app/globals.css`.
- [x] **Verification:** `npx tsc --noEmit` passes and dev server renders blank shell without hydration warnings.

## Phase 2: Typed Content Registry (`src/data/projects.ts`)
- [x] Define TypeScript interface `Project`:
  - `slug`, `title`, `tagline`, `category` (`"web" | "mobile" | "ai-ml" | "ui-ux" | "systems"`), `featured` (boolean for Bento span), `year`, `role`, `stack: string[]`, `metrics?: string`, `liveUrl?: string`, `repoUrl?: string`, `thumbnail`, `summary`, `problem`, `solution`, `decisions: string[]`.
- [x] Populate placeholder/structured sample entries covering all 5 categories so filtering, Bento sizing, and case study pages can be tested immediately.
- [x] Add profile config (`src/data/profile.ts`) for Hero positioning line, bio, availability status, and direct contact links (Email, GitHub, LinkedIn).
- [x] **Verification:** Strict TypeScript check passes with zero `any`.

## Phase 3: Instant Hero + Lazy-Loaded Three.js Interactive Stage
- [x] Build `src/components/portfolio/HeroSection.tsx`:
  - Uses `min-h-[100svh]` container.
  - Renders name, positioning headline, short specialty summary, primary CTA ("View Projects" jumping to `#projects`), and secondary CTA ("Quick Search / Ctrl+K") at `opacity: 1` immediately.
- [x] Build `src/components/three/HeroScene.tsx`:
  - Lightweight procedural 3D centerpiece (e.g., interactive wireframe/organic sculpted mesh or geometric nodal structure matching the site palette) that subtly responds to pointer/touch coordinates.
  - Implement `frameloop="demand"`, `IntersectionObserver` pause when off-screen, responsive DPR clamp (`[1, 1.5]` mobile / `[1, 2]` desktop), and reduced-motion static state.
- [x] Wrap `HeroScene` inside `WebGLErrorBoundary.tsx` and load via `HeroCanvasLoader.tsx` using `next/dynamic(..., { ssr: false })`.
- [x] **Verification:** Hero text is visible instantly on first paint; disabling WebGL or toggling Reduced Motion degrades cleanly without console errors.

## Phase 4: Filterable Bento Directory & Project Cards
- [x] Build `src/components/portfolio/ProjectDirectory.tsx`:
  - Category filter tabs (`All`, `Web`, `Mobile`, `AI/ML`, `UI/UX`, `Systems`) with shared indicator pill animated via Motion `layoutId="activeCategoryTab"`.
  - Responsive Bento Grid: 1 column on mobile (`< 768px`), asymmetric 2–3 column grid on desktop (`featured` items span 2 columns).
  - Animate card reordering smoothly using `<m.article layout>` inside `<AnimatePresence mode="popLayout">`.
- [x] Build `src/components/portfolio/ProjectCard.tsx`:
  - Displays thumbnail, category, year, title, concise tagline, top 3–4 stack tags, and direct **Live Demo** / **GitHub** buttons (`>= 44x44px` tap target).
  - Clicking card body opens Quick Preview Drawer; links stop propagation so users can jump straight to demo/repo in 1 click.
- [x] **Verification:** Switching tabs produces smooth `layoutId` and grid transitions without horizontal overflow on `390px` viewport.

## Phase 5: Quick Preview Drawer, Case Study Route & `Ctrl+K` Search
- [x] Build `src/components/portfolio/ProjectDrawer.tsx`:
  - Slide-over panel (bottom sheet on mobile, right drawer on desktop) powered by `AnimatePresence`.
  - Shows Problem, Solution, Key Technical Decisions, Full Tech Stack, and link to full dedicated route `/projects/[slug]`.
  - Supports `Escape` key close, backdrop click close, and focus management.
- [x] Build `src/app/projects/[slug]/page.tsx` using `generateStaticParams()` for fast static case study pages with clean reading typography.
- [x] Build `src/components/portfolio/CommandSearch.tsx`:
  - Triggered by `Ctrl+K` / `Cmd+K` on desktop or search button in `Navbar.tsx` on mobile.
  - Real-time client search filtering projects by title, category, or tech stack, plus quick jump links (About, Contact, GitHub, Resume).
- [x] **Verification:** Keyboard navigation (`Tab`, `Enter`, `Escape`, `Ctrl+K`) works seamlessly; static routes build cleanly.

## Phase 6: CSS Scroll-Driven Polish, About/Contact & Final Audit
- [x] Add `Navbar.tsx` with 0 KB JS CSS scroll-progress bar (`animation-timeline: scroll()`) and mobile-friendly navigation.
- [x] Add concise `About / Capabilities` and 1-click `Contact` sections with CSS `@supports (animation-timeline: view())` subtle scroll reveals.
- [x] Run full production audit:
  1. `npm run lint` and `npm run build` pass with zero errors/warnings.
  2. Test mobile viewport (`390x844`): zero horizontal overflow, all buttons `>= 44px`, no stuck hover states.
  3. Test `prefers-reduced-motion: reduce`: 3D stops moving, UI transitions become subtle cross-fades.
  4. Verify First Load JS size and confirm Hero elements never start at `opacity: 0`.