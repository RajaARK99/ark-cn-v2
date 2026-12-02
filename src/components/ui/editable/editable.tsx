import { Editable as ArkEditable } from "@ark-ui/react/editable";
import { CheckIcon, PencilIcon, XIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../button";

/**
 * Text that turns into an input when clicked (or on Enter / F2). Enter or the check button saves,
 * Escape or the cross cancels. Control with `value` / `onValueChange({ value })`, or `defaultValue`;
 * `onValueCommit({ value })` fires when saved. `activationMode`: `focus`, `dblclick`, `click` or `none`.
 */
export function Editable({
  label,
  placeholder = "Click to edit",
  showButtons = false,
  editLabel = "Edit",
  saveLabel = "Save",
  cancelLabel = "Cancel",
  multiline = false,
  className,
  ...props
}: Omit<ComponentProps<typeof ArkEditable.Root>, "children"> & {
  label?: ReactNode;
  /** Shows edit, save and cancel buttons next to the text. */
  showButtons?: boolean;
  editLabel?: string;
  saveLabel?: string;
  cancelLabel?: string;
  /** Use a textarea; Enter adds a new line and Ctrl/Cmd+Enter saves. */
  multiline?: boolean;
}) {
  const field =
    "w-full rounded-md border border-transparent px-2 py-1 text-base outline-none sm:text-sm";
  return (
    <ArkEditable.Root
      className={cn("flex w-full max-w-sm flex-col gap-1.5", className)}
      data-slot="editable"
      placeholder={placeholder}
      {...props}
    >
      {label && (
        <ArkEditable.Label className="font-medium text-sm">
          {label}
        </ArkEditable.Label>
      )}
      <div className="flex items-start gap-1">
        <ArkEditable.Area className="min-w-0 flex-1">
          <ArkEditable.Input
            asChild={multiline}
            className={cn(
              field,
              "border-input bg-background focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/24",
            )}
          >
            {multiline ? (
              <textarea className="min-h-16 resize-y" rows={3} />
            ) : undefined}
          </ArkEditable.Input>
          <ArkEditable.Preview
            className={cn(
              field,
              "block cursor-text break-words hover:bg-accent/50 data-placeholder-shown:text-muted-foreground",
              multiline && "min-h-16 whitespace-pre-wrap",
            )}
          />
        </ArkEditable.Area>
        {showButtons && (
          <ArkEditable.Context>
            {(api) => (
              <ArkEditable.Control className="flex shrink-0 gap-1">
                {api.editing ? (
                  <>
                    <ArkEditable.SubmitTrigger asChild>
                      <Button
                        aria-label={saveLabel}
                        size="icon-sm"
                        variant="outline"
                      >
                        <CheckIcon aria-hidden="true" />
                      </Button>
                    </ArkEditable.SubmitTrigger>
                    <ArkEditable.CancelTrigger asChild>
                      <Button
                        aria-label={cancelLabel}
                        size="icon-sm"
                        variant="outline"
                      >
                        <XIcon aria-hidden="true" />
                      </Button>
                    </ArkEditable.CancelTrigger>
                  </>
                ) : (
                  <ArkEditable.EditTrigger asChild>
                    <Button
                      aria-label={editLabel}
                      size="icon-sm"
                      variant="ghost"
                    >
                      <PencilIcon aria-hidden="true" />
                    </Button>
                  </ArkEditable.EditTrigger>
                )}
              </ArkEditable.Control>
            )}
          </ArkEditable.Context>
        )}
      </div>
    </ArkEditable.Root>
  );
}
