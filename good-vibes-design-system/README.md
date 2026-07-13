# Good Vibes Botanic — design system package

Light-only, green-forward, botanical design system for the Good Vibes B2B CBD wholesale storefront. Buildless: vanilla HTML/CSS/JSON, zero dependencies. Quote → WhatsApp funnel, no card checkout.

## Files

| File | What it is |
|---|---|
| `tokens.css` | All tokens as CSS custom properties — the single source of truth. |
| `tokens.json` | Same tokens as structured JSON for import. |
| `components.html` | Every component in every state, on the light canvas, labeled. Open in any browser. |
| `README.md` | This file. |

## Token map → usage

- **`--color-bg` / `--color-bg-mint` / `--color-bg-cream`** — page canvas & section washes. Never dark.
- **`--color-surface`** — white cards, modals, drawer, header.
- **`--color-ink` / `-muted` / `-faint`** — text hierarchy. `--color-ink-inverse` only on brand-green or WhatsApp fills.
- **`--color-brand`** (forest #1F5D3A) — primary buttons, headings, icons, footer band. Hover/active steps: `--color-brand-hover/-active`. `--color-brand-strong` (#3FA34D) — bright CTA/success moments, toggle-on, focus ring.
- **`--color-accent-gold`** — badges, "save X%", promo highlights, stars, quote-count. As *text* on light, use `--color-accent-gold-ink` (contrast-safe).
- **`--color-sale-coral`** — sale flags and alerts ONLY. Never decorative.
- **`--font-sans`** — the locked Proxima stack. `@font-face` in tokens.css is a **placeholder**: Proxima files are not present; Arial falls back until they land (drop `.woff2` files in and add the `url()` src).
- **`--font-tnum`** — apply as `font-feature-settings: var(--font-tnum)` on all prices, tier tables, counts, steppers. No separate mono font.
- **Radii** — pill 999 / button 12 / input 11 / card 16 / modal-hero 20.
- **Shadows** — `--shadow-soft` (cards) and `--shadow-lift` (modals/drawer), both green-tinted.
- **Layout** — `--container-max` 1240px, `--space-section` clamp(3rem,6vw,5rem), `--space-gutter` fluid gutter.
- **Z-index** — header 100 < WhatsApp float 150 < drawer 200 < modal 300.
- **Motion** — 150/250ms, `--ease-out` for most, `--ease-spring` for playful pops (badges, hearts).

Rule: components reference semantic vars only — never raw hex, never ramp steps directly (ramps exist so semantics have somewhere to point).

## Upload into Claude Design

1. Upload the whole `good-vibes-design-system/` folder (all four files).
2. Declare `tokens.css` + `tokens.json` as the single source of truth for color, type, spacing, radii, shadow, motion.
3. Declare `components.html` as the canonical component reference — match its markup patterns and states.
4. Constraints to restate: **light only** (no dark theme ever), coral = sale/alerts only, gold = secondary accent, WhatsApp quote funnel (no checkout), 18+ trade gate.

## Placeholders / uncertain

- **Logo** — "GV" glyph tile is a placeholder; real logo asset to be provided.
- **Proxima font files** — not present; `@font-face` placeholder falls back to Arial.
- **Imagery** — hero/lot media frames are labeled placeholders; photography to be provided.
- **Palette anchors** — screenshot-derived approximations except sage `#8BAD6A` (exact). Swap in real brand hexes in the ramps if they exist; semantics inherit automatically.
- **Brand name** — "Good Vibes" per brief; alt candidate "WeWantWeed" seen in source.
