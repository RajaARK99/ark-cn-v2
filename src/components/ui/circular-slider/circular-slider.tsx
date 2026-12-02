import { AngleSlider as ArkAngleSlider } from "@ark-ui/react/angle-slider";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** 12 ticks like a clock face. */
const clockMarkers = Array.from({ length: 12 }, (_, i) => i * 30);

/**
 * A ring for picking an angle in degrees (0 to 360, clockwise from the top). Drag the thumb around the
 * ring or focus it and use the arrow keys (Home/End jump to the ends). The filled arc shows the value.
 *
 * - `size` (px) and `thickness` (px) shape the ring.
 * - `markers`: `true` for 12 clock ticks, or your own list of degrees.
 * - `markersAtSteps`: a tick at every `step`.
 * - `children`: shown in the middle, usually `<CircularSliderValue />`.
 *
 * Control with `value` / `onValueChange({ value })` or `defaultValue`. Name it with `label` or `aria-label`.
 */
export function CircularSlider({
  label,
  size = 120,
  thickness = 6,
  markers,
  markersAtSteps = false,
  children,
  className,
  ...props
}: Omit<ComponentProps<typeof ArkAngleSlider.Root>, "children"> & {
  label?: ReactNode;
  size?: number;
  thickness?: number;
  markers?: boolean | number[];
  markersAtSteps?: boolean;
  children?: ReactNode;
}) {
  const step = props.step ?? 1;
  const tickValues = markersAtSteps
    ? Array.from({ length: Math.floor(360 / step) }, (_, i) => i * step)
    : markers === true
      ? clockMarkers
      : Array.isArray(markers)
        ? markers
        : [];
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const dot = thickness + 8;
  return (
    <ArkAngleSlider.Root
      className={cn("inline-flex flex-col items-start gap-2", className)}
      data-slot="circular-slider"
      {...props}
    >
      {label && (
        <ArkAngleSlider.Label className="font-medium text-sm data-disabled:opacity-64">
          {label}
        </ArkAngleSlider.Label>
      )}
      <ArkAngleSlider.Control
        className="relative cursor-pointer touch-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-64"
        style={{ height: size, width: size }}
      >
        <ArkAngleSlider.Context>
          {(api) => (
            <svg
              aria-hidden="true"
              className="absolute inset-0 -rotate-90"
              height={size}
              width={size}
            >
              <circle
                className="fill-none stroke-muted"
                cx={size / 2}
                cy={size / 2}
                r={radius}
                strokeWidth={thickness}
              />
              <circle
                className="fill-none stroke-primary transition-[stroke-dashoffset] duration-75"
                cx={size / 2}
                cy={size / 2}
                r={radius}
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - api.value / 360)}
                strokeLinecap="round"
                strokeWidth={thickness}
              />
            </svg>
          )}
        </ArkAngleSlider.Context>
        {tickValues.length > 0 && (
          <ArkAngleSlider.MarkerGroup>
            {tickValues.map((value) => (
              <ArkAngleSlider.Marker
                className="pointer-events-none absolute inset-0 flex justify-center"
                key={value}
                value={value}
              >
                <span
                  className="block h-1.5 w-px rounded-full bg-muted-foreground/50"
                  style={{ marginTop: thickness + 4 }}
                />
              </ArkAngleSlider.Marker>
            ))}
          </ArkAngleSlider.MarkerGroup>
        )}
        <ArkAngleSlider.Thumb className="group absolute inset-0 outline-none">
          <span
            className="absolute left-1/2 -translate-x-1/2 rounded-full border-2 border-background bg-primary shadow-sm transition-shadow group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-1 group-focus-visible:ring-offset-background"
            style={{
              height: dot,
              top: thickness / 2 - dot / 2,
              width: dot,
            }}
          />
        </ArkAngleSlider.Thumb>
        {children && (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {children}
          </span>
        )}
      </ArkAngleSlider.Control>
      <ArkAngleSlider.HiddenInput />
    </ArkAngleSlider.Root>
  );
}

/** The current angle, centred in the ring. `prefix` and `suffix` wrap it (for example `suffix="°"`). */
export function CircularSliderValue({
  prefix,
  suffix = "°",
  className,
}: {
  prefix?: ReactNode;
  suffix?: ReactNode;
  className?: string;
}) {
  return (
    <ArkAngleSlider.Context>
      {(api) => (
        <span
          className={cn("font-medium text-sm tabular-nums", className)}
          data-slot="circular-slider-value"
        >
          {prefix}
          {Math.round(api.value)}
          {suffix}
        </span>
      )}
    </ArkAngleSlider.Context>
  );
}
