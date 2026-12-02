import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import type { ComponentProps } from "react";
import { Button, type ButtonProps } from "../button";
import {
  Dialog,
  DialogContent,
  type DialogContentProps,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../dialog";

/**
 * A dialog that demands an answer: `role="alertdialog"`, no X button, and
 * clicking outside does not close it. Close it with `AlertDialogAction` / `AlertDialogCancel`.
 */
export function AlertDialog(props: ComponentProps<typeof Dialog>) {
  return (
    <Dialog closeOnInteractOutside={false} role="alertdialog" {...props} />
  );
}

export const AlertDialogTrigger = DialogTrigger;
export const AlertDialogHeader = DialogHeader;
export const AlertDialogFooter = DialogFooter;
export const AlertDialogTitle = DialogTitle;
export const AlertDialogDescription = DialogDescription;

export function AlertDialogContent(props: DialogContentProps) {
  return <DialogContent showCloseButton={false} {...props} />;
}

/** The confirming button. Closes the dialog; run your work in `onClick`. */
export function AlertDialogAction({
  variant,
  ...props
}: ButtonProps & { variant?: ButtonProps["variant"] }) {
  return (
    <ArkDialog.CloseTrigger asChild>
      <Button data-slot="alert-dialog-action" variant={variant} {...props} />
    </ArkDialog.CloseTrigger>
  );
}

/** The dismissing button. Closes the dialog. */
export function AlertDialogCancel({
  variant = "outline",
  ...props
}: ButtonProps) {
  return (
    <ArkDialog.CloseTrigger asChild>
      <Button data-slot="alert-dialog-cancel" variant={variant} {...props} />
    </ArkDialog.CloseTrigger>
  );
}
