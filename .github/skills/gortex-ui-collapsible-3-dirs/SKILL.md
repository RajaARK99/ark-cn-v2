---
name: gortex-ui-collapsible-3-dirs
description: "Work in the ui/collapsible +3 dirs area — 63 symbols across 6 files (80% cohesion)"
---

# ui/collapsible +3 dirs

63 symbols | 6 files | 80% cohesion

## When to Use

Use this skill when working on files in:
- `src/components/docs/docs-shell.tsx`
- `src/components/ui/collapsible/collapsible.test.tsx`
- `src/components/ui/collapsible/collapsible.tsx`
- `src/components/ui/sidebar/sidebar.test.tsx`
- `src/components/ui/sidebar/sidebar.tsx`
- `src/routes/docs/sidebar.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `src/components/docs/docs-shell.tsx` | pathname, DocsNav, close |
| `src/components/ui/collapsible/collapsible.test.tsx` | props, Demo |
| `src/components/ui/collapsible/collapsible.tsx` | CollapsibleContent, props, CollapsibleTrigger, Collapsible |
| `src/components/ui/sidebar/sidebar.test.tsx` | Demo, props |
| `src/components/ui/sidebar/sidebar.tsx` | SidebarMenuSubButton, SidebarInput, SidebarHeader, button, SidebarMenuSubItem, ... |
| `src/routes/docs/sidebar.tsx` | team, CollapsibleSidebar, active, row, shown, ... |

## Entry Points

- `src/routes/docs/sidebar.tsx::SearchSidebar`
- `src/routes/docs/sidebar.tsx::AccountSidebar`
- `src/routes/docs/sidebar.tsx::DemoSidebar`

## Connected Communities

- **routes/docs +14 dirs** (11 cross-edges)
- **ui/sidebar +3 dirs** (2 cross-edges)
- **ui/stepper +8 dirs · NavigationDocs** (1 cross-edges)
- **. +2 dirs · filterTree** (1 cross-edges)
- **. +3 dirs · toLowerCase** (1 cross-edges)
- **. +2 dirs · DocsHome** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-58")
explore(operation:"context", task:"understand ui/collapsible +3 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/routes/docs/sidebar.tsx::SearchSidebar"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
