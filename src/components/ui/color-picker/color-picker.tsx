import {
  ColorPicker as ArkColorPicker,
  parseColor,
} from "@ark-ui/react/color-picker";
import { Portal } from "@ark-ui/react/portal";
import { CheckIcon, PipetteIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { inputFieldClass, inputShellClass } from "../input";

export { parseColor };

const thumb =
  "size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgb(0_0_0/0.25),0_1px_3px_rgb(0_0_0/0.3)] outline-none focus-visible:ring-2 focus-visible:ring-ring";

const channelViews = [
  ["rgba", ["red", "green", "blue", "alpha"]],
  ["hsla", ["hue", "saturation", "lightness", "alpha"]],
  ["hsba", ["hue", "saturation", "brightness", "alpha"]],
] as const;

export interface ColorPickerProps
  extends Omit<ComponentProps<typeof ArkColorPicker.Root>, "children"> {
  label?: ReactNode;
  /** Hex input beside the swatch. Default true. */
  showInput?: boolean;
  /** Alpha (opacity) slider and input. */
  alpha?: boolean;
  /** Preset colours shown under the sliders (CSS colour strings). */
  swatches?: string[];
  /** Eyedropper button (only works in browsers that support it). */
  eyeDropper?: boolean;
  /** Saturation and brightness area. Default true. */
  showArea?: boolean;
  /** Hue (and alpha) sliders. Default true. */
  showSliders?: boolean;
  /** A button that switches the popup inputs between RGB, HSL and HSB. */
  showChannels?: boolean;
  /** A wide swatch bar instead of a square. */
  wideTrigger?: boolean;
  triggerLabel?: string;
  eyeDropperLabel?: string;
}

/**
 * A colour field: swatch button, hex input and a popup with a saturation area, hue and optional
 * alpha slider, preset swatches, RGB / HSL / HSB inputs and an eyedropper. Values are Ark colours:
 * `parseColor("#eb5e41")`; control with `value` / `onValueChange({ value, valueAsString })` or
 * `defaultValue`. Hide parts with `showArea`, `showSliders`, `showInput`.
 */
export function ColorPicker({
  label,
  showInput = true,
  alpha = false,
  swatches,
  eyeDropper = false,
  showArea = true,
  showSliders = true,
  showChannels = false,
  wideTrigger = false,
  triggerLabel = "Pick a colour",
  eyeDropperLabel = "Pick a colour from the screen",
  className,
  ...props
}: ColorPickerProps) {
  return (
    <ArkColorPicker.Root
      className={cn("flex w-full max-w-xs flex-col gap-1.5", className)}
      data-slot="color-picker"
      {...props}
      positioning={{ placement: "bottom-start", ...props.positioning }}
    >
      {label && (
        <ArkColorPicker.Label className="font-medium text-sm data-disabled:opacity-64">
          {label}
        </ArkColorPicker.Label>
      )}
      <ArkColorPicker.Control className="flex items-center gap-2">
        <ArkColorPicker.Trigger
          aria-label={triggerLabel}
          className={cn(
            "relative shrink-0 cursor-pointer overflow-hidden rounded-lg border border-input outline-none focus-visible:ring-2 focus-visible:ring-ring data-disabled:opacity-64",
            wideTrigger ? "h-9 w-24 sm:h-8" : "size-9 sm:size-8",
          )}
        >
          <ArkColorPicker.TransparencyGrid
            className="absolute inset-0"
            size="8px"
          />
          {/* Ark sets position:relative inline, so absolute positioning goes through style. */}
          <ArkColorPicker.ValueSwatch
            className="z-10"
            style={{ inset: 0, position: "absolute" }}
          />
        </ArkColorPicker.Trigger>
        {showInput && (
          <span className={cn(inputShellClass, "flex-1")}>
            <ArkColorPicker.ChannelInput
              channel="hex"
              className={cn(inputFieldClass, "font-mono uppercase")}
            />
          </span>
        )}
        {showInput && alpha && (
          <span className={cn(inputShellClass, "w-20")}>
            <ArkColorPicker.ChannelInput
              channel="alpha"
              className={cn(inputFieldClass, "text-end tabular-nums")}
            />
          </span>
        )}
      </ArkColorPicker.Control>
      <Portal>
        <ArkColorPicker.Positioner className="z-50">
          <ArkColorPicker.Content
            className="flex w-64 flex-col gap-3 rounded-xl border bg-popover p-3 text-popover-foreground shadow-lg/5 outline-none data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in"
            data-slot="color-picker-content"
          >
            {showArea && (
              <ArkColorPicker.Area className="relative h-40 touch-none overflow-hidden rounded-md">
                <ArkColorPicker.AreaBackground className="size-full" />
                <ArkColorPicker.AreaThumb className={thumb} />
              </ArkColorPicker.Area>
            )}
            {(showSliders || eyeDropper) && (
              <div className="flex items-center gap-3">
                {eyeDropper && (
                  <ArkColorPicker.EyeDropperTrigger
                    aria-label={eyeDropperLabel}
                    className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-input outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <PipetteIcon aria-hidden="true" className="size-4" />
                  </ArkColorPicker.EyeDropperTrigger>
                )}
                {showSliders && (
                  <div className="flex flex-1 flex-col gap-2.5">
                    <ArkColorPicker.ChannelSlider
                      channel="hue"
                      className="relative h-3 rounded-full"
                    >
                      <ArkColorPicker.ChannelSliderTrack className="h-3 rounded-full" />
                      <ArkColorPicker.ChannelSliderThumb className={thumb} />
                    </ArkColorPicker.ChannelSlider>
                    {alpha && (
                      <ArkColorPicker.ChannelSlider
                        channel="alpha"
                        className="relative h-3 rounded-full"
                      >
                        <ArkColorPicker.TransparencyGrid
                          className="absolute inset-0 rounded-full"
                          size="6px"
                        />
                        <ArkColorPicker.ChannelSliderTrack className="h-3 rounded-full" />
                        <ArkColorPicker.ChannelSliderThumb className={thumb} />
                      </ArkColorPicker.ChannelSlider>
                    )}
                  </div>
                )}
              </div>
            )}
            {showChannels && (
              <div className="flex items-center gap-2">
                <ArkColorPicker.FormatTrigger className="inline-flex h-8 w-12 shrink-0 cursor-pointer items-center justify-center rounded-md border border-input text-xs uppercase outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring">
                  <ArkColorPicker.Context>
                    {(picker) => picker.format}
                  </ArkColorPicker.Context>
                </ArkColorPicker.FormatTrigger>
                {channelViews.map(([format, channels]) => (
                  <ArkColorPicker.View
                    className="flex min-w-0 flex-1 gap-1 [&[hidden]]:hidden"
                    format={format}
                    key={format}
                  >
                    {channels.map((channel) => (
                      <span
                        className={cn(inputShellClass, "min-w-0 flex-1")}
                        key={channel}
                      >
                        <ArkColorPicker.ChannelInput
                          channel={channel}
                          className={cn(
                            inputFieldClass,
                            "px-1 text-center font-mono text-xs uppercase",
                          )}
                        />
                      </span>
                    ))}
                  </ArkColorPicker.View>
                ))}
              </div>
            )}
            {swatches && swatches.length > 0 && (
              <ArkColorPicker.SwatchGroup className="flex flex-wrap gap-1.5">
                {swatches.map((color) => (
                  <ArkColorPicker.SwatchTrigger
                    aria-label={color}
                    className="relative size-6 cursor-pointer overflow-hidden rounded-md outline-none ring-1 ring-border focus-visible:ring-2 focus-visible:ring-ring"
                    key={color}
                    value={color}
                  >
                    <ArkColorPicker.Swatch className="size-full" value={color}>
                      <ArkColorPicker.SwatchIndicator className="flex size-full items-center justify-center text-white mix-blend-difference">
                        <CheckIcon aria-hidden="true" className="size-3.5" />
                      </ArkColorPicker.SwatchIndicator>
                    </ArkColorPicker.Swatch>
                  </ArkColorPicker.SwatchTrigger>
                ))}
              </ArkColorPicker.SwatchGroup>
            )}
          </ArkColorPicker.Content>
        </ArkColorPicker.Positioner>
      </Portal>
      <ArkColorPicker.HiddenInput />
    </ArkColorPicker.Root>
  );
}
