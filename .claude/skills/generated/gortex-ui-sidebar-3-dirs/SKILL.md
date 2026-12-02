---
name: gortex-ui-sidebar-3-dirs
description: "Work in the ui/sidebar +3 dirs area — 26 symbols across 5 files (74% cohesion)"
---

# ui/sidebar +3 dirs

26 symbols | 5 files | 74% cohesion

## When to Use

Use this skill when working on files in:
- `src/components/docs/docs-shell.tsx`
- `src/components/ui/sidebar/sidebar.test.tsx`
- `src/components/ui/sidebar/sidebar.tsx`
- `src/routes/docs.tsx`
- `src/routes/docs/sidebar.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `src/components/docs/docs-shell.tsx` | setMobileOpen, MobileSheet, useCloseOnNavigate, DocsShell, isMobile, ... |
| `src/components/ui/sidebar/sidebar.test.tsx` | open, State |
| `src/components/ui/sidebar/sidebar.tsx` | SidebarTrigger, toggle, SidebarState, isMobile, ctx, ... |
| `src/routes/docs.tsx` | DocsLayout |
| `src/routes/docs/sidebar.tsx` | toggle, setOpen, open, ControlPanel |

## How to Explore

```
analyze(operation:"communities", id:"community-28")
explore(operation:"context", task:"understand ui/sidebar +3 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
