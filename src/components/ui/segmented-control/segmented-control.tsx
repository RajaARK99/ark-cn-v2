import { SegmentGroup as ArkSegmentGroup } from "@ark-ui/react/segment-group";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SegmentedOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

/**
 * A single-choice control shown as connected segments with a sliding highlight.
 * Give `options`; control with `value` / `onValueChange({ value })` or `defaultValue`.
 * It is a radio group underneath, so arrow keys move the selection. Name it with `aria-label`
 * or a visible `label`.
 */
export function SegmentedControl({
  options,
  label,
  size = "default",
  fullWidth = false,
  className,
  ...props
}: Omit<ComponentProps<typeof ArkSegmentGroup.Root>, "children"> & {
  options: SegmentedOption[];
  /** Visible label above the control. */
  label?: ReactNode;
  size?: "sm" | "default" | "lg";
  fullWidth?: boolean;
}) {
  return (
    <ArkSegmentGroup.Root
      className={cn(
        "relative inline-flex w-fit flex-col gap-1.5",
        fullWidth && "w-full",
        className,
      )}
      data-slot="segmented-control"
      {...props}
    >
      {label && (
        <ArkSegmentGroup.Label className="font-medium text-sm">
          {label}
        </ArkSegmentGroup.Label>
      )}
      <div
        className={cn(
          "relative inline-flex items-center rounded-lg bg-muted p-0.5",
          fullWidth && "w-full",
        )}
      >
        <ArkSegmentGroup.Indicator
          className="absolute top-(--top) left-(--left) h-(--height) w-(--width) rounded-md bg-background shadow-sm/10 transition-[left,top,width,height] duration-200 ease-out motion-reduce:transition-none dark:bg-accent"
          data-slot="segmented-indicator"
        />
        {options.map((option) => (
          <ArkSegmentGroup.Item
            className={cn(
              "relative z-10 flex cursor-pointer select-none items-center justify-center rounded-md px-3 font-medium text-muted-foreground transition-colors has-focus-visible:ring-2 has-focus-visible:ring-ring data-[state=checked]:text-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50",
              size === "sm" && "h-7 text-xs",
              size === "default" && "h-8 text-sm",
              size === "lg" && "h-9 text-sm",
              fullWidth && "flex-1",
            )}
            disabled={option.disabled}
            key={option.value}
            value={option.value}
          >
            <ArkSegmentGroup.ItemText>{option.label}</ArkSegmentGroup.ItemText>
            <ArkSegmentGroup.ItemHiddenInput />
          </ArkSegmentGroup.Item>
        ))}
      </div>
    </ArkSegmentGroup.Root>
  );
}
