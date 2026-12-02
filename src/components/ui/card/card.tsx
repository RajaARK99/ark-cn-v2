import { ark } from "@ark-ui/react/factory";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type DivProps = ComponentProps<typeof ark.div>;

/** Builds a styled `ark.div` slot so every card part supports `asChild`. */
function slot(slotName: string, base: string) {
  return function CardSlot({ className, ...props }: DivProps) {
    return (
      <ark.div
        className={cn(base, className)}
        data-slot={slotName}
        {...props}
      />
    );
  };
}

export const Card = slot(
  "card",
  "relative flex flex-col rounded-2xl border bg-card not-dark:bg-clip-padding text-card-foreground shadow-xs/5 before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-2xl)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] dark:before:shadow-[0_-1px_--theme(--color-white/6%)]",
);

export const CardHeader = slot(
  "card-header",
  "grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 p-6 in-[[data-slot=card]:has(>[data-slot=card-panel])]:pb-4 has-data-[slot=card-action]:grid-cols-[1fr_auto]",
);

export const CardTitle = slot(
  "card-title",
  "font-heading font-semibold text-lg leading-none",
);

export const CardDescription = slot(
  "card-description",
  "text-muted-foreground text-sm",
);

export const CardAction = slot(
  "card-action",
  "col-start-2 row-span-2 row-start-1 inline-flex self-start justify-self-end",
);

export const CardPanel = slot(
  "card-panel",
  "flex-1 p-6 in-[[data-slot=card]:has(>[data-slot=card-header]:not(.border-b))]:pt-0 in-[[data-slot=card]:has(>[data-slot=card-footer]:not(.border-t))]:pb-0",
);

export const CardFooter = slot(
  "card-footer",
  "flex items-center p-6 in-[[data-slot=card]:has(>[data-slot=card-panel])]:pt-4",
);

export { CardPanel as CardContent };
