import { FloatingPanel as ArkFloatingPanel } from "@ark-ui/react/floating-panel";
import { Portal } from "@ark-ui/react/portal";
import { MaximizeIcon, MinimizeIcon, MinusIcon, XIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../button";

const axes = ["n", "s", "e", "w", "ne", "nw", "se", "sw"] as const;

const axisClass: Record<(typeof axes)[number], string> = {
  e: "inset-y-2 end-0 w-1.5 cursor-ew-resize",
  n: "inset-x-2 top-0 h-1.5 cursor-ns-resize",
  ne: "end-0 top-0 size-3 cursor-nesw-resize",
  nw: "start-0 top-0 size-3 cursor-nwse-resize",
  s: "inset-x-2 bottom-0 h-1.5 cursor-ns-resize",
  se: "end-0 bottom-0 size-3 cursor-nwse-resize",
  sw: "start-0 bottom-0 size-3 cursor-nesw-resize",
  w: "inset-y-2 start-0 w-1.5 cursor-ew-resize",
};

/**
 * A window that floats above the page: drag it by the header, resize it from any edge, minimise,
 * maximise or close it. Control with `open` / `onOpenChange({ open })`. `defaultSize` is
 * `{ width, height }` in pixels, `defaultPosition` is `{ x, y }`. `trigger` is the element that opens it.
 */
export function FloatingPanel({
  trigger,
  title,
  children,
  resizable = true,
  labels,
  ...props
}: Omit<ComponentProps<typeof ArkFloatingPanel.Root>, "children"> & {
  trigger?: ReactNode;
  title: ReactNode;
  children: ReactNode;
  /** Show resize handles on every edge and corner. */
  resizable?: boolean;
  labels?: {
    minimize?: string;
    maximize?: string;
    restore?: string;
    close?: string;
  };
}) {
  const text = {
    close: "Close",
    maximize: "Maximize",
    minimize: "Minimize",
    restore: "Restore",
    ...labels,
  };
  return (
    <ArkFloatingPanel.Root
      defaultSize={{ height: 260, width: 360 }}
      lazyMount
      // Ark sets the stage buttons' accessible names from its translations, so translate there.
      translations={{
        maximize: text.maximize,
        minimize: text.minimize,
        restore: text.restore,
      }}
      unmountOnExit
      {...props}
    >
      {trigger && (
        <ArkFloatingPanel.Trigger asChild>{trigger}</ArkFloatingPanel.Trigger>
      )}
      <Portal>
        <ArkFloatingPanel.Positioner className="z-50">
          <ArkFloatingPanel.Content
            className={cn(
              "flex flex-col overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-lg/10 outline-none data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in",
            )}
            data-slot="floating-panel"
          >
            <ArkFloatingPanel.DragTrigger className="cursor-grab active:cursor-grabbing">
              <ArkFloatingPanel.Header className="flex h-10 items-center justify-between gap-2 border-b bg-muted/40 ps-3 pe-1.5">
                <ArkFloatingPanel.Title className="truncate font-medium text-sm">
                  {title}
                </ArkFloatingPanel.Title>
                <ArkFloatingPanel.Control className="flex items-center gap-0.5">
                  {/* Ark shows only the stage buttons that apply to the current stage. */}
                  <ArkFloatingPanel.StageTrigger asChild stage="minimized">
                    <Button
                      aria-label={text.minimize}
                      className="[&[hidden]]:hidden"
                      size="icon-xs"
                      variant="ghost"
                    >
                      <MinusIcon aria-hidden="true" />
                    </Button>
                  </ArkFloatingPanel.StageTrigger>
                  <ArkFloatingPanel.StageTrigger asChild stage="maximized">
                    <Button
                      aria-label={text.maximize}
                      className="[&[hidden]]:hidden"
                      size="icon-xs"
                      variant="ghost"
                    >
                      <MaximizeIcon aria-hidden="true" />
                    </Button>
                  </ArkFloatingPanel.StageTrigger>
                  <ArkFloatingPanel.StageTrigger asChild stage="default">
                    <Button
                      aria-label={text.restore}
                      className="[&[hidden]]:hidden"
                      size="icon-xs"
                      variant="ghost"
                    >
                      <MinimizeIcon aria-hidden="true" />
                    </Button>
                  </ArkFloatingPanel.StageTrigger>
                  <ArkFloatingPanel.CloseTrigger asChild>
                    <Button
                      aria-label={text.close}
                      size="icon-xs"
                      variant="ghost"
                    >
                      <XIcon aria-hidden="true" />
                    </Button>
                  </ArkFloatingPanel.CloseTrigger>
                </ArkFloatingPanel.Control>
              </ArkFloatingPanel.Header>
            </ArkFloatingPanel.DragTrigger>
            <ArkFloatingPanel.Body className="min-h-0 flex-1 overflow-auto p-3 text-sm">
              {children}
            </ArkFloatingPanel.Body>
            {resizable &&
              axes.map((axis) => (
                <ArkFloatingPanel.ResizeTrigger
                  axis={axis}
                  className={cn("absolute z-10", axisClass[axis])}
                  key={axis}
                />
              ))}
          </ArkFloatingPanel.Content>
        </ArkFloatingPanel.Positioner>
      </Portal>
    </ArkFloatingPanel.Root>
  );
}
