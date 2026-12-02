---
name: gortex-ui-select-3-dirs
description: "Work in the ui/select +3 dirs area — 33 symbols across 6 files (77% cohesion)"
---

# ui/select +3 dirs

33 symbols | 6 files | 77% cohesion

## When to Use

Use this skill when working on files in:
- `src/components/ui/data-table/data-table.tsx`
- `src/components/ui/native-select/native-select.tsx`
- `src/components/ui/select/select.item.test.tsx`
- `src/components/ui/select/select.test.tsx`
- `src/components/ui/select/select.tsx`
- `src/routes/docs/select.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `src/components/ui/data-table/data-table.tsx` | total, shown, pageIndex, sizes, pageSize, ... |
| `src/components/ui/native-select/native-select.tsx` | NativeSelect |
| `src/components/ui/select/select.item.test.tsx` | Demo |
| `src/components/ui/select/select.test.tsx` | Demo |
| `src/components/ui/select/select.tsx` | T, selectTriggerVariants, SelectItem, Select, SelectTrigger, ... |
| `src/routes/docs/select.tsx` | setMax, max, SelectDocs, Items |

## Entry Points

- `src/components/ui/data-table/data-table.tsx::DataTablePagination`

## Connected Communities

- **routes/docs +14 dirs** (9 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-57")
explore(operation:"context", task:"understand ui/select +3 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/components/ui/data-table/data-table.tsx::DataTablePagination"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
