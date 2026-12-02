import { RadioGroup as ArkRadioGroup } from "@ark-ui/react/radio-group";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function RadioGroup({
  className,
  ...props
}: ComponentProps<typeof ArkRadioGroup.Root>) {
  return (
    <ArkRadioGroup.Root
      className={cn("flex flex-col gap-3", className)}
      data-slot="radio-group"
      {...props}
    />
  );
}

export type RadioProps = ComponentProps<typeof ArkRadioGroup.Item>;

/** One option of a `RadioGroup`. `children` is the visible label. */
export function Radio({ className, children, ...props }: RadioProps) {
  return (
    <ArkRadioGroup.Item
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 font-medium text-base/4.5 text-foreground data-disabled:cursor-not-allowed data-disabled:opacity-64 sm:text-sm/4",
        className,
      )}
      data-slot="radio"
      {...props}
    >
      <ArkRadioGroup.ItemControl
        className="relative inline-flex size-4.5 shrink-0 items-center justify-center rounded-full border border-input bg-background not-dark:bg-clip-padding shadow-xs/5 outline-none transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-full after:hidden after:size-2 after:rounded-full after:bg-primary-foreground not-data-disabled:not-data-[state=checked]:not-data-invalid:before:shadow-[0_1px_--theme(--color-black/4%)] data-focus-visible:ring-2 data-focus-visible:ring-ring data-focus-visible:ring-offset-1 data-focus-visible:ring-offset-background data-invalid:border-destructive/36 data-focus-visible:data-invalid:border-destructive/64 data-focus-visible:data-invalid:ring-destructive/48 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:after:block sm:size-4 sm:after:size-1.5 dark:not-data-[state=checked]:bg-input/32 dark:data-invalid:ring-destructive/24 dark:not-data-disabled:not-data-[state=checked]:not-data-invalid:before:shadow-[0_-1px_--theme(--color-white/6%)] data-disabled:shadow-none data-invalid:shadow-none data-[state=checked]:shadow-none"
        data-slot="radio-control"
      />
      {children != null && (
        <ArkRadioGroup.ItemText data-slot="radio-label">
          {children}
        </ArkRadioGroup.ItemText>
      )}
      <ArkRadioGroup.ItemHiddenInput />
    </ArkRadioGroup.Item>
  );
}
