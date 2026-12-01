# PROJECT_STATUS

Last updated: 2026-12-01. State: **foundation + Button system only.** Everything else in the brief is pending.

## Decisions

- Scaffolded TanStack Start manually (`@tanstack/react-start` 1.170, Vite 8 plugin `tanstackStart()`), not via interactive CLI.
- Tailwind v4 (`@tailwindcss/vite`), tokens copied in structure from COSS UI `globals.css` (`@theme inline` + `:root` / `.dark`), `dark` custom variant is `.dark` class on `<html>`.
- `cn` = npm package `cn@0.5.2` (verified from github.com/shadcn-ui/cn README: `import { cn } from "cn"`). Re-exported from `src/lib/utils.ts`. `clsx` and `tailwind-merge` are not installed.
- Button uses Ark UI `ark.button` (gives `asChild`) + `class-variance-authority` for variants.
- Direction: `dir` on `<html>` + Ark `LocaleProvider` (ar-SA / en-US). Direction-aware icons via `rtl:-scale-x-100` (`mirrorInRtl`).
- Lint/format: Biome. Tests: Vitest + Testing Library (jsdom). TypeScript 7.0.2.
- Build output goes to `dist/` (no Nitro preset configured yet; deployment target undecided).

## Research

- [x] COSS skill found at `.agents/skills/coss` (read SKILL.md, styling rules, button reference; fetched upstream `button.tsx`, `spinner.tsx`, `globals.css`).
- [x] `cn` API verified.
- [ ] Shark UI docs patterns (not yet reviewed).
- [ ] Ark UI docs deep-dive per component (Ark MCP server is available in the environment; use it for each primitive).

## Done

- [x] Git repo initialised (no remote, no commits yet)
- [x] TanStack Start + React + strict TS + Tailwind + Ark UI + Lucide + cva + cn
- [x] Light / Dark / System theme, no-flash pre-hydration script, switcher
- [x] LTR / RTL switcher (dynamic, persisted)
- [x] Button (14 variants, 8 sizes, loading, asChild, fullWidth), ButtonGroup, Spinner
- [x] Routes: `/`, `/docs/button` (playground, variants, sizes, group)
- [x] 8 Button tests

## Verified (actually run)

- `bun run typecheck`: pass
- `bun run check`: pass
- `bun run test`: 8/8 pass
- `bun run build`: pass
- Dev server: `/` and `/docs/button` return 200 with SSR'd buttons

## Not verified

- No browser check yet: visual quality, dark mode look, RTL layout, and the four theme/direction combinations are untested.
- Hydration behaviour of the persisted theme/direction is untested in a browser.

## Directionality

- [x] RTL architecture (dir attr + logical utilities + mirror helper)
- [x] Dynamic direction switcher
- [x] Logical CSS properties used (so far)
- [x] Direction-aware icon strategy
- [ ] LTR verified, RTL verified, Light/Dark x LTR/RTL verified (browser)
- [ ] Forms / navigation / overlay / data display RTL

## Class utility

- [x] `cn` installed and verified, integrated, centralised
- [x] `clsx` and `tailwind-merge` not installed
- [x] Button, ButtonGroup, Spinner use `cn`

## Known gaps / limitations

- Button variants `soft`, `neutral`, `success`, `warning`, `info`, `inverted` are my design (COSS has no equivalent); need visual review.
- COSS uses Base UI `data-pressed`; Ark has none, so `:active` is used.
- Docs code panel is a plain `<pre>` (no syntax highlighting, no copy button).
- No docs sidebar, search, or homepage showcase yet.
- Split button not implemented.

## Next

1. Browser-verify Button in 4 theme/direction combos; fix issues.
2. Docs shell: sidebar, search, mobile nav, reusable preview/code/API components.
3. Phase B core: Input, Textarea, Label, Field, InputGroup, Badge, Card, Separator, Kbd, Skeleton.
4. Phases C-H per the brief, using Ark primitives.
5. First commit after verification.
