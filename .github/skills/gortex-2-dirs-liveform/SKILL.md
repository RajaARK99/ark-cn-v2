---
name: gortex-2-dirs-liveform
description: "Work in the . +2 dirs · LiveForm area — 31 symbols across 3 files (81% cohesion)"
---

# . +2 dirs · LiveForm

31 symbols | 3 files | 81% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/components/ui/field/field.tsx`
- `src/routes/docs/validation.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | entries |
| `src/components/ui/field/field.tsx` | FieldError, FieldRequiredIndicator |
| `src/routes/docs/validation.tsx` | LiveForm, set, v, errorList, set, ... |

## Entry Points

- `src/routes/docs/validation.tsx::LiveForm`

## Connected Communities

- **routes/docs +14 dirs** (2 cross-edges)
- **. +1 dirs · trim** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-62")
explore(operation:"context", task:"understand . +2 dirs · LiveForm", format:"gcx")
relations(operation:"usages", target:{symbol:"src/routes/docs/validation.tsx::LiveForm"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
