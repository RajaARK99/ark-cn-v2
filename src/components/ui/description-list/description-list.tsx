import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Term / value pairs. `layout="horizontal"` puts terms in a left column on wider screens;
 * `"stacked"` always puts the value under its term.
 */
export function DescriptionList({
  className,
  layout = "horizontal",
  ...props
}: ComponentProps<"dl"> & { layout?: "horizontal" | "stacked" }) {
  return (
    <dl
      className={cn(
        "grid text-sm",
        layout === "horizontal"
          ? "gap-y-3 sm:grid-cols-[minmax(8rem,12rem)_1fr] sm:gap-x-6"
          : "gap-y-4",
        className,
      )}
      data-layout={layout}
      data-slot="description-list"
      {...props}
    />
  );
}

export function DescriptionTerm({ className, ...props }: ComponentProps<"dt">) {
  return (
    <dt
      className={cn("text-muted-foreground", className)}
      data-slot="description-term"
      {...props}
    />
  );
}

export function DescriptionDetails({
  className,
  ...props
}: ComponentProps<"dd">) {
  return (
    <dd
      className={cn("font-medium text-foreground", className)}
      data-slot="description-details"
      {...props}
    />
  );
}
