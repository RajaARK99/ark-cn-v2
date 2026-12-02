---
name: gortex-routes-docs-14-dirs
description: "Work in the routes/docs +14 dirs area — 101 symbols across 22 files (58% cohesion)"
---

# routes/docs +14 dirs

101 symbols | 22 files | 58% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/components/ui/calendar/calendar.test.tsx`
- `src/components/ui/calendar/calendar.tsx`
- `src/components/ui/code-block/code-block.tsx`
- `src/components/ui/combobox/combobox.tsx`
- `src/components/ui/command/command.tsx`
- `src/components/ui/data-table/data-table.test.tsx`
- `src/components/ui/data-table/data-table.tsx`
- `src/components/ui/date-input/date-input.time.test.tsx`
- `src/components/ui/image-cropper/image-cropper.tsx`
- `src/components/ui/notification-center/notification-center.test.tsx`
- `src/components/ui/notification-center/notification-center.tsx`
- `src/components/ui/pagination/pagination.test.tsx`
- `src/components/ui/toast/toast.tsx`
- `src/components/ui/toc/toc.tsx`
- `src/components/ui/tree-view/tree-view.tsx`
- `src/lib/highlight.test.ts`
- `src/routes/docs/button.tsx`
- `src/routes/docs/content.tsx`
- `src/routes/docs/data.tsx`
- `src/routes/docs/dates.tsx`
- `src/routes/docs/feedback.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | split, filter, map, getAttribute, all, ... |
| `src/components/ui/calendar/calendar.test.tsx` | day, name |
| `src/components/ui/calendar/calendar.tsx` | focused, Prev, months, Header, years, ... |
| `src/components/ui/code-block/code-block.tsx` | CodeBlock, lang, lines, text |
| `src/components/ui/combobox/combobox.tsx` | groups, withClear, groupItems, chips, onKeyDown, ... |
| `src/components/ui/command/command.tsx` | query, filtered, groups, setQuery, Command, ... |
| `src/components/ui/data-table/data-table.test.tsx` | names |
| `src/components/ui/data-table/data-table.tsx` | rows, T, columnCount, DataTableView |
| `src/components/ui/date-input/date-input.time.test.tsx` | types |
| `src/components/ui/image-cropper/image-cropper.tsx` | rootClass, ImageCropper, body |
| `src/components/ui/notification-center/notification-center.test.tsx` | list, setList, Stateful |
| `src/components/ui/notification-center/notification-center.tsx` | filter, setFilter, NotificationCenter, buttonName, unread, ... |
| `src/components/ui/pagination/pagination.test.tsx` | pageButtons |
| `src/components/ui/toast/toast.tsx` | Toaster |
| `src/components/ui/toc/toc.tsx` | TocSelect |
| `src/components/ui/tree-view/tree-view.tsx` | Node, Check |
| `src/lib/highlight.test.ts` | types, lang, code |
| `src/routes/docs/button.tsx` | disabled, setSize, code, setLoading, setVariant, ... |
| `src/routes/docs/content.tsx` | name, initials, columns.cell |
| `src/routes/docs/data.tsx` | RemovableTags, tags, setTags |
| `src/routes/docs/dates.tsx` | value, date, MultipleCalendar, setValue, isBooked |
| `src/routes/docs/feedback.tsx` | NotificationDemo, list, setList |

## Entry Points

- `src/components/ui/calendar/calendar.tsx::MonthYearSelects`
- `src/components/ui/command/command.tsx::Command`
- `src/components/ui/calendar/calendar.tsx::CalendarViews`
- `src/components/ui/data-table/data-table.tsx::DataTableView`
- `src/routes/docs/button.tsx::ButtonDocs`

## Connected Communities

- **. +2 dirs · tokenizeLines** (3 cross-edges)
- **. +3 dirs · toLowerCase** (1 cross-edges)
- **src/lib** (1 cross-edges)
- **. +2 dirs · ComboboxButton** (1 cross-edges)
- **. +3 dirs · DocsSearchProvider** (1 cross-edges)
- **routes/docs +11 dirs** (1 cross-edges)
- **. +8 dirs** (1 cross-edges)
- **ui/stepper +8 dirs · querySelectorAll** (1 cross-edges)
- **. +2 dirs · filterTree** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-6")
explore(operation:"context", task:"understand routes/docs +14 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/components/ui/calendar/calendar.tsx::MonthYearSelects"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
