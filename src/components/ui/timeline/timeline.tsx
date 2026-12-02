import { CheckIcon, XIcon } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  useContext,
} from "react";
import { cn } from "@/lib/utils";

type Orientation = "vertical" | "horizontal";

const OrientationContext = createContext<Orientation>("vertical");

/**
 * Ordered list of events joined by a line. `orientation="horizontal"` lays the events out
 * left to right (start to end in RTL); it suits short sequences like order or step progress.
 */
export function Timeline({
  className,
  orientation = "vertical",
  ...props
}: ComponentProps<"ol"> & { orientation?: Orientation }) {
  return (
    <OrientationContext.Provider value={orientation}>
      <ol
        className={cn(
          "flex",
          orientation === "horizontal" ? "flex-row" : "flex-col",
          className,
        )}
        data-orientation={orientation}
        data-slot="timeline"
        {...props}
      />
    </OrientationContext.Provider>
  );
}

export type TimelineStatus = "complete" | "current" | "upcoming" | "error";

/**
 * One event. `status` styles the marker: `complete` shows a tick, `current` is ringed,
 * `upcoming` is hollow, `error` is red with a cross. `icon` replaces the marker's content.
 * `children` render below the description for richer content (a card, attachments, a button).
 */
export function TimelineItem({
  title,
  time,
  description,
  icon,
  status = "complete",
  className,
  children,
  ...props
}: Omit<ComponentProps<"li">, "title"> & {
  title: ReactNode;
  time?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  status?: TimelineStatus;
}) {
  const horizontal = useContext(OrientationContext) === "horizontal";
  return (
    <li
      aria-current={status === "current" ? "step" : undefined}
      className={cn(
        "relative flex gap-3",
        horizontal
          ? "flex-1 flex-col pe-4 not-last:before:absolute not-last:before:start-8 not-last:before:-end-1 not-last:before:top-3 not-last:before:h-px not-last:before:bg-border"
          : "pb-6 last:pb-0 not-last:before:absolute not-last:before:start-3 not-last:before:top-7 not-last:before:-bottom-1 not-last:before:w-px not-last:before:bg-border",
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
          status === "error" &&
            "border-destructive bg-destructive/15 text-destructive-foreground",
        )}
        data-slot="timeline-marker"
      >
        {icon ??
          (status === "complete" ? (
            <CheckIcon />
          ) : status === "error" ? (
            <XIcon />
          ) : null)}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 pt-0.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <span
            className={cn(
              "font-medium text-sm",
              status === "upcoming" && "text-muted-foreground",
              status === "error" && "text-destructive-foreground",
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
        {children && <div className="mt-2">{children}</div>}
      </div>
    </li>
  );
}
