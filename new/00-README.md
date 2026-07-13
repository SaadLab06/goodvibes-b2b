# Good Vibes — B2B CBD Redesign brief (file set)

Toolchain inputs for a from-scratch, light + green + playful-but-professional redesign. This folder is the split version of the brief. No site or design-system code lives here — just the audit, the reference read, the design-system definition, and two paste-ready prompts.

## Files, in order
1. `01-audit.md` — audit of the current site (palette, type, pages, funnel, components).
2. `02-reference-patterns.md` — what to adopt from the reference screenshots + the light-theme caveat.
3. `03-design-system.md` — the filled design-system definition ("Good Vibes Botanic").
4. `04-prompt-claude-code.md` — **raw, paste-ready** prompt for Claude Code (generates the token + component package).
5. `05-prompt-claude-design.md` — **raw, paste-ready** prompt for Claude Design (builds the full site from that package).

## How to run it
**Step 1 — Claude Code.** Open `04-prompt-claude-code.md`, copy the whole file, paste into Claude Code.
> ⚠️ This prompt targets an agentic tool with real system access. Review the file scope, forbidden actions, and stop conditions before pasting. Confirm the target folder and that no real brand assets get overwritten.
> It's tuned to front-load the locked direction, pin a buildless file scope, and add stop conditions so it produces an uploadable token + component package — not a running app or the marketing site.

**Step 2 — Claude Design.** Upload the package Claude Code produced (`./good-vibes-design-system/`), then open `05-prompt-claude-design.md`, copy the whole file, paste into Claude Design.
> It's tuned to restate the light + green + playful-but-professional direction three ways so it can't drift, pin the uploaded system as the source of truth, and enumerate every audited page + the quote funnel (not a checkout) with binary acceptance criteria.

## Decisions to confirm before you run
1. **Brand name** — default `Good Vibes`; is it that or `WeWantWeed`? (One-line swap at the top of each prompt.)
2. **Language** — existing live page is French; redesign baseline is English. Ship EN, FR, or bilingual? (Affects the Claude Design copy.)
3. **Price figures** — OK to use Proxima tabular figures for the per-kg tier tables, or supply a mono? (Prompt 1 currently assumes Proxima tabular.)
4. **Palette anchors** — the light forest-green/gold/cream/mint hexes are eyeballed from the references `[approx]`; heritage sage `#8bad6a` is exact. Swap in your real brand green if you have one.
