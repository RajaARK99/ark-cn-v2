import { ScrollArea as ArkScrollArea } from "@ark-ui/react/scroll-area";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * A scrollable region with slim, styled scrollbars that appear on hover or while scrolling.
 * Give it a height or width (`className="h-72"`). `orientation`: `vertical` (default), `horizontal`
 * or `both`. The viewport is focusable so the keyboard can scroll it; name it with `aria-label`.
 */
export function ScrollArea({
  className,
  children,
  orientation = "vertical",
  "aria-label": ariaLabel,
  ...props
}: ComponentProps<typeof ArkScrollArea.Root> & {
  orientation?: "vertical" | "horizontal" | "both";
  "aria-label"?: string;
}) {
  const vertical = orientation === "vertical" || orientation === "both";
  const horizontal = orientation === "horizontal" || orientation === "both";
  const bar =
    "flex touch-none select-none p-0.5 opacity-0 transition-opacity data-[hover]:opacity-100 data-[scrolling]:opacity-100 data-[orientation=horizontal]:h-2.5 data-[orientation=vertical]:w-2.5 data-[orientation=horizontal]:flex-col";
  return (
    <ArkScrollArea.Root
      className={cn("relative overflow-hidden", className)}
      data-slot="scroll-area"
      {...props}
    >
      <ArkScrollArea.Viewport
        aria-label={ariaLabel}
        className="size-full rounded-[inherit] outline-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:ring-2 focus-visible:ring-ring"
        tabIndex={0}
      >
        <ArkScrollArea.Content>{children}</ArkScrollArea.Content>
      </ArkScrollArea.Viewport>
      {vertical && (
        <ArkScrollArea.Scrollbar className={bar} orientation="vertical">
          <ArkScrollArea.Thumb className="flex-1 rounded-full bg-border" />
        </ArkScrollArea.Scrollbar>
      )}
      {horizontal && (
        <ArkScrollArea.Scrollbar className={bar} orientation="horizontal">
          <ArkScrollArea.Thumb className="flex-1 rounded-full bg-border" />
        </ArkScrollArea.Scrollbar>
      )}
      {vertical && horizontal && <ArkScrollArea.Corner />}
    </ArkScrollArea.Root>
  );
}
