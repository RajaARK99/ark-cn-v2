import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import { Portal } from "@ark-ui/react/portal";
import { XIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../button";

/**
 * Root. Controlled with `open` / `onOpenChange`, or uncontrolled with a `DialogTrigger`.
 * Content mounts only while open (`lazyMount` + `unmountOnExit`).
 */
export function Dialog(props: ComponentProps<typeof ArkDialog.Root>) {
  return <ArkDialog.Root lazyMount unmountOnExit {...props} />;
}

export function DialogTrigger(props: ComponentProps<typeof ArkDialog.Trigger>) {
  return <ArkDialog.Trigger data-slot="dialog-trigger" {...props} />;
}

/** Closes the dialog. Use `asChild` to wrap a `Button`. */
export function DialogClose(
  props: ComponentProps<typeof ArkDialog.CloseTrigger>,
) {
  return <ArkDialog.CloseTrigger data-slot="dialog-close" {...props} />;
}

export function DialogBackdrop({
  className,
  ...props
}: ComponentProps<typeof ArkDialog.Backdrop>) {
  return (
    <ArkDialog.Backdrop
      className={cn(
        "fixed inset-0 z-50 bg-black/32 backdrop-blur-sm data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in",
        className,
      )}
      data-slot="dialog-backdrop"
      {...props}
    />
  );
}

export function DialogPositioner({
  className,
  ...props
}: ComponentProps<typeof ArkDialog.Positioner>) {
  return (
    <ArkDialog.Positioner
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center p-4 max-sm:items-end max-sm:p-0 max-sm:pt-12",
        className,
      )}
      data-slot="dialog-positioner"
      {...props}
    />
  );
}

export type DialogContentProps = ComponentProps<typeof ArkDialog.Content> & {
  /** Show the X button in the corner. Default true. */
  showCloseButton?: boolean;
  /** Accessible name of the X button. */
  closeLabel?: string;
};

/** Portalled popup with its backdrop. Give it a `DialogTitle` so it has an accessible name. */
export function DialogContent({
  className,
  children,
  showCloseButton = true,
  closeLabel = "Close",
  ...props
}: DialogContentProps) {
  return (
    <Portal>
      <DialogBackdrop />
      <DialogPositioner>
        <ArkDialog.Content
          className={cn(
            "relative flex max-h-full min-h-0 w-full min-w-0 max-w-lg flex-col rounded-2xl border bg-popover not-dark:bg-clip-padding text-popover-foreground shadow-lg/5 outline-none before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-2xl)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in max-sm:max-w-none max-sm:rounded-none max-sm:border-x-0 max-sm:border-b-0 max-sm:before:hidden dark:before:shadow-[0_-1px_--theme(--color-white/6%)]",
            className,
          )}
          data-slot="dialog-content"
          {...props}
        >
          {children}
          {showCloseButton && (
            <ArkDialog.CloseTrigger asChild>
              <Button
                aria-label={closeLabel}
                className="absolute end-2 top-2"
                size="icon"
                variant="ghost"
              >
                <XIcon aria-hidden="true" />
              </Button>
            </ArkDialog.CloseTrigger>
          )}
        </ArkDialog.Content>
      </DialogPositioner>
    </Portal>
  );
}

export function DialogHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-col gap-2 p-6 max-sm:pb-4", className)}
      data-slot="dialog-header"
      {...props}
    />
  );
}

/** Scrollable body between header and footer. */
export function DialogBody({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("min-h-0 flex-1 overflow-y-auto px-6 pb-4", className)}
      data-slot="dialog-body"
      {...props}
    />
  );
}

export function DialogFooter({
  className,
  variant = "default",
  ...props
}: ComponentProps<"div"> & { variant?: "default" | "bare" }) {
  return (
    <div
      className={cn(
        "flex flex-col-reverse gap-2 px-6 sm:flex-row sm:justify-end sm:rounded-b-[calc(var(--radius-2xl)-1px)]",
        variant === "default" && "border-t bg-muted/72 py-4",
        variant === "bare" && "pt-4 pb-6",
        className,
      )}
      data-slot="dialog-footer"
      {...props}
    />
  );
}

export function DialogTitle({
  className,
  ...props
}: ComponentProps<typeof ArkDialog.Title>) {
  return (
    <ArkDialog.Title
      className={cn("font-bold font-heading text-xl leading-none", className)}
      data-slot="dialog-title"
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: ComponentProps<typeof ArkDialog.Description>) {
  return (
    <ArkDialog.Description
      className={cn("text-muted-foreground text-sm", className)}
      data-slot="dialog-description"
      {...props}
    />
  );
}
