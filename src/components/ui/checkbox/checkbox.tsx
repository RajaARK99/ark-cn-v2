import { Checkbox as ArkCheckbox } from "@ark-ui/react/checkbox";
import { CheckIcon, MinusIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type CheckboxProps = ComponentProps<typeof ArkCheckbox.Root>;

/**
 * Checkbox with an optional text label (`children`). Set `checked="indeterminate"`
 * for the mixed state. Inside a `CheckboxGroup`, give each one a `value`.
 */
export function Checkbox({ className, children, ...props }: CheckboxProps) {
  return (
    <ArkCheckbox.Root
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 font-medium text-base/4.5 text-foreground data-disabled:cursor-not-allowed data-disabled:opacity-64 sm:text-sm/4",
        className,
      )}
      data-slot="checkbox"
      {...props}
    >
      <ArkCheckbox.Control
        className="relative inline-flex size-4.5 shrink-0 items-center justify-center rounded-[.25rem] border border-input bg-background not-dark:bg-clip-padding shadow-xs/5 outline-none ring-ring transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-[3px] not-data-disabled:not-data-[state=checked]:not-data-invalid:before:shadow-[0_1px_--theme(--color-black/4%)] data-focus-visible:ring-2 data-focus-visible:ring-offset-1 data-focus-visible:ring-offset-background data-invalid:border-destructive/36 data-focus-visible:data-invalid:border-destructive/64 data-focus-visible:data-invalid:ring-destructive/48 sm:size-4 dark:not-data-[state=checked]:bg-input/32 dark:data-invalid:ring-destructive/24 dark:not-data-disabled:not-data-[state=checked]:not-data-invalid:before:shadow-[0_-1px_--theme(--color-white/6%)] data-disabled:shadow-none data-invalid:shadow-none data-[state=checked]:shadow-none"
        data-slot="checkbox-control"
      >
        <ArkCheckbox.Indicator
          className="absolute -inset-px flex items-center justify-center rounded-[.25rem] bg-primary text-primary-foreground"
          data-slot="checkbox-indicator"
        >
          <CheckIcon
            aria-hidden="true"
            className="size-3.5 sm:size-3"
            strokeWidth={3}
          />
        </ArkCheckbox.Indicator>
        <ArkCheckbox.Indicator
          className="absolute -inset-px flex items-center justify-center rounded-[.25rem] text-foreground"
          data-slot="checkbox-indicator"
          indeterminate
        >
          <MinusIcon
            aria-hidden="true"
            className="size-3.5 sm:size-3"
            strokeWidth={3}
          />
        </ArkCheckbox.Indicator>
      </ArkCheckbox.Control>
      {children != null && (
        <ArkCheckbox.Label data-slot="checkbox-label">
          {children}
        </ArkCheckbox.Label>
      )}
      <ArkCheckbox.Context>
        {(checkbox) => (
          <ArkCheckbox.HiddenInput
            // Ark leaves the native mixed state unset; assistive tech reads this property.
            ref={(el) => {
              if (el) el.indeterminate = checkbox.indeterminate;
            }}
          />
        )}
      </ArkCheckbox.Context>
    </ArkCheckbox.Root>
  );
}

export function CheckboxGroup({
  className,
  ...props
}: ComponentProps<typeof ArkCheckbox.Group>) {
  return (
    <ArkCheckbox.Group
      className={cn("flex flex-col items-start gap-3", className)}
      data-slot="checkbox-group"
      {...props}
    />
  );
}
