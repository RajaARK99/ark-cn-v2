import { Slider as ArkSlider } from "@ark-ui/react/slider";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SliderProps
  extends Omit<ComponentProps<typeof ArkSlider.Root>, "children"> {
  /** Visible label. Pass `aria-label` instead when there is no visible text. */
  label?: ReactNode;
  /** Show the current value(s) beside the label. */
  showValue?: boolean;
  /** Tick marks under the track, one per `step`. Horizontal sliders only. */
  showMarkers?: boolean;
  /** Label every Nth tick (default 1: every tick). Other ticks stay unlabelled. */
  markerInterval?: number;
  /** Text for each tick, in order from `min`. Defaults to the tick's value. */
  markerLabels?: string[];
}

/**
 * Single or range slider. One thumb per entry in `value` / `defaultValue`
 * (`[40]` is single, `[20, 80]` is a range). The bar before the thumb (or
 * between two thumbs) is filled. RTL is handled by Ark's locale;
 * `orientation="vertical"` needs a parent with a height.
 */
export function Slider({
  className,
  label,
  showValue = false,
  showMarkers = false,
  markerInterval = 1,
  markerLabels,
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue,
  ...props
}: SliderProps) {
  const thumbs = (value ?? defaultValue ?? [min]).length;
  const vertical = props.orientation === "vertical";
  const ticks: number[] = [];
  if (showMarkers && !vertical) {
    for (let tick = min; tick <= max; tick += step) ticks.push(tick);
  }
  const every = Math.max(1, markerInterval);

  return (
    <ArkSlider.Root
      className={cn(
        "flex flex-col gap-3 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-auto",
        className,
      )}
      data-slot="slider"
      defaultValue={defaultValue}
      max={max}
      min={min}
      step={step}
      value={value}
      {...props}
    >
      {(label != null || showValue) && (
        <div className="flex items-center justify-between gap-2">
          {label != null && (
            <ArkSlider.Label className="font-medium text-base/4.5 text-foreground data-disabled:opacity-64 sm:text-sm/4">
              {label}
            </ArkSlider.Label>
          )}
          {showValue && (
            <ArkSlider.ValueText
              className="ms-auto font-medium text-base/4.5 text-muted-foreground tabular-nums sm:text-sm/4"
              data-slot="slider-value"
            />
          )}
        </div>
      )}
      <ArkSlider.Control
        className="relative flex w-full cursor-pointer touch-none select-none items-center data-disabled:pointer-events-none data-disabled:opacity-64 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col"
        data-slot="slider-control"
      >
        <ArkSlider.Track
          className="grow select-none overflow-hidden rounded-full bg-input/64 data-[orientation=horizontal]:h-2 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2"
          data-slot="slider-track"
        >
          {/* Ark positions the range with left/right; it needs an explicit cross-axis size to be visible. */}
          <ArkSlider.Range
            className="absolute select-none bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
            data-slot="slider-range"
          />
        </ArkSlider.Track>
        {Array.from({ length: thumbs }, (_, index) => (
          <ArkSlider.Thumb
            className="relative size-4.5 shrink-0 cursor-grab select-none rounded-full border border-input bg-white shadow-xs/5 outline-none transition-[color,box-shadow,transform] focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-ring/32 data-focus-visible:border-primary data-focus-visible:ring-[3px] data-focus-visible:ring-ring/32 data-dragging:scale-110 data-dragging:cursor-grabbing data-dragging:border-primary data-dragging:ring-[3px] data-dragging:ring-ring/32 pointer-coarse:after:absolute pointer-coarse:after:h-full pointer-coarse:after:min-h-11 motion-reduce:transition-none"
            data-slot="slider-thumb"
            index={index}
            key={String(index)}
          >
            <ArkSlider.HiddenInput />
          </ArkSlider.Thumb>
        ))}
      </ArkSlider.Control>
      {ticks.length > 0 && (
        <ArkSlider.MarkerGroup
          className="pointer-events-none relative h-8 font-medium text-muted-foreground text-xs"
          data-slot="slider-markers"
        >
          {ticks.map((tick, i) => {
            const labelled = i % every === 0;
            return (
              <ArkSlider.Marker
                className="group/marker flex flex-col items-center gap-1.5 data-[state=at-value]:text-foreground data-[state=under-value]:text-foreground"
                data-interval={labelled ? undefined : ""}
                data-slot="slider-marker"
                key={tick}
                value={tick}
              >
                <span
                  aria-hidden="true"
                  className="h-1 w-px bg-muted-foreground/70 group-data-[state=at-value]/marker:bg-foreground group-data-[state=under-value]/marker:bg-foreground group-data-interval/marker:h-0.5"
                />
                {labelled && (
                  <span className="tabular-nums">
                    {markerLabels?.[i] ?? tick}
                  </span>
                )}
              </ArkSlider.Marker>
            );
          })}
        </ArkSlider.MarkerGroup>
      )}
    </ArkSlider.Root>
  );
}
