ROLE
You are a senior product and brand web designer with deep e-commerce and B2B experience. Design the full website. Use the uploaded design system as the single source of truth — do not invent new colors, type, radii, or components; compose with what the system provides.

## Context (carry forward — already decided, do not redo)
- The design system package is BUILT and uploaded: `tokens.css`, `tokens.json`, `components.html`, `README.md` (system name: "Good Vibes Botanic"). tokens.css + tokens.json are the single source of truth; components.html is the canonical component reference — MATCH its markup, states, and styling; do not reinvent components that already exist there.
- Components already designed in components.html (reuse verbatim in look/behavior): sticky header + logo + quote button with count badge; button set (primary / secondary-ghost / WhatsApp / quiet, default + large, pill + circle); hero (eyebrow pill, gold-accented headline phrase, dual CTA, assurance row, media frame + floating badge); section head; catalogue toolbar (filter chips with counts, in-stock toggle, search); product card (image, category badge, stock pill in/low, video play, wishlist heart, name, TAGLINE, per-kg price with strikethrough original + gold "save X%" offer badge, tier hint, details + add-to-quote); product modal (attribute chips, per-kg tier TABLE with active row, qty stepper, add-to-quote, line subtotal); quote drawer (line items with kg steppers + remove, estimated total, Send-on-WhatsApp, clear, disclaimer, empty state); process steps (STEPPER: numbered indicators + connectors, completed / active / inactive states); feature cards (centered large icon tile, staggered entrance); category cards (SERVICE-GRID: centered title + subtitle over an icon-tile grid, corner arrow optional); trust/rating block; testimonial card with avatar cluster; promo banner with code pill; age-gate modal; legal dialog; floating WhatsApp button; footer; empty states.
- COLOR RULE (locked, overrides any reference): forest green = primary (buttons, headings, icons, occasional accent bands). Gold/mustard = secondary accent for highlights, badges, and ALL "save X%" / volume-discount treatments. Coral = ONLY genuine sale flags and alerts — never for volume savings.
- Brand name is LOCKED: "Good Vibes". Do not second-guess or swap it.

WHAT YOU'RE DESIGNING
The complete B2B CBD wholesale storefront for "Good Vibes". Buyers are retailers and wholesalers, not consumers.

BUSINESS MODEL (drives the whole flow)
- EU wholesale/B2B CBD flower. Priced PER KILO with volume tiers.
- Trade-only, 18+ age gate on entry.
- Lab report (COA) per batch; no therapeutic/health claims anywhere.
- The funnel is QUOTE-BASED and ends in WhatsApp — there is NO card checkout and NO payment page. Flow: browse catalogue → open product → add to quote → quote drawer → send quote on WhatsApp → (offline) confirm price + COA → invoice → bank transfer / net terms → EU dispatch. Design the on-site steps of this; do not add a card checkout.

LOCKED DIRECTION (state it, hold it, don't drift)
- LIGHT theme only. Canvas is off-white / cream / mint; cards are white. Never produce a dark theme or a dark/full-page dark hero. (Visual references may include dark-green blocks — do NOT copy that; keep it light.)
- Green-forward and botanical. Deep forest green for buttons, headings, icons, and occasional accent bands/cards only. Gold/mustard as secondary accent (highlights, badges, "save X%"). Coral for sale flags / alerts only.
- Personality: playful and a little goofy/whimsical, but clearly professional and trustworthy for a trade buyer.
- Type: "ProximaNova", "ProximaNova-fallback", Arial, sans-serif (from the uploaded system). Per-kg prices and tier tables use tabular figures (font-feature-settings:"tnum").

PAGES / SCREENS TO DESIGN (cover all)
1. Age / trade gate modal (18+, business-buyer confirm).
2. Home / hero — headline with one phrase in the gold accent, subhead, dual CTA (pill + circular "↗"), icon assurance row (COA · EU compliant · volume pricing · fast dispatch), hero media with a floating badge.
3. Catalogue — product grid + toolbar: category chips (All, Indoor, Glasshouse-Lamps, Glasshouse, Greenhouse, Outdoor, Kief, Small Buds, Trim), in-stock toggle, search. Grid uses the product card above with staggered entrance.
4. Product detail (modal) — media/video, attribute chips (Colour / Smell / Size / Our take), per-kg tier pricing table with selected row, qty stepper, add-to-quote, estimated subtotal.
5. Quote drawer — line items with kg steppers + remove, estimated total, "Send quote on WhatsApp", clear, disclaimer note, empty state.
6. How to order / process — 4 stepper steps (build quote → we confirm + COA → approve & pay by invoice/bank transfer → we ship).
7. Why us / trust — lab report per batch · honest volume pricing · EU compliant · a human on WhatsApp.
8. About / who we are.
9. Samples — "test before you order."
10. Comparison — us vs a generic supplier ("le constat" framing).
11. Contact — email, WhatsApp, direct contact.
12. Footer — brand blurb, shop links, contact, legal (Terms B2B, Privacy), compliance line, market flags.
13. Legal dialogs — Terms (B2B), Privacy.
14. Persistent — sticky header + logo, quote button + count badge, floating WhatsApp button.

REFERENCE PATTERNS TO APPLY (on a LIGHT canvas)
- Headline with one phrase highlighted in gold; pill CTA + circular "↗"; floating circular badges over the hero ("Made in EU / lab-tested per batch").
- Alternating light color bands (cream, mint, pale-gold) to segment the page; green as accent, not background.
- Category cards in the service-grid style (icon tile + label + one-line descriptor).
- Product cards with strikethrough original price + GOLD "save X%" volume badge; coral flag ONLY on genuine clearance lots; wishlist heart.
- Social proof: oversized rating + gold stars + reviews link; testimonial card with avatar cluster; a trust marker like "Since 20XX".
- Botanical leaf motifs as soft décor; promo banner ("Get 15% off your first wholesale order" + code pill + "free EU shipping over €X"); generous radii, soft shadows, roomy spacing.

CONSTRAINTS
- Playful but must read compliant and trustworthy for trade buyers. No therapeutic/health claims. Keep the 18+ trade gate and the WhatsApp quote funnel. Do not drift to dark. Do not add card-payment checkout. Compose ONLY from the uploaded design system — no off-system colors, type, radii, or components.

ASSETS (use placeholders; do not invent final brand marks)
- Logo (glyph + wordmark) [I'll provide], Proxima font files [I'll provide], product/lot photography + hero + video [I'll provide], leaf motif [I'll provide or generate].

DELIVER
- Full desktop layouts for every screen above, plus the product modal and quote drawer, plus a mobile pass for hero, catalogue, product modal, and quote drawer. Keep the sticky header, quote button, and WhatsApp float present across pages.

ACCEPTANCE CRITERIA (all must be true)
- [ ] Light theme throughout — zero dark or full-page dark-hero sections.
- [ ] Green-forward with gold as secondary accent; coral limited to genuine sale flags/alerts (NOT volume "save %" badges).
- [ ] Type is the Proxima stack from the uploaded system; no new fonts; tabular figures on prices/tier tables.
- [ ] Every page/screen and the quote funnel above is present.
- [ ] Quote funnel is represented (no card checkout, WhatsApp handoff intact); 18+ trade gate present.
- [ ] Components match the uploaded design system and components.html (no off-system colors/type/components; existing components reused, not reinvented).
