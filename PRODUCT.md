# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Technical recruiters evaluating a candidate for software engineering roles.

## Product Purpose

A personal portfolio that shows who Fallin Vanjava is, what they build, proof of work, core capabilities, and how to contact them within 60 seconds and 1–2 clicks.

## Positioning

A single scannable site with live case studies of four real repositories the owner built: KAINARA, DompetKu, Todoo, and Saham Indonesia Live.

## Operating Context

Visitors arrive on desktop or mobile web, scroll through sections, filter project cards, open quick preview drawers, open full case-study pages, or use Ctrl+K command search to jump to content.

## Capabilities and Constraints

- Stack: Next.js App Router, React 19, TypeScript strict, Tailwind CSS v4, lucide-react, Three.js via `@react-three/fiber` and `@react-three/drei` only in Hero, `motion/react` via `LazyMotion strict`.
- No GSAP, Lenis, Redux, or heavy UI component libraries.
- No blocking preloader; Hero renders immediately at `opacity: 1`.
- Hover effects only under `@media (hover: hover) and (pointer: fine)`.
- Animated only transform/opacity via Motion; scroll-driven reveals via CSS `@supports`.
- Interactive targets minimum `44x44px`; visible focus outlines.
- Project data comes from `src/data/projects.ts`; contact from `src/data/profile.ts`.

## Brand Commitments

- Owner name: Fallin Vanjava.
- Public contact: GitHub `FallinVanjava`; email `fadhilnoufal7@gmail.com`.
- No LinkedIn URL provided; do not fabricate.

## Evidence on Hand

- `src/data/projects.ts`: 4 projects with summary, problem, solution, decisions, stack, repoUrl, optional liveUrl.
- `src/data/profile.ts`: owner name, headline, specialty summary, bio, location, timezone, email, GitHub link.
- README content fetched from the four GitHub repositories; no invented metrics or stats.

## Product Principles

- Recruiter-first scanability: name, headline, work proof, and contact visible immediately.
- No fabricated claims, no dead links, no placeholder metrics.
- Warm editorial visual language from DESIGN.md retained unless changed by a new-work step.

## Accessibility & Inclusion

WCAG 2.2 AA contrast targets; keyboard navigation; visible focus states; reduced motion support via `MotionConfig reducedMotion="user"`.
