import { Field as ArkField } from "@ark-ui/react/field";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Wires label, control, description and error together via Ark's Field context.
 * Pass `invalid` to show `FieldError`; `Input` and `Textarea` pick up
 * `aria-invalid`, `aria-describedby`, `disabled` and `required` automatically.
 */
export function Field({
  className,
  ...props
}: ComponentProps<typeof ArkField.Root>) {
  return (
    <ArkField.Root
      className={cn("flex flex-col items-start gap-2", className)}
      data-slot="field"
      {...props}
    />
  );
}

export function FieldLabel({
  className,
  ...props
}: ComponentProps<typeof ArkField.Label>) {
  return (
    <ArkField.Label
      className={cn(
        "inline-flex items-center gap-2 font-medium text-base/4.5 text-foreground data-disabled:opacity-64 sm:text-sm/4",
        className,
      )}
      data-slot="field-label"
      {...props}
    />
  );
}

/** Red asterisk for required fields. Visual only; set `required` on `Field`. */
export function FieldRequiredIndicator({
  className,
  ...props
}: ComponentProps<typeof ArkField.RequiredIndicator>) {
  return (
    <ArkField.RequiredIndicator
      className={cn("text-destructive-foreground", className)}
      data-slot="field-required-indicator"
      {...props}
    />
  );
}

export function FieldDescription({
  className,
  ...props
}: ComponentProps<typeof ArkField.HelperText>) {
  return (
    <ArkField.HelperText
      className={cn("text-muted-foreground text-xs", className)}
      data-slot="field-description"
      {...props}
    />
  );
}

/** Rendered only while the parent `Field` is `invalid`. */
export function FieldError({
  className,
  ...props
}: ComponentProps<typeof ArkField.ErrorText>) {
  return (
    <ArkField.ErrorText
      className={cn("text-destructive-foreground text-xs", className)}
      data-slot="field-error"
      {...props}
    />
  );
}
