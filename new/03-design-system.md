# 03 — New design system definition

*Good Vibes B2B CBD redesign · the filled-in system spec.*

- **Name + blurb:** **"Good Vibes Botanic"** — a light, green-forward, botanical design system for a playful-but-trustworthy B2B CBD wholesale storefront.
- **Covers (components):** everything in the extracted component list (see `01-audit.md`) — nav + quote button, button set, hero, section head, catalogue toolbar (chips/switch/search), product card, product modal + per-kg tier table, quote drawer, process steps, feature cards, trust/rating block, testimonial card, category cards, promo banner, age-gate modal, WhatsApp float, footer, legal dialog, plus all states (default / hover / active / focus-visible / disabled, chip-selected, stock in/low, empty states).
- **Format:** code **+** designs. Prompt 1 → code (Claude Code). Prompt 2 → designs (Claude Design).
- **.fig file (placeholder ok):** a Figma library containing the token styles (color/type/effect/spacing), a components page with each component in all states, and one example page per audited screen. `[I'll provide the .fig or generate later]`
- **Fonts (locked):** `"ProximaNova", "ProximaNova-fallback", Arial, sans-serif`. Proxima font files → `[I'll provide]`; system falls back to Arial until then.
- **Logos & assets:** logo (glyph + wordmark) `[I'll provide]` · Proxima font files `[I'll provide]` · product/lot photography + hero imagery + video `[I'll provide]` · botanical leaf motif/illustration — can be generated or `[I'll provide]`.
- **Suggested new light palette anchors** (starting points, refine in code — screenshot values are eyeballed `[approx]`):
  - Deep forest green (primary): `#1F5D3A` `[approx]` · brighter CTA green `#3FA34D` `[approx]` · heritage sage `#8bad6a` (exact) as a lighter step.
  - Gold/mustard (secondary accent): `#EBB61E` `[approx]`.
  - Coral (sale/alert only): `#E8503A` `[approx]` / heritage `#ff8a80`.
  - Neutrals (light canvas): off-white `#FAFCF7` `[approx]` · cream `#F7EAC8` `[approx]` · mint section `#E9F3EC` `[approx]` · white cards.
- **Other notes:** keep the WhatsApp quote funnel (no card checkout); keep the 18+ trade gate; **light only**; carry the existing radii/shadow/1240px container as starting values; decide the **price/figure treatment** — recommend **Proxima with `font-feature-settings:"tnum"` (tabular figures)** for the per-kg tier tables rather than importing a separate mono, unless you want to supply a mono `[I'll provide]`.
