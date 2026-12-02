import { Portal } from "@ark-ui/react/portal";
import { Tour as ArkTour, useTour } from "@ark-ui/react/tour";
import { XIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { overlayArrowClass, overlayArrowTipClass } from "@/lib/overlay";
import { cn } from "@/lib/utils";
import { Button } from "../button";

export { useTour };
export type TourStep = ArkTour.StepDetails;

/**
 * A guided walkthrough that highlights parts of the page. Create it with
 * `const tour = useTour({ steps })`, open it with `tour.start()` and render `<Tour tour={tour} />`.
 * A step is `{ id, type: "dialog" | "tooltip" | "floating", title, description, target?, actions }`;
 * `target` returns the element to highlight (tooltip steps) and each action is `next`, `prev`,
 * `dismiss` or `goto`. The tour traps focus and Escape closes it.
 */
export function Tour({
  tour,
  closeLabel = "Close tour",
  ...props
}: Omit<ComponentProps<typeof ArkTour.Root>, "children"> & {
  closeLabel?: string;
}) {
  return (
    <ArkTour.Root tour={tour} {...props}>
      <Portal>
        <ArkTour.Backdrop className="fixed inset-0 z-100! bg-black/50" />
        <ArkTour.Spotlight className="z-100! rounded-md" />
        <ArkTour.Positioner className="z-101! data-[type=dialog]:fixed data-[type=dialog]:inset-0 data-[type=dialog]:m-auto data-[type=dialog]:flex data-[type=dialog]:items-center data-[type=dialog]:justify-center">
          <ArkTour.Content
            className={cn(
              "relative z-10 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-1 rounded-xl border bg-popover p-5 text-popover-foreground shadow-lg/5 outline-none data-[type=dialog]:w-96 data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in",
              overlayArrowClass,
            )}
            data-slot="tour-content"
          >
            <ArkTour.Arrow>
              <ArkTour.ArrowTip className={overlayArrowTipClass} />
            </ArkTour.Arrow>
            <ArkTour.CloseTrigger asChild>
              <Button
                aria-label={closeLabel}
                className="absolute end-2 top-2"
                size="icon-xs"
                variant="ghost"
              >
                <XIcon aria-hidden="true" />
              </Button>
            </ArkTour.CloseTrigger>
            <ArkTour.ProgressText className="text-muted-foreground text-xs" />
            <ArkTour.Title className="font-semibold text-base" />
            <ArkTour.Description className="text-muted-foreground text-sm" />
            <ArkTour.Control className="mt-3 flex items-center gap-2">
              <ArkTour.Actions>
                {(actions) => {
                  // The forward action (next, else dismiss) is the primary button.
                  const primary = Math.max(
                    actions.findIndex((x) => x.action === "next"),
                    actions.findIndex((x) => x.action === "dismiss"),
                    0,
                  );
                  return actions.map((action, index) => (
                    <ArkTour.ActionTrigger
                      action={action}
                      asChild
                      key={action.label}
                    >
                      <Button
                        size="sm"
                        variant={index === primary ? "default" : "outline"}
                      >
                        {action.label}
                      </Button>
                    </ArkTour.ActionTrigger>
                  ));
                }}
              </ArkTour.Actions>
            </ArkTour.Control>
          </ArkTour.Content>
        </ArkTour.Positioner>
      </Portal>
    </ArkTour.Root>
  );
}
