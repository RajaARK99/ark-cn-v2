---
name: gortex-ui-splitter-9-dirs
description: "Work in the ui/splitter +9 dirs area — 36 symbols across 12 files (79% cohesion)"
---

# ui/splitter +9 dirs

36 symbols | 12 files | 79% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/components/ui/editable/editable.tsx`
- `src/components/ui/rating/rating.tsx`
- `src/components/ui/scroll-area/scroll-area.tsx`
- `src/components/ui/segmented-control/segmented-control.tsx`
- `src/components/ui/select/select.tsx`
- `src/components/ui/splitter/splitter.test.tsx`
- `src/components/ui/splitter/splitter.tsx`
- `src/components/ui/tags-input/tags-input.tsx`
- `src/components/ui/toggle/toggle.test.tsx`
- `src/components/ui/toggle/toggle.tsx`
- `src/routes/docs/more.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | size |
| `src/components/ui/editable/editable.tsx` | field, Editable |
| `src/components/ui/rating/rating.tsx` | icon, Rating |
| `src/components/ui/scroll-area/scroll-area.tsx` | horizontal, vertical, bar, ScrollArea |
| `src/components/ui/segmented-control/segmented-control.tsx` | SegmentedControl |
| `src/components/ui/select/select.tsx` | SelectEmpty |
| `src/components/ui/splitter/splitter.test.tsx` | Demo |
| `src/components/ui/splitter/splitter.tsx` | Splitter, SplitterHandle, SplitterPanel |
| `src/components/ui/tags-input/tags-input.tsx` | TagsInput |
| `src/components/ui/toggle/toggle.test.tsx` | props, Group |
| `src/components/ui/toggle/toggle.tsx` | ToggleGroup, ToggleGroupItem, toggleVariants, group, Toggle |
| `src/routes/docs/more.tsx` | setBold, bold, value, setValue, ControlledTags, ... |

## Connected Communities

- **routes/docs +14 dirs** (7 cross-edges)
- **routes/docs +11 dirs** (2 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-54")
explore(operation:"context", task:"understand ui/splitter +9 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
