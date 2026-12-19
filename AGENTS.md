# AGENTS.md — Interactive Next.js Portfolio Engineering Rules

## 1. Objective
Build a responsive, high-craft interactive personal portfolio using Next.js (App Router) that consolidates multi-disciplinary works (Web, Mobile, AI/ML, UI/UX, Systems) into a fast, scannable, accessible experience across desktop and mobile.

## 2. Tech Stack (Strict)
- **Framework:** Next.js (App Router), React 19, TypeScript (`strict: true`).
- **Styling:** Tailwind CSS v4 + CSS custom properties in `globals.css`.
- **3D Engine:** `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`.
- **UI Motion:** `motion` (`motion/react`) using `LazyMotion` + `m.*` components.
- **Icons:** `lucide-react`.
- **No Unnecessary Bloat:** Do NOT install GSAP, Lenis, Redux, or heavy UI component libraries unless explicitly requested. Rely on native browser scroll momentum.

## 3. Strict Division of Labor (Animation Architecture)
NEVER animate the same DOM element with more than one animation engine:
1. **Three.js / R3F:** Interactive ambient 3D centerpiece/background in the Hero section ONLY. Must react subtly to pointer/touch without blocking text readability or scroll.
2. **Motion (`motion/react`):** Stateful UI transitions ONLY — category filter tab indicator (`layoutId`), Bento Grid item filtering (`layout`), Quick Preview drawer/modal (`AnimatePresence`), Command Search modal, and subtle tactile micro-interactions (`100–250ms`).
3. **CSS Scroll-Driven Animations:** Below-the-fold reveal effects and top reading progress bar wrapped inside `@supports (animation-timeline: view())` and `@supports (animation-timeline: scroll())` with graceful static fallback (0 KB JS).

## 4. Non-Negotiable Performance & Mobile Guardrails
- **Instant Hero LCP:** Above-the-fold hero headline, positioning statement, and primary CTA MUST render immediately at `opacity: 1`. NO blocking preloader screens. NO delayed hero fade-in.
- **Stable Mobile Viewport:** Use `min-h-[100svh]` (not `100vh` or `100dvh`) for the Hero section to prevent iOS/Android address bar resize jumps.
- **Lazy-Loaded 3D:** Load the Three.js scene strictly via `next/dynamic(..., { ssr: false })` inside a dedicated client wrapper so SSR HTML is never blocked.
- **Mobile GPU Protection:**
  - Clamp canvas DPR: `dpr={[1, 1.5]}` on mobile (`< 768px`) and `dpr={[1, 2]}` on desktop.
  - Use `frameloop="demand"` and call `invalidate()` only on pointer movement, interaction, or resize (or pause rendering when Hero is out of viewport via `IntersectionObserver`).
  - Disable shadows and heavy post-processing passes on viewports `< 768px`.
  - Keep procedural geometry lightweight (low vertex count) or Draco/Meshopt compressed `.glb`.
  - Provide a clean CSS visual fallback inside `WebGLErrorBoundary` and when `prefers-reduced-motion: reduce` is active.
- **Bundle Discipline:** Import from `motion/react` with `<LazyMotion features={domMax} strict>` (or `domAnimation` where layout animations are not needed) and use `<m.div>`, never raw `<motion.div>`.
- **Compositor-Only CSS/Motion:** Animate ONLY `transform` and `opacity`. Never animate `width`, `height`, `top`, `left`, `margin`, or `box-shadow`. Do NOT apply blanket `will-change: transform` to lists. Keep `backdrop-filter` blur `<= 12px` on small surfaces only.

## 5. Accessibility, UX & Anti-Slop Rules
- **DOM-First Content:** All project titles, descriptions, tech stacks, roles, and links MUST remain semantic HTML DOM elements. Never render critical readable text inside WebGL Canvas.
- **Reduced Motion:** Wrap the app in `<MotionConfig reducedMotion="user">`. Under `@media (prefers-reduced-motion: reduce)`, replace spatial motion with `<= 100ms` opacity cross-fades and halt 3D idle rotation.
- **Touch Ergonomics:** Isolate all hover-only transitions and pointer effects inside `@media (hover: hover) and (pointer: fine)`. Ensure project titles and action buttons are visible by default on touch devices. All interactive targets MUST be at least `44x44px`.
- **Single Motion Language:** Define centralized easing/spring tokens in `src/lib/motion.ts` and reuse them consistently across all UI interactions.
- **Visual Craft:** Maintain clean editorial typography (clear display + readable sans pairing), generous whitespace, high contrast, and structured Bento Grid cards. Avoid generic neon-glow dark-mode templates, cluttered badges, or decorative stock gradients.

## 6. Workflow Protocol
- Follow `PLAN.md` sequentially, one phase at a time.
- After completing each phase, run `npm run lint` and `npm run build` (or `npx tsc --noEmit`) to verify zero errors before proceeding.
- Ask clarifying questions before altering scope or adding dependencies.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
