import { DateInput as ArkDateInput } from "@ark-ui/react/date-input";
import type { DateValue } from "@ark-ui/react/date-picker";
import { DateFormatter, getLocalTimeZone } from "@internationalized/date";
import { CalendarIcon } from "lucide-react";
import { type ComponentProps, type ReactNode, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { Calendar } from "../calendar";
import { inputShellClass } from "../input";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";

export type DateInputProps = Omit<
  ComponentProps<typeof ArkDateInput.Root>,
  "children"
> & {
  label?: ReactNode;
  /** Text after the segments, e.g. a hint. */
  description?: ReactNode;
  size?: "sm" | "default" | "lg";
  /** Adds a calendar button that opens a popup kept in sync with the segments. */
  withCalendar?: boolean;
  /** Label of the calendar button. */
  calendarLabel?: string;
  /**
   * Time of day only: hides the date segments. `granularity` defaults to `minute` (use `hour` or
   * `second` to change it) and `hourCycle` is `12` or `24` (default: the locale's).
   */
  timeOnly?: boolean;
};

const segmentHeight = {
  default: "h-8.5 sm:h-7.5",
  lg: "h-9.5 sm:h-8.5",
  sm: "h-7.5 sm:h-6.5",
} as const;

const segmentClass =
  "inline-flex min-w-[2ch] items-center justify-center rounded-sm px-0.5 text-center tabular-nums caret-transparent outline-none data-[placeholder-shown]:text-muted-foreground/72 focus:bg-primary focus:text-primary-foreground focus:data-[placeholder-shown]:text-primary-foreground data-[type=literal]:min-w-0 data-[type=literal]:select-none data-[type=literal]:px-0 data-[type=literal]:text-muted-foreground";

/**
 * Keyboard-first date (or date-time) field made of editable segments: type digits, use the arrow keys to
 * step, Tab to move on. `granularity` is `day` (default), `hour`, `minute` or `second`.
 * Values are `DateValue`s; give a `placeholderValue` of the matching kind for time granularities.
 * `withCalendar` adds a calendar popup that edits the same value.
 */
export function DateInput({
  label,
  description,
  size = "default",
  className,
  withCalendar = false,
  calendarLabel = "Open calendar",
  timeOnly = false,
  granularity,
  hourCycle,
  locale = "en-US",
  timeZone,
  value: valueProp,
  defaultValue,
  onValueChange,
  disabled,
  readOnly,
  ...props
}: DateInputProps) {
  const [inner, setInner] = useState<DateValue[]>(defaultValue ?? []);
  const [open, setOpen] = useState(false);
  const value = valueProp ?? inner;
  const resolvedGranularity = granularity ?? (timeOnly ? "minute" : undefined);
  // A formatter that only formats the time makes the date segments disappear.
  const timeFormatter = useMemo(
    () =>
      timeOnly
        ? new DateFormatter(locale, {
            hour: "2-digit",
            hourCycle:
              hourCycle === 24 ? "h23" : hourCycle === 12 ? "h12" : undefined,
            minute: resolvedGranularity === "hour" ? undefined : "2-digit",
            second: resolvedGranularity === "second" ? "2-digit" : undefined,
          })
        : undefined,
    [timeOnly, locale, hourCycle, resolvedGranularity],
  );
  const timeProps = timeOnly
    ? {
        formatter: timeFormatter,
        timeZone: timeZone ?? getLocalTimeZone(),
      }
    : { timeZone };

  const segments = (
    <ArkDateInput.SegmentGroup
      className="flex h-full min-w-0 flex-1 cursor-text items-center ps-[calc(--spacing(3)-1px)] pe-1"
      data-slot="date-input-segments"
    >
      <ArkDateInput.SegmentContext>
        {(segment) => (
          <ArkDateInput.Segment className={segmentClass} segment={segment} />
        )}
      </ArkDateInput.SegmentContext>
    </ArkDateInput.SegmentGroup>
  );

  return (
    <ArkDateInput.Root
      className={cn("flex w-full max-w-sm flex-col gap-1.5", className)}
      data-slot="date-input"
      disabled={disabled}
      granularity={resolvedGranularity}
      hourCycle={hourCycle}
      locale={locale}
      onValueChange={(details) => {
        if (valueProp === undefined) {
          setInner(details.value);
        }
        onValueChange?.(details);
      }}
      readOnly={readOnly}
      value={value}
      {...timeProps}
      {...props}
    >
      {label && (
        <ArkDateInput.Label className="font-medium text-sm data-disabled:opacity-64">
          {label}
        </ArkDateInput.Label>
      )}
      <ArkDateInput.Control
        className={cn(
          inputShellClass,
          "items-center has-[[data-focus]]:border-ring has-[[data-focus]]:ring-[3px] has-[[data-invalid]]:border-destructive/36 has-[[data-disabled]]:opacity-64",
          segmentHeight[size],
        )}
        data-slot="date-input-control"
      >
        {segments}
        {withCalendar && (
          <Popover
            onOpenChange={(d) => setOpen(d.open)}
            open={open}
            positioning={{ placement: "bottom-end" }}
          >
            <PopoverTrigger
              aria-label={calendarLabel}
              className="mx-0.5 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center self-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-64 [&_svg]:size-4"
              disabled={disabled || readOnly}
            >
              <CalendarIcon aria-hidden="true" />
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                className="border-0 shadow-none"
                onValueChange={(details) => {
                  const next = details.value[0];
                  if (!next) {
                    return;
                  }
                  // Keep the time of day when the field has one.
                  const current = value[0];
                  const merged =
                    current && "hour" in current && "hour" in next === false
                      ? current.set({
                          day: next.day,
                          month: next.month,
                          year: next.year,
                        })
                      : next;
                  const detailsOut = { ...details, value: [merged] };
                  if (valueProp === undefined) {
                    setInner(detailsOut.value);
                  }
                  onValueChange?.(detailsOut as never);
                  setOpen(false);
                }}
                value={value.length ? [value[0] as DateValue] : []}
              />
            </PopoverContent>
          </Popover>
        )}
      </ArkDateInput.Control>
      {description && (
        <span className="text-muted-foreground text-xs">{description}</span>
      )}
      <ArkDateInput.HiddenInput />
    </ArkDateInput.Root>
  );
}
