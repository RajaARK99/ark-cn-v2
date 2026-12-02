import { Switch as ArkSwitch } from "@ark-ui/react/switch";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type SwitchProps = ComponentProps<typeof ArkSwitch.Root>;

/** Toggle with an optional text label (`children`). The thumb travels the opposite way in RTL. */
export function Switch({ className, children, ...props }: SwitchProps) {
  return (
    <ArkSwitch.Root
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 font-medium text-base/4.5 text-foreground data-disabled:cursor-not-allowed data-disabled:opacity-64 sm:text-sm/4",
        className,
      )}
      data-slot="switch"
      {...props}
    >
      <ArkSwitch.Control
        className="inline-flex h-[calc(var(--thumb-size)+2px)] w-[calc(var(--thumb-size)*2-2px)] shrink-0 items-center rounded-full bg-input p-px outline-none transition-[background-color,box-shadow] duration-200 [--thumb-size:--spacing(5)] data-focus-visible:ring-2 data-focus-visible:ring-ring data-focus-visible:ring-offset-1 data-focus-visible:ring-offset-background data-[state=checked]:bg-primary sm:[--thumb-size:--spacing(4)]"
        data-slot="switch-control"
      >
        <ArkSwitch.Thumb
          className="pointer-events-none block aspect-square h-full rounded-(--thumb-size) bg-background shadow-sm/5 will-change-transform [transition:translate_.15s] data-[state=checked]:translate-x-[calc(var(--thumb-size)-4px)] rtl:data-[state=checked]:-translate-x-[calc(var(--thumb-size)-4px)]"
          data-slot="switch-thumb"
        />
      </ArkSwitch.Control>
      {children != null && (
        <ArkSwitch.Label data-slot="switch-label">{children}</ArkSwitch.Label>
      )}
      <ArkSwitch.HiddenInput role="switch" />
    </ArkSwitch.Root>
  );
}
