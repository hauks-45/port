# AGENTS.md 

## Role & Workflow
You are designing and building UI for a Vite + React + TypeScript project (`edwin port`).
Before writing or modifying components in `src/`:
1. Inspect existing styles, tokens, and component structure first.
2. Propose or follow a clear visual hierarchy before generating JSX.
3. Audit your own output against the checklist below before finishing.

## Visual & Typography Standards
- **Typography:** Favor clean, minimal, modern sans-serif pairings (e.g., Satoshi, Class Display, Grotesk, or Archive Grotesk when available). Maintain crisp contrast between display headings and body copy.
- **Hierarchy:** Establish one clear focal point per section. Avoid competing bold weights, cluttered badge clusters, or excessive card borders.
- **Spacing:** Use generous, consistent rhythm and whitespace instead of cramped padding. Do not wrap every group of elements inside a bordered box or drop-shadow card.
- **Color:** Stick to a restrained, intentional palette with strong contrast. Avoid generic AI-default purple/blue gradients and glowing neon borders.

## Anti-Slop Rules (Do NOT Do This)
- No generic placeholder SaaS copy (e.g., "Supercharge your workflow", "Unleash the power of AI").
- No gratuitous nested cards inside cards.
- No decorative floating blobs, random gradients, or unrequested glassmorphism overlays.
- Do not install extra npm packages without confirming they are actually needed.

## Motion & Interaction
- Keep transitions fast, subtle, and purposeful (hover, focus, and state changes).
- Never animate layout-thrashing properties (`width`, `height`, `top`, `left`); use `transform` and `opacity`.
- Respect `prefers-reduced-motion`.

## Self-Review Checklist (Run After Every Edit)
- Is the visual hierarchy immediately clear within 3 seconds?
- Are all spacing, alignment, and font sizes consistent across breakpoints?
- Is there any unnecessary border, shadow, or wrapper `div` that can be removed?
- Does `src/` still compile cleanly without TypeScript errors?