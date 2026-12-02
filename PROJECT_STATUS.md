# PROJECT_STATUS

Last updated: 2026-12-01. State: **foundation + Phases B, C, D, most of E (navigation) and most of F (feedback).** Sidebar, docs shell, Notification centre and Phases G-H pending.

## Decisions

- Scaffolded TanStack Start manually (`@tanstack/react-start` 1.170, Vite 8 plugin `tanstackStart()`), not via interactive CLI.
- Tailwind v4 (`@tailwindcss/vite`), tokens copied in structure from COSS UI `globals.css` (`@theme inline` + `:root` / `.dark`), `dark` custom variant is `.dark` class on `<html>`.
- `cn` = npm package `cn@0.5.2` (verified from github.com/shadcn-ui/cn README: `import { cn } from "cn"`). Re-exported from `src/lib/utils.ts`. `clsx` and `tailwind-merge` are not installed.
- Button uses Ark UI `ark.button` (gives `asChild`) + `class-variance-authority` for variants.
- Direction: `dir` on `<html>` + Ark `LocaleProvider` (ar-SA / en-US). Direction-aware icons via `rtl:-scale-x-100` (`mirrorInRtl`).
- Lint/format: Biome. Tests: Vitest + Testing Library (jsdom). TypeScript 7.0.2.
- Build output goes to `dist/` (no Nitro preset configured yet; deployment target undecided).
- Phase B styling ported from the upstream COSS registry (`https://coss.com/ui/r/<name>.json`), behaviour rebuilt on Ark: `Input`/`Textarea` wrap `Field.Input`/`Field.Textarea` (work standalone and inside `Field`), `Field*` wrap Ark `Field` parts, Badge/Card/Label use the `ark` factory (`asChild`). Ark has no Separator, so Separator/Kbd/Skeleton are native.
- Added `--radius-2xl` token (Card needs it).

## Research

- [x] COSS skill found at `.agents/skills/coss` (read SKILL.md, styling rules, button reference; fetched upstream `button.tsx`, `spinner.tsx`, `globals.css`).
- [x] `cn` API verified.
- [x] Upstream COSS sources fetched for Phase B (input, textarea, label, field, input-group, badge, card, separator, kbd, skeleton).
- [ ] Shark UI docs patterns (not yet reviewed).
- [ ] Ark UI docs deep-dive per component (Ark MCP server is available in the environment; use it for each primitive).

## Done

- [x] Git repo initialised (no remote; 2 commits, Phase B uncommitted)
- [x] TanStack Start + React + strict TS + Tailwind + Ark UI + Lucide + cva + cn
- [x] Light / Dark / System theme, no-flash pre-hydration script, switcher
- [x] LTR / RTL switcher (dynamic, persisted)
- [x] Button (8 variants: default, primary, secondary, outline, ghost, destructive, destructive-outline, link; 8 sizes, loading, asChild, fullWidth), ButtonGroup, Spinner
- [x] Phase B: Input, Textarea, Label, Field, InputGroup, Badge, Card, Separator, Kbd, Skeleton, Search input, Password input, Icon button
- [x] Phase C: Checkbox, Checkbox group, Radio / Radio group, Switch, Select (single, `multiple`, `maxSelected`, `showClear`, `SelectEmpty`, "first (+N more)" summary), Native select, Combobox (single, `multiple` as chips or count, start addon, groups, Backspace removes last pick, `trigger="button"` = select-like button with the search field inside the popup), Autocomplete, Number input (`controls="between"` or `"end"`), OTP input (`variant="separated"` or `"grouped"`), Slider (Shark-style: filled range, single/range/vertical, ticks per step with labels every Nth), File upload
- [x] Phase D (overlays): Dialog, Alert dialog, Sheet (`start`/`end`/`top`/`bottom`), Drawer (`position` bottom/top/start/end, `variant` default/straight/inset, scrollable `DrawerPanel`, nested drawers, snap points, mobile-style `DrawerMenu*` with nested trigger/checkbox/switch/radio), Popover / Tooltip / Hover card (all with `showArrow`; Tooltip also `SimpleTooltip`), Dropdown menu (items, groups, checkbox, radio, submenu, shortcut, destructive), Context menu, Command (+ `CommandDialog` with Ctrl/Cmd+K)
- [x] Phase E (navigation): Tabs (`default` pill / `underline`, sizes, vertical incl. vertical underline), Accordion (single / `multiple`, `orientation="horizontal"` expanding strips), Collapsible, Breadcrumb (+ ellipsis), Pagination (`showEdges`, `showLabels`, sizes), Stepper (horizontal / vertical, `linear`, seven styles via `variant`: default, centered, icons, dots, bar, cards, numbered (green tick badges, `maxVisible` windowing with "N more steps")), Navigation menu (shared animated viewport). Sheet gained `variant` default / straight / inset.
- [x] Widgets round 3: Tour fixed for dialog steps (layer classes `z-100!` / `z-101!`; forward action is the primary button); Marquee pause fixed (Ark sets `data-paused` on the root, so descendants need `[&[data-paused]_*]:[animation-play-state:paused]!`). Own pages: `/docs/tour` (8 examples), `/docs/cropper` (11: free-form, ratios, circle, fixed area, rotate/flip, zoom limits, ratio picker, upload), `/docs/toc` (9: line, plain, numbered, dots, pill, nested, custom title, mobile `TocSelect`, many; plus a live page-level TOC). `TableOfContents` gained `variant`.
- [x] Widgets round 2 (`/docs/widgets`): Marquee fixed (needs `marqueeX/marqueeY` keyframes in globals.css + animation vars on Content); Tour layering fixed (`--tour-layer` z-index); FloatingPanel stage buttons honour `hidden` (restore shows after minimize); AngleSlider replaced by `CircularSlider` + `CircularSliderValue` (Shark-style ring: `size`, `thickness`, `markers`, `markersAtSteps`); QrCode `color`, `background`, `gradient`, `rounded`, `padding`; ColorPicker `showChannels` (RGB/HSL/HSB), `showArea`, `showSliders`, `wideTrigger`; TreeView `checkable`; new `ImageCropper`, `JsonTree`, `TableOfContents`, `Swap`. DataTable logic is entirely TanStack Table (sorting, filtering, selection, paging, visibility); the Data page Table demo with hand-written sorting only shows the Table primitive.
- [x] Widgets (`/docs/widgets`): `TreeView`, `CopyButton` / `CopyField`, `QrCode` (overlay, download), `Timer`, `Marquee`, `AngleSlider`, `SignaturePad`, `ColorPicker` (alpha, swatches, eyedropper), `Tour` (`useTour`), `FloatingPanel`. Carousel now has its own page `/docs/carousel` (~22 examples: vertical, thumbnails, autoplay, loop, controlled, slides per page / move, spacing, peek, centred, variable size, mouse drag, dynamic) and composable parts (`CarouselPrev/Next/Dots/Thumbnails/AutoplayToggle/Progress`). Quirks: ColorPicker ValueSwatch has inline `position:relative` (set position via `style`); ColorPicker/Positioner centres on the 32px trigger so default placement is `bottom-start`; SignaturePad clear button is hidden until a stroke exists; FloatingPanel API has no maximized flag (stage tracked via `onStageChange`). Not built: Image cropper.
- [x] More components (`/docs/more`): `Toggle` + `ToggleGroup` (single / multiple / attached), `SegmentedControl` (sliding indicator), `Rating` (half stars, read-only), `TagsInput` (max, clear, controlled), `Editable` (inline, buttons, multiline), `ScrollArea` (vertical / horizontal / both), `Splitter` (nested, keyboard), `Carousel` (arrows, dots, slides per page, loop). Quirks: Ark Splitter sets inline `height:100%` on its root so size/border live on a wrapper div; Carousel paging and Splitter resizing need real layout, so tests check state props, not scrolling; jsdom needs an IntersectionObserver stub (added to `src/test/setup.ts`).
- [x] Notification centre (`NotificationCenter`: bell with unread badge, all/unread filter, mark read/unread/all, dismiss, clear; controlled by the parent) on `/docs/feedback`.
- [x] Phase H (layout, `/docs/layout`): `Container` (sizes), `Stack` / `HStack` / `VStack` (gap, align, justify, wrap, responsive), `Grid` + `GridItem` (responsive columns, spans), `Spacer`, `Section`.
- [x] Content (`/docs/content`): `DataTable` built on TanStack Table v9 (`@tanstack/react-table`; `createDataTableColumns`, `dataTableFeatures`, `DataTableView` / `DataTablePagination` / `DataTableViewOptions` for custom `useTable`; sorting, global search, row selection, column visibility, paging, page size), `CodeBlock` (title, language, line numbers, wrap, copy), Typography (`H1`-`H4`, `P`, `Lead`, `Large`, `Small`, `Muted`, `Blockquote`, `InlineCode`, `List`, `Prose`).
- [x] Dates (`/docs/dates`, ~45 examples): `Calendar` (single / multiple / range, 1-2+ months, dropdown caption, week numbers, fixed weeks, Monday start, min/max, unavailable days, outside days, locales incl. ar-EG, month/year views), `DatePicker` (field + popup; single / range / multiple, presets, sizes, min/max, month picker, footer, states), `DateInput` (editable segments; date, date-time, locales). Values are `DateValue` from `@internationalized/date` (now a direct dependency); helpers exported from `@/components/ui/calendar`. Time of day uses `DateInput timeOnly` (formatter-based, `hourCycle`, `granularity`; no separate TimeInput); `DateInput` has `withCalendar` and month/year pickers use `minView` with custom `format`/`parse`.
- [x] Phase G (started, `/docs/data`): Avatar + AvatarGroup, Table (sortable headers with `aria-sort`), Tag (removable), Stat, Description list, Timeline. Sidebar extras: `variant="sidebar|floating|inset"`, `SidebarRail`, `SidebarInput`, `SidebarMenuAction`, `SidebarMenuSkeleton`; 14 layout examples on `/docs/sidebar`.
- [x] Sidebar (`SidebarProvider`, `Sidebar` with `collapsible="icon|offcanvas|none"` and `side`, groups, menu buttons with tooltips when collapsed, badges, sub-menus, trigger, Ctrl/Cmd+B, sheet on mobile) at `/docs/sidebar`. Toast placements: `toasterAt("top-start"|"top"|"top-end"|"bottom-start"|"bottom"|"bottom-end")`.
- [x] Phase F (feedback): Alert (default / info / success / warning / error, icon, action), Toast (`toaster.success/error/info/warning/loading/create/promise/dismiss`, `<Toaster />` mounted in the root layout), Progress (linear: sizes, tones, indeterminate; `ProgressCircle`), Empty state (`Empty*`, `EmptyMedia` tones; used for loading / error / success / no-results states).
- [x] Routes: `/`, `/docs/button`, `/docs/forms`, `/docs/display`, `/docs/controls`, `/docs/select`, `/docs/combobox`, `/docs/overlays`, `/docs/navigation`, `/docs/feedback`
- [x] 735 tests across 104 files

## Verified (actually run)

- `bun run typecheck`: pass
- `bun run check`: pass
- `bun run test`: 735/735 pass (vitest timeouts raised to 20s: overlay tests timed out under parallel load) (stable over 4 runs)
- `bun run build`: pass
- Dev server: `/docs/button`, `/docs/forms`, `/docs/display`, `/docs/controls` return 200 with SSR output.
- Button verified in browser by the user (theme/direction combos). Loading spinner fixed: label is hidden with an `invisible` wrapper so the spinner keeps the variant's text colour.

## Browser-verified (Orca built-in browser, dark)

- `/docs/controls` slider (fill, ticks, labels, vertical, disabled), `/docs/select` (end check, clear, "+N more", popup), `/docs/combobox` (chips, count, start addon; Backspace removes one chip per press), computed cursors on buttons / labels / selects / sliders / dropzone / popup options.
- `/docs/overlays`: Dialog (open, Esc, focus), Alert dialog (role, no X, outside click ignored, action closes + runs), Sheet on all four edges and swapped in RTL (measured positions), Drawer (bottom, drag handle to dismiss), Popover, Tooltip, Hover card, Dropdown (checkbox/radio stay open, submenu), Context menu (opens at the pointer), Command (Ctrl+K, filter, keywords, empty, arrows, Enter).

## Not verified

- Phase B + C part 1 not browser-checked (Select popup positioning/animation, Switch RTL thumb, Checkbox indeterminate look, Password toggle, InputGroup addons, Card, Badge): visual quality, dark mode, RTL (InputGroup addons, Card, Badge), focus / invalid / autofill states.
- Field `invalid` / `required` / `disabled` propagation and Select open/select are covered by jsdom tests only.

## Directionality

- [x] RTL architecture (dir attr + logical utilities + mirror helper)
- [x] Dynamic direction switcher
- [x] Logical CSS properties used (Phase B uses `ps/pe/ms/me`, no physical utilities)
- [x] Direction-aware icon strategy
- [ ] Phase B verified in RTL and Light/Dark x LTR/RTL (browser)
- [ ] Navigation / overlay / data display RTL

## Class utility

- [x] `cn` installed and verified, integrated, centralised
- [x] `clsx` and `tailwind-merge` not installed
- [x] All components use `cn`

## Known gaps / limitations

- Badge keeps COSS `info` / `success` / `warning` / `error` variants. Button's extra colour variants were dropped as not required.
- COSS uses Base UI `data-pressed`; Ark has none, so `:active` is used.
- Ark Checkbox/Switch hidden inputs: Checkbox sets the native `indeterminate` property itself, Switch passes `role="switch"`. Inside a `Field`, a Checkbox/Switch/Radio should use its own label, not `FieldLabel` (Ark gives both the same id).
- `Select` needs `createListCollection` items and `SelectItem item={...}` (Ark API, not COSS `value` children). `SelectSeparator` is a native div.
- Ark Combobox (raw, not our wrapper) drops characters when keys arrive faster than a frame; `userEvent.type` at zero delay triggers it, 20ms does not. Tests that type long strings use `userEvent.setup({ delay: 20 })`.
- Ark Slider thumbs stay `visibility:hidden` until measured, so jsdom tests query `{ hidden: true }`. Number input formats its value asynchronously (use `waitFor`).
- Combobox/Autocomplete/Multi-select take `items: {label, value, disabled?}[]` and filter client-side ("contains", accent/case-insensitive); only real typing filters, so reopening shows the full list. They do not accept a custom `collection`.
- Standalone MultiSelect was removed; use `<Combobox multiple />` (`display="count"` for the "N selected" badge).
- Ark validates OTP characters in React `onBeforeInput`, which user-event does not trigger in jsdom; tests assert `inputmode`/autocomplete config instead. `otp` (SMS autofill, forces numeric keypad) is only enabled for numeric codes.
- Tailwind v4 resets buttons to `cursor: default`; `globals.css` restores `cursor: pointer` on enabled buttons/selects, and non-button clickables (checkbox/radio/switch labels, select/combobox options, dropzone, slider track) carry explicit `cursor-pointer`. Slider thumbs use `grab`/`grabbing`.
- Drawer overdrag: content has an `after:` bleed (192px, `bg-popover`) past its edge so dragging past the open position never shows a gap; removed on `inset`. Nested drawers do not add their own backdrop dim/blur; covered drawers scale back and step toward their edge via `data-nested-drawer-open` (set by Ark after measuring, so jsdom cannot see it).
- Dropdown checkbox/radio indicators sit on the end side (`pe-8` + `end-2`, logical).
- `Combobox trigger="button"`: Ark forces `tabindex=-1` and `aria-label="Toggle suggestions"` on the trigger; we override to `tabIndex=0` and an empty label so it is tabbable and named by its text. Ark autohighlight does not run with the input in the popup, so the first match is highlighted by hand; focus returns to the button on close (not on outside click).
- Tabs: Ark's `Tabs.Indicator` stayed `hidden` in this setup (it also failed on a bare Ark test page), so `TabsIndicator` measures the selected trigger itself (effect + ResizeObserver) and slides a span to it. Ark moves tab focus on the next animation frame, so tests wait for focus.
- Accordion/Collapsible: Ark leaves `data-state` off *open* content (only the trigger has it), so the open animation is the default class and the close animation is `data-[state=closed]`.
- Stepper triggers are `role="tab"` (Ark Steps uses tablist semantics); the indicator is `aria-hidden`, so a step is named by its title.
- Navigation menu: Ark only supplies `--viewport-x/width/height` (x is measured from the root's left edge, a physical offset, so the viewport uses `left-0` + `translate-x-(--viewport-x)`). The panel opens on hover or Enter; panels mount lazily.
- Progress: Ark puts `role="progressbar"` on the track (or the circle `svg`) and names it "40%"; `Progress` / `ProgressCircle` pass `aria-label` or the visible label to that element instead. Indeterminate circle = a quarter-arc dasharray plus `animate-spin`.
- Toast: the store is module-level (`toaster`, max 4). Dismissed toasts leave the DOM only after an exit transition that jsdom never finishes, so tests clear the store with `toaster.remove()` and assert `data-state="closed"` after dismissal.
- Empty: `EmptyMedia` tone uses compound variants so it wins over the icon tile's own text color (tailwind-merge keeps the last class).
- Horizontal Accordion: only the label gets `writing-mode: vertical-rl` (putting it on the button flips the flex axes); content animates width via `--width` (`accordion-open-x/close-x`).
- Overlay animations (`animate-pop-in/out`, `animate-slide-in-from-*`, `animate-fade-*`) live in `globals.css`; Ark unmounts after the exit animation ends. `start`/`end` sheet edges are logical and the slide animation flips under `rtl:`.
- Dropdown checkbox/radio items default to `closeOnSelect={false}`. Submenu items belong to the nested `DropdownMenu`, so their `onSelect` goes on that nested root, not the outer one.
- `PopoverClose` forces `aria-label=""` because Ark sets `aria-label="close"`, which would override a visible label like "Done".
- `Command` input is given `role="combobox"` + `aria-expanded` (Ark leaves it a plain textbox) and uses `autoHighlight` so Enter runs the first match.
- Tooltips and hover cards are not reachable by touch; do not put essential content in them.
- `Select maxSelected` controls the value internally and ignores picks past the limit; remaining options dim via `data-max-reached`.
- `src/test/setup.ts` stubs `ResizeObserver`/`scrollTo` for jsdom.
- `SearchInput` clear button calls `onClear`; controlled parents must reset `value` there.
- `Separator` is a native div (`role="separator"`, or `none` when `decorative`).
- No `CardFrame*` parts or `FieldItem` / `FieldValidity` (Base UI specific) yet.
- Docs code panel is a plain `<pre>` (no syntax highlighting, no copy button).
- No docs sidebar, search, or homepage showcase yet; header links are hard-coded.
- Split button not implemented.

## Next

1. Browser-check light mode and RTL for Phases B-E, then commit.
2. Docs shell: sidebar, search, mobile nav, reusable preview/code/API components; split `/docs/forms` and `/docs/display` into per-component pages.
3. Phase C leftovers: form validation feedback / required / invalid / read-only state demos across controls. Then Sidebar (Phase E leftover), a Notification centre (Phase F leftover) and Phase G (data display: avatar, table, calendar, date picker, ...).

## Docs shell, validation and polish (latest)

- Docs shell: `/docs` layout route with a sidebar (our `Sidebar`; a sheet on phones), a per-page "examples" list under the active page, Ctrl/Cmd+K search over every page and example (`src/components/docs`), an overview page at `/docs`. Page and example lists come from `bun run docs:nav` (`scripts/gen-docs-nav.ts` reads every `<Example id title>` in `src/routes/docs`); `nav.ts` holds page groups. A test fails when a route file is not listed.
- Shared `Example` helper in `src/components/docs/example.tsx` replaces the per-page copies.
- Code block now highlights ts, tsx, js, jsx, json, css, html and sh with a built-in tokenizer (`src/lib/highlight.ts`, no dependency).
- `/docs/validation`: every form control in default / required / invalid / disabled / read-only, plus a live validating form (errors on blur and on submit, summary, simulated server error).
- Fixes found while checking: Splitter had no starting sizes so the keyboard could not resize until the first drag (now explicit equal sizes); FloatingPanel stage buttons are translatable through `labels`; header is compact on phones.
- Checked in a real browser: light mode, RTL, 390px phone width (iframe), sidebar sheet, search with hash jump, carousel next, splitter keyboard + drag, tree keyboard, signature drawing.
- Still open: automated accessibility audit, bundle-size review, per-component API tables on the docs pages.
