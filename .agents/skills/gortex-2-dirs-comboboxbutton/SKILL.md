---
name: gortex-2-dirs-comboboxbutton
description: "Work in the . +2 dirs · ComboboxButton area — 28 symbols across 3 files (80% cohesion)"
---

# . +2 dirs · ComboboxButton

28 symbols | 3 files | 80% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/components/ui/autocomplete/autocomplete.tsx`
- `src/components/ui/combobox/combobox.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | focus |
| `src/components/ui/autocomplete/autocomplete.tsx` | AutocompleteProps |
| `src/components/ui/combobox/combobox.tsx` | filtered, highlighted, ComboboxProps, collection, useComboboxItems, ... |

## Entry Points

- `src/components/ui/combobox/combobox.tsx::ComboboxButton`

## Connected Communities

- **routes/docs +14 dirs** (2 cross-edges)
- **ui/select +3 dirs** (1 cross-edges)
- **. +2 dirs · filterTree** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-9")
explore(operation:"context", task:"understand . +2 dirs · ComboboxButton", format:"gcx")
relations(operation:"usages", target:{symbol:"src/components/ui/combobox/combobox.tsx::ComboboxButton"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
