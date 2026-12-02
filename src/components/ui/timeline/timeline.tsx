import { CheckIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Ordered list of events joined by a line. */
export function Timeline({ className, ...props }: ComponentProps<"ol">) {
  return (
    <ol
      className={cn("flex flex-col", className)}
      data-slot="timeline"
      {...props}
    />
  );
}

/**
 * One event. `status` styles the marker: `complete` shows a tick, `current` is ringed,
 * `upcoming` is hollow. `icon` replaces the marker's content.
 */
export function TimelineItem({
  title,
  time,
  description,
  icon,
  status = "complete",
  className,
  ...props
}: Omit<ComponentProps<"li">, "title"> & {
  title: ReactNode;
  time?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  status?: "complete" | "current" | "upcoming";
}) {
  return (
    <li
      aria-current={status === "current" ? "step" : undefined}
      className={cn(
        "relative flex gap-3 pb-6 last:pb-0 not-last:before:absolute not-last:before:start-3 not-last:before:top-7 not-last:before:-bottom-1 not-last:before:w-px not-last:before:bg-border",
        className,
      )}
      data-slot="timeline-item"
      data-status={status}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border bg-background text-muted-foreground [&_svg]:size-3.5",
          status === "complete" &&
            "border-primary bg-primary text-primary-foreground",
          status === "current" &&
            "border-primary text-foreground ring-4 ring-primary/20",
        )}
        data-slot="timeline-marker"
      >
        {icon ?? (status === "complete" ? <CheckIcon /> : null)}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 pt-0.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <span
            className={cn(
              "font-medium text-sm",
              status === "upcoming" && "text-muted-foreground",
            )}
          >
            {title}
          </span>
          {time && (
            <span className="text-muted-foreground text-xs">{time}</span>
          )}
        </div>
        {description && (
          <p className="text-muted-foreground text-sm">{description}</p>
        )}
      </div>
    </li>
  );
}
