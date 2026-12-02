---
name: gortex-ui-drawer-14-dirs
description: "Work in the ui/drawer +14 dirs area — 135 symbols across 28 files (77% cohesion)"
---

# ui/drawer +14 dirs

135 symbols | 28 files | 77% cohesion

## When to Use

Use this skill when working on files in:
- `src/components/ui/alert-dialog/alert-dialog.test.tsx`
- `src/components/ui/alert-dialog/alert-dialog.tsx`
- `src/components/ui/button/button.tsx`
- `src/components/ui/context-menu/context-menu.test.tsx`
- `src/components/ui/context-menu/context-menu.tsx`
- `src/components/ui/dialog/dialog.test.tsx`
- `src/components/ui/dialog/dialog.tsx`
- `src/components/ui/drawer/drawer.test.tsx`
- `src/components/ui/drawer/drawer.tsx`
- `src/components/ui/drawer/drawer.variants.test.tsx`
- `src/components/ui/dropdown-menu/dropdown-menu.tsx`
- `src/components/ui/floating-panel/floating-panel.test.tsx`
- `src/components/ui/floating-panel/floating-panel.tsx`
- `src/components/ui/hover-card/hover-card.test.tsx`
- `src/components/ui/hover-card/hover-card.tsx`
- `src/components/ui/popover/popover.arrow.test.tsx`
- `src/components/ui/popover/popover.test.tsx`
- `src/components/ui/popover/popover.tsx`
- `src/components/ui/sheet/sheet.test.tsx`
- `src/components/ui/sheet/sheet.tsx`
- `src/components/ui/sheet/sheet.variants.test.tsx`
- `src/components/ui/swap/swap.tsx`
- `src/components/ui/timer/timer.tsx`
- `src/components/ui/toast/toast.tsx`
- `src/routes/docs/overlays.tsx`
- `src/routes/docs/tour.tsx`
- `src/routes/docs/widgets.tsx`
- `src/routes/index.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `src/components/ui/alert-dialog/alert-dialog.test.tsx` | Demo |
| `src/components/ui/alert-dialog/alert-dialog.tsx` | AlertDialogContent, AlertDialogCancel, props, AlertDialog, AlertDialogAction, ... |
| `src/components/ui/button/button.tsx` | buttonVariants, Button |
| `src/components/ui/context-menu/context-menu.test.tsx` | Demo |
| `src/components/ui/context-menu/context-menu.tsx` | props, ContextMenuTrigger |
| `src/components/ui/dialog/dialog.test.tsx` | Demo, props |
| `src/components/ui/dialog/dialog.tsx` | DialogContentProps, props, DialogClose, Dialog, DialogBackdrop, ... |
| `src/components/ui/drawer/drawer.test.tsx` | Demo |
| `src/components/ui/drawer/drawer.tsx` | DrawerMenuItem, DrawerTrigger, horizontalEdge, RadioContext, DrawerMenuRadioGroup, ... |
| `src/components/ui/drawer/drawer.variants.test.tsx` | MenuDrawer, props, Simple, Nested, variant, ... |
| `src/components/ui/dropdown-menu/dropdown-menu.tsx` | DropdownMenuLabel, DropdownMenuSeparator |
| `src/components/ui/floating-panel/floating-panel.test.tsx` | props, Demo |
| `src/components/ui/floating-panel/floating-panel.tsx` | text, FloatingPanel |
| `src/components/ui/hover-card/hover-card.test.tsx` | Demo |
| `src/components/ui/hover-card/hover-card.tsx` | HoverCardContent, props, props, HoverCardTrigger, HoverCard |
| `src/components/ui/popover/popover.arrow.test.tsx` | Demo |
| `src/components/ui/popover/popover.test.tsx` | props, Demo |
| `src/components/ui/popover/popover.tsx` | PopoverDescription, PopoverContent, PopoverClose, PopoverTitle, props, ... |
| `src/components/ui/sheet/sheet.test.tsx` | Demo |
| `src/components/ui/sheet/sheet.tsx` | SheetContent, edge, sheetVariants |
| `src/components/ui/sheet/sheet.variants.test.tsx` | Demo |
| `src/components/ui/swap/swap.tsx` | Swap |
| `src/components/ui/timer/timer.tsx` | text, Timer |
| `src/components/ui/toast/toast.tsx` | ToasterView |
| `src/routes/docs/overlays.tsx` | notifications, lastAction, picked, setSort, setNotifications, ... |
| `src/routes/docs/tour.tsx` | Toolbar |
| `src/routes/docs/widgets.tsx` | SwapDemo, setOpen, setPlaying, dark, setDark, ... |
| `src/routes/index.tsx` | Home |

## Entry Points

- `src/routes/docs/overlays.tsx::OverlaysDocs`
- `src/routes/docs/overlays.tsx::MobileMenuDrawer`
- `src/components/ui/drawer/drawer.tsx::DrawerContent`

## Connected Communities

- **routes/docs +14 dirs** (10 cross-edges)
- **routes/docs +11 dirs** (2 cross-edges)
- **ui/dropdown-menu +3 dirs** (2 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-56")
explore(operation:"context", task:"understand ui/drawer +14 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/routes/docs/overlays.tsx::OverlaysDocs"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
