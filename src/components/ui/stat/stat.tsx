import { ArrowDownRightIcon, ArrowUpRightIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { mirrorInRtl } from "@/lib/direction";
import { cn } from "@/lib/utils";

/** A metric: label, big value, optional trend and footnote. */
export function Stat({
  label,
  value,
  trend,
  trendLabel,
  description,
  icon,
  className,
  ...props
}: Omit<ComponentProps<"div">, "children"> & {
  label: ReactNode;
  value: ReactNode;
  /** Change in percent, e.g. `12.5` or `-3`. The sign picks the colour and arrow. */
  trend?: number;
  /** Text after the trend, e.g. "vs last month". */
  trendLabel?: ReactNode;
  description?: ReactNode;
  /** Decorative icon at the top end. Give it `aria-hidden`. */
  icon?: ReactNode;
}) {
  const up = (trend ?? 0) >= 0;
  const Arrow = up ? ArrowUpRightIcon : ArrowDownRightIcon;
  return (
    <div
      className={cn(
        "flex flex-col gap-1 rounded-xl border bg-card p-4 text-card-foreground",
        className,
      )}
      data-slot="stat"
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-muted-foreground text-sm">{label}</span>
        {icon && (
          <span className="text-muted-foreground [&_svg]:size-4">{icon}</span>
        )}
      </div>
      <span
        className="font-semibold text-2xl tabular-nums"
        data-slot="stat-value"
      >
        {value}
      </span>
      {(trend !== undefined || trendLabel || description) && (
        <div className="flex flex-wrap items-center gap-x-2 text-xs">
          {trend !== undefined && (
            <span
              className={cn(
                "inline-flex items-center gap-0.5 font-medium",
                up ? "text-success-foreground" : "text-destructive-foreground",
              )}
              data-slot="stat-trend"
              data-trend={up ? "up" : "down"}
            >
              <Arrow
                aria-hidden="true"
                className={cn("size-3.5", mirrorInRtl)}
              />
              <span className="sr-only">{up ? "Up" : "Down"} </span>
              {Math.abs(trend)}%
            </span>
          )}
          {trendLabel && (
            <span className="text-muted-foreground">{trendLabel}</span>
          )}
          {description && (
            <span className="text-muted-foreground">{description}</span>
          )}
        </div>
      )}
    </div>
  );
}
