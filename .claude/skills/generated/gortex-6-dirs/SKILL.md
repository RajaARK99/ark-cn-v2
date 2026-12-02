---
name: gortex-6-dirs
description: "Work in the . +6 dirs area — 35 symbols across 7 files (87% cohesion)"
---

# . +6 dirs

35 symbols | 7 files | 87% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/components/ui/alert/alert.tsx`
- `src/components/ui/button/spinner.tsx`
- `src/components/ui/empty/empty.tsx`
- `src/components/ui/progress/progress.tsx`
- `src/components/ui/toast/toast.tsx`
- `src/routes/docs/feedback.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | create, error, info |
| `src/components/ui/alert/alert.tsx` | Alert, AlertDescription, AlertAction, shownIcon, alertVariants, ... |
| `src/components/ui/button/spinner.tsx` | Spinner |
| `src/components/ui/empty/empty.tsx` | EmptyMedia, EmptyTitle, EmptyHeader, emptyMediaVariants, EmptyDescription, ... |
| `src/components/ui/progress/progress.tsx` | Progress, indeterminate, circumference, rangeVariants, ProgressCircle, ... |
| `src/components/ui/toast/toast.tsx` | placement, makeToaster, ToastPlacement, toasterAt, placement |
| `src/routes/docs/feedback.tsx` | FeedbackDocs, setValue, value, running, setRunning |

## Entry Points

- `src/routes/docs/feedback.tsx::FeedbackDocs`

## Connected Communities

- **routes/docs +14 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-50")
explore(operation:"context", task:"understand . +6 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/routes/docs/feedback.tsx::FeedbackDocs"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
