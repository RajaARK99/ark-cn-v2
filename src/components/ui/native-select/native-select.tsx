import { Field } from "@ark-ui/react/field";
import type { VariantProps } from "class-variance-authority";
import { ChevronsUpDownIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { selectTriggerVariants } from "../select";

export interface NativeSelectProps
  extends Omit<ComponentProps<"select">, "size">,
    VariantProps<typeof selectTriggerVariants> {}

/** Browser-native `<select>` with the same look as `SelectTrigger`. Use `<option>` children. */
export function NativeSelect({
  className,
  size = "default",
  children,
  ...props
}: NativeSelectProps) {
  return (
    <span
      className="relative inline-flex w-full"
      data-slot="native-select-wrapper"
    >
      <Field.Select
        className={cn(
          selectTriggerVariants({ size }),
          "appearance-none pe-9",
          className,
        )}
        data-slot="native-select"
        {...props}
      >
        {children}
      </Field.Select>
      <ChevronsUpDownIcon
        aria-hidden="true"
        className="pointer-events-none absolute end-2.5 top-1/2 size-4.5 -translate-y-1/2 opacity-80 sm:size-4"
      />
    </span>
  );
}
