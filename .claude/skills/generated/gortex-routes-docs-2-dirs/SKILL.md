---
name: gortex-routes-docs-2-dirs
description: "Work in the routes/docs +2 dirs area — 24 symbols across 4 files (78% cohesion)"
---

# routes/docs +2 dirs

24 symbols | 4 files | 78% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/components/ui/image-cropper/index.ts`
- `src/routes/docs/cropper.tsx`
- `src/routes/docs/validation.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | click, endsWith, keys |
| `src/components/ui/image-cropper/index.ts` | useImageCropper |
| `src/routes/docs/cropper.tsx` | setFlip, ratio, CropperDocs, image, cropper, ... |
| `src/routes/docs/validation.tsx` | event, onSubmit |

## Entry Points

- `src/routes/docs/cropper.tsx::Studio`
- `src/routes/docs/validation.tsx::onSubmit`

## Connected Communities

- **routes/docs +14 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-61")
explore(operation:"context", task:"understand routes/docs +2 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/routes/docs/cropper.tsx::Studio"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
