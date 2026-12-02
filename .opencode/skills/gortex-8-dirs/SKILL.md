---
name: gortex-8-dirs
description: "Work in the . +8 dirs area — 43 symbols across 9 files (70% cohesion)"
---

# . +8 dirs

43 symbols | 9 files | 70% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/components/ui/circular-slider/circular-slider.tsx`
- `src/components/ui/clipboard/clipboard.tsx`
- `src/components/ui/color-picker/color-picker.tsx`
- `src/components/ui/json-tree/json-tree.tsx`
- `src/components/ui/marquee/marquee.tsx`
- `src/components/ui/qr-code/qr-code.tsx`
- `src/components/ui/tree-view/tree-view.tsx`
- `src/routes/docs/widgets.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | replace |
| `src/components/ui/circular-slider/circular-slider.tsx` | circumference, radius, dot, tickValues, step, ... |
| `src/components/ui/clipboard/clipboard.tsx` | CopyButton |
| `src/components/ui/color-picker/color-picker.tsx` | ColorPicker |
| `src/components/ui/json-tree/json-tree.tsx` | JsonTree |
| `src/components/ui/marquee/marquee.tsx` | Marquee, MarqueeItem, vertical |
| `src/components/ui/qr-code/qr-code.tsx` | gradientId, QrCode |
| `src/components/ui/tree-view/tree-view.tsx` | collection, TreeView |
| `src/routes/docs/widgets.tsx` | bg, ControlledMarquee, selected, Group, value, ... |

## Entry Points

- `src/routes/docs/widgets.tsx::WidgetsDocs`
- `src/components/ui/color-picker/color-picker.tsx::ColorPicker`
- `src/routes/docs/widgets.tsx::LiveQr`

## Connected Communities

- **routes/docs +14 dirs** (17 cross-edges)
- **routes/docs +11 dirs** (1 cross-edges)
- **. +7 dirs** (1 cross-edges)
- **. +3 dirs · toLowerCase** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-63")
explore(operation:"context", task:"understand . +8 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/routes/docs/widgets.tsx::WidgetsDocs"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
