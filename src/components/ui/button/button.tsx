import { ark } from "@ark-ui/react/factory";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Spinner } from "./spinner";

const outlineSurface =
  "border-input bg-popover not-dark:bg-clip-padding text-foreground shadow-xs/5 hover:bg-accent/50 active:bg-accent/50 dark:bg-input/32 dark:hover:bg-input/64 dark:active:bg-input/64 disabled:shadow-none active:shadow-none";

const solid =
  "shadow-xs not-disabled:inset-shadow-[0_1px_--theme(--color-white/16%)] active:shadow-none disabled:shadow-none";

export const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border font-medium text-base outline-none transition-shadow",
    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-64 data-loading:select-none",
    "sm:text-sm [&_svg]:pointer-events-none [&_svg]:-mx-0.5 [&_svg]:shrink-0",
    "[&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4",
  ],
  {
    defaultVariants: { size: "default", variant: "default" },
    variants: {
      size: {
        xs: "h-7 gap-1 rounded-md px-[calc(--spacing(2)-1px)] text-sm sm:h-6 sm:text-xs [&_svg:not([class*='size-'])]:size-4 sm:[&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-8 gap-1.5 px-[calc(--spacing(2.5)-1px)] sm:h-7",
        default: "h-9 px-[calc(--spacing(3)-1px)] sm:h-8",
        lg: "h-10 px-[calc(--spacing(3.5)-1px)] sm:h-9",
        "icon-xs":
          "size-7 rounded-md sm:size-6 [&_svg:not([class*='size-'])]:size-4 sm:[&_svg:not([class*='size-'])]:size-3.5",
        "icon-sm": "size-8 sm:size-7",
        icon: "size-9 sm:size-8",
        "icon-lg": "size-10 sm:size-9",
      },
      variant: {
        default: cn(
          solid,
          "border-primary bg-primary text-primary-foreground shadow-primary/24 hover:bg-primary/90",
        ),
        primary: cn(
          solid,
          "border-primary bg-primary text-primary-foreground shadow-primary/24 hover:bg-primary/90",
        ),
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/90 active:bg-secondary/80",
        outline: outlineSurface,
        ghost:
          "border-transparent text-foreground hover:bg-accent active:bg-accent",
        destructive: cn(
          solid,
          "border-destructive bg-destructive text-white shadow-destructive/24 hover:bg-destructive/90",
        ),
        "destructive-outline": cn(
          outlineSurface,
          "text-destructive-foreground hover:border-destructive/32 hover:bg-destructive/4 active:bg-destructive/4",
        ),
        link: "border-transparent text-foreground underline-offset-4 hover:underline",
      },
      fullWidth: { true: "w-full", false: "" },
    },
  },
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;

export interface ButtonProps
  extends ComponentProps<typeof ark.button>,
    ButtonVariants {
  /** Shows a spinner, disables interaction, and sets `aria-busy`. */
  loading?: boolean;
}

export function Button({
  className,
  variant,
  size,
  fullWidth,
  loading = false,
  disabled,
  asChild,
  children,
  type,
  ...props
}: ButtonProps) {
  return (
    <ark.button
      asChild={asChild}
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size, fullWidth }), className)}
      data-loading={loading ? "" : undefined}
      data-slot="button"
      disabled={Boolean(loading || disabled)}
      type={asChild ? type : (type ?? "button")}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {loading ? (
            <>
              <span className="invisible contents">{children}</span>
              <Spinner
                className="pointer-events-none absolute"
                data-slot="button-loading-indicator"
              />
            </>
          ) : (
            children
          )}
        </>
      )}
    </ark.button>
  );
}
