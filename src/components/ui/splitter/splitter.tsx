import { Splitter as ArkSplitter } from "@ark-ui/react/splitter";
import { GripVerticalIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Resizable panels. Declare them with `panels={[{ id: "a", minSize: 20 }, { id: "b" }]}` and place a
 * `SplitterPanel` for each id with a `SplitterHandle` between (id `"a:b"`). `orientation` is
 * `horizontal` (side by side, default) or `vertical`. Handles move with the pointer and the arrow keys.
 */
export function Splitter({
  className,
  ...props
}: ComponentProps<typeof ArkSplitter.Root>) {
  // Ark sets an inline height of 100% on the root, so the size and border live on a wrapper.
  return (
    <div
      className={cn("w-full overflow-hidden rounded-lg border", className)}
      data-slot="splitter"
      data-orientation={props.orientation ?? "horizontal"}
    >
      <ArkSplitter.Root
        className="flex size-full data-[orientation=vertical]:flex-col"
        // Without explicit starting sizes the keyboard cannot move a divider until it has been dragged.
        defaultSize={props.panels.map(() => 100 / props.panels.length)}
        {...props}
      />
    </div>
  );
}

export function SplitterPanel({
  className,
  ...props
}: ComponentProps<typeof ArkSplitter.Panel>) {
  return (
    <ArkSplitter.Panel
      className={cn("min-h-0 min-w-0 overflow-auto", className)}
      data-slot="splitter-panel"
      {...props}
    />
  );
}

/** The draggable divider. `id` joins the two panel ids, e.g. `"a:b"`. */
export function SplitterHandle({
  className,
  "aria-label": ariaLabel = "Resize",
  withGrip = true,
  ...props
}: ComponentProps<typeof ArkSplitter.ResizeTrigger> & {
  /** Shows a small grip in the middle of the divider. */
  withGrip?: boolean;
}) {
  return (
    <ArkSplitter.ResizeTrigger
      aria-label={ariaLabel}
      className={cn(
        "group relative flex shrink-0 items-center justify-center bg-border outline-none transition-colors hover:bg-ring/40 focus-visible:bg-ring data-[dragging]:bg-ring data-[orientation=horizontal]:w-px data-[orientation=vertical]:h-px data-[orientation=horizontal]:cursor-col-resize data-[orientation=vertical]:cursor-row-resize after:absolute after:inset-0 data-[orientation=horizontal]:after:-inset-x-1.5 data-[orientation=vertical]:after:-inset-y-1.5",
        className,
      )}
      data-slot="splitter-handle"
      {...props}
    >
      {withGrip && (
        <span className="z-10 flex h-6 w-3.5 items-center justify-center rounded-sm border bg-background group-data-[orientation=vertical]:rotate-90">
          <GripVerticalIcon aria-hidden="true" className="size-3" />
        </span>
      )}
    </ArkSplitter.ResizeTrigger>
  );
}
