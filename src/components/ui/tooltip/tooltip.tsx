import { Portal } from "@ark-ui/react/portal";
import { Tooltip as ArkTooltip } from "@ark-ui/react/tooltip";
import type { ComponentProps, ReactNode } from "react";
import { overlayArrowClass, overlayArrowTipClass } from "@/lib/overlay";
import { cn } from "@/lib/utils";

/**
 * Root. Opens on hover and keyboard focus after `openDelay` (default 400ms).
 * Tooltips are for short labels only; never put interactive content in them (use `Popover`).
 */
export function Tooltip(props: ComponentProps<typeof ArkTooltip.Root>) {
  return <ArkTooltip.Root lazyMount unmountOnExit {...props} />;
}

export function TooltipTrigger(
  props: ComponentProps<typeof ArkTooltip.Trigger>,
) {
  return <ArkTooltip.Trigger data-slot="tooltip-trigger" {...props} />;
}

export function TooltipContent({
  className,
  children,
  showArrow = false,
  ...props
}: ComponentProps<typeof ArkTooltip.Content> & {
  /** Point a small arrow at the trigger. */
  showArrow?: boolean;
}) {
  return (
    <Portal>
      <ArkTooltip.Positioner className="z-50" data-slot="tooltip-positioner">
        <ArkTooltip.Content
          className={cn(
            "relative w-fit max-w-xs origin-(--transform-origin) text-balance rounded-md border bg-popover not-dark:bg-clip-padding px-2 py-1 text-popover-foreground text-xs shadow-md/5 data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in",
            className,
          )}
          data-slot="tooltip-content"
          {...props}
        >
          {showArrow && (
            <ArkTooltip.Arrow className={overlayArrowClass}>
              <ArkTooltip.ArrowTip className={overlayArrowTipClass} />
            </ArkTooltip.Arrow>
          )}
          {children}
        </ArkTooltip.Content>
      </ArkTooltip.Positioner>
    </Portal>
  );
}

/** Shortcut for the common case: wrap one element and give the label. */
export function SimpleTooltip({
  content,
  children,
  ...props
}: ComponentProps<typeof Tooltip> & { content: ReactNode }) {
  return (
    <Tooltip {...props}>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent>{content}</TooltipContent>
    </Tooltip>
  );
}
