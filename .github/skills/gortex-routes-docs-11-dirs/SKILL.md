---
name: gortex-routes-docs-11-dirs
description: "Work in the routes/docs +11 dirs area — 43 symbols across 16 files (68% cohesion)"
---

# routes/docs +11 dirs

43 symbols | 16 files | 68% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/components/ui/button/icon-button.tsx`
- `src/components/ui/checkbox/checkbox.tsx`
- `src/components/ui/data-table/data-table.tsx`
- `src/components/ui/field/field.tsx`
- `src/components/ui/file-upload/file-upload.test.tsx`
- `src/components/ui/file-upload/file-upload.tsx`
- `src/components/ui/number-input/number-input.tsx`
- `src/components/ui/otp-input/otp-input.tsx`
- `src/components/ui/radio-group/radio-group.test.tsx`
- `src/components/ui/radio-group/radio-group.tsx`
- `src/components/ui/slider/slider.tsx`
- `src/components/ui/switch/switch.tsx`
- `src/routes/docs/content.tsx`
- `src/routes/docs/controls.tsx`
- `src/routes/docs/validation.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | from, toFixed |
| `src/components/ui/button/icon-button.tsx` | IconButton |
| `src/components/ui/checkbox/checkbox.tsx` | Checkbox, CheckboxGroup |
| `src/components/ui/data-table/data-table.tsx` | cell, header |
| `src/components/ui/field/field.tsx` | Field, FieldLabel |
| `src/components/ui/file-upload/file-upload.test.tsx` | Demo, props |
| `src/components/ui/file-upload/file-upload.tsx` | formatBytes, size, FileUploadTrigger, FileUploadDropzone, FileUploadList, ... |
| `src/components/ui/number-input/number-input.tsx` | between, NumberInput |
| `src/components/ui/otp-input/otp-input.tsx` | OTPInput, grouped, groups, perGroup |
| `src/components/ui/radio-group/radio-group.test.tsx` | props, Demo |
| `src/components/ui/radio-group/radio-group.tsx` | RadioGroup, Radio |
| `src/components/ui/slider/slider.tsx` | vertical, every, thumbs, ticks, Slider, ... |
| `src/components/ui/switch/switch.tsx` | Switch |
| `src/routes/docs/content.tsx` | columns.cell |
| `src/routes/docs/controls.tsx` | all, setQuery, Section, ControlsDocs, query, ... |
| `src/routes/docs/validation.tsx` | Matrix, ValidationDocs |

## Entry Points

- `src/components/ui/otp-input/otp-input.tsx::OTPInput`
- `src/routes/docs/controls.tsx::ControlsDocs`
- `src/components/ui/number-input/number-input.tsx::NumberInput`
- `src/components/ui/slider/slider.tsx::Slider`

## Connected Communities

- **routes/docs +14 dirs** (10 cross-edges)
- **. +2 dirs · tokenizeLines** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-42")
explore(operation:"context", task:"understand routes/docs +11 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/components/ui/otp-input/otp-input.tsx::OTPInput"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
