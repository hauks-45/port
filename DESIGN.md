# Design System

## Visual World

Architectural dark charcoal studio index. Deep matte charcoal surfaces (`#0B0B0C`, `#141416`) let warm classroom and studio photography (`/hero-bg.png`, `/profile.jpg`) and uncropped client design screenshots carry all visual richness, accented solely by warm amber drawn from the photography's natural lighting. Zero glassmorphism, zero gradient borders, zero floating blobs, zero decorative eyebrows.

## Palette & Tokens

| Role | Token | Value | Usage |
| --- | --- | --- | --- |
| Ground | `--bg` | `#0B0B0C` | Main page canvas |
| Surface | `--surface` | `#141416` | Project staging frames, drawer, hover surface |
| Surface Active | `--surface-elevated` | `#1C1C1F` | Secondary controls, drawer header |
| Primary Ink | `--ink` | `#F4F2ED` | Headings, active labels, primary text |
| Secondary Ink | `--ink-muted` | `#A8A49B` | Body paragraphs, descriptions (~7.6:1 on `#0B0B0C`) |
| Tertiary Ink | `--ink-subtle` | `#938F86` | Metadata labels, quiet captions (~5.7:1 on `#141416`) |
| Accent | `--accent` | `#E0A458` | Primary CTA fill, active focus ring, active nav underline |
| Ink on Accent | `--on-accent` | `#0B0B0C` | Text on primary accent button (~9.5:1 contrast) |
| Hairline Border | `--border` | `rgba(244, 242, 237, 0.11)` | Section dividers, structured capability rows |
| Strong Border | `--border-strong` | `rgba(244, 242, 237, 0.24)` | Hover states, secondary buttons |

## Typography

- **Primary Face:** `Host Grotesk` (weights `400`, `500`, `600`) — clean modern neo-grotesk without `Inter` / `Space Grotesk` / italic serif clichés.
- **Scale & Tracking:**
  - `h1`: `clamp(2.5rem, 5vw, 4.5rem)` (`40px`–`72px`), weight `600`, leading `1.02`, tracking `-0.035em`
  - `h2`: `clamp(1.75rem, 3vw, 2.75rem)` (`28px`–`44px`), weight `500`, leading `1.08`, tracking `-0.025em`
  - `h3`: `1.25rem`–`1.5rem`, weight `500`, leading `1.2`, tracking `-0.015em`
  - Lead: `1.125rem`–`1.25rem`, weight `400`, leading `1.5`
  - Body: `1rem`–`1.0625rem` (`16px`–`17px`), weight `400`, leading `1.6`, measure `60ch`
  - Meta / labels: `0.8125rem` (`13px`), weight `500`, `font-variant-numeric: tabular-nums`

## Layout & Spacing

- Container: `max-w-[1200px]`, consistent horizontal gutters (`px-6 md:px-10`).
- Vertical section rhythm: `py-20 md:py-28` separated by `1px` hairlines where structural shifts occur.
- Corners: `6px` (`--radius-md`) for frames, containers, and buttons; `4px` (`--radius-sm`) for compact tags; zero `rounded-3xl` / pill-everywhere chrome.

## Motion Grammar

- Curves:
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`
  - `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`
- Properties: `transform` and `opacity` only for motion; `color`, `background-color`, and `border-color` at `150ms ease` for pointer-gated hover.
- Press feedback: `transform: scale(0.97)` over `120ms` on interactive buttons.
- Reduced motion: `@media (prefers-reduced-motion: reduce)` collapses movement to instant or brief opacity transitions.
