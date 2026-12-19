---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

# Surface: / (Personal Portfolio)

## Mode

Experience

## Audience & Job

Technical recruiter verifying four real software projects (KAINARA, DompetKu, Todoo, Saham Indonesia Live) and contacting Fallin Vanjava within 60 seconds.

## Proof & Constraints

- Code-led build (OpenRouter image generation unavailable: insufficient credits).
- Truthful to `PRODUCT.md`, `src/data/projects.ts`, and `src/data/profile.ts`: no fabricated metrics, stats, or career/education entries.
- Hero renders immediately at `opacity: 1` inside `min-h-[100svh]` with lazy-loaded Three.js (`HeroCanvasLoader`).
- Hover effects isolated to `@media (hover: hover) and (pointer: fine)`; all project titles and actions visible on touch; targets >= 44x44px; WCAG 2.2 AA contrast.

## Direction Contract

### THESIS

Treat the portfolio as a crisp seven-segment digital instrument panel—every project sits in a fixed numbered readout slot (`01`–`04`) with lit LED status indicators on a matte dark bezel, refusing generic dark-neon glow templates or warm cream editorial cards.

### OWN-WORLD

A dark near-black instrument-panel ground, with seven-segment digit and LED colour used as the signal; restrained neutral text and simple recessed panels keep project details legible. Seven-segment numerals carry the signature; readable sans-serif copy carries the content. No decorative glow that competes with text.

### STORY

A recruiter lands directly on the instrument panel: sees who Fallin Vanjava is, scans the four numbered LED project slots (`01` KAINARA, `02` DompetKu, `03` Todoo, `04` Saham Indonesia Live) in the first viewport or immediately below, filters by Web/Mobile/Systems with tactile LED-tab switching, inspects architecture notes in the drawer or full case-study route, and reaches Fallin via `fadhilnoufal7@gmail.com` or GitHub.

### FIRST VIEWPORT

Sticky instrument bar with Fallin's name, navigation, and `Ctrl+K` search. Hero pairs an immediate headline and specialty summary with a seven-segment `04` project count and four numbered project slots. Keep the existing lightweight Three.js scene subordinate to the readable project list.

### FORM

Seven-Segment Alarm Clock (`signals-instruments-seven-segment-alarm-clock`, assigned index 6, reroll 1). Seed: seed:431e0773fc4a31ff.

### FINISH

unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
