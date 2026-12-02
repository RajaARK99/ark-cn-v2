---
name: gortex-ui-stepper-8-dirs-navigationdocs
description: "Work in the ui/stepper +8 dirs · NavigationDocs area — 105 symbols across 20 files (90% cohesion)"
---

# ui/stepper +8 dirs · NavigationDocs

105 symbols | 20 files | 90% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/components/ui/accordion/accordion.horizontal.test.tsx`
- `src/components/ui/accordion/accordion.test.tsx`
- `src/components/ui/accordion/accordion.tsx`
- `src/components/ui/breadcrumb/breadcrumb.test.tsx`
- `src/components/ui/breadcrumb/breadcrumb.tsx`
- `src/components/ui/button/button.tsx`
- `src/components/ui/button/icon-button.tsx`
- `src/components/ui/navigation-menu/navigation-menu.test.tsx`
- `src/components/ui/navigation-menu/navigation-menu.tsx`
- `src/components/ui/pagination/pagination.tsx`
- `src/components/ui/stepper/stepper.numbered.test.tsx`
- `src/components/ui/stepper/stepper.test.tsx`
- `src/components/ui/stepper/stepper.tsx`
- `src/components/ui/stepper/stepper.variants.test.tsx`
- `src/components/ui/tabs/tabs.test.tsx`
- `src/components/ui/tabs/tabs.tsx`
- `src/components/ui/tabs/tabs.vertical.test.tsx`
- `src/routes/docs/navigation.tsx`
- `src/routes/docs/sidebar.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | toUpperCase |
| `src/components/ui/accordion/accordion.horizontal.test.tsx` | props, Demo |
| `src/components/ui/accordion/accordion.test.tsx` | props, Demo |
| `src/components/ui/accordion/accordion.tsx` | horizontal, AccordionTrigger, AccordionItem, AccordionContent, horizontal, ... |
| `src/components/ui/breadcrumb/breadcrumb.test.tsx` | Demo |
| `src/components/ui/breadcrumb/breadcrumb.tsx` | BreadcrumbLink, BreadcrumbEllipsis, props, BreadcrumbList, BreadcrumbItem, ... |
| `src/components/ui/button/button.tsx` | ButtonVariants, ButtonProps |
| `src/components/ui/button/icon-button.tsx` | IconButtonProps |
| `src/components/ui/navigation-menu/navigation-menu.test.tsx` | Demo |
| `src/components/ui/navigation-menu/navigation-menu.tsx` | NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuLink, ... |
| `src/components/ui/pagination/pagination.tsx` | square, edgeProps, Pagination |
| `src/components/ui/stepper/stepper.numbered.test.tsx` | Windowed |
| `src/components/ui/stepper/stepper.test.tsx` | props, Demo |
| `src/components/ui/stepper/stepper.tsx` | start, start, variant, horizontalNumbered, labels, ... |
| `src/components/ui/stepper/stepper.variants.test.tsx` | Demo |
| `src/components/ui/tabs/tabs.test.tsx` | props, size, Demo, variant, root |
| `src/components/ui/tabs/tabs.tsx` | Tabs, TabsContent, tabVariants, list, listRef, ... |
| `src/components/ui/tabs/tabs.vertical.test.tsx` | Demo |
| `src/routes/docs/navigation.tsx` | tab, NavigationDocs, DemoTabs, setOpen, setPage, ... |
| `src/routes/docs/sidebar.tsx` | AppLayout |

## Entry Points

- `src/routes/docs/navigation.tsx::NavigationDocs`
- `src/components/ui/stepper/stepper.tsx::StepperItem`
- `src/components/ui/stepper/stepper.tsx::StepperList`

## Connected Communities

- **routes/docs +14 dirs** (12 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-55")
explore(operation:"context", task:"understand ui/stepper +8 dirs · NavigationDocs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/routes/docs/navigation.tsx::NavigationDocs"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
