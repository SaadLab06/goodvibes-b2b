# 01 — Audit of the current site

*Good Vibes B2B CBD redesign · grounded in the attached HTML + screenshots.*

## Brand & business model
- **Brand name (needs your confirm):** two candidates appear in the files.
  - **"Good Vibes"** — from `GoodVibes-redesign.html` (title *"Good Vibes — Wholesale CBD Supplier"*, footer entity *Vibrazioni Positive s.r.o.*). This is the more recent, structured **redesign-in-progress** and the cleaner baseline.
  - **"WeWantWeed" / "WEWANTWEED"** — from the French `WeWantWeed__standalone_-2.html` bundled/exported page. Reads like the **current/older live property**.
  - Both are the **same business model**, so this is almost certainly one company (French existing → English redesign). **The prompts default to `Good Vibes`; swap in one place if that's wrong.** [uncertain — you confirm]
- **What it is:** EU **wholesale/B2B** CBD flower supplier. Sells to retailers and resellers. Priced **per kilo with volume tiers**. Trade-only, **18+ age gate**, lab report (COA) per batch, "no therapeutic claims."
- **The "checkout" is a quote funnel, not a card checkout.** Flow: browse catalogue → open product → **Add to quote** → **quote drawer** → **Send quote on WhatsApp** → (offline) supplier confirms price + COA → invoice → **bank transfer / net terms** → EU dispatch. There is **no payment page and no cart-to-card checkout** anywhere. This materially changes what "funnel step" means for this site.

## Color palette (existing) — both builds are **dark**
`GoodVibes-redesign.html` (authored in OKLCH; hex below is the sRGB conversion):

| Token | Hex | Role |
|---|---|---|
| page bg | `#110e0c` | warm near-black |
| surfaces | `#1b1716` · `#25201e` · `#2f2a28` | cards / raised |
| line | `#37322f` | borders |
| ink (headings) | `#f7f3ef` | primary text |
| ink-2 (body) | `#b5b0ac` | body text |
| muted | `#88827e` | captions |
| **accent (coral)** | `#f66448` / hi `#ff795d` / soft `#5e1c0f` | single accent |
| whatsapp green | `#35c177` | functional CTA |

`WeWantWeed` (hex, most-used first):

| Hex | Role |
|---|---|
| **`#8bad6a`** | **primary sage/olive brand green** (dominant) |
| `#9aa092` · `#6e7466` · `#d2d7c8` · `#c5caba` | sage/olive neutrals |
| `#f3f4ef` · `#e8eae4` · `#dce2d2` | light tints |
| `#0b0c0b` · `#121412` · `#0e120d` · `#101310` | near-blacks (dark canvas) |
| `#ffffff` | white |
| `#ff8a80` · `#c8584d` | coral / sale-red accents |

**Through-line to keep:** green (`#8bad6a` is the exact heritage green) + a coral accent. Everything else is being replaced.

## Typography (existing)
- **Good Vibes:** `Geist` (UI, weights 400–800) + `Geist Mono` (prices, "/kg", tier tables, badges — tabular figures). Headings weight **800**, tight tracking (~-0.03em), line-height ~1.03. Body 15px / 1.55.
- **WeWantWeed:** system stack only (`-apple-system, BlinkMacSystemFont`) in the bundle.
- Both are being **replaced by the locked stack:** `"ProximaNova", "ProximaNova-fallback", Arial, sans-serif`.
- ⚠️ Note the number-heavy pricing (per-kg tiers) currently leans on a **mono** for tabular figures. Proxima is a single sans — see the design-system note on how to handle price/figure alignment.

## Radii, shadow, spacing (existing — Good Vibes, worth carrying)
- Radii: pill `999`, button `12`, input `11`, card/panel `16`, modal/hero `20`.
- Shadow: one soft, large-offset elevation (`0 24px 60px -28px`, dark-tinted).
- Layout: max container **1240px**; fluid `clamp()` spacing; section padding ~`clamp(3rem, 6vw, 5rem)`.

## Pages / sections / funnel steps (the full inventory to rebuild)
1. **Age / trade gate** — 18+, "business buyer" confirm modal (entry).
2. **Home / hero** — headline, subhead, dual CTA, assurance row (COA · EU compliant · volume pricing · fast dispatch), media with floating tag.
3. **Catalogue** — product grid + toolbar: **category chips** (All, Indoor, Glasshouse-Lamps, Glasshouse, Greenhouse, Outdoor, Kief, Small Buds, Trim), **in-stock toggle**, **search**.
4. **Product detail (modal)** — media/video, attribute chips (WeWantWeed: **Couleur / Odeur / Taille / Notre avis**), **per-kg tier pricing table**, qty stepper, **Add to quote**, estimated subtotal.
5. **Quote drawer (the "cart")** — line items with **kg steppers** + remove, estimated total, **Send quote on WhatsApp**, clear, disclaimer note.
6. **How to order / process** — 4 steps (build quote → we confirm + COA → approve & pay by invoice/bank transfer → we ship).
7. **Why us / trust** — lab report per batch · honest volume pricing · EU compliant · a human on WhatsApp.
8. **About / "Qui sommes-nous"** (WeWantWeed).
9. **Samples / "Testez avant de commander"** — test before you order (WeWantWeed).
10. **Comparison / "Le constat"** — us vs *fournisseur lambda* (generic supplier) framing (WeWantWeed).
11. **Contact** — email, WhatsApp, direct contact.
12. **Footer** — brand blurb, shop links, contact, legal (**Terms B2B / CGV B2B**, **Privacy**), compliance line, market flags.
13. **Legal modals** — Terms (B2B), Privacy.
14. **Persistent** — sticky header + logo, **quote button + count badge**, **floating WhatsApp button**.

## Reusable components (extracted)
Sticky nav + logo (glyph + wordmark) · quote button w/ count badge · button set (primary/accent, ghost, WhatsApp, quiet, `--lg` size) · hero (eyebrow pill, headline with accent `<em>`, subhead, actions, icon assurance row, media + floating tag) · section head (mono kicker + h2 + intro) · catalogue toolbar (filter chips w/ counts, in-stock switch, search input) · **product card** (cover, category badge, stock/low pill, video play button, name overlay, mono price, tier hint, details + add buttons) · **product modal** (media, tag chips, title, from-price, description, **tier table w/ active row**, qty stepper, add-to-quote, line total) · **quote drawer** (header, line items w/ kg stepper + remove, total, WhatsApp send, clear, note) · process steps (numbered, accent top-border) · why/feature cards (icon tile + title + text) · age-gate modal · WhatsApp float · footer (brand + columns + legal) · legal dialog.
