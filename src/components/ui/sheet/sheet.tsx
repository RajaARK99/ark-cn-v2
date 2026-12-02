import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import { Portal } from "@ark-ui/react/portal";
import { cva, type VariantProps } from "class-variance-authority";
import { XIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../button";
import {
  Dialog,
  DialogBackdrop,
  DialogBody,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../dialog";

export const Sheet = Dialog;
export const SheetTrigger = DialogTrigger;
export const SheetClose = DialogClose;
export const SheetHeader = DialogHeader;
export const SheetBody = DialogBody;
export const SheetFooter = DialogFooter;
export const SheetTitle = DialogTitle;
export const SheetDescription = DialogDescription;

export const sheetVariants = cva(
  "relative flex flex-col bg-popover text-popover-foreground shadow-lg/5 outline-none",
  {
    compoundVariants: [
      // Inset floats the panel away from the screen edge on larger screens.
      {
        class:
          "sm:my-4 sm:me-4 sm:h-[calc(100%-2rem)] sm:rounded-2xl sm:border",
        side: "end",
        variant: "inset",
      },
      {
        class:
          "sm:my-4 sm:ms-4 sm:h-[calc(100%-2rem)] sm:rounded-2xl sm:border",
        side: "start",
        variant: "inset",
      },
      {
        class:
          "sm:mx-auto sm:mt-4 sm:w-[calc(100%-2rem)] sm:max-w-lg sm:rounded-2xl sm:border",
        side: "top",
        variant: "inset",
      },
      {
        class:
          "sm:mx-auto sm:mb-4 sm:w-[calc(100%-2rem)] sm:max-w-lg sm:rounded-2xl sm:border",
        side: "bottom",
        variant: "inset",
      },
      // Straight drops the rounding that top and bottom sheets have by default.
      { class: "rounded-none", side: ["top", "bottom"], variant: "straight" },
    ],
    defaultVariants: { side: "end", variant: "default" },
    variants: {
      side: {
        bottom:
          "max-h-[85vh] w-full rounded-t-2xl border-t data-[state=closed]:animate-slide-out-to-bottom data-[state=open]:animate-slide-in-from-bottom",
        // `start` / `end` are logical: left / right in LTR, swapped in RTL (the slide animation swaps too).
        end: "h-full w-3/4 max-w-sm border-s data-[state=closed]:animate-slide-out-to-right data-[state=open]:animate-slide-in-from-right rtl:data-[state=closed]:animate-slide-out-to-left rtl:data-[state=open]:animate-slide-in-from-left",
        start:
          "h-full w-3/4 max-w-sm border-e data-[state=closed]:animate-slide-out-to-left data-[state=open]:animate-slide-in-from-left rtl:data-[state=closed]:animate-slide-out-to-right rtl:data-[state=open]:animate-slide-in-from-right",
        top: "max-h-[85vh] w-full rounded-b-2xl border-b data-[state=closed]:animate-slide-out-to-top data-[state=open]:animate-slide-in-from-top",
      },
      variant: {
        default: "",
        inset: "",
        straight: "",
      },
    },
  },
);

export const sheetPositionerSide = {
  bottom: "items-end",
  end: "justify-end",
  start: "justify-start",
  top: "items-start",
} as const;

export type SheetContentProps = ComponentProps<typeof ArkDialog.Content> &
  VariantProps<typeof sheetVariants> & {
    showCloseButton?: boolean;
    closeLabel?: string;
  };

/**
 * Panel that slides in from an edge: `start`, `end` (default), `top` or `bottom`.
 * `variant="inset"` floats it away from the edge with rounded corners on larger screens;
 * `straight` removes the rounding on top and bottom sheets.
 */
export function SheetContent({
  className,
  children,
  side = "end",
  variant = "default",
  showCloseButton = true,
  closeLabel = "Close",
  ...props
}: SheetContentProps) {
  const edge = side ?? "end";
  return (
    <Portal>
      <DialogBackdrop />
      <ArkDialog.Positioner
        className={cn("fixed inset-0 z-50 flex", sheetPositionerSide[edge])}
        data-slot="sheet-positioner"
      >
        <ArkDialog.Content
          className={cn(sheetVariants({ side: edge, variant }), className)}
          data-side={edge}
          data-variant={variant}
          data-slot="sheet-content"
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
      </ArkDialog.Positioner>
    </Portal>
  );
}
