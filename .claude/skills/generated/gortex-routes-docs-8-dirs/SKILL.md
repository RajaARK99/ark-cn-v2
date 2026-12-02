---
name: gortex-routes-docs-8-dirs
description: "Work in the routes/docs +8 dirs area — 100 symbols across 13 files (73% cohesion)"
---

# routes/docs +8 dirs

100 symbols | 13 files | 73% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/components/docs/example.tsx`
- `src/components/ui/autocomplete/autocomplete.tsx`
- `src/components/ui/calendar/calendar.tsx`
- `src/components/ui/combobox/combobox.tsx`
- `src/components/ui/date-input/date-input.tsx`
- `src/components/ui/date-picker/date-picker.tsx`
- `src/components/ui/typography/typography.tsx`
- `src/routes/docs/combobox.tsx`
- `src/routes/docs/content.tsx`
- `src/routes/docs/dates.tsx`
- `src/routes/docs/toc.tsx`
- `src/routes/docs/tour.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | add, padStart |
| `src/components/docs/example.tsx` | Example |
| `src/components/ui/autocomplete/autocomplete.tsx` | props, Autocomplete |
| `src/components/ui/calendar/calendar.tsx` | Calendar |
| `src/components/ui/combobox/combobox.tsx` | props, Combobox |
| `src/components/ui/date-input/date-input.tsx` | setInner, timeProps, open, setOpen, DateInput, ... |
| `src/components/ui/date-picker/date-picker.tsx` | field, DatePicker, range |
| `src/components/ui/typography/typography.tsx` | List, Lead, InlineCode, H1, Blockquote, ... |
| `src/routes/docs/combobox.tsx` | setPicked, picked, ComboboxDocs |
| `src/routes/docs/content.tsx` | ContentDocs |
| `src/routes/docs/dates.tsx` | start, setTime, date, value, d, ... |
| `src/routes/docs/toc.tsx` | TocDocs, scoped, box, Demo |
| `src/routes/docs/tour.tsx` | TourDocs |

## Entry Points

- `src/routes/docs/dates.tsx::DatesDocs`
- `src/components/ui/date-input/date-input.tsx::DateInput`
- `src/routes/docs/dates.tsx::ControlledTime`
- `src/routes/docs/dates.tsx::TimeRange`
- `src/routes/docs/dates.tsx::DateAndTime`

## Connected Communities

- **routes/docs +14 dirs** (6 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-47")
explore(operation:"context", task:"understand routes/docs +8 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/routes/docs/dates.tsx::DatesDocs"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
