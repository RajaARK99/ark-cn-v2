import { ark } from "@ark-ui/react/factory";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type LabelProps = ComponentProps<typeof ark.label>;

/** Standalone label. Inside a `Field`, use `FieldLabel` so it links to the control automatically. */
export function Label({ className, ...props }: LabelProps) {
  return (
    <ark.label
      className={cn(
        "inline-flex items-center gap-2 font-medium text-base/4.5 text-foreground sm:text-sm/4",
        className,
      )}
      data-slot="label"
      {...props}
    />
  );
}
