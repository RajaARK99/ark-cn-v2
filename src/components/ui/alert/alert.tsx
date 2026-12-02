import { cva, type VariantProps } from "class-variance-authority";
import {
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
} from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const alertVariants = cva(
  "relative grid w-full grid-cols-[0_1fr] items-start gap-y-0.5 rounded-lg border px-4 py-3 text-sm has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-[>svg]:gap-x-3 has-data-[slot=alert-action]:pe-24 [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
  {
    defaultVariants: { variant: "default" },
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        error:
          "border-destructive/32 bg-destructive/4 text-destructive-foreground [&_[data-slot=alert-description]]:text-destructive-foreground/90",
        info: "border-info/32 bg-info/4 text-info-foreground [&_[data-slot=alert-description]]:text-info-foreground/90",
        success:
          "border-success/32 bg-success/4 text-success-foreground [&_[data-slot=alert-description]]:text-success-foreground/90",
        warning:
          "border-warning/32 bg-warning/4 text-warning-foreground [&_[data-slot=alert-description]]:text-warning-foreground/90",
      },
    },
  },
);

type AlertVariant = NonNullable<VariantProps<typeof alertVariants>["variant"]>;

const defaultIcon: Record<AlertVariant, ReactNode> = {
  default: null,
  error: <CircleAlertIcon aria-hidden="true" />,
  info: <InfoIcon aria-hidden="true" />,
  success: <CircleCheckIcon aria-hidden="true" />,
  warning: <TriangleAlertIcon aria-hidden="true" />,
};

export interface AlertProps
  extends ComponentProps<"div">,
    VariantProps<typeof alertVariants> {
  /** Replace the variant's icon, or pass `null` for none. */
  icon?: ReactNode | null;
}

/**
 * Inline message. `error` and `warning` interrupt screen readers (`role="alert"`);
 * the others are announced politely (`role="status"`). Put your own `role` to override.
 */
export function Alert({
  className,
  variant = "default",
  icon,
  children,
  role,
  ...props
}: AlertProps) {
  const kind = variant ?? "default";
  const shownIcon = icon === undefined ? defaultIcon[kind] : icon;
  return (
    <div
      className={cn(alertVariants({ variant }), className)}
      data-slot="alert"
      data-variant={kind}
      role={
        role ?? (kind === "error" || kind === "warning" ? "alert" : "status")
      }
      {...props}
    >
      {shownIcon}
      {children}
    </div>
  );
}

export function AlertTitle({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight",
        className,
      )}
      data-slot="alert-title"
      {...props}
    />
  );
}

export function AlertDescription({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "col-start-2 grid justify-items-start gap-1 text-muted-foreground text-sm [&_p]:leading-relaxed",
        className,
      )}
      data-slot="alert-description"
      {...props}
    />
  );
}

/** Button area at the end of the alert (e.g. "Undo" or a dismiss button). */
export function AlertAction({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "absolute end-3 top-1/2 flex -translate-y-1/2 items-center gap-1",
        className,
      )}
      data-slot="alert-action"
      {...props}
    />
  );
}
