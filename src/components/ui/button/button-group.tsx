import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Joins adjacent buttons; uses logical radii so it mirrors in RTL. */
export function ButtonGroup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "inline-flex items-center *:not-first:rounded-s-none *:not-first:border-s-0 *:not-last:rounded-e-none",
        className,
      )}
      data-slot="button-group"
      role="group"
      {...props}
    />
  );
}
