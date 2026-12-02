import type {
  DatePickerDateRangePreset as DateRangePreset,
  DateValue,
} from "@ark-ui/react/date-picker";
import { DatePicker as ArkDatePicker } from "@ark-ui/react/date-picker";
import { Portal } from "@ark-ui/react/portal";
import { CalendarIcon, XIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CalendarViews } from "../calendar/calendar";
import { inputFieldClass, inputShellClass, inputSizeClass } from "../input";

export interface DatePreset {
  label: string;
  /** Dates to select, or a named range such as `"last7Days"`. */
  value: DateValue[] | DateRangePreset;
}

export type DatePickerProps = Omit<
  ComponentProps<typeof ArkDatePicker.Root>,
  "inline" | "children"
> & {
  /** Visible label. Without one, pass `aria-label` through `inputLabel`. */
  label?: ReactNode;
  /** Accessible name of the text field when there is no visible `label`. */
  inputLabel?: string;
  placeholder?: string;
  size?: "sm" | "default" | "lg";
  /** Quick picks shown beside the calendar. */
  presets?: DatePreset[];
  captionLayout?: "label" | "dropdown";
  /** Shows a clear button once there is a value. */
  clearable?: boolean;
  /** Label of the open-calendar button. */
  openLabel?: string;
  /** Label of the clear button. */
  clearLabel?: string;
  /** Extra content under the calendar, e.g. a time field or an Apply button. */
  footer?: ReactNode;
};

const iconButton =
  "mx-0.5 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center self-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:size-4";

/**
 * Text field plus a calendar popup. `selectionMode` is `single` (default), `multiple` or `range`
 * (two fields). Typed text is parsed in the locale's format. Values are `DateValue`s.
 */
export function DatePicker({
  label,
  inputLabel,
  placeholder,
  size = "default",
  presets,
  captionLayout = "label",
  clearable = true,
  openLabel = "Open calendar",
  clearLabel = "Clear",
  footer,
  numOfMonths = 1,
  showWeekNumbers = false,
  className,
  selectionMode = "single",
  ...props
}: DatePickerProps) {
  const range = selectionMode === "range";
  const field = cn(
    inputFieldClass,
    inputSizeClass[size],
    "min-w-0 flex-1 data-[invalid]:text-destructive-foreground",
  );
  return (
    <ArkDatePicker.Root
      className={cn("flex w-full max-w-sm flex-col gap-1.5", className)}
      data-slot="date-picker"
      numOfMonths={numOfMonths}
      selectionMode={selectionMode}
      showWeekNumbers={showWeekNumbers}
      {...props}
    >
      {label && (
        <ArkDatePicker.Label className="font-medium text-sm data-disabled:opacity-64">
          {label}
        </ArkDatePicker.Label>
      )}
      <ArkDatePicker.Control
        className={cn(
          inputShellClass,
          "items-center has-data-[invalid]:border-destructive/36",
        )}
        data-slot="date-picker-control"
      >
        <ArkDatePicker.Input
          aria-label={label ? undefined : (inputLabel ?? "Date")}
          className={field}
          index={0}
          placeholder={placeholder}
        />
        {range && (
          <>
            <span aria-hidden="true" className="text-muted-foreground">
              –
            </span>
            <ArkDatePicker.Input
              aria-label={label ? undefined : `${inputLabel ?? "Date"} end`}
              className={field}
              index={1}
              placeholder={placeholder}
            />
          </>
        )}
        {clearable && (
          <ArkDatePicker.Context>
            {(picker) =>
              picker.value.length > 0 && (
                <ArkDatePicker.ClearTrigger
                  aria-label={clearLabel}
                  className={iconButton}
                >
                  <XIcon aria-hidden="true" />
                </ArkDatePicker.ClearTrigger>
              )
            }
          </ArkDatePicker.Context>
        )}
        <ArkDatePicker.Trigger aria-label={openLabel} className={iconButton}>
          <CalendarIcon aria-hidden="true" />
        </ArkDatePicker.Trigger>
      </ArkDatePicker.Control>
      <Portal>
        <ArkDatePicker.Positioner className="z-50">
          <ArkDatePicker.Content
            className="flex gap-3 rounded-xl border bg-popover p-3 text-popover-foreground shadow-lg/5 outline-none data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in"
            data-slot="date-picker-content"
          >
            {presets && presets.length > 0 && (
              <div
                className="flex w-32 shrink-0 flex-col gap-1 border-e pe-3"
                data-slot="date-picker-presets"
              >
                {presets.map((preset) => (
                  <ArkDatePicker.PresetTrigger
                    className="h-8 cursor-pointer whitespace-nowrap rounded-md px-2 text-start text-sm outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
                    key={preset.label}
                    value={preset.value}
                  >
                    {preset.label}
                  </ArkDatePicker.PresetTrigger>
                ))}
              </div>
            )}
            <div className="flex flex-col gap-3">
              <CalendarViews
                captionLayout={captionLayout}
                numOfMonths={numOfMonths}
                range={range}
                showWeekNumbers={showWeekNumbers}
              />
              {footer}
            </div>
          </ArkDatePicker.Content>
        </ArkDatePicker.Positioner>
      </Portal>
    </ArkDatePicker.Root>
  );
}
