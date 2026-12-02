---
name: gortex-15-dirs
description: "Work in the . +15 dirs area — 31 symbols across 16 files (94% cohesion)"
---

# . +15 dirs

31 symbols | 16 files | 94% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/components/ui/calendar/calendar.test.tsx`
- `src/components/ui/circular-slider/circular-slider.test.tsx`
- `src/components/ui/color-picker/color-picker.test.tsx`
- `src/components/ui/date-input/date-input.calendar.test.tsx`
- `src/components/ui/drawer/drawer.test.tsx`
- `src/components/ui/input-group/input-group.tsx`
- `src/components/ui/marquee/marquee.test.tsx`
- `src/components/ui/number-input/number-input.end.test.tsx`
- `src/components/ui/pagination/pagination.test.tsx`
- `src/components/ui/popover/popover.arrow.test.tsx`
- `src/components/ui/stepper/stepper.variants.test.tsx`
- `src/components/ui/swap/swap.test.tsx`
- `src/components/ui/toast/toast.test.tsx`
- `src/components/ui/toc/toc.test.tsx`
- `src/components/ui/tour/tour.test.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | querySelector |
| `src/components/ui/calendar/calendar.test.tsx` | title, c, part, nav |
| `src/components/ui/circular-slider/circular-slider.test.tsx` | thumb |
| `src/components/ui/color-picker/color-picker.test.tsx` | trigger, hex |
| `src/components/ui/date-input/date-input.calendar.test.tsx` | text |
| `src/components/ui/drawer/drawer.test.tsx` | content |
| `src/components/ui/input-group/input-group.tsx` | focusInput, group, target, input, e |
| `src/components/ui/marquee/marquee.test.tsx` | root |
| `src/components/ui/number-input/number-input.end.test.tsx` | container, slot, name |
| `src/components/ui/pagination/pagination.test.tsx` | current |
| `src/components/ui/popover/popover.arrow.test.tsx` | tip, arrow |
| `src/components/ui/stepper/stepper.variants.test.tsx` | root, c |
| `src/components/ui/swap/swap.test.tsx` | type, root, ind |
| `src/components/ui/toast/toast.test.tsx` | toast |
| `src/components/ui/toc/toc.test.tsx` | nav |
| `src/components/ui/tour/tour.test.tsx` | content, closed |

## Connected Communities

- **routes/docs +14 dirs** (1 cross-edges)
- **. +2 dirs · ComboboxButton** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-21")
explore(operation:"context", task:"understand . +15 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
