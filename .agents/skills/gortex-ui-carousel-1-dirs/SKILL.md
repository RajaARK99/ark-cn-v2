---
name: gortex-ui-carousel-1-dirs
description: "Work in the ui/carousel +1 dirs area — 24 symbols across 3 files (80% cohesion)"
---

# ui/carousel +1 dirs

24 symbols | 3 files | 80% cohesion

## When to Use

Use this skill when working on files in:
- `src/components/ui/carousel/carousel.test.tsx`
- `src/components/ui/carousel/carousel.tsx`
- `src/routes/docs/carousel.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `src/components/ui/carousel/carousel.test.tsx` | Demo, props |
| `src/components/ui/carousel/carousel.tsx` | CarouselSlides, CarouselControls, CarouselNext, Carousel, CarouselProgress, ... |
| `src/routes/docs/carousel.tsx` | setPage, setPage, setCount, count, CarouselDocs, ... |

## Entry Points

- `src/routes/docs/carousel.tsx::CarouselDocs`

## Connected Communities

- **routes/docs +14 dirs** (8 cross-edges)
- **routes/docs +11 dirs** (2 cross-edges)
- **. +3 dirs · toLowerCase** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-39")
explore(operation:"context", task:"understand ui/carousel +1 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/routes/docs/carousel.tsx::CarouselDocs"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
