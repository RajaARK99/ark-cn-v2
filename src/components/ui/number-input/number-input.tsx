import { NumberInput as ArkNumberInput } from "@ark-ui/react/number-input";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  MinusIcon,
  PlusIcon,
} from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { type InputSize, inputSizeClass } from "../input";

export interface NumberInputProps
  extends Omit<ComponentProps<typeof ArkNumberInput.Root>, "children"> {
  size?: InputSize;
  /**
   * `between`: minus and plus buttons on either side, value centred (default).
   * `end`: stacked up / down chevrons at the end, value aligned to the start.
   */
  controls?: "between" | "end";
}

const controlClass =
  "relative flex w-full rounded-lg border border-input bg-background not-dark:bg-clip-padding text-base text-foreground shadow-xs/5 ring-ring/24 transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] not-data-disabled:not-focus-within:not-has-aria-invalid:before:shadow-[0_1px_--theme(--color-black/4%)] focus-within:border-ring focus-within:ring-[3px] has-aria-invalid:border-destructive/36 focus-within:has-aria-invalid:border-destructive/64 focus-within:has-aria-invalid:ring-destructive/16 data-disabled:pointer-events-none data-disabled:opacity-64 data-invalid:border-destructive/36 sm:text-sm dark:bg-input/32 dark:has-aria-invalid:ring-destructive/24 dark:not-data-disabled:not-focus-within:not-has-aria-invalid:before:shadow-[0_-1px_--theme(--color-white/6%)] [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0 focus-within:shadow-none has-aria-invalid:shadow-none data-disabled:shadow-none data-invalid:shadow-none";

const stepperClass =
  "relative flex shrink-0 cursor-pointer items-center justify-center transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-64 pointer-coarse:after:absolute pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11";

const inputBase =
  "h-8.5 w-full min-w-0 grow bg-transparent px-[calc(--spacing(3)-1px)] text-foreground leading-8.5 tabular-nums outline-none sm:h-7.5 sm:leading-7.5";

/**
 * Numeric field with stepper buttons. `value` is a string (Ark keeps
 * formatting); read `valueAsNumber` from `onValueChange`. Arrow keys, Home/End,
 * the mouse wheel (`allowMouseWheel`) and holding a button all step the value.
 */
export function NumberInput({
  className,
  size = "default",
  controls = "between",
  ...props
}: NumberInputProps) {
  const between = controls === "between";
  return (
    <ArkNumberInput.Root
      className={cn("flex w-full flex-col items-start gap-2", className)}
      data-controls={controls}
      data-size={size}
      data-slot="number-input"
      {...props}
    >
      <ArkNumberInput.Control
        className={controlClass}
        data-slot="number-input-control"
      >
        {between && (
          <ArkNumberInput.DecrementTrigger
            className={cn(
              stepperClass,
              "rounded-s-[calc(var(--radius-lg)-1px)] px-[calc(--spacing(3)-1px)]",
              size === "sm" && "px-[calc(--spacing(2.5)-1px)]",
            )}
            data-slot="number-input-decrement"
          >
            <MinusIcon aria-hidden="true" />
          </ArkNumberInput.DecrementTrigger>
        )}
        <ArkNumberInput.Input
          className={cn(
            inputBase,
            between && "text-center",
            inputSizeClass[size],
          )}
          data-slot="number-input-input"
        />
        {between ? (
          <ArkNumberInput.IncrementTrigger
            className={cn(
              stepperClass,
              "rounded-e-[calc(var(--radius-lg)-1px)] px-[calc(--spacing(3)-1px)]",
              size === "sm" && "px-[calc(--spacing(2.5)-1px)]",
            )}
            data-slot="number-input-increment"
          >
            <PlusIcon aria-hidden="true" />
          </ArkNumberInput.IncrementTrigger>
        ) : (
          <div
            className="flex w-7 shrink-0 flex-col border-s"
            data-slot="number-input-stepper"
          >
            <ArkNumberInput.IncrementTrigger
              className={cn(
                stepperClass,
                "flex-1 rounded-se-[calc(var(--radius-lg)-1px)] border-b",
              )}
              data-slot="number-input-increment"
            >
              <ChevronUpIcon aria-hidden="true" className="size-3.5" />
            </ArkNumberInput.IncrementTrigger>
            <ArkNumberInput.DecrementTrigger
              className={cn(
                stepperClass,
                "flex-1 rounded-ee-[calc(var(--radius-lg)-1px)]",
              )}
              data-slot="number-input-decrement"
            >
              <ChevronDownIcon aria-hidden="true" className="size-3.5" />
            </ArkNumberInput.DecrementTrigger>
          </div>
        )}
      </ArkNumberInput.Control>
    </ArkNumberInput.Root>
  );
}
