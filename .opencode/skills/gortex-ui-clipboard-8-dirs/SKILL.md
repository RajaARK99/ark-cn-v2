---
name: gortex-ui-clipboard-8-dirs
description: "Work in the ui/clipboard +8 dirs area — 26 symbols across 9 files (71% cohesion)"
---

# ui/clipboard +8 dirs

26 symbols | 9 files | 71% cohesion

## When to Use

Use this skill when working on files in:
- `src/components/ui/clipboard/clipboard.tsx`
- `src/components/ui/field/field.tsx`
- `src/components/ui/input-group/input-group.tsx`
- `src/components/ui/input/input.tsx`
- `src/components/ui/label/label.tsx`
- `src/components/ui/password-input/password-input.tsx`
- `src/components/ui/search-input/search-input.tsx`
- `src/components/ui/textarea/textarea.tsx`
- `src/routes/docs/forms.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `src/components/ui/clipboard/clipboard.tsx` | CopyField |
| `src/components/ui/field/field.tsx` | FieldDescription |
| `src/components/ui/input-group/input-group.tsx` | InputGroupInput, InputGroup, InputGroupAddon, InputGroupText, InputGroupTextarea, ... |
| `src/components/ui/input/input.tsx` | Input, inputClassName |
| `src/components/ui/label/label.tsx` | Label |
| `src/components/ui/password-input/password-input.tsx` | restInputProps, inputClassName, PasswordInput |
| `src/components/ui/search-input/search-input.tsx` | current, setInner, clear, controlled, SearchInput, ... |
| `src/components/ui/textarea/textarea.tsx` | Textarea |
| `src/routes/docs/forms.tsx` | setEmail, emailInvalid, Section, email, FormsDocs |

## Connected Communities

- **. +2 dirs · filterTree** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-51")
explore(operation:"context", task:"understand ui/clipboard +8 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
