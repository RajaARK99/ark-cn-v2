import { Collapsible as ArkCollapsible } from "@ark-ui/react/collapsible";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Show / hide a region. Use `open` + `onOpenChange` to control it, or `defaultOpen`. */
export function Collapsible(props: ComponentProps<typeof ArkCollapsible.Root>) {
  return <ArkCollapsible.Root data-slot="collapsible" {...props} />;
}

/** The toggle. Usually `asChild` around a `Button`; it carries `aria-expanded` and `aria-controls`. */
export function CollapsibleTrigger({
  className,
  ...props
}: ComponentProps<typeof ArkCollapsible.Trigger>) {
  return (
    <ArkCollapsible.Trigger
      className={cn("cursor-pointer", className)}
      data-slot="collapsible-trigger"
      {...props}
    />
  );
}

export function CollapsibleContent({
  className,
  ...props
}: ComponentProps<typeof ArkCollapsible.Content>) {
  return (
    <ArkCollapsible.Content
      className={cn(
        "overflow-hidden animate-accordion-down data-[state=closed]:animate-accordion-up",
        className,
      )}
      data-slot="collapsible-content"
      {...props}
    />
  );
}
