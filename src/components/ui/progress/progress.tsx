import { Progress as ArkProgress } from "@ark-ui/react/progress";
import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentProps, type ReactNode, useId } from "react";
import { cn } from "@/lib/utils";

const trackVariants = cva(
  "relative w-full overflow-hidden rounded-full bg-input/64",
  {
    defaultVariants: { size: "default" },
    variants: {
      size: { default: "h-2", lg: "h-3", sm: "h-1" },
    },
  },
);

const rangeVariants = cva(
  "h-full rounded-full transition-[width] duration-300 ease-out data-[state=indeterminate]:w-2/5 data-[state=indeterminate]:animate-progress-indeterminate motion-reduce:transition-none",
  {
    defaultVariants: { tone: "default" },
    variants: {
      tone: {
        default: "bg-primary",
        error: "bg-destructive",
        info: "bg-info",
        success: "bg-success",
        warning: "bg-warning",
      },
    },
  },
);

export interface ProgressProps
  extends Omit<ComponentProps<typeof ArkProgress.Root>, "children">,
    VariantProps<typeof trackVariants>,
    VariantProps<typeof rangeVariants> {
  /** Visible label above the bar. Without one, pass `aria-label`. */
  label?: ReactNode;
  /** Show the percentage at the end of the label row. */
  showValue?: boolean;
}

/**
 * Linear progress. `value` is 0 to `max` (default 100); pass `value={null}` for an
 * indeterminate bar that slides until you know the amount.
 */
export function Progress({
  className,
  label,
  showValue = false,
  size,
  tone,
  "aria-label": ariaLabel,
  ...props
}: ProgressProps) {
  const labelId = useId();
  return (
    <ArkProgress.Root
      ids={{ label: labelId }}
      className={cn("flex w-full flex-col gap-2", className)}
      data-slot="progress"
      {...props}
    >
      {(label != null || showValue) && (
        <div className="flex items-center justify-between gap-2">
          {label != null && (
            <ArkProgress.Label className="font-medium text-base/4.5 text-foreground sm:text-sm/4">
              {label}
            </ArkProgress.Label>
          )}
          {showValue && (
            <ArkProgress.ValueText
              className="ms-auto text-muted-foreground tabular-nums sm:text-sm"
              data-slot="progress-value"
            />
          )}
        </div>
      )}
      <ArkProgress.Track
        // Ark puts role=progressbar on the track and names it "40%"; name it properly instead.
        aria-label={label == null ? ariaLabel : undefined}
        aria-labelledby={label == null ? undefined : labelId}
        className={trackVariants({ size })}
        data-slot="progress-track"
      >
        <ArkProgress.Range
          className={rangeVariants({ tone })}
          data-slot="progress-range"
        />
      </ArkProgress.Track>
    </ArkProgress.Root>
  );
}

export interface ProgressCircleProps
  extends Omit<ComponentProps<typeof ArkProgress.Root>, "children"> {
  /** Diameter in px. Default 48. */
  size?: number;
  /** Ring thickness in px. Default 4. */
  thickness?: number;
  /** Show the percentage in the middle. */
  showValue?: boolean;
  tone?: VariantProps<typeof rangeVariants>["tone"];
}

const circleTone = {
  default: "stroke-primary",
  error: "stroke-destructive",
  info: "stroke-info",
  success: "stroke-success",
  warning: "stroke-warning",
} as const;

/** Circular progress. `value={null}` spins it while the amount is unknown. */
export function ProgressCircle({
  className,
  size = 48,
  thickness = 4,
  showValue = false,
  tone = "default",
  "aria-label": ariaLabel,
  ...props
}: ProgressCircleProps) {
  // Unknown amount: show a quarter arc and let the whole ring spin.
  const indeterminate = props.value === null;
  const circumference = Math.PI * (size - thickness);
  return (
    <ArkProgress.Root
      className={cn(
        "relative inline-flex items-center justify-center",
        className,
      )}
      data-slot="progress-circle"
      {...props}
    >
      <ArkProgress.Circle
        aria-label={ariaLabel}
        className="data-[state=indeterminate]:animate-spin"
        style={
          {
            "--size": `${size}px`,
            "--thickness": `${thickness}px`,
          } as React.CSSProperties
        }
      >
        <ArkProgress.CircleTrack className="fill-none stroke-input/64" />
        <ArkProgress.CircleRange
          style={
            indeterminate
              ? { strokeDasharray: `${circumference * 0.28} ${circumference}` }
              : undefined
          }
          className={cn(
            "fill-none transition-[stroke-dashoffset] duration-300 motion-reduce:transition-none",
            "[stroke-linecap:round]",
            circleTone[tone ?? "default"],
          )}
        />
      </ArkProgress.Circle>
      {showValue && (
        <ArkProgress.ValueText
          className="absolute font-medium text-xs tabular-nums"
          data-slot="progress-circle-value"
        />
      )}
    </ArkProgress.Root>
  );
}
