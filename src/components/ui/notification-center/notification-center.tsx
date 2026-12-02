import { BellIcon, CheckCheckIcon, InboxIcon, XIcon } from "lucide-react";
import { type ReactNode, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../button";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";

export interface NotificationItem {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  /** Display time, e.g. "5m ago". */
  time?: ReactNode;
  read: boolean;
  /** Decorative icon or avatar shown at the start. */
  icon?: ReactNode;
  /** Link target; renders the title as a link. */
  href?: string;
}

const defaultLabels = {
  all: "All",
  clear: "Clear all",
  dismiss: "Dismiss",
  empty: "You are all caught up.",
  emptyUnread: "No unread notifications.",
  markAllRead: "Mark all as read",
  markRead: "Mark as read",
  markUnread: "Mark as unread",
  open: "Notifications",
  title: "Notifications",
  unread: "Unread",
};
export type NotificationCenterLabels = typeof defaultLabels;

/**
 * A bell button with an unread badge that opens a list of notifications. It is controlled by you:
 * pass `notifications` and react to `onMarkRead`, `onMarkAllRead`, `onDismiss` and `onClear`.
 */
export function NotificationCenter({
  notifications,
  onMarkRead,
  onMarkUnread,
  onMarkAllRead,
  onDismiss,
  onClear,
  labels: overrides,
  className,
}: {
  notifications: NotificationItem[];
  onMarkRead?: (id: string) => void;
  onMarkUnread?: (id: string) => void;
  onMarkAllRead?: () => void;
  onDismiss?: (id: string) => void;
  onClear?: () => void;
  labels?: Partial<NotificationCenterLabels>;
  className?: string;
}) {
  const labels = { ...defaultLabels, ...overrides };
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const unread = notifications.filter((n) => !n.read).length;
  const visible =
    filter === "unread" ? notifications.filter((n) => !n.read) : notifications;
  const buttonName =
    unread > 0 ? `${labels.open} (${unread} ${labels.unread})` : labels.open;

  return (
    <Popover positioning={{ placement: "bottom-end" }}>
      <PopoverTrigger asChild>
        <Button
          aria-label={buttonName}
          className={cn("relative", className)}
          size="icon"
          variant="ghost"
        >
          <BellIcon aria-hidden="true" />
          {unread > 0 && (
            <span
              aria-hidden="true"
              className="absolute -end-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 font-medium text-[10px] text-white tabular-nums"
              data-slot="notification-badge"
            >
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        aria-label={labels.title}
        className="w-96 max-w-[calc(100vw-2rem)] p-0"
      >
        <div className="flex items-center justify-between gap-2 border-b px-4 py-3">
          <h2 className="font-semibold text-sm">{labels.title}</h2>
          <Button
            disabled={unread === 0}
            onClick={onMarkAllRead}
            size="xs"
            variant="ghost"
          >
            <CheckCheckIcon aria-hidden="true" />
            {labels.markAllRead}
          </Button>
        </div>
        <div className="flex gap-1 border-b px-3 py-2">
          {(["all", "unread"] as const).map((value) => (
            <Button
              aria-pressed={filter === value}
              key={value}
              onClick={() => setFilter(value)}
              size="xs"
              variant={filter === value ? "secondary" : "ghost"}
            >
              {value === "all" ? labels.all : `${labels.unread} (${unread})`}
            </Button>
          ))}
        </div>
        {visible.length === 0 ? (
          <div className="flex flex-col items-center gap-2 px-4 py-10 text-center text-muted-foreground text-sm">
            <InboxIcon aria-hidden="true" className="size-6" />
            {filter === "unread" ? labels.emptyUnread : labels.empty}
          </div>
        ) : (
          <ul
            className="max-h-96 overflow-y-auto"
            data-slot="notification-list"
          >
            {visible.map((n) => (
              <li
                className={cn(
                  "group relative flex gap-3 border-b px-4 py-3 last:border-b-0",
                  !n.read && "bg-accent/40",
                )}
                data-read={n.read}
                data-slot="notification"
                key={n.id}
              >
                {n.icon && (
                  <span className="mt-0.5 shrink-0 text-muted-foreground [&_svg]:size-4">
                    {n.icon}
                  </span>
                )}
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-medium text-sm">
                      {n.href ? (
                        <a
                          className="underline-offset-4 hover:underline focus-visible:underline"
                          href={n.href}
                        >
                          {n.title}
                        </a>
                      ) : (
                        n.title
                      )}
                    </span>
                    {!n.read && (
                      <span
                        aria-label="Unread"
                        className="mt-1.5 size-2 shrink-0 rounded-full bg-primary"
                        role="img"
                      />
                    )}
                  </div>
                  {n.description && (
                    <p className="text-muted-foreground text-sm">
                      {n.description}
                    </p>
                  )}
                  <div className="flex items-center gap-3 pt-1 text-muted-foreground text-xs">
                    {n.time && <span>{n.time}</span>}
                    {n.read
                      ? onMarkUnread && (
                          <button
                            className="cursor-pointer underline-offset-4 hover:text-foreground hover:underline"
                            onClick={() => onMarkUnread(n.id)}
                            type="button"
                          >
                            {labels.markUnread}
                          </button>
                        )
                      : onMarkRead && (
                          <button
                            className="cursor-pointer underline-offset-4 hover:text-foreground hover:underline"
                            onClick={() => onMarkRead(n.id)}
                            type="button"
                          >
                            {labels.markRead}
                          </button>
                        )}
                  </div>
                </div>
                {onDismiss && (
                  <Button
                    aria-label={labels.dismiss}
                    className="shrink-0 opacity-0 focus-visible:opacity-100 group-focus-within:opacity-100 group-hover:opacity-100"
                    onClick={() => onDismiss(n.id)}
                    size="icon-xs"
                    variant="ghost"
                  >
                    <XIcon aria-hidden="true" />
                  </Button>
                )}
              </li>
            ))}
          </ul>
        )}
        {onClear && notifications.length > 0 && (
          <div className="border-t p-2">
            <Button
              className="w-full"
              onClick={onClear}
              size="sm"
              variant="ghost"
            >
              {labels.clear}
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
