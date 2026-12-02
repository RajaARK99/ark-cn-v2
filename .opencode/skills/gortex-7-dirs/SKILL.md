---
name: gortex-7-dirs
description: "Work in the . +7 dirs area — 42 symbols across 8 files (85% cohesion)"
---

# . +7 dirs

42 symbols | 8 files | 85% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/components/ui/avatar/avatar.tsx`
- `src/components/ui/description-list/description-list.tsx`
- `src/components/ui/stat/stat.tsx`
- `src/components/ui/table/table.tsx`
- `src/components/ui/tag/tag.tsx`
- `src/components/ui/timeline/timeline.tsx`
- `src/routes/docs/data.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | sort, localeCompare, isArray |
| `src/components/ui/avatar/avatar.tsx` | shown, AvatarFallback, extra, items, Avatar, ... |
| `src/components/ui/description-list/description-list.tsx` | DescriptionDetails, DescriptionList, DescriptionTerm |
| `src/components/ui/stat/stat.tsx` | up, Stat, Arrow |
| `src/components/ui/table/table.tsx` | TableRow, TableHead, TableBody, TableFooter, TableCaption, ... |
| `src/components/ui/tag/tag.tsx` | Tag, tagVariants, label |
| `src/components/ui/timeline/timeline.tsx` | Timeline, horizontal, TimelineItem |
| `src/routes/docs/data.tsx` | rows, setSelected, selected, toggle, setSort, ... |

## Connected Communities

- **routes/docs +14 dirs** (6 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-46")
explore(operation:"context", task:"understand . +7 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
