# DESIGN.md — Seven-Segment Portfolio System

## Direction

A portfolio as a digital instrument panel. The visual mechanism is the seven-segment readout: each of four real repositories occupies a numbered slot, making the work immediately scannable without invented metrics or status claims. The interface uses a matte near-black chassis, recessed panels, sharp LED colour accents, and clear sans-serif copy. Avoid decorative neon glow, gradients, and dashboard ornament.

## Audience and task

Technical recruiters should identify Fallin Vanjava, scan KAINARA, DompetKu, Todoo, and Saham Indonesia Live, inspect project details, and reach the owner within 60 seconds and 1–2 clicks.

## Tokens

Defined in `src/app/globals.css`.

| Token | Value | Use |
| --- | --- | --- |
| `--bg-canvas` | `#0B0D0F` | Page ground |
| `--bg-surface` | `#12161A` | Panels and cards |
| `--bg-surface-hover` | `#1B2127` | Pointer hover only |
| `--text-primary` | `#F2F4F7` | Main copy |
| `--text-secondary` | `#A3ADB8` | Supporting copy |
| `--text-muted` | `#85909C` | Metadata |
| `--border-subtle` | `#232930` | Dividers |
| `--border-strong` | `#3A4350` | Panel boundaries |
| `--accent-primary` | `#22E58A` | Primary LED and action |
| `--led-cyan` | `#38BDF8` | Mobile category |
| `--led-amber` | `#F5A623` | Systems category |
| `--led-coral` | `#F45B69` | AI/ML category |

Body copy uses Space Grotesk. Counters and metadata use Geist Mono. Seven-segment numerals are rendered as small inline SVG digits in `src/components/portfolio/SevenSegment.tsx`.

## Surface structure

- **Navbar:** Sticky instrument strip, owner handle, section navigation, command search.
- **Hero:** Immediate headline and specialty copy beside a seven-segment project count and four project slots. Interactive 3D remains decorative and subordinate.
- **Projects:** Filterable directory with slot numbers, repository links, live demo where available, and preview drawer.
- **About:** Verified bio, location/timezone, technologies, and project list. No invented employment or education history.
- **Contact:** Verified email and GitHub only.
- **Case studies:** Static routes for each repository with overview, problem, solution, decisions, stack, and source links.

## Interaction and accessibility

- `motion/react` handles UI state transitions; Three.js is restricted to the hero.
- CSS scroll reveals and reading progress are progressive enhancements with reduced-motion fallback.
- Hover effects are scoped to `(hover: hover) and (pointer: fine)`.
- Interactive targets remain at least 44×44px; keyboard focus is visible.
- Seven-segment SVG digits are decorative when adjacent text conveys their meaning; labeled readouts expose an accessible label.
- Core content remains DOM text. No project facts are rendered only in Canvas.

## Content guardrails

Project facts come from `src/data/projects.ts`; profile and contact facts come from `src/data/profile.ts`. Do not add metrics, endorsements, availability, employment dates, education, or social profiles without evidence.
