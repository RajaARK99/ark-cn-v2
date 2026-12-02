import { createFileRoute } from "@tanstack/react-router";
import {
  CircleAlertIcon,
  CircleCheckIcon,
  InboxIcon,
  SearchXIcon,
  XIcon,
} from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/button/spinner";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  NotificationCenter,
  type NotificationItem,
} from "@/components/ui/notification-center";
import { Progress, ProgressCircle } from "@/components/ui/progress";
import {
  type ToastPlacement,
  toaster,
  toasterAt,
  toastPlacements,
} from "@/components/ui/toast";

const initialNotifications: NotificationItem[] = [
  {
    description: "Invoice #1042 is due on Friday.",
    id: "1",
    read: false,
    time: "5 min ago",
    title: "Payment due",
  },
  {
    description: "Grace commented on your design.",
    id: "2",
    read: false,
    time: "1 hour ago",
    title: "New comment",
  },
  {
    description: "Your report finished exporting.",
    href: "#notifications",
    id: "3",
    read: true,
    time: "Yesterday",
    title: "Export ready",
  },
];

function NotificationDemo() {
  const [list, setList] = useState(initialNotifications);
  return (
    <div className="flex items-center gap-4">
      <NotificationCenter
        notifications={list}
        onClear={() => setList([])}
        onDismiss={(id) => setList((l) => l.filter((n) => n.id !== id))}
        onMarkAllRead={() =>
          setList((l) => l.map((n) => ({ ...n, read: true })))
        }
        onMarkRead={(id) =>
          setList((l) => l.map((n) => (n.id === id ? { ...n, read: true } : n)))
        }
        onMarkUnread={(id) =>
          setList((l) =>
            l.map((n) => (n.id === id ? { ...n, read: false } : n)),
          )
        }
      />
      <Button
        onClick={() => setList(initialNotifications)}
        size="sm"
        variant="outline"
      >
        Reset
      </Button>
    </div>
  );
}

export const Route = createFileRoute("/docs/feedback")({
  component: FeedbackDocs,
});

function Example({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-10">
      <h2 className="text-lg font-medium" id={id}>
        {title}
      </h2>
      {note && <p className="mt-1 text-muted-foreground text-sm">{note}</p>}
      <div className="mt-3">{children}</div>
    </section>
  );
}

function FeedbackDocs() {
  const [value, setValue] = useState(35);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setValue((v) => {
        if (v >= 100) {
          setRunning(false);
          return 100;
        }
        return v + 5;
      });
    }, 250);
    return () => window.clearInterval(id);
  }, [running]);

  return (
    <main className="p-10">
      <h1 className="text-3xl font-semibold tracking-tight">Feedback</h1>
      <p className="mt-2 text-muted-foreground">
        Alert, Progress, Empty states and Toast.
      </p>

      <Example
        id="alert"
        title="Alert"
        note="error and warning are announced assertively; the rest politely."
      >
        <div className="flex max-w-xl flex-col gap-3">
          <Alert>
            <AlertTitle>Heads up</AlertTitle>
            <AlertDescription>
              You can add components to your app.
            </AlertDescription>
          </Alert>
          <Alert variant="info">
            <AlertTitle>New version available</AlertTitle>
            <AlertDescription>
              Refresh to get the latest changes.
            </AlertDescription>
          </Alert>
          <Alert variant="success">
            <AlertTitle>Payment received</AlertTitle>
            <AlertDescription>
              Your invoice has been marked as paid.
            </AlertDescription>
          </Alert>
          <Alert variant="warning">
            <AlertTitle>Storage almost full</AlertTitle>
            <AlertDescription>You have used 92% of your plan.</AlertDescription>
          </Alert>
          <Alert variant="error">
            <AlertTitle>Could not save</AlertTitle>
            <AlertDescription>
              Check your connection and try again.
            </AlertDescription>
          </Alert>
        </div>
      </Example>

      <Example id="alert-action" title="Alert with action and custom icon">
        <div className="flex max-w-xl flex-col gap-3">
          <Alert variant="info">
            <AlertTitle>Update available</AlertTitle>
            <AlertDescription>
              A new release is ready to install.
            </AlertDescription>
            <AlertAction>
              <Button size="xs" variant="outline">
                Update
              </Button>
            </AlertAction>
          </Alert>
          <Alert icon={<CircleAlertIcon aria-hidden="true" />} variant="error">
            <AlertTitle>Session expired</AlertTitle>
            <AlertDescription>Sign in again to continue.</AlertDescription>
            <AlertAction>
              <Button aria-label="Dismiss" size="icon-xs" variant="ghost">
                <XIcon aria-hidden="true" />
              </Button>
            </AlertAction>
          </Alert>
          <Alert icon={null} variant="success">
            <AlertTitle className="col-start-1">No icon, title only</AlertTitle>
          </Alert>
        </div>
      </Example>

      <Example id="progress" title="Progress" note={`Value: ${value}%`}>
        <div className="flex max-w-md flex-col gap-5">
          <Progress label="Uploading" showValue value={value} />
          <div className="flex gap-2">
            <Button
              onClick={() => {
                setValue(0);
                setRunning(true);
              }}
              size="sm"
              variant="outline"
            >
              Run
            </Button>
            <Button
              onClick={() => setValue((v) => Math.min(100, v + 10))}
              size="sm"
              variant="outline"
            >
              +10
            </Button>
            <Button onClick={() => setValue(0)} size="sm" variant="outline">
              Reset
            </Button>
          </div>
        </div>
      </Example>
      <Example id="progress-sizes" title="Progress sizes and tones">
        <div className="flex max-w-md flex-col gap-4">
          <Progress aria-label="Small" size="sm" value={30} />
          <Progress aria-label="Default" value={50} />
          <Progress aria-label="Large" size="lg" value={70} />
          <Progress label="Success" showValue tone="success" value={100} />
          <Progress label="Warning" showValue tone="warning" value={80} />
          <Progress label="Error" showValue tone="error" value={20} />
          <Progress label="Info" showValue tone="info" value={45} />
        </div>
      </Example>
      <Example id="progress-indeterminate" title="Progress (indeterminate)">
        <div className="max-w-md">
          <Progress aria-label="Loading" label="Loading…" value={null} />
        </div>
      </Example>
      <Example id="progress-circle" title="Progress (circular)">
        <div className="flex flex-wrap items-center gap-6">
          <ProgressCircle showValue size={32} thickness={3} value={25} />
          <ProgressCircle showValue value={60} />
          <ProgressCircle showValue size={72} thickness={6} value={85} />
          <ProgressCircle showValue tone="success" value={100} />
          <ProgressCircle showValue tone="error" value={30} />
          <ProgressCircle aria-label="Loading" value={null} />
        </div>
      </Example>

      <Example id="empty" title="Empty state">
        <Empty className="max-w-lg border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <InboxIcon aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>No messages yet</EmptyTitle>
            <EmptyDescription>
              When someone writes to you, their message will show up here.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>Compose message</Button>
          </EmptyContent>
        </Empty>
      </Example>
      <Example
        id="empty-states"
        title="Loading, error, success and no-results states"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Spinner />
              </EmptyMedia>
              <EmptyTitle>Loading your data</EmptyTitle>
              <EmptyDescription>This can take a few seconds.</EmptyDescription>
            </EmptyHeader>
          </Empty>
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia tone="error" variant="icon">
                <CircleAlertIcon aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle>Something went wrong</EmptyTitle>
              <EmptyDescription>We could not load this page.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button variant="outline">Try again</Button>
            </EmptyContent>
          </Empty>
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia tone="success" variant="icon">
                <CircleCheckIcon aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle>All done</EmptyTitle>
              <EmptyDescription>Your changes were published.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button>View site</Button>
            </EmptyContent>
          </Empty>
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <SearchXIcon aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle>No results</EmptyTitle>
              <EmptyDescription>Try a different search term.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </div>
      </Example>

      <Example
        id="toast"
        title="Toast"
        note="Bottom-end. Hover to pause; click × or wait to dismiss."
      >
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() =>
              toaster.create({
                description: "Your meeting is at 10am.",
                title: "Scheduled for tomorrow",
              })
            }
            variant="outline"
          >
            Default
          </Button>
          <Button
            onClick={() =>
              toaster.info({
                description: "A new version is available.",
                title: "Heads up",
              })
            }
            variant="outline"
          >
            Info
          </Button>
          <Button
            onClick={() =>
              toaster.success({
                description: "Your profile has been updated.",
                title: "Changes saved",
              })
            }
            variant="outline"
          >
            Success
          </Button>
          <Button
            onClick={() =>
              toaster.warning({
                description: "You are close to your limit.",
                title: "Storage low",
              })
            }
            variant="outline"
          >
            Warning
          </Button>
          <Button
            onClick={() =>
              toaster.error({
                description: "Check your connection.",
                title: "Could not save",
              })
            }
            variant="outline"
          >
            Error
          </Button>
          <Button
            onClick={() =>
              toaster.create({
                action: {
                  label: "Undo",
                  onClick: () => toaster.success({ title: "Restored" }),
                },
                description: "The item was moved to the bin.",
                title: "Item deleted",
                type: "info",
              })
            }
            variant="outline"
          >
            With action
          </Button>
          <Button
            onClick={() =>
              toaster.promise(
                new Promise((resolve) => setTimeout(resolve, 2000)),
                {
                  error: { title: "Upload failed" },
                  loading: { title: "Uploading…" },
                  success: {
                    description: "report.pdf is ready.",
                    title: "Upload complete",
                  },
                },
              )
            }
            variant="outline"
          >
            Promise
          </Button>
          <Button
            onClick={() =>
              toaster.create({
                duration: 60000,
                title: "Stays for a minute",
                type: "info",
              })
            }
            variant="outline"
          >
            Long
          </Button>
          <Button onClick={() => toaster.dismiss()} variant="ghost">
            Dismiss all
          </Button>
        </div>
      </Example>
      <Example
        id="notifications"
        note="A bell with an unread badge. Mark as read or unread, mark all, filter to unread, dismiss, clear."
        title="Notification centre"
      >
        <NotificationDemo />
      </Example>

      <Example
        id="toast-placement"
        note="One store per position: toasterAt(placement).success({ ... }). Start/end flip in RTL."
        title="Toast placements"
      >
        <div className="grid max-w-md grid-cols-3 gap-2">
          {toastPlacements.map((placement: ToastPlacement) => (
            <Button
              key={placement}
              onClick={() =>
                toasterAt(placement).info({
                  description: `Shown at ${placement}.`,
                  title: placement,
                })
              }
              variant="outline"
            >
              {placement}
            </Button>
          ))}
        </div>
      </Example>
    </main>
  );
}
