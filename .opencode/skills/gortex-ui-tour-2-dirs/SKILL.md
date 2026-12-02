---
name: gortex-ui-tour-2-dirs
description: "Work in the ui/tour +2 dirs area — 37 symbols across 5 files (83% cohesion)"
---

# ui/tour +2 dirs

37 symbols | 5 files | 83% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/components/ui/tour/index.ts`
- `src/components/ui/tour/tour.test.tsx`
- `src/components/ui/tour/tour.tsx`
- `src/routes/docs/tour.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | getElementById, findIndex |
| `src/components/ui/tour/index.ts` | useTour |
| `src/components/ui/tour/tour.test.tsx` | tour, tour, Skipper, Demo |
| `src/components/ui/tour/tour.tsx` | Tour, TourStep |
| `src/routes/docs/tour.tsx` | ModalTour, setCurrent, tour, steps, Onboarding, ... |

## Entry Points

- `src/routes/docs/tour.tsx::ControlledTour`

## Connected Communities

- **routes/docs +14 dirs** (3 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-59")
explore(operation:"context", task:"understand ui/tour +2 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/routes/docs/tour.tsx::ControlledTour"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
