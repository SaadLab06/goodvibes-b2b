# Good Vibes — Design System

A light, green-forward, botanical design system for **Good Vibes**, a playful-but-trustworthy **B2B CBD wholesale storefront**. EU trade-only (18+), priced per kilo with volume tiers, and a quote-based funnel that hands off to **WhatsApp** — there is no card checkout.

> **Hard rules (never deviate):** LIGHT theme only · forest green `#1F5D3A` is primary · gold is the secondary accent · **coral is for sale flags / alerts ONLY** · reference CSS variables, never hardcode hex/radius/font · keep the WhatsApp quote funnel and the 18+ trade age-gate · no therapeutic or health claims in any copy.

## Sources

Built from the attached package `good-vibes-design-system/` (the single source of truth):
- `tokens.css` + `tokens.json` — every color, type, spacing, radius, shadow, and motion value.
- `components.html` — the canonical component reference (markup + every state).
- `README.md` — brand notes and placeholders.

No Figma or live codebase was provided beyond this package.

---

## Content fundamentals

**Voice: warm, plain, confident — playful but professional.** Copy speaks to retailers and wholesalers, so it earns trust with proof, not hype.

- **Person & casing** — address the buyer as **you** ("build your quote in kilos"). Sentence case everywhere, including headlines and buttons. No ALL-CAPS shouting.
- **Tone** — a light botanical playfulness ("straight from the farm", "🌿 EU wholesale") over a trustworthy spine (COA, batch codes, dispatch times). One tasteful 🌿 emoji as seasoning — never a wall of emoji.
- **Commerce language** — it is always **"build a quote" / "add to quote" / "request a quote"**, never "buy now / checkout / add to cart". Pricing is **per kilo, excl. VAT**, with volume tiers ("save X%").
- **Compliance** — trade-only, 18+, EU-compliant, per-batch COAs. **Never** any therapeutic, medical, or health claim.
- **Examples** — headline "Premium CBD flower, priced per kilo, ready to ship."; sub "Browse live lots, build your quote in kilos, and get volume pricing straight over WhatsApp."; assurances "COA on every lot · EU compliant · Volume pricing · 48h dispatch".

## Visual foundations

- **Color** — a botanical green system. Forest `#1F5D3A` (`--color-brand`) carries buttons, headings, icons, and the footer band; bright `#3FA34D` (`--color-brand-strong`) is the CTA/success/toggle-on/focus green; sage `#8BAD6A` is heritage. **Gold** (`#EBB61E`, ink-safe `#8A6A0C`) is the secondary accent — badges, "save X%", counts, kickers, promo pills. **Coral** (`#E8503A`) is reserved strictly for sale flags and alerts. WhatsApp green (`#25D366`) is the only non-brand accent, used only on the hand-off button.
- **Canvas & surfaces** — light **only**: off-white `#FAFCF7` canvas, mint `#E9F3EC` and cream `#F7EAC8` section washes, white `#FFFFFF` cards. There is never a dark theme or dark full-page block; the single large green fill is the footer.
- **Type** — locked stack `"ProximaNova", "ProximaNova-fallback", Arial, sans-serif`. Headlines are black (800) forest-green, tight leading, `-0.02em` tracking. Body is 1rem/1.55 in muted ink. Kickers are gold, uppercase, `0.1em` tracked. **All prices and tier tables use tabular figures** (`font-feature-settings: var(--font-tnum)`) — no separate mono font.
- **Spacing & layout** — 0.25rem base step (`--space-1…8`), fluid `--space-section` / `--space-gutter`, `1240px` container.
- **Radii** — generous and friendly: input 11 · button 12 · card 16 · modal 20 · pill 999.
- **Cards** — white surface, `1px` `--color-line` border, `16px` radius, soft green-tinted shadow. They **lift** on hover (`translateY(-3px/-4px)` + `--shadow-lift`).
- **Elevation** — two green-tinted shadows only: `--shadow-soft` (cards, header, chips) and `--shadow-lift` (modals, drawer, hover). No hard black shadows.
- **Borders & lines** — hairline `--color-line` (`#DCE7DE`); selected/active states switch borders to brand green.
- **Motion** — 150ms fast / 250ms base. `--ease-out` for most transitions (hovers, cards, drawers); `--ease-spring` for playful pops (badges, hearts, WhatsApp float). Staggered spring entrances on product/feature grids. All respect `prefers-reduced-motion`.
- **Hover / press** — hover deepens brand fills (`--color-brand-hover`), lifts cards, and outlines ghost/chip elements in brand; press nudges down `translateY(1px)` and deepens to `--color-brand-active`. The heart scales on the spring curve.
- **Backgrounds & texture** — flat washes; one very subtle SVG grain filter (`feTurbulence`, ~4.5% opacity) is available for promo/process cards. No gradients as decoration (only the soft radial tint inside icon tiles). No blur/glass.
- **Imagery** — photography is warm and natural (greenhouse/plant lots, shot as-is). All media frames are **placeholders** in a brand-soft tile until real photography lands.

## Iconography

- **Approach** — the source ships **no icon font or SVG set**. Icons in the reference are **emoji** used sparingly and semantically (🌿 botanical eyebrow, 🔍 search/empty, ▶ play, ♥ wishlist, ↗ jump, ✆ WhatsApp, ⚠ alert, 💡/☀️/✂️ grow-type categories). Where the design implies a richer icon, it uses a **radial-tinted icon tile** as an art placeholder for a future 3D icon asset.
- **Guidance** — keep emoji tasteful and functional, not decorative filler. If a real icon set is adopted, prefer a soft, rounded, single-weight family and swap emoji for it consistently; document the choice here. No hand-drawn SVG marks.
- **Assets** — no logos, illustrations, or icon binaries were supplied to copy in. See "Placeholders" below.

## Components

Public namespace `window.B2BCBDOO_533669`. All reference semantic CSS variables only.

- **Forms** — `Button` (primary / secondary / whatsapp / quiet · sizes · pill · circle · quote-count badge), `Chip`, `Switch`, `SearchInput`, `Stepper`.
- **Feedback** — `Badge` (category / stock-in / stock-low / offer / sale / attr / neutral), `Alert` (coral, warnings only), `EmptyState`.
- **Commerce** — `ProductCard`, `TierTable`.
- **Overlay** — `ProductModal`, `QuoteDrawer` (WhatsApp hand-off, no checkout), `AgeGate`, `LegalDialog`.
- **Navigation** — `Header`, `Footer`, `WhatsAppFloat`.
- **Marketing** — `Hero`, `SectionHead`, `FeatureCard`, `ServiceCard`, `PromoBanner`, `Testimonial`.

### Intentional additions
- `EmptyState` and `SectionHead` are lifted from patterns present in `components.html` (empty grid; section head) and promoted to reusable primitives for the storefront.

## Index / manifest

- `styles.css` — entry point; `@import`s the token files (link this one file).
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `layout.css`.
- `components/` — `forms/`, `feedback/`, `commerce/`, `overlay/`, `navigation/`, `marketing/` (each: `*.jsx` + `*.d.ts` + `*.prompt.md` + one `@dsCard` HTML).
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Brand).
- `ui_kits/storefront/` — interactive storefront recreation (`index.html`, `Storefront.jsx`, `README.md`).
- `SKILL.md` — Agent-Skills-compatible entry.

## Placeholders / uncertain

- **Logo** — no real mark supplied. A "GV" tile + "Good Vibes" wordmark is a **placeholder**; render the name in type wherever a mark would go. Do not invent a logo.
- **Proxima font files** — not supplied. The `@font-face` for `ProximaNova` has no `url()` src yet; Arial (via the metrics-matched `ProximaNova-fallback`) renders until the `.woff2` files are dropped into `tokens/fonts/` and the `src` added. **Please provide the Proxima Nova web fonts.**
- **Imagery** — all hero/lot/category media are placeholder frames. Please provide product photography.
- **Palette anchors** — screenshot-derived approximations except sage `#8BAD6A` (exact). Swap real brand hexes into the ramps if they exist; semantics inherit automatically.
