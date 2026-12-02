import { Menu as ArkMenu } from "@ark-ui/react/menu";
import { Portal } from "@ark-ui/react/portal";
import { cva, type VariantProps } from "class-variance-authority";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { mirrorInRtl } from "@/lib/direction";
import { cn } from "@/lib/utils";

/**
 * Root. Items need a unique `value`; react in `onSelect={({ value }) => ...}` on the root
 * or `onSelect` on one item. Nest a `DropdownMenu` inside the content for a submenu.
 */
export function DropdownMenu(props: ComponentProps<typeof ArkMenu.Root>) {
  return <ArkMenu.Root lazyMount unmountOnExit {...props} />;
}

export function DropdownMenuTrigger(
  props: ComponentProps<typeof ArkMenu.Trigger>,
) {
  return <ArkMenu.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}

export const menuContentClass =
  "relative max-h-(--available-height) min-w-40 origin-(--transform-origin) overflow-y-auto rounded-lg border bg-popover not-dark:bg-clip-padding p-1 text-popover-foreground shadow-lg/5 outline-none data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in";

export function DropdownMenuContent({
  className,
  ...props
}: ComponentProps<typeof ArkMenu.Content>) {
  return (
    <Portal>
      <ArkMenu.Positioner className="z-50" data-slot="dropdown-menu-positioner">
        <ArkMenu.Content
          className={cn(menuContentClass, className)}
          data-slot="dropdown-menu-content"
          {...props}
        />
      </ArkMenu.Positioner>
    </Portal>
  );
}

export const menuItemVariants = cva(
  "relative flex min-h-8 cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1 text-base outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    defaultVariants: { variant: "default" },
    variants: {
      variant: {
        default: "",
        destructive:
          "text-destructive-foreground data-highlighted:bg-destructive/8 data-highlighted:text-destructive-foreground [&_svg:not([class*='text-'])]:text-destructive-foreground",
      },
    },
  },
);

export function DropdownMenuItem({
  className,
  variant,
  ...props
}: ComponentProps<typeof ArkMenu.Item> &
  VariantProps<typeof menuItemVariants>) {
  return (
    <ArkMenu.Item
      className={cn(menuItemVariants({ variant }), className)}
      data-slot="dropdown-menu-item"
      {...props}
    />
  );
}

/** Toggles without closing the menu (pass `closeOnSelect` to change that). */
export function DropdownMenuCheckboxItem({
  className,
  children,
  ...props
}: ComponentProps<typeof ArkMenu.CheckboxItem>) {
  return (
    <ArkMenu.CheckboxItem
      className={cn(menuItemVariants(), "pe-8", className)}
      closeOnSelect={false}
      data-slot="dropdown-menu-checkbox-item"
      {...props}
    >
      <ArkMenu.ItemIndicator className="absolute end-2 flex items-center">
        <CheckIcon aria-hidden="true" />
      </ArkMenu.ItemIndicator>
      {children}
    </ArkMenu.CheckboxItem>
  );
}

export function DropdownMenuRadioGroup(
  props: ComponentProps<typeof ArkMenu.RadioItemGroup>,
) {
  return (
    <ArkMenu.RadioItemGroup data-slot="dropdown-menu-radio-group" {...props} />
  );
}

/** Picks an option without closing the menu (pass `closeOnSelect` to change that). */
export function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: ComponentProps<typeof ArkMenu.RadioItem>) {
  return (
    <ArkMenu.RadioItem
      className={cn(menuItemVariants(), "pe-8", className)}
      closeOnSelect={false}
      data-slot="dropdown-menu-radio-item"
      {...props}
    >
      <ArkMenu.ItemIndicator className="absolute end-2 flex items-center">
        <CircleIcon aria-hidden="true" className="size-2 fill-current" />
      </ArkMenu.ItemIndicator>
      {children}
    </ArkMenu.RadioItem>
  );
}

export function DropdownMenuGroup(
  props: ComponentProps<typeof ArkMenu.ItemGroup>,
) {
  return <ArkMenu.ItemGroup data-slot="dropdown-menu-group" {...props} />;
}

export function DropdownMenuLabel({
  className,
  ...props
}: ComponentProps<typeof ArkMenu.ItemGroupLabel>) {
  return (
    <ArkMenu.ItemGroupLabel
      className={cn(
        "px-2 py-1.5 font-medium text-muted-foreground text-xs",
        className,
      )}
      data-slot="dropdown-menu-label"
      {...props}
    />
  );
}

export function DropdownMenuSeparator({
  className,
  ...props
}: ComponentProps<typeof ArkMenu.Separator>) {
  return (
    <ArkMenu.Separator
      className={cn("mx-2 my-1 h-px bg-border", className)}
      data-slot="dropdown-menu-separator"
      {...props}
    />
  );
}

/** Right-aligned hint such as a keyboard shortcut. */
export function DropdownMenuShortcut({
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "ms-auto text-muted-foreground text-xs tracking-wide",
        className,
      )}
      data-slot="dropdown-menu-shortcut"
      {...props}
    />
  );
}

/** The row that opens a submenu. Put it inside a nested `DropdownMenu`. */
export function DropdownMenuSubTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof ArkMenu.TriggerItem>) {
  return (
    <ArkMenu.TriggerItem
      className={cn(menuItemVariants(), className)}
      data-slot="dropdown-menu-sub-trigger"
      {...props}
    >
      {children}
      <ChevronRightIcon
        aria-hidden="true"
        className={cn("ms-auto", mirrorInRtl)}
      />
    </ArkMenu.TriggerItem>
  );
}
