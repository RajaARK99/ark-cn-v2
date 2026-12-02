import { Swap as ArkSwap } from "@ark-ui/react/swap";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const fade =
  "transition-[opacity,rotate,scale] duration-200 motion-reduce:transition-none";

/**
 * Cross-fades between two pieces of content (play/pause, sun/moon, menu/close icons).
 * `swap` is the state: `false` shows `off`, `true` shows `on`. The swap itself is not a button:
 * put it inside one and give that button the label and the state.
 */
export function Swap({
  on,
  off,
  className,
  ...props
}: Omit<ComponentProps<typeof ArkSwap.Root>, "children"> & {
  on: ReactNode;
  off: ReactNode;
}) {
  return (
    <ArkSwap.Root
      className={cn("group/swap inline-grid", className)}
      data-slot="swap"
      {...props}
    >
      {/* Both stay in the layout so they can animate; the state classes fade the inactive one out. */}
      <ArkSwap.Indicator
        className={cn(
          fade,
          "group-data-[swap=on]/swap:rotate-90 group-data-[swap=on]/swap:scale-50 group-data-[swap=on]/swap:opacity-0",
        )}
        type="off"
      >
        {off}
      </ArkSwap.Indicator>
      <ArkSwap.Indicator
        className={cn(
          fade,
          "group-data-[swap=off]/swap:-rotate-90 group-data-[swap=off]/swap:scale-50 group-data-[swap=off]/swap:opacity-0",
        )}
        type="on"
      >
        {on}
      </ArkSwap.Indicator>
    </ArkSwap.Root>
  );
}
