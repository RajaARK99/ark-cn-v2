import { Popover as ArkPopover } from "@ark-ui/react/popover";
import { Portal } from "@ark-ui/react/portal";
import type { ComponentProps } from "react";
import { overlayArrowClass, overlayArrowTipClass } from "@/lib/overlay";
import { cn } from "@/lib/utils";

/**
 * Root. Positioning goes through `positioning`, e.g.
 * `positioning={{ placement: "bottom-start", offset: { mainAxis: 8 } }}`.
 */
export function Popover(props: ComponentProps<typeof ArkPopover.Root>) {
  return <ArkPopover.Root lazyMount unmountOnExit {...props} />;
}

export function PopoverTrigger(
  props: ComponentProps<typeof ArkPopover.Trigger>,
) {
  return <ArkPopover.Trigger data-slot="popover-trigger" {...props} />;
}

/** Closes the popover. Use `asChild` to wrap a `Button`. */
export function PopoverClose({
  "aria-label": ariaLabel,
  ...props
}: ComponentProps<typeof ArkPopover.CloseTrigger>) {
  // Ark forces aria-label="close", which would hide a visible label such as "Done".
  // An empty label is ignored, so the button is named by its content unless you pass one.
  return (
    <ArkPopover.CloseTrigger
      aria-label={ariaLabel ?? ""}
      data-slot="popover-close"
      {...props}
    />
  );
}

export function PopoverContent({
  className,
  children,
  showArrow = false,
  ...props
}: ComponentProps<typeof ArkPopover.Content> & {
  /** Point a small arrow at the trigger. */
  showArrow?: boolean;
}) {
  return (
    <Portal>
      <ArkPopover.Positioner className="z-50" data-slot="popover-positioner">
        <ArkPopover.Content
          className={cn(
            "relative max-h-(--available-height) w-72 origin-(--transform-origin) overflow-y-auto rounded-lg border bg-popover not-dark:bg-clip-padding p-4 text-popover-foreground shadow-lg/5 outline-none before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in dark:before:shadow-[0_-1px_--theme(--color-white/6%)]",
            // The arrow sits outside the box, so an arrowed popover cannot scroll/clip.
            showArrow && "overflow-visible",
            className,
          )}
          data-slot="popover-content"
          {...props}
        >
          {showArrow && (
            <ArkPopover.Arrow className={overlayArrowClass}>
              <ArkPopover.ArrowTip className={overlayArrowTipClass} />
            </ArkPopover.Arrow>
          )}
          {children}
        </ArkPopover.Content>
      </ArkPopover.Positioner>
    </Portal>
  );
}

export function PopoverTitle({
  className,
  ...props
}: ComponentProps<typeof ArkPopover.Title>) {
  return (
    <ArkPopover.Title
      className={cn("font-semibold text-sm", className)}
      data-slot="popover-title"
      {...props}
    />
  );
}

export function PopoverDescription({
  className,
  ...props
}: ComponentProps<typeof ArkPopover.Description>) {
  return (
    <ArkPopover.Description
      className={cn("text-muted-foreground text-sm", className)}
      data-slot="popover-description"
      {...props}
    />
  );
}
