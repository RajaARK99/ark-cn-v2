import { HoverCard as ArkHoverCard } from "@ark-ui/react/hover-card";
import { Portal } from "@ark-ui/react/portal";
import type { ComponentProps } from "react";
import { overlayArrowClass, overlayArrowTipClass } from "@/lib/overlay";
import { cn } from "@/lib/utils";

/**
 * Preview card shown on hover (and focus) of a link or trigger.
 * It is not reachable by touch, so never hide essential content in it.
 */
export function HoverCard(props: ComponentProps<typeof ArkHoverCard.Root>) {
  return <ArkHoverCard.Root lazyMount unmountOnExit {...props} />;
}

export function HoverCardTrigger(
  props: ComponentProps<typeof ArkHoverCard.Trigger>,
) {
  return <ArkHoverCard.Trigger data-slot="hover-card-trigger" {...props} />;
}

export function HoverCardContent({
  className,
  children,
  showArrow = false,
  ...props
}: ComponentProps<typeof ArkHoverCard.Content> & {
  /** Point a small arrow at the trigger. */
  showArrow?: boolean;
}) {
  return (
    <Portal>
      <ArkHoverCard.Positioner
        className="z-50"
        data-slot="hover-card-positioner"
      >
        <ArkHoverCard.Content
          className={cn(
            "relative w-72 origin-(--transform-origin) rounded-lg border bg-popover not-dark:bg-clip-padding p-4 text-popover-foreground shadow-lg/5 outline-none before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in dark:before:shadow-[0_-1px_--theme(--color-white/6%)]",
            className,
          )}
          data-slot="hover-card-content"
          {...props}
        >
          {showArrow && (
            <ArkHoverCard.Arrow className={overlayArrowClass}>
              <ArkHoverCard.ArrowTip className={overlayArrowTipClass} />
            </ArkHoverCard.Arrow>
          )}
          {children}
        </ArkHoverCard.Content>
      </ArkHoverCard.Positioner>
    </Portal>
  );
}
