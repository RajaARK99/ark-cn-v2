---
name: gortex-ui-dropdown-menu-3-dirs
description: "Work in the ui/dropdown-menu +3 dirs area — 32 symbols across 6 files (67% cohesion)"
---

# ui/dropdown-menu +3 dirs

32 symbols | 6 files | 67% cohesion

## When to Use

Use this skill when working on files in:
- `src/components/ui/data-table/data-table.tsx`
- `src/components/ui/drawer/drawer.tsx`
- `src/components/ui/dropdown-menu/dropdown-menu.indicators.test.tsx`
- `src/components/ui/dropdown-menu/dropdown-menu.test.tsx`
- `src/components/ui/dropdown-menu/dropdown-menu.tsx`
- `src/routes/docs/content.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `src/components/ui/data-table/data-table.tsx` | DataTableViewOptions, T, columns |
| `src/components/ui/drawer/drawer.tsx` | DrawerMenuTrigger, inner, setInner, DrawerMenuCheckboxItem, checked |
| `src/components/ui/dropdown-menu/dropdown-menu.indicators.test.tsx` | Demo |
| `src/components/ui/dropdown-menu/dropdown-menu.test.tsx` | who, setWho, checked, setChecked, Demo |
| `src/components/ui/dropdown-menu/dropdown-menu.tsx` | DropdownMenuSubTrigger, DropdownMenuRadioGroup, props, props, props, ... |
| `src/routes/docs/content.tsx` | OwnTable, table, withActions.cell |

## Entry Points

- `src/components/ui/data-table/data-table.tsx::DataTableViewOptions`
- `src/components/ui/drawer/drawer.tsx::DrawerMenuCheckboxItem`

## Connected Communities

- **routes/docs +14 dirs** (2 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-19")
explore(operation:"context", task:"understand ui/dropdown-menu +3 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/components/ui/data-table/data-table.tsx::DataTableViewOptions"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
