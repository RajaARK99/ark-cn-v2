import { Portal } from "@ark-ui/react/portal";
import {
  Select as ArkSelect,
  createListCollection,
} from "@ark-ui/react/select";
import { cva, type VariantProps } from "class-variance-authority";
import { CheckIcon, ChevronsUpDownIcon, XIcon } from "lucide-react";
import { type ComponentProps, type ReactNode, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../button";

export { createListCollection };

export const selectTriggerVariants = cva(
  "relative inline-flex min-h-9 w-full min-w-36 cursor-pointer select-none items-center justify-between gap-2 rounded-lg border border-input bg-background not-dark:bg-clip-padding px-[calc(--spacing(3)-1px)] text-start text-base text-foreground shadow-xs/5 outline-none ring-ring/24 transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] pointer-coarse:after:absolute pointer-coarse:after:size-full pointer-coarse:after:min-h-11 focus-visible:border-ring focus-visible:ring-[3px] aria-invalid:border-destructive/36 data-invalid:border-destructive/36 focus-visible:aria-invalid:border-destructive/64 focus-visible:data-invalid:border-destructive/64 focus-visible:aria-invalid:ring-destructive/16 focus-visible:data-invalid:ring-destructive/16 disabled:pointer-events-none disabled:opacity-64 sm:min-h-8 sm:text-sm dark:bg-input/32 dark:aria-invalid:ring-destructive/24 dark:data-invalid:ring-destructive/24 [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0 not-disabled:not-focus-visible:not-aria-invalid:not-data-invalid:not-data-[state=open]:before:shadow-[0_1px_--theme(--color-black/4%)] dark:not-disabled:not-focus-visible:not-aria-invalid:not-data-invalid:not-data-[state=open]:before:shadow-[0_-1px_--theme(--color-white/6%)] disabled:shadow-none focus-visible:shadow-none aria-invalid:shadow-none data-invalid:shadow-none data-[state=open]:shadow-none",
  {
    defaultVariants: { size: "default" },
    variants: {
      size: {
        default: "",
        lg: "min-h-10 sm:min-h-9",
        sm: "min-h-8 gap-1.5 px-[calc(--spacing(2.5)-1px)] sm:min-h-7",
      },
    },
  },
);

export const selectTriggerIconClassName = "-me-1 size-4.5 opacity-80 sm:size-4";

export type SelectProps<T = unknown> = ComponentProps<
  typeof ArkSelect.Root<T>
> & {
  /**
   * With `multiple`: stop at this many selections. Extra picks are ignored and
   * the remaining options dim. Controlled (`value`) and uncontrolled both work.
   */
  maxSelected?: number;
};

/**
 * Root. Pass a `collection` made with `createListCollection({ items })`.
 * Renders Ark's hidden `<select>` so the value posts with native forms (use `name`).
 * Add `multiple` to pick several; the popup then stays open (override with `closeOnSelect`).
 * `disabled`, `invalid`, `readOnly` and `required` come from Ark and style the trigger.
 */
export function Select<T = unknown>({
  className,
  children,
  maxSelected,
  value: valueProp,
  defaultValue,
  onValueChange,
  ...props
}: SelectProps<T>) {
  const limited = props.multiple === true && maxSelected !== undefined;
  const [inner, setInner] = useState<string[]>(defaultValue ?? []);
  const current = valueProp ?? inner;
  const limitProps = limited
    ? {
        onValueChange: (
          details: Parameters<NonNullable<typeof onValueChange>>[0],
        ) => {
          if (details.value.length > maxSelected) return;
          if (valueProp === undefined) setInner(details.value);
          onValueChange?.(details);
        },
        value: current,
      }
    : { defaultValue, onValueChange, value: valueProp };
  return (
    <ArkSelect.Root
      className={cn("flex w-full flex-col gap-2", className)}
      closeOnSelect={!props.multiple}
      data-max-reached={
        limited && current.length >= maxSelected ? "" : undefined
      }
      data-slot="select"
      {...props}
      {...limitProps}
    >
      {children}
      <ArkSelect.HiddenSelect />
    </ArkSelect.Root>
  );
}

export function SelectLabel({
  className,
  ...props
}: ComponentProps<typeof ArkSelect.Label>) {
  return (
    <ArkSelect.Label
      className={cn(
        "inline-flex items-center gap-2 font-medium text-base/4.5 text-foreground data-disabled:opacity-64 sm:text-sm/4",
        className,
      )}
      data-slot="select-label"
      {...props}
    />
  );
}

export function SelectTrigger({
  className,
  size = "default",
  showClear = false,
  clearLabel = "Clear",
  children,
  ...props
}: ComponentProps<typeof ArkSelect.Trigger> &
  VariantProps<typeof selectTriggerVariants> & {
    /** Show a clear (x) button while there is a selection. */
    showClear?: boolean;
    /** Accessible name for the clear button. */
    clearLabel?: string;
  }) {
  const trigger = (
    <ArkSelect.Trigger
      className={cn(selectTriggerVariants({ size }), className)}
      data-slot="select-trigger"
      {...props}
    >
      {children}
      <ChevronsUpDownIcon
        aria-hidden="true"
        className={selectTriggerIconClassName}
      />
    </ArkSelect.Trigger>
  );
  if (!showClear) return trigger;
  // The clear button is a sibling of the trigger: a button inside a button is invalid HTML.
  return (
    <ArkSelect.Control className="relative flex w-full">
      {trigger}
      <ArkSelect.ClearTrigger asChild>
        <Button
          aria-label={clearLabel}
          className="-translate-y-1/2 absolute end-8 top-1/2"
          size="icon-xs"
          variant="ghost"
        >
          <XIcon aria-hidden="true" />
        </Button>
      </ArkSelect.ClearTrigger>
    </ArkSelect.Control>
  );
}

const valueClass =
  "flex-1 truncate data-placeholder-shown:text-muted-foreground/72";

/**
 * Selected value, or the placeholder. With `multiple`, more than one selection
 * reads "Apple (+2 more)"; change that with `moreLabel`.
 */
export function SelectValue({
  className,
  placeholder,
  moreLabel = (first, rest) => `${first} (+${rest} more)`,
  ...props
}: ComponentProps<typeof ArkSelect.ValueText> & {
  moreLabel?: (first: string, rest: number) => ReactNode;
}) {
  return (
    <ArkSelect.Context>
      {(select) => {
        const count = select.value.length;
        const first = select.selectedItems[0];
        if (count > 1 && first !== undefined) {
          return (
            <span
              className={cn(valueClass, className)}
              data-slot="select-value"
            >
              {moreLabel(
                select.collection.stringifyItem(first) ?? "",
                count - 1,
              )}
            </span>
          );
        }
        return (
          <ArkSelect.ValueText
            className={cn(valueClass, className)}
            data-slot="select-value"
            placeholder={placeholder}
            {...props}
          />
        );
      }}
    </ArkSelect.Context>
  );
}

/** Portalled popup. Matches the trigger's width at minimum and scrolls past ~18rem. */
export function SelectContent({
  className,
  ...props
}: ComponentProps<typeof ArkSelect.Content>) {
  return (
    <Portal>
      <ArkSelect.Positioner className="z-50" data-slot="select-positioner">
        <ArkSelect.Content
          className={cn(
            "relative max-h-[min(var(--available-height),18rem)] min-w-(--reference-width) overflow-y-auto rounded-lg border bg-popover not-dark:bg-clip-padding p-1 text-foreground shadow-lg/5 outline-none",
            className,
          )}
          data-slot="select-content"
          {...props}
        />
      </ArkSelect.Positioner>
    </Portal>
  );
}

/** Message for an empty collection. Place inside `SelectContent`. */
export function SelectEmpty({
  className,
  children = "No options.",
  ...props
}: ComponentProps<"div">) {
  return (
    <ArkSelect.Context>
      {(select) =>
        select.collection.size === 0 ? (
          <div
            className={cn(
              "px-2 py-3 text-center text-muted-foreground text-sm",
              className,
            )}
            data-slot="select-empty"
            {...props}
          >
            {children}
          </div>
        ) : null
      }
    </ArkSelect.Context>
  );
}

export function SelectItem({
  className,
  children,
  ...props
}: ComponentProps<typeof ArkSelect.Item>) {
  return (
    <ArkSelect.Item
      className={cn(
        "grid min-h-8 cursor-pointer grid-cols-[minmax(0,1fr)_1rem] items-center gap-2 rounded-sm py-1 ps-2 pe-2 text-base outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-64 in-data-max-reached:data-[state=unchecked]:cursor-not-allowed in-data-max-reached:data-[state=unchecked]:opacity-64 sm:min-h-7 sm:text-sm [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      data-slot="select-item"
      {...props}
    >
      <ArkSelect.ItemText className="wrap-anywhere col-start-1 min-w-0">
        {children}
      </ArkSelect.ItemText>
      <ArkSelect.ItemIndicator className="col-start-2">
        <CheckIcon aria-hidden="true" />
      </ArkSelect.ItemIndicator>
    </ArkSelect.Item>
  );
}

export function SelectGroup(props: ComponentProps<typeof ArkSelect.ItemGroup>) {
  return <ArkSelect.ItemGroup data-slot="select-group" {...props} />;
}

export function SelectGroupLabel({
  className,
  ...props
}: ComponentProps<typeof ArkSelect.ItemGroupLabel>) {
  return (
    <ArkSelect.ItemGroupLabel
      className={cn(
        "px-2 py-1.5 font-medium text-muted-foreground text-xs",
        className,
      )}
      data-slot="select-group-label"
      {...props}
    />
  );
}

export function SelectSeparator({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cn("mx-2 my-1 h-px bg-border", className)}
      data-slot="select-separator"
      {...props}
    />
  );
}
