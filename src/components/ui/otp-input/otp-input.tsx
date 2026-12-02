import { PinInput as ArkPinInput } from "@ark-ui/react/pin-input";
import { MinusIcon } from "lucide-react";
import { type ComponentProps, Fragment } from "react";
import { cn } from "@/lib/utils";

export interface OTPInputProps
  extends Omit<ComponentProps<typeof ArkPinInput.Root>, "children" | "count"> {
  /** Number of cells. */
  length?: number;
  /** Split the cells into groups of this size, with a separator between groups. */
  groupSize?: number;
  /**
   * `separated`: every cell is its own box (default).
   * `grouped`: cells in a group are joined into one segmented box, like shadcn's InputOTP.
   */
  variant?: "separated" | "grouped";
  size?: "default" | "lg";
}

const cellBase =
  "relative min-w-0 border border-input bg-background not-dark:bg-clip-padding text-center text-base text-foreground shadow-xs/5 outline-none ring-ring/24 transition-shadow before:pointer-events-none before:absolute before:inset-0 not-focus-visible:not-aria-invalid:before:shadow-[0_1px_--theme(--color-black/4%)] focus-visible:z-10 focus-visible:border-ring focus-visible:shadow-none focus-visible:ring-[3px] aria-invalid:border-destructive/36 aria-invalid:shadow-none aria-invalid:focus-visible:border-destructive/64 aria-invalid:focus-visible:ring-destructive/16 data-invalid:border-destructive/36 disabled:opacity-64 disabled:shadow-none sm:text-sm dark:bg-input/32 dark:aria-invalid:focus-visible:ring-destructive/24 dark:not-focus-visible:not-aria-invalid:before:shadow-[0_-1px_--theme(--color-white/6%)]";

const cellSize = {
  default: "size-9 leading-9 sm:size-8 sm:leading-8",
  lg: "size-10 text-lg leading-10 sm:size-9 sm:text-base sm:leading-9",
};

/**
 * One-time-code input. Pasting a full code fills every cell; Backspace moves back.
 * Use `onValueComplete` to react when all cells are filled, and `type`
 * (`numeric` | `alphanumeric` | `alphabetic`) to restrict characters.
 */
export function OTPInput({
  className,
  length = 6,
  groupSize,
  variant = "separated",
  size = "default",
  ...props
}: OTPInputProps) {
  const perGroup = groupSize && groupSize > 0 ? groupSize : length;
  const groups = Array.from({ length: Math.ceil(length / perGroup) }, (_, g) =>
    Array.from(
      { length: Math.min(perGroup, length - g * perGroup) },
      (_, i) => g * perGroup + i,
    ),
  );
  const grouped = variant === "grouped";

  return (
    <ArkPinInput.Root
      className={cn("flex flex-col items-start gap-2", className)}
      count={length}
      data-size={size}
      data-slot="otp-input"
      data-variant={variant}
      // `otp` enables SMS autofill but also forces the numeric keypad, so only for numeric codes.
      otp={props.type === undefined || props.type === "numeric"}
      {...props}
    >
      <ArkPinInput.Control className="flex items-center gap-2">
        {groups.map((indexes, groupIndex) => (
          <Fragment key={indexes[0]}>
            {groupIndex > 0 &&
              (grouped ? (
                <MinusIcon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground"
                  data-slot="otp-input-separator"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="h-0.5 w-3 shrink-0 rounded-full bg-input"
                  data-slot="otp-input-separator"
                />
              ))}
            <div
              className={cn("flex items-center", !grouped && "gap-2")}
              data-slot="otp-input-group"
            >
              {indexes.map((index) => (
                <ArkPinInput.Input
                  className={cn(
                    cellBase,
                    cellSize[size],
                    grouped
                      ? "rounded-none before:rounded-[inherit] not-first:-ms-px first:rounded-s-lg last:rounded-e-lg"
                      : "rounded-lg before:rounded-[calc(var(--radius-lg)-1px)]",
                  )}
                  data-slot="otp-input-cell"
                  index={index}
                  key={index}
                  spellCheck={false}
                />
              ))}
            </div>
          </Fragment>
        ))}
      </ArkPinInput.Control>
      <ArkPinInput.HiddenInput />
    </ArkPinInput.Root>
  );
}
