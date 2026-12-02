import { Toggle as ArkToggle } from "@ark-ui/react/toggle";
import { ToggleGroup as ArkToggleGroup } from "@ark-ui/react/toggle-group";
import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentProps, createContext, useContext } from "react";
import { cn } from "@/lib/utils";

export const toggleVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border font-medium outline-none transition-colors hover:bg-accent/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-64 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground sm:text-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    defaultVariants: { size: "default", variant: "default" },
    variants: {
      size: {
        default: "h-9 min-w-9 px-2.5 sm:h-8 sm:min-w-8",
        lg: "h-10 min-w-10 px-3 sm:h-9 sm:min-w-9",
        sm: "h-8 min-w-8 px-2 sm:h-7 sm:min-w-7",
      },
      variant: {
        default: "border-transparent",
        outline: "border-input bg-background shadow-xs/5",
      },
    },
  },
);

type ToggleVariantProps = VariantProps<typeof toggleVariants>;

/**
 * A two-state button (`pressed` / `onPressedChange(pressed)`, or `defaultPressed`).
 * Icon-only toggles need an `aria-label`.
 */
export function Toggle({
  className,
  variant,
  size,
  ...props
}: ComponentProps<typeof ArkToggle.Root> & ToggleVariantProps) {
  return (
    <ArkToggle.Root
      className={cn(toggleVariants({ size, variant }), className)}
      data-slot="toggle"
      {...props}
    />
  );
}

const GroupContext = createContext<ToggleVariantProps>({});

/**
 * A row of toggles. Single selection by default; `multiple` allows several.
 * `value` / `onValueChange({ value })` hold the pressed item values. `variant` and `size`
 * apply to every item. With `attached` the items join into one bar.
 */
export function ToggleGroup({
  className,
  variant,
  size,
  attached = false,
  ...props
}: ComponentProps<typeof ArkToggleGroup.Root> &
  ToggleVariantProps & { attached?: boolean }) {
  return (
    <GroupContext.Provider value={{ size, variant }}>
      <ArkToggleGroup.Root
        className={cn(
          "inline-flex items-center",
          attached
            ? "[&>*:not(:first-child)]:-ms-px [&>*:not(:first-child)]:rounded-s-none [&>*:not(:last-child)]:rounded-e-none"
            : "gap-1",
          className,
        )}
        data-attached={attached || undefined}
        data-slot="toggle-group"
        {...props}
      />
    </GroupContext.Provider>
  );
}

export function ToggleGroupItem({
  className,
  variant,
  size,
  ...props
}: ComponentProps<typeof ArkToggleGroup.Item> & ToggleVariantProps) {
  const group = useContext(GroupContext);
  return (
    <ArkToggleGroup.Item
      className={cn(
        toggleVariants({
          size: size ?? group.size,
          variant: variant ?? group.variant,
        }),
        "focus-visible:z-10",
        className,
      )}
      data-slot="toggle-group-item"
      {...props}
    />
  );
}
