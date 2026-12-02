import { cva, type VariantProps } from "class-variance-authority";
import { XIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const tagVariants = cva(
  "inline-flex h-6 max-w-full items-center gap-1 rounded-md border px-2 font-medium text-xs",
  {
    defaultVariants: { variant: "default" },
    variants: {
      variant: {
        default: "border-transparent bg-secondary text-secondary-foreground",
        outline: "bg-background text-foreground",
        primary: "border-transparent bg-primary text-primary-foreground",
      },
    },
  },
);

export type TagProps = Omit<ComponentProps<"span">, "children"> &
  VariantProps<typeof tagVariants> & {
    children: ReactNode;
    /** When set, a remove button appears. */
    onRemove?: () => void;
    /** Accessible name of the remove button, e.g. "Remove design". */
    removeLabel?: string;
  };

/** A short label, optionally removable (filters, selected values, recipients). */
export function Tag({
  className,
  variant,
  children,
  onRemove,
  removeLabel,
  ...props
}: TagProps) {
  const label =
    removeLabel ??
    `Remove${typeof children === "string" ? ` ${children}` : ""}`;
  return (
    <span
      className={cn(tagVariants({ variant }), className)}
      data-slot="tag"
      {...props}
    >
      <span className="truncate">{children}</span>
      {onRemove && (
        <button
          aria-label={label}
          className="-me-1 flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm opacity-70 outline-none transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring"
          onClick={onRemove}
          type="button"
        >
          <XIcon aria-hidden="true" className="size-3" />
        </button>
      )}
    </span>
  );
}
