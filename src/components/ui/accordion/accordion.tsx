import { Accordion as ArkAccordion } from "@ark-ui/react/accordion";
import { ChevronDownIcon, ChevronRightIcon } from "lucide-react";
import { type ComponentProps, createContext, useContext } from "react";
import { mirrorInRtl } from "@/lib/direction";
import { cn } from "@/lib/utils";

const OrientationContext = createContext<"vertical" | "horizontal">("vertical");

/**
 * Root. One item open at a time by default; add `multiple` to allow several.
 * `orientation="horizontal"` lays the items side by side: each closed item is a
 * vertical strip and the open one grows sideways (give the root a height, e.g. `h-64`).
 * Arrow keys follow the orientation.
 */
export function Accordion({
  className,
  orientation = "vertical",
  ...props
}: ComponentProps<typeof ArkAccordion.Root>) {
  return (
    <OrientationContext.Provider value={orientation}>
      <ArkAccordion.Root
        className={cn(
          "w-full",
          orientation === "horizontal" &&
            "flex overflow-hidden rounded-lg border",
          className,
        )}
        collapsible
        data-slot="accordion"
        orientation={orientation}
        {...props}
      />
    </OrientationContext.Provider>
  );
}

export function AccordionItem({
  className,
  ...props
}: ComponentProps<typeof ArkAccordion.Item>) {
  const horizontal = useContext(OrientationContext) === "horizontal";
  return (
    <ArkAccordion.Item
      className={cn(
        horizontal
          ? "flex flex-row border-e last:border-e-0"
          : "border-b last:border-b-0",
        className,
      )}
      data-slot="accordion-item"
      {...props}
    />
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof ArkAccordion.ItemTrigger>) {
  const horizontal = useContext(OrientationContext) === "horizontal";
  return (
    <ArkAccordion.ItemTrigger
      className={cn(
        "flex cursor-pointer gap-4 text-start font-medium text-sm outline-none transition-all focus-visible:ring-[3px] focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-64 data-disabled:pointer-events-none data-disabled:opacity-64",
        horizontal
          ? "h-full flex-col-reverse items-center justify-end gap-3 px-3 py-4 hover:bg-accent/50 data-[state=open]:bg-accent/30"
          : "w-full items-start justify-between rounded-md py-4",
        className,
      )}
      data-slot="accordion-trigger"
      {...props}
    >
      {horizontal ? (
        // Only the label runs vertically; the chevron stays upright above it.
        <span className="[writing-mode:vertical-rl]">{children}</span>
      ) : (
        children
      )}
      <ArkAccordion.ItemIndicator
        className={cn(
          "opacity-80 transition-transform duration-200",
          horizontal
            ? "data-[state=open]:rotate-180"
            : "translate-y-0.5 data-[state=open]:rotate-180",
        )}
        data-slot="accordion-indicator"
      >
        {horizontal ? (
          <ChevronRightIcon
            aria-hidden="true"
            className={cn("size-4 shrink-0", mirrorInRtl)}
          />
        ) : (
          <ChevronDownIcon aria-hidden="true" className="size-4 shrink-0" />
        )}
      </ArkAccordion.ItemIndicator>
    </ArkAccordion.ItemTrigger>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: ComponentProps<typeof ArkAccordion.ItemContent>) {
  const horizontal = useContext(OrientationContext) === "horizontal";
  return (
    <ArkAccordion.ItemContent
      className={cn(
        "overflow-hidden text-muted-foreground text-sm",
        horizontal
          ? "animate-accordion-open-x data-[state=closed]:animate-accordion-close-x"
          : "animate-accordion-down data-[state=closed]:animate-accordion-up",
      )}
      data-slot="accordion-content"
      {...props}
    >
      {/* Horizontal panels need a fixed inner width so text does not reflow while the strip grows. */}
      <div className={cn(horizontal ? "w-64 p-4" : "pt-0 pb-4", className)}>
        {children}
      </div>
    </ArkAccordion.ItemContent>
  );
}
