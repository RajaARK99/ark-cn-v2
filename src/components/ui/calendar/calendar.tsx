import type { UseDatePickerContext } from "@ark-ui/react/date-picker";
import { DatePicker as ArkDatePicker } from "@ark-ui/react/date-picker";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { type ComponentProps, useMemo } from "react";
import { mirrorInRtl } from "@/lib/direction";
import { cn } from "@/lib/utils";
import {
  createListCollection,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select";

const navButton =
  "inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-foreground outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring data-disabled:pointer-events-none data-disabled:opacity-40 [&_svg]:size-4";

const viewTrigger =
  "inline-flex h-8 flex-1 cursor-pointer items-center justify-center rounded-md px-2 font-medium text-sm outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring";

const dayCell = [
  "my-0.5 inline-flex h-9 w-full cursor-pointer select-none items-center justify-center rounded-md text-sm tabular-nums outline-none transition-colors",
  "hover:bg-accent data-[focus]:ring-2 data-[focus]:ring-ring focus-visible:ring-2 focus-visible:ring-ring",
  "data-[today]:font-semibold data-[today]:underline data-[today]:underline-offset-4",
  "data-[outside-range]:text-muted-foreground/50 data-[unavailable]:text-muted-foreground/50 data-[unavailable]:line-through",
  "data-disabled:pointer-events-none data-disabled:opacity-40",
  // single and multiple selection: separated pills
  "data-[selected]:not-data-[range-start]:not-data-[range-end]:mx-auto data-[selected]:not-data-[range-start]:not-data-[range-end]:w-[calc(100%-0.25rem)] data-[selected]:bg-primary data-[selected]:font-medium data-[selected]:text-primary-foreground data-[selected]:hover:bg-primary/90",
  // range: a continuous strip, rounded at both ends and at the edge of every week row
  "data-[in-range]:rounded-none data-[in-range]:bg-accent data-[in-range]:text-accent-foreground",
  "in-[td:first-child]:data-[in-range]:rounded-s-md in-[td:last-child]:data-[in-range]:rounded-e-md",
  "data-[range-start]:w-full data-[range-end]:w-full data-[range-start]:bg-primary data-[range-end]:bg-primary data-[range-start]:text-primary-foreground data-[range-end]:text-primary-foreground data-[range-start]:hover:bg-primary/90 data-[range-end]:hover:bg-primary/90",
  "data-[range-start]:rounded-s-md data-[range-start]:rounded-e-none data-[range-end]:rounded-e-md data-[range-end]:rounded-s-none data-[range-start]:data-[range-end]:rounded-md",
].join(" ");

const gridCell =
  "inline-flex h-10 w-full cursor-pointer select-none items-center justify-center rounded-md px-3 text-sm outline-none transition-colors hover:bg-accent data-[focus]:ring-2 data-[focus]:ring-ring focus-visible:ring-2 focus-visible:ring-ring data-disabled:pointer-events-none data-disabled:opacity-40 data-[in-range]:rounded-none data-[in-range]:bg-accent in-[td:first-child]:data-[in-range]:rounded-s-md in-[td:last-child]:data-[in-range]:rounded-e-md data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[selected]:hover:bg-primary/90 data-[range-start]:rounded-s-md data-[range-end]:rounded-e-md data-[range-start]:bg-primary data-[range-end]:bg-primary data-[range-start]:text-primary-foreground data-[range-end]:text-primary-foreground data-[range-start]:hover:bg-primary/90 data-[range-end]:hover:bg-primary/90";

/** Previous / next arrows (mirrored in RTL). */
function Prev() {
  return (
    <ArkDatePicker.PrevTrigger className={navButton}>
      <ChevronLeftIcon aria-hidden="true" className={mirrorInRtl} />
    </ArkDatePicker.PrevTrigger>
  );
}

function Next() {
  return (
    <ArkDatePicker.NextTrigger className={navButton}>
      <ChevronRightIcon aria-hidden="true" className={mirrorInRtl} />
    </ArkDatePicker.NextTrigger>
  );
}

/** Month and year dropdowns built from the design system's Select. */
function MonthYearSelects({ picker }: { picker: UseDatePickerContext }) {
  const focused = picker.focusedValue;
  const months = useMemo(
    () =>
      createListCollection({
        items: picker
          .getMonths()
          .map((m) => ({ label: m.label, value: String(m.value) })),
      }),
    [picker],
  );
  const years = useMemo(
    () =>
      createListCollection({
        items: picker
          .getYears()
          .map((y) => ({ label: y.label, value: String(y.value) })),
      }),
    [picker],
  );
  return (
    <div className="flex flex-1 items-center justify-center gap-1.5">
      <Select
        collection={months}
        onValueChange={(d) => {
          const month = Number(d.value[0]);
          if (month) picker.setFocusedValue(focused.set({ month }));
        }}
        positioning={{ sameWidth: false }}
        value={[String(focused.month)]}
      >
        <SelectTrigger aria-label="Month" className="min-w-0" size="sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {months.items.map((item) => (
            <SelectItem item={item} key={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        collection={years}
        onValueChange={(d) => {
          const year = Number(d.value[0]);
          if (year) picker.setFocusedValue(focused.set({ year }));
        }}
        positioning={{ sameWidth: false }}
        value={[String(focused.year)]}
      >
        <SelectTrigger aria-label="Year" className="min-w-0" size="sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {years.items.map((item) => (
            <SelectItem item={item} key={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

/** Heading row: arrows around the title (or month and year dropdowns). */
function Header({
  picker,
  dropdown,
}: {
  picker: UseDatePickerContext;
  dropdown: boolean;
}) {
  return (
    <ArkDatePicker.ViewControl className="flex items-center justify-between gap-1">
      <Prev />
      {dropdown ? (
        <MonthYearSelects picker={picker} />
      ) : (
        <ArkDatePicker.ViewTrigger className={viewTrigger}>
          <ArkDatePicker.RangeText />
        </ArkDatePicker.ViewTrigger>
      )}
      <Next />
    </ArkDatePicker.ViewControl>
  );
}

/** The day, month and year views. Used by `Calendar` and `DatePicker`. */
export function CalendarViews({
  captionLayout = "label",
  numOfMonths = 1,
  showWeekNumbers = false,
  range = false,
}: {
  captionLayout?: "label" | "dropdown";
  numOfMonths?: number;
  showWeekNumbers?: boolean;
  /** Range selection: month and year cells join into one strip with no gaps. */
  range?: boolean;
}) {
  const gridClass = cn(
    "w-full min-w-64 border-separate",
    range ? "border-spacing-x-0 border-spacing-y-1" : "border-spacing-1",
  );
  const dropdown = captionLayout === "dropdown";
  return (
    <>
      <ArkDatePicker.View
        className="flex flex-col gap-3"
        data-slot="calendar-day-view"
        view="day"
      >
        <ArkDatePicker.Context>
          {(picker) => (
            <>
              {numOfMonths === 1 && (
                <Header dropdown={dropdown} picker={picker} />
              )}
              <div className="flex flex-col gap-4 sm:flex-row">
                {Array.from({ length: numOfMonths }, (_, i) => {
                  const offset =
                    i === 0 ? null : picker.getOffset({ months: i });
                  const weeks = offset ? offset.weeks : picker.weeks;
                  const visibleRange = offset?.visibleRange;
                  return (
                    <div
                      className="flex flex-col gap-1"
                      key={(offset ?? picker).visibleRangeText.start}
                    >
                      {numOfMonths > 1 && (
                        <div className="flex items-center justify-between gap-1">
                          {i === 0 ? <Prev /> : <span className="size-8" />}
                          <span className="font-medium text-sm">
                            {(offset ?? picker).visibleRangeText.start}
                          </span>
                          {i === numOfMonths - 1 ? (
                            <Next />
                          ) : (
                            <span className="size-8" />
                          )}
                        </div>
                      )}
                      <ArkDatePicker.Table
                        className="w-full border-separate border-spacing-0"
                        data-slot="calendar-table"
                      >
                        <ArkDatePicker.TableHead>
                          <ArkDatePicker.TableRow>
                            {showWeekNumbers && (
                              <ArkDatePicker.WeekNumberHeaderCell className="w-8 pb-1 text-center font-normal text-muted-foreground text-xs">
                                #
                              </ArkDatePicker.WeekNumberHeaderCell>
                            )}
                            {picker.weekDays.map((day) => (
                              <ArkDatePicker.TableHeader
                                className="w-9 pb-1 text-center font-normal text-muted-foreground text-xs"
                                key={day.long}
                              >
                                <abbr className="no-underline" title={day.long}>
                                  {day.narrow}
                                </abbr>
                              </ArkDatePicker.TableHeader>
                            ))}
                          </ArkDatePicker.TableRow>
                        </ArkDatePicker.TableHead>
                        <ArkDatePicker.TableBody>
                          {weeks.map((week) => (
                            <ArkDatePicker.TableRow key={week[0]?.toString()}>
                              {showWeekNumbers && (
                                <ArkDatePicker.WeekNumberCell
                                  className="text-center text-muted-foreground text-xs tabular-nums"
                                  week={week}
                                  weekIndex={weeks.indexOf(week)}
                                >
                                  {picker.getWeekNumber(week)}
                                </ArkDatePicker.WeekNumberCell>
                              )}
                              {week.map((day) => (
                                <ArkDatePicker.TableCell
                                  className="p-0 text-center"
                                  key={day.toString()}
                                  value={day}
                                  visibleRange={visibleRange}
                                >
                                  <ArkDatePicker.TableCellTrigger
                                    className={dayCell}
                                  >
                                    {day.day}
                                  </ArkDatePicker.TableCellTrigger>
                                </ArkDatePicker.TableCell>
                              ))}
                            </ArkDatePicker.TableRow>
                          ))}
                        </ArkDatePicker.TableBody>
                      </ArkDatePicker.Table>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </ArkDatePicker.Context>
      </ArkDatePicker.View>

      <ArkDatePicker.View
        className="flex flex-col gap-3"
        data-slot="calendar-month-view"
        view="month"
      >
        <ArkDatePicker.Context>
          {(picker) => (
            <>
              <Header dropdown={false} picker={picker} />
              <ArkDatePicker.Table className={gridClass}>
                <ArkDatePicker.TableBody>
                  {picker
                    .getMonthsGrid({ columns: 4, format: "short" })
                    .map((months) => (
                      <ArkDatePicker.TableRow key={months[0]?.label}>
                        {months.map((month) => (
                          <ArkDatePicker.TableCell
                            className="p-0 text-center"
                            columns={4}
                            key={month.label}
                            value={month.value}
                          >
                            <ArkDatePicker.TableCellTrigger
                              className={gridCell}
                            >
                              {month.label}
                            </ArkDatePicker.TableCellTrigger>
                          </ArkDatePicker.TableCell>
                        ))}
                      </ArkDatePicker.TableRow>
                    ))}
                </ArkDatePicker.TableBody>
              </ArkDatePicker.Table>
            </>
          )}
        </ArkDatePicker.Context>
      </ArkDatePicker.View>

      <ArkDatePicker.View
        className="flex flex-col gap-3"
        data-slot="calendar-year-view"
        view="year"
      >
        <ArkDatePicker.Context>
          {(picker) => (
            <>
              <Header dropdown={false} picker={picker} />
              <ArkDatePicker.Table className={gridClass}>
                <ArkDatePicker.TableBody>
                  {picker.getYearsGrid({ columns: 4 }).map((years) => (
                    <ArkDatePicker.TableRow key={years[0]?.label}>
                      {years.map((year) => (
                        <ArkDatePicker.TableCell
                          className="p-0 text-center"
                          columns={4}
                          key={year.label}
                          value={year.value}
                        >
                          <ArkDatePicker.TableCellTrigger className={gridCell}>
                            {year.label}
                          </ArkDatePicker.TableCellTrigger>
                        </ArkDatePicker.TableCell>
                      ))}
                    </ArkDatePicker.TableRow>
                  ))}
                </ArkDatePicker.TableBody>
              </ArkDatePicker.Table>
            </>
          )}
        </ArkDatePicker.Context>
      </ArkDatePicker.View>
    </>
  );
}

export type CalendarProps = Omit<
  ComponentProps<typeof ArkDatePicker.Root>,
  "inline"
> & {
  /** `dropdown` swaps the title for month and year selects (single-month calendars). */
  captionLayout?: "label" | "dropdown";
};

/**
 * An always-visible calendar. `selectionMode` is `single` (default), `multiple` or `range`.
 * Control with `value` / `onValueChange({ value })` using `DateValue`s (`parseDate("2026-03-14")`).
 * Also: `min`, `max`, `isDateUnavailable`, `numOfMonths`, `showWeekNumbers`, `fixedWeeks`,
 * `startOfWeek`, `locale`, `disabled`, `readOnly`.
 */
export function Calendar({
  className,
  captionLayout = "label",
  numOfMonths = 1,
  showWeekNumbers = false,
  ...props
}: CalendarProps) {
  return (
    <ArkDatePicker.Root
      className={cn(
        "inline-flex w-fit flex-col rounded-xl border bg-popover p-3 text-popover-foreground shadow-xs/5",
        className,
      )}
      data-slot="calendar"
      inline
      numOfMonths={numOfMonths}
      showWeekNumbers={showWeekNumbers}
      {...props}
    >
      <div className="flex flex-col gap-3" data-slot="calendar-content">
        <CalendarViews
          captionLayout={captionLayout}
          numOfMonths={numOfMonths}
          range={props.selectionMode === "range"}
          showWeekNumbers={showWeekNumbers}
        />
      </div>
    </ArkDatePicker.Root>
  );
}
